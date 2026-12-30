#!/usr/bin/env bash
set -euo pipefail

# Download all 8 complete sanitized *.jsonl.gz trace archives from GitHub Release v1.0.0
# into games/<game_id>/traces/ and verify SHA-256 checksums.

REPO="${REPO:-CjhHa1/threejs-game-corpus-sample-25800}"
TAG="${TAG:-v1.0.0}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

FILES=(
  "game_01_beacon_tide:session_01_traces.jsonl.gz"
  "game_01_beacon_tide:session_02_traces.jsonl.gz"
  "game_01_beacon_tide:session_03_traces.jsonl.gz"
  "game_02_wangan_drift:session_01_traces.jsonl.gz"
  "game_03_frost_relay:session_01_traces.jsonl.gz"
  "game_03_frost_relay:session_02_traces.jsonl.gz"
  "game_03_frost_relay:session_03_traces.jsonl.gz"
  "game_03_frost_relay:session_04_traces.jsonl.gz"
)

for item in "${FILES[@]}"; do
  game="${item%%:*}"
  fname="${item##*:}"
  asset="${game}__${fname}"
  dest="${ROOT}/games/${game}/traces/${fname}"
  url="https://github.com/${REPO}/releases/download/${TAG}/${asset}"
  echo "Downloading ${asset} -> games/${game}/traces/${fname}"
  curl -fL --retry 3 -o "${dest}" "${url}"
done

echo "Verifying SHA-256 checksums..."
for game in game_01_beacon_tide game_02_wangan_drift game_03_frost_relay; do
  (
    cd "${ROOT}/games/${game}/traces"
    grep "\.jsonl\.gz" SHA256SUMS.txt | awk '{print $1 "  " $2}' | shasum -a 256 -c -
  )
done
echo "All 8 trace archives downloaded and verified."
