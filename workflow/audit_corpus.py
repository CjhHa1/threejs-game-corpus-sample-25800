#!/usr/bin/env python3
"""Independent compliance, sanitization, build, and trace-artifact audit for #25800."""

from __future__ import annotations

import gzip
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List

CORPUS_ROOT = Path(__file__).resolve().parent.parent
GAMES = [
    "game_01_beacon_tide",
    "game_02_wangan_drift",
    "game_03_frost_relay",
]

FORBIDDEN_MODELS = ("claude", "gpt-", "o1-", "o3-", "o4-", "gemini")
ALLOWED_PREFIXES = ("kimi-", "moonshot/", "deepseek-", "qwen", "glm-")

SECRET_PATTERNS = [
    ("internal_host", re.compile(r"\.internal\.example", re.I)),
    ("home_path", re.compile(r"/Users/[A-Za-z0-9._-]+/", re.I)),
    ("sk_key", re.compile(r"\bsk-[A-Za-z0-9_-]{16,}\b")),
    ("cph_key", re.compile(r"\bcph_[A-Za-z0-9_-]{16,}\b")),
    ("raw_cache_task_id", re.compile(r"cache_task_id=[a-fA-F0-9]{16,64}")),
]


def load_key() -> str:
    p = Path(os.environ.get("MODEL_ENV", "")) if os.environ.get("MODEL_ENV") else Path("__none__")
    return p.read_text(encoding="utf-8").strip() if p.exists() else ""


def audit_game(gid: str, secret_key: str) -> Dict[str, Any]:
    gdir = CORPUS_ROOT / "games" / gid
    traces_dir = gdir / "traces"
    res: Dict[str, Any] = {
        "game_id": gid,
        "sessions": [],
        "total_model_calls": 0,
        "user_input_turns_after_initial": 0,
        "models_used": [],
        "forbidden_models_found": [],
        "written_files_in_traces": [],
        "secret_leaks": [],
        "build_ok": False,
        "playtest_report": None,
        "screenshots": [],
        "required_files": {},
        "pass": False,
    }

    for req_name in ("PRD.md", "README.md", "HANDOFF.md", "package.json", "dist/index.html", "CLAUDE.md"):
        res["required_files"][req_name] = (gdir / req_name).exists()

    # Check skills present
    skills = sorted(str(p.relative_to(gdir)) for p in (gdir / ".claude/skills").rglob("SKILL.md")) if (gdir / ".claude/skills").exists() else []
    res["skills_included"] = skills

    # Audit sessions in strict order
    models_seen = set()
    written_files = set()
    meta_files = sorted(traces_dir.glob("session_*_session_meta.json"))
    for idx, mf in enumerate(meta_files):
        meta = json.loads(mf.read_text(encoding="utf-8"))
        sid = meta["session_id"]
        trace_file = traces_dir / f"{sid}_traces.jsonl"
        trace_gz = traces_dir / f"{sid}_traces.jsonl.gz"
        manifest_file = traces_dir / f"{sid}_manifest.json"
        call_count = 0
        session_models = set()
        session_tools: Dict[str, int] = {}
        total_in_tok = 0
        total_out_tok = 0
        if trace_file.exists() or trace_gz.exists():
            if trace_file.exists():
                txt = trace_file.read_text(encoding="utf-8", errors="replace")
            else:
                with gzip.open(trace_gz, "rt", encoding="utf-8", errors="replace") as gz_f:
                    txt = gz_f.read()
            if secret_key and secret_key in txt:
                res["secret_leaks"].append({"file": str(trace_file.relative_to(gdir)), "kind": "exact_api_key"})
            for kind, pat in SECRET_PATTERNS:
                if pat.search(txt):
                    res["secret_leaks"].append({"file": str(trace_file.relative_to(gdir)), "kind": kind})

            for line in txt.splitlines():
                if not line.strip():
                    continue
                rec = json.loads(line)
                call_count += 1
                rb_req = rec.get("request_body") or {}
                rb_resp = rec.get("response_body") or {}
                for m in (rb_req.get("model") if isinstance(rb_req, dict) else None,
                          rb_resp.get("model") if isinstance(rb_resp, dict) else None):
                    if not m:
                        continue
                    ms = str(m)
                    session_models.add(ms)
                    models_seen.add(ms)
                    ml = ms.lower()
                    if any(b in ml for b in FORBIDDEN_MODELS) or not any(ml.startswith(ok) for ok in ALLOWED_PREFIXES):
                        res["forbidden_models_found"].append({"session": sid, "seq": rec.get("seq"), "model": ms})
                if isinstance(rb_resp, dict):
                    usage = rb_resp.get("usage") or {}
                    total_in_tok += int(usage.get("input_tokens") or 0) + int(usage.get("cache_read_input_tokens") or 0) + int(usage.get("cache_creation_input_tokens") or 0)
                    total_out_tok += int(usage.get("output_tokens") or 0)
                    for blk in rb_resp.get("content") or []:
                        if isinstance(blk, dict) and blk.get("type") == "tool_use":
                            tname = str(blk.get("name"))
                            session_tools[tname] = session_tools.get(tname, 0) + 1
                            inp = blk.get("input") or {}
                            if tname in ("Write", "Edit") and isinstance(inp, dict) and inp.get("file_path"):
                                written_files.add(str(inp["file_path"]))

        # Also scan meta/cli_output/manifest for any leaks
        for extra in (mf, manifest_file, traces_dir / f"{sid}_cli_output.json"):
            if extra.exists():
                etxt = extra.read_text(encoding="utf-8", errors="replace")
                if secret_key and secret_key in etxt:
                    res["secret_leaks"].append({"file": str(extra.relative_to(gdir)), "kind": "exact_api_key"})
                for kind, pat in SECRET_PATTERNS:
                    if pat.search(etxt):
                        res["secret_leaks"].append({"file": str(extra.relative_to(gdir)), "kind": kind})

        res["sessions"].append({
            "order": idx + 1,
            "session_id": sid,
            "role": "initial_brief" if idx == 0 else f"human_feedback_round_{idx}",
            "execution_tool": meta.get("execution_tool"),
            "upstream_model": meta.get("upstream_model"),
            "started_at_utc": meta.get("started_at_utc"),
            "ended_at_utc": meta.get("ended_at_utc"),
            "exit_code": meta.get("exit_code"),
            "user_prompt": meta.get("user_prompt"),
            "http_calls": call_count,
            "models": sorted(session_models),
            "tool_counts": session_tools,
            "input_tokens_total": total_in_tok,
            "output_tokens_total": total_out_tok,
            "trace_file": f"traces/{sid}_traces.jsonl",
            "manifest_file": f"traces/{sid}_manifest.json",
        })
        res["total_model_calls"] += call_count

    res["user_input_turns_after_initial"] = max(0, len(meta_files) - 1)
    res["models_used"] = sorted(models_seen)
    res["written_files_in_traces"] = sorted(written_files)

    # Scan source code / docs for any accidental personal paths or secrets
    for p in gdir.rglob("*"):
        if not p.is_file():
            continue
        if any(part in p.parts for part in ("node_modules", "dist", "traces", "qa_screenshots", ".git")):
            continue
        if p.suffix.lower() in {".png", ".jpg", ".webp", ".woff2", ".ico"}:
            continue
        try:
            txt = p.read_text(encoding="utf-8", errors="ignore")
        except Exception:
            continue
        if secret_key and secret_key in txt:
            res["secret_leaks"].append({"file": str(p.relative_to(gdir)), "kind": "exact_api_key"})
        for kind, pat in SECRET_PATTERNS:
            if pat.search(txt):
                res["secret_leaks"].append({"file": str(p.relative_to(gdir)), "kind": kind})

    # Verify clean TypeScript + Vite build
    b = subprocess.run(
        ["bash", "-lc", "npx tsc --noEmit && npm run build"],
        cwd=str(gdir),
        capture_output=True,
        text=True,
        timeout=120,
    )
    res["build_ok"] = b.returncode == 0
    if not res["build_ok"]:
        res["build_err"] = (b.stdout + "\n" + b.stderr)[-1200:]

    # Read playtest report and screenshot list
    qa_dir = gdir / "qa_screenshots"
    if qa_dir.exists():
        res["screenshots"] = sorted(p.name for p in qa_dir.glob("*.png"))
        rp = qa_dir / "report.json"
        if rp.exists():
            try:
                res["playtest_report"] = json.loads(rp.read_text(encoding="utf-8"))
            except Exception as exc:
                res["playtest_report"] = {"parse_error": str(exc)}

    res["pass"] = (
        res["build_ok"]
        and len(res["forbidden_models_found"]) == 0
        and len(res["secret_leaks"]) == 0
        and res["total_model_calls"] > 0
        and res["user_input_turns_after_initial"] <= 3
        and all(res["required_files"].values())
        and len(res["screenshots"]) >= 4
    )
    return res


def main() -> None:
    secret_key = load_key()
    report = {
        "order_id": 25800,
        "corpus_root": "<CORPUS_ROOT>",
        "games": [],
    }
    all_pass = True
    for gid in GAMES:
        r = audit_game(gid, secret_key)
        report["games"].append(r)
        all_pass = all_pass and r["pass"]
        print(
            f"[{gid}] pass={r['pass']} build={r['build_ok']} sessions={len(r['sessions'])} "
            f"(feedback_rounds={r['user_input_turns_after_initial']}/3) calls={r['total_model_calls']} "
            f"models={r['models_used']} forbidden={len(r['forbidden_models_found'])} "
            f"leaks={len(r['secret_leaks'])} shots={len(r['screenshots'])}"
        )
        if r["secret_leaks"]:
            print("  LEAKS:", r["secret_leaks"][:10])
        if r["forbidden_models_found"]:
            print("  FORBIDDEN:", r["forbidden_models_found"][:5])
        if not r["build_ok"]:
            print("  BUILD_ERR:", r.get("build_err", "")[:400])

    out = CORPUS_ROOT / "workflow/audit_report.json"
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Audit report written:", out, "| ALL_PASS =", all_pass)
    sys.exit(0 if all_pass else 1)


if __name__ == "__main__":
    main()
