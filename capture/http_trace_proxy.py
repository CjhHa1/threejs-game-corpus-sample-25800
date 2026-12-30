#!/usr/bin/env python3
"""Local transparent HTTP reverse proxy & trace recorder for #25800.

Sits directly between Claude Code (ANTHROPIC_BASE_URL=http://127.0.0.1:<port>/anthropic)
and the upstream non-closed model gateway, forwarding bytes verbatim (including streaming SSE)
while:
  1. Enforcing the non-closed model policy (blocks any Claude/GPT/Gemini model request with HTTP 403).
  2. Recording full request/response HTTP payloads (and reassembled Anthropic SSE messages).
  3. Automatically writing sanitized, deliverable-ready JSONL traces and call manifests with zero
     credentials, internal hostnames, or personal paths.
"""

from __future__ import annotations

import argparse
import http.client
import json
import os
import re
import signal
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List, Optional
from urllib.parse import urlsplit

ALLOWED_MODEL_PREFIXES = (
    "kimi-",
    "moonshot/",
    "deepseek-",
    "qwen",
    "glm-",
)

FORBIDDEN_MODEL_SUBSTRINGS = (
    "claude",
    "gpt-",
    "o1-",
    "o3-",
    "o4-",
    "gemini",
)

SENSITIVE_HEADER_KEYS = {
    "authorization",
    "x-api-key",
    "api-key",
    "cookie",
    "set-cookie",
    "proxy-authorization",
    "x-forwarded-for",
    "x-real-ip",
}

HOP_BY_HOP = {
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "te",
    "trailers",
    "transfer-encoding",
    "upgrade",
    "host",
}


def redact_string(text: str, workspace_root: str, home_dir: str, secrets: List[str]) -> str:
    if not text:
        return text
    out = text
    for sec in secrets:
        if sec and len(sec) >= 8:
            out = out.replace(sec, "<REDACTED_SECRET>")
    if workspace_root:
        out = out.replace(workspace_root, "<GAME_WORKSPACE>")
    out = out.replace("<CORPUS_ROOT>", "<CORPUS_ROOT>")
    if home_dir:
        out = out.replace(home_dir, "<HOME_DIR>")
    out = re.sub(r"https?://[A-Za-z0-9._-]+\.internal\.example", "https://<UPSTREAM_MODEL_GATEWAY>", out)
    out = re.sub(r"[A-Za-z0-9._-]+\.internal\.example", "<UPSTREAM_MODEL_GATEWAY>", out)
    out = re.sub(r"cache_task_id=[a-fA-F0-9]{16,64}", "cache_task_id=<REDACTED_CACHE_ID>", out)
    out = re.sub(r"\bsk-[A-Za-z0-9_-]{16,}\b", "<REDACTED_API_KEY>", out)
    out = re.sub(r"\bcph_[A-Za-z0-9_-]{16,}\b", "<REDACTED_API_KEY>", out)
    return out


def redact_obj(obj: Any, workspace_root: str, home_dir: str, secrets: List[str]) -> Any:
    if isinstance(obj, str):
        return redact_string(obj, workspace_root, home_dir, secrets)
    if isinstance(obj, list):
        return [redact_obj(x, workspace_root, home_dir, secrets) for x in obj]
    if isinstance(obj, dict):
        return {
            k: ("<REDACTED>" if k.lower() in SENSITIVE_HEADER_KEYS else redact_obj(v, workspace_root, home_dir, secrets))
            for k, v in obj.items()
        }
    return obj


def parse_anthropic_sse(sse_text: str) -> Dict[str, Any]:
    events_err: List[Dict[str, Any]] = []
    msg_meta: Dict[str, Any] = {}
    blocks: Dict[int, Dict[str, Any]] = {}
    usage: Dict[str, Any] = {}
    stop_reason: Optional[str] = None
    cur_event: Optional[str] = None
    data_lines: List[str] = []

    def flush() -> None:
        nonlocal cur_event, data_lines, msg_meta, stop_reason
        if not data_lines:
            cur_event = None
            return
        raw_data = "\n".join(data_lines).strip()
        data_lines = []
        if not raw_data or raw_data == "[DONE]":
            cur_event = None
            return
        try:
            payload = json.loads(raw_data)
        except Exception:
            cur_event = None
            return

        etype = payload.get("type") or cur_event or "unknown"
        if etype == "message_start" and isinstance(payload.get("message"), dict):
            m = payload["message"]
            msg_meta = {
                "id": m.get("id"),
                "type": m.get("type"),
                "role": m.get("role"),
                "model": m.get("model"),
            }
            if isinstance(m.get("usage"), dict):
                usage.update(m["usage"])
        elif etype == "content_block_start":
            idx = int(payload.get("index", len(blocks)))
            cb = dict(payload.get("content_block") or {})
            if cb.get("type") == "tool_use":
                cb["_input_json_parts"] = []
            blocks[idx] = cb
        elif etype == "content_block_delta":
            idx = int(payload.get("index", 0))
            delta = payload.get("delta") or {}
            blk = blocks.setdefault(idx, {"type": delta.get("type", "text")})
            dtype = delta.get("type")
            if dtype == "text_delta":
                blk["text"] = blk.get("text", "") + (delta.get("text") or "")
            elif dtype == "thinking_delta":
                blk["thinking"] = blk.get("thinking", "") + (delta.get("thinking") or "")
            elif dtype == "signature_delta":
                blk["signature"] = blk.get("signature", "") + (delta.get("signature") or "")
            elif dtype == "input_json_delta":
                blk.setdefault("_input_json_parts", []).append(delta.get("partial_json") or "")
        elif etype == "message_delta":
            delta = payload.get("delta") or {}
            if delta.get("stop_reason") is not None:
                stop_reason = delta.get("stop_reason")
            if isinstance(payload.get("usage"), dict):
                usage.update(payload["usage"])
        elif etype == "error":
            events_err.append(payload)
        cur_event = None

    for line in sse_text.splitlines():
        if line.startswith("event:"):
            cur_event = line[6:].strip()
        elif line.startswith("data:"):
            data_lines.append(line[5:].lstrip())
        elif line.strip() == "":
            flush()
    flush()

    content_list: List[Dict[str, Any]] = []
    for idx in sorted(blocks.keys()):
        blk = dict(blocks[idx])
        if "_input_json_parts" in blk:
            joined = "".join(blk.pop("_input_json_parts"))
            if joined:
                try:
                    blk["input"] = json.loads(joined)
                except Exception:
                    blk["input_raw"] = joined
        content_list.append(blk)

    return {
        **msg_meta,
        "content": content_list,
        "stop_reason": stop_reason,
        "usage": usage,
        "sse_errors": events_err,
    }


class RecorderState:
    def __init__(
        self,
        upstream_url: str,
        raw_dir: Path,
        sanitized_dir: Path,
        game_id: str,
        session_id: str,
        workspace: str,
        secrets: List[str],
    ) -> None:
        self.upstream = urlsplit(upstream_url)
        self.raw_dir = raw_dir
        self.sanitized_dir = sanitized_dir
        self.game_id = game_id
        self.session_id = session_id
        self.workspace = workspace
        self.home_dir = str(Path.home())
        self.secrets = secrets
        self.lock = threading.Lock()
        self.seq = 0
        self.summary_calls: List[Dict[str, Any]] = []
        raw_dir.mkdir(parents=True, exist_ok=True)
        sanitized_dir.mkdir(parents=True, exist_ok=True)

    def record(
        self,
        method: str,
        path: str,
        req_headers: Dict[str, str],
        req_bytes: bytes,
        status_code: int,
        resp_headers: Dict[str, str],
        resp_bytes: bytes,
        start_ts: float,
        end_ts: float,
    ) -> None:
        req_text = req_bytes.decode("utf-8", errors="replace") if req_bytes else ""
        resp_text = resp_bytes.decode("utf-8", errors="replace") if resp_bytes else ""
        resp_ct = resp_headers.get("Content-Type", resp_headers.get("content-type", "")).lower()

        try:
            req_json: Any = json.loads(req_text) if req_text else None
        except Exception:
            req_json = req_text

        is_sse = "text/event-stream" in resp_ct or resp_text.lstrip().startswith("event:")
        if is_sse:
            resp_parsed: Any = parse_anthropic_sse(resp_text)
        else:
            try:
                resp_parsed = json.loads(resp_text) if resp_text else None
            except Exception:
                resp_parsed = resp_text

        duration_ms = round((end_ts - start_ts) * 1000, 1)
        clean_path = re.sub(r"\?.*$", "", path or "")

        with self.lock:
            self.seq += 1
            seq = self.seq

            raw_rec = {
                "seq": seq,
                "game_id": self.game_id,
                "session_id": self.session_id,
                "started_at_unix": round(start_ts, 3),
                "ended_at_unix": round(end_ts, 3),
                "duration_ms": duration_ms,
                "method": method,
                "path": path,
                "status_code": status_code,
                "request_headers": req_headers,
                "request_body": req_json,
                "response_headers": resp_headers,
                "response_is_sse": is_sse,
                "response_body": resp_parsed,
                "response_raw_sse": resp_text if is_sse else None,
            }
            with (self.raw_dir / f"{self.session_id}_raw.jsonl").open("a", encoding="utf-8") as f:
                f.write(json.dumps(raw_rec, ensure_ascii=False) + "\n")

            san_req_headers = {
                k: ("<REDACTED>" if k.lower() in SENSITIVE_HEADER_KEYS else redact_string(v, self.workspace, self.home_dir, self.secrets))
                for k, v in req_headers.items()
            }
            san_resp_headers = {
                k: ("<REDACTED>" if k.lower() in SENSITIVE_HEADER_KEYS else redact_string(v, self.workspace, self.home_dir, self.secrets))
                for k, v in resp_headers.items()
                if k.lower() in {"content-type", "x-request-id", "request-id", "date"}
            }

            san_rec = {
                "seq": seq,
                "game_id": self.game_id,
                "session_id": self.session_id,
                "started_at_unix": round(start_ts, 3),
                "ended_at_unix": round(end_ts, 3),
                "duration_ms": duration_ms,
                "method": method,
                "url": f"https://<UPSTREAM_MODEL_GATEWAY>{clean_path}",
                "status_code": status_code,
                "request_headers": san_req_headers,
                "request_body": redact_obj(req_json, self.workspace, self.home_dir, self.secrets),
                "response_headers": san_resp_headers,
                "response_is_sse": is_sse,
                "response_body": redact_obj(resp_parsed, self.workspace, self.home_dir, self.secrets),
            }
            with (self.sanitized_dir / f"{self.session_id}_traces.jsonl").open("a", encoding="utf-8") as f:
                f.write(json.dumps(san_rec, ensure_ascii=False) + "\n")

            model_req = req_json.get("model") if isinstance(req_json, dict) else None
            model_resp = resp_parsed.get("model") if isinstance(resp_parsed, dict) else None
            usage = resp_parsed.get("usage") if isinstance(resp_parsed, dict) else {}
            tool_uses: List[str] = []
            if isinstance(resp_parsed, dict) and isinstance(resp_parsed.get("content"), list):
                for blk in resp_parsed["content"]:
                    if isinstance(blk, dict) and blk.get("type") == "tool_use":
                        tool_uses.append(str(blk.get("name")))

            self.summary_calls.append({
                "seq": seq,
                "path": clean_path,
                "status_code": status_code,
                "request_model": model_req,
                "response_model": model_resp,
                "duration_ms": duration_ms,
                "usage": usage,
                "tool_uses": tool_uses,
                "stop_reason": resp_parsed.get("stop_reason") if isinstance(resp_parsed, dict) else None,
            })
            manifest_path = self.sanitized_dir / f"{self.session_id}_manifest.json"
            manifest_path.write_text(
                json.dumps({
                    "game_id": self.game_id,
                    "session_id": self.session_id,
                    "capture_tool": "http_trace_proxy.py (transparent HTTP/SSE wire recorder)",
                    "execution_tool": "Claude Code 2.1.201",
                    "total_model_http_calls": len(self.summary_calls),
                    "models_used": sorted({c["request_model"] for c in self.summary_calls if c.get("request_model")}),
                    "calls": self.summary_calls,
                }, ensure_ascii=False, indent=2),
                encoding="utf-8",
            )


def make_handler(state: RecorderState):
    class ProxyHandler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, fmt: str, *args: Any) -> None:
            sys.stderr.write(f"[http_trace_proxy] {fmt % args}\n")

        def _handle(self) -> None:
            start_ts = time.time()
            content_len = int(self.headers.get("Content-Length") or 0)
            req_bytes = self.rfile.read(content_len) if content_len > 0 else b""
            req_headers = {k: v for k, v in self.headers.items()}

            # Enforce non-closed model compliance
            if self.command.upper() == "POST" and req_bytes:
                try:
                    body = json.loads(req_bytes.decode("utf-8"))
                    model = str(body.get("model") or "")
                    ml = model.lower()
                    if any(bad in ml for bad in FORBIDDEN_MODEL_SUBSTRINGS) or (
                        model and not any(ml.startswith(ok) for ok in ALLOWED_MODEL_PREFIXES)
                    ):
                        err_body = json.dumps({
                            "type": "error",
                            "error": {
                                "type": "compliance_blocked",
                                "message": f"Model '{model}' is forbidden by #25800 non-closed model policy.",
                            },
                        }).encode("utf-8")
                        self.send_response(403)
                        self.send_header("Content-Type", "application/json")
                        self.send_header("Content-Length", str(len(err_body)))
                        self.end_headers()
                        self.wfile.write(err_body)
                        state.record(self.command, self.path, req_headers, req_bytes, 403, {"Content-Type": "application/json"}, err_body, start_ts, time.time())
                        return
                except Exception:
                    pass

            # Prepare upstream headers (avoid compressed response so SSE text is directly readable)
            fwd_headers = {}
            for k, v in req_headers.items():
                kl = k.lower()
                if kl in HOP_BY_HOP or kl == "accept-encoding" or kl == "content-length":
                    continue
                fwd_headers[k] = v
            fwd_headers["Accept-Encoding"] = "identity"
            fwd_headers["Host"] = state.upstream.netloc

            conn_cls = http.client.HTTPSConnection if state.upstream.scheme == "https" else http.client.HTTPConnection
            port = state.upstream.port or (443 if state.upstream.scheme == "https" else 80)
            conn = conn_cls(state.upstream.hostname, port, timeout=600)
            try:
                conn.request(self.command, self.path, body=req_bytes if req_bytes else None, headers=fwd_headers)
                resp = conn.getresponse()
                status_code = resp.status
                resp_headers_list = resp.getheaders()
                resp_headers = {k: v for k, v in resp_headers_list}

                self.send_response(status_code)
                is_chunked_out = False
                has_len = False
                for k, v in resp_headers_list:
                    kl = k.lower()
                    if kl in HOP_BY_HOP:
                        continue
                    if kl == "content-length":
                        has_len = True
                    self.send_header(k, v)
                if not has_len:
                    self.send_header("Transfer-Encoding", "chunked")
                    is_chunked_out = True
                self.end_headers()

                captured = bytearray()
                while True:
                    chunk = resp.read(4096)
                    if not chunk:
                        break
                    captured.extend(chunk)
                    if is_chunked_out:
                        self.wfile.write(f"{len(chunk):x}\r\n".encode("ascii"))
                        self.wfile.write(chunk)
                        self.wfile.write(b"\r\n")
                    else:
                        self.wfile.write(chunk)
                    self.wfile.flush()
                if is_chunked_out:
                    self.wfile.write(b"0\r\n\r\n")
                    self.wfile.flush()

                state.record(
                    self.command,
                    self.path,
                    req_headers,
                    req_bytes,
                    status_code,
                    resp_headers,
                    bytes(captured),
                    start_ts,
                    time.time(),
                )
            except Exception as exc:
                err_body = json.dumps({"type": "error", "error": {"type": "proxy_error", "message": str(exc)}}).encode("utf-8")
                try:
                    self.send_response(502)
                    self.send_header("Content-Type", "application/json")
                    self.send_header("Content-Length", str(len(err_body)))
                    self.end_headers()
                    self.wfile.write(err_body)
                except Exception:
                    pass
                state.record(self.command, self.path, req_headers, req_bytes, 502, {"Content-Type": "application/json"}, err_body, start_ts, time.time())
            finally:
                conn.close()

        def do_POST(self) -> None:
            self._handle()

        def do_GET(self) -> None:
            self._handle()

    return ProxyHandler


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, required=True)
    ap.add_argument("--upstream", default="http://api.aihub.internal.example")
    ap.add_argument("--raw-dir", required=True)
    ap.add_argument("--sanitized-dir", required=True)
    ap.add_argument("--game-id", required=True)
    ap.add_argument("--session-id", required=True)
    ap.add_argument("--workspace", default="")
    ap.add_argument("--model-env", default="")
    args = ap.parse_args()

    secrets: List[str] = []
    p = Path(args.model_env)
    if p.exists():
        val = p.read_text(encoding="utf-8", errors="ignore").strip()
        if val:
            secrets.append(val)

    state = RecorderState(
        upstream_url=args.upstream,
        raw_dir=Path(args.raw_dir),
        sanitized_dir=Path(args.sanitized_dir),
        game_id=args.game_id,
        session_id=args.session_id,
        workspace=args.workspace,
        secrets=secrets,
    )
    server = ThreadingHTTPServer(("127.0.0.1", args.port), make_handler(state))

    def _stop(*_a: Any) -> None:
        threading.Thread(target=server.shutdown, daemon=True).start()

    signal.signal(signal.SIGTERM, _stop)
    signal.signal(signal.SIGINT, _stop)
    sys.stderr.write(f"[http_trace_proxy] listening on 127.0.0.1:{args.port} -> {args.upstream}\n")
    sys.stderr.flush()
    server.serve_forever()


if __name__ == "__main__":
    main()
