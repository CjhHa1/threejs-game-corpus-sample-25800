#!/usr/bin/env bash
set -euo pipefail

# Run one isolated Claude Code session backed by a non-closed CN model (Kimi K3)
# routed through capture/http_trace_proxy.py for verbatim HTTP/SSE capture & sanitization.
#
# Usage:
#   run_claude_session.sh <game_id> <session_id> <model_name> <prompt_file> [max_turns]

GAME_ID="${1:?game_id required}"
SESSION_ID="${2:?session_id required}"
MODEL_NAME="${3:-kimi-k3}"
PROMPT_FILE="${4:?prompt_file required}"
MAX_TURNS="${5:-60}"

CORPUS_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GAME_DIR="${CORPUS_ROOT}/games/${GAME_ID}"
RAW_DIR="${CORPUS_ROOT}/private_raw_traces/${GAME_ID}"
SAN_DIR="${GAME_DIR}/traces"
MODEL_ENV="${MODEL_ENV:-./model.env}"

mkdir -p "${GAME_DIR}" "${RAW_DIR}" "${SAN_DIR}"

if [[ ! -f "${MODEL_ENV}" ]]; then
  echo "ERROR: ${MODEL_ENV} not found" >&2
  exit 1
fi

API_KEY="$(tr -d '\r\n ' < "${MODEL_ENV}")"
CACHE_TASK_ID="$(python3 -c "import hashlib,sys; print(hashlib.md5((sys.argv[1]+':'+sys.argv[2]).encode()).hexdigest())" "${GAME_ID}" "${API_KEY}")"
AUTH_VALUE="${API_KEY}?provider=moonshot&timeout=600&cache_task_id=${CACHE_TASK_ID}"

PROXY_PORT="$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()')"

PROXY_LOG="${RAW_DIR}/${SESSION_ID}_proxy.log"
CLAUDE_OUT="${SAN_DIR}/${SESSION_ID}_cli_output.json"
META_FILE="${SAN_DIR}/${SESSION_ID}_session_meta.json"

PROMPT_TEXT="$(cat "${PROMPT_FILE}")"
START_ISO="$(date -u +%Y-%m-%dT%H:%M:%SZ)"

PROXY_PID=""
cleanup() {
  if [[ -n "${PROXY_PID}" ]] && kill -0 "${PROXY_PID}" 2>/dev/null; then
    kill "${PROXY_PID}" 2>/dev/null || true
    wait "${PROXY_PID}" 2>/dev/null || true
  fi
}
trap cleanup EXIT

python3 -u "${CORPUS_ROOT}/capture/http_trace_proxy.py" \
  --port "${PROXY_PORT}" \
  --upstream "${UPSTREAM_BASE_URL:?Set UPSTREAM_BASE_URL to your non-closed model gateway}" \
  --raw-dir "${RAW_DIR}" \
  --sanitized-dir "${SAN_DIR}" \
  --game-id "${GAME_ID}" \
  --session-id "${SESSION_ID}" \
  --workspace "${GAME_DIR}" \
  --model-env "${MODEL_ENV}" \
  > "${PROXY_LOG}" 2>&1 &
PROXY_PID=$!

python3 - "${PROXY_PORT}" << 'PY'
import socket, sys, time
port = int(sys.argv[1])
for _ in range(50):
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=0.2):
            sys.exit(0)
    except OSError:
        time.sleep(0.1)
print("http_trace_proxy failed to start", file=sys.stderr)
sys.exit(1)
PY

echo "[run_claude_session] game=${GAME_ID} session=${SESSION_ID} model=${MODEL_NAME} proxy_port=${PROXY_PORT}"

set +e
(
  cd "${GAME_DIR}"
  env \
    -u ALL_PROXY -u all_proxy -u HTTPS_PROXY -u https_proxy -u HTTP_PROXY -u http_proxy \
    NO_PROXY="localhost,127.0.0.1" \
    no_proxy="localhost,127.0.0.1" \
    ANTHROPIC_BASE_URL="http://127.0.0.1:${PROXY_PORT}/anthropic" \
    ANTHROPIC_API_KEY="${AUTH_VALUE}" \
    ANTHROPIC_AUTH_TOKEN="${AUTH_VALUE}" \
    ANTHROPIC_MODEL="${MODEL_NAME}" \
    ANTHROPIC_DEFAULT_OPUS_MODEL="${MODEL_NAME}" \
    ANTHROPIC_DEFAULT_SONNET_MODEL="${MODEL_NAME}" \
    ANTHROPIC_DEFAULT_HAIKU_MODEL="kimi-k3.2-flash" \
    ANTHROPIC_SMALL_FAST_MODEL="kimi-k3.2-flash" \
    CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 \
    DISABLE_TELEMETRY=1 \
    DISABLE_ERROR_REPORTING=1 \
    ${CLAUDE_BIN:-claude} \
      -p "${PROMPT_TEXT}" \
      --model "${MODEL_NAME}" \
      --setting-sources project \
      --dangerously-skip-permissions \
      --max-turns "${MAX_TURNS}" \
      --output-format json \
      > "${CLAUDE_OUT}" 2> "${RAW_DIR}/${SESSION_ID}_claude_stderr.log"
)
EXIT_CODE=$?
set -e

END_ISO="$(date -u +%Y-%m-%dT%H:%M:%SZ)"

python3 - "${CLAUDE_OUT}" "${GAME_DIR}" "${CORPUS_ROOT}" "${META_FILE}" "${GAME_ID}" "${SESSION_ID}" "${MODEL_NAME}" "${START_ISO}" "${END_ISO}" "${EXIT_CODE}" "${PROMPT_FILE}" << 'PY'
import json, re, sys
from pathlib import Path

cli_out = Path(sys.argv[1])
game_dir = sys.argv[2]
corpus_root = sys.argv[3]
meta_file = Path(sys.argv[4])
game_id, session_id, model_name, start_iso, end_iso, exit_code, prompt_file = sys.argv[5:12]

if cli_out.exists():
    txt = cli_out.read_text(encoding="utf-8", errors="replace")
    txt = txt.replace(game_dir, "<GAME_WORKSPACE>")
    txt = txt.replace(corpus_root, "<CORPUS_ROOT>")
    txt = txt.replace(str(Path.home()), "<HOME_DIR>")
    txt = re.sub(r"[A-Za-z0-9._-]+\.internal\.example", "<UPSTREAM_MODEL_GATEWAY>", txt)
    txt = re.sub(r"\bsk-[A-Za-z0-9_-]{16,}\b", "<REDACTED_API_KEY>", txt)
    cli_out.write_text(txt, encoding="utf-8")

meta = {
    "game_id": game_id,
    "session_id": session_id,
    "execution_tool": "Claude Code 2.1.201",
    "upstream_model": model_name,
    "fast_submodel": "kimi-k3.2-flash",
    "capture_tool": "http_trace_proxy.py (transparent HTTP/SSE wire recorder)",
    "started_at_utc": start_iso,
    "ended_at_utc": end_iso,
    "exit_code": int(exit_code),
    "user_prompt": Path(prompt_file).read_text(encoding="utf-8").strip(),
}
meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
PY

echo "[run_claude_session] finished exit=${EXIT_CODE} meta=${META_FILE}"
exit "${EXIT_CODE}"
