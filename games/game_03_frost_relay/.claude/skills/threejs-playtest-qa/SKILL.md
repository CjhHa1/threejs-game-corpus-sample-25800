---
name: threejs-playtest-qa
description: Automatically build, launch, playtest, and visually inspect Three.js Web games using headless Chromium / Playwright to catch runtime errors, black screens, HUD issues, and broken controls.
---

# Three.js Playtest & Visual QA Skill

Run this verification loop before closing any implementation or polish session. Budget your turns so you always finish the build, playtest, screenshot review, workspace cleanup, and `HANDOFF.md` update before exiting.

## 1. Static & Production Build Gate
Run:
```bash
npx tsc --noEmit && npm run build
```
Fix all TypeScript and bundler errors. Ensure `dist/index.html` and hashed assets build cleanly with relative or root-safe paths (`base: './'`).

## 2. Automated Browser Playtest Script (`scripts/playtest.mjs`)
Write a clean, self-contained Node script (using relative paths derived from `import.meta.url` — **never** hardcode absolute machine paths like `/Users/...`) that:
1. Serves `dist/` locally on an ephemeral port (`127.0.0.1:0`).
2. Opens the page at `1280x720` with WebGL enabled (`--use-gl=angle --use-angle=swiftshader --enable-webgl --ignore-gpu-blocklist`). In restricted/offline environments, reuse an already-cached Chromium binary under standard Playwright cache directories (`~/Library/Caches/ms-playwright` or `~/.cache/ms-playwright`) via `executablePath` when Playwright's default binary is absent.
3. Captures **every** `console.error` and `pageerror` — assert **0 runtime errors**.
4. Verifies UI & gameplay end-to-end and captures screenshots into `qa_screenshots/`:
   - `01_title.png`: Live 3D title screen before clicking Start — assert gameplay HUD is hidden and hero framing is unobstructed.
   - `02_gameplay_start.png`: Immediately after clicking Start — assert hero subject, environment landmarks/threats, and active HUD are clearly visible with no overlapping elements.
   - `03_after_input.png`: After sustained real keyboard/mouse gameplay inputs (2–3s) — assert canvas pixels changed significantly (`diffRatio > 0.02`) and simulation state progressed.
   - Feature & escalation screenshots (e.g., sea chart / drift combo + nitro / weather escalation / EMP + hacking / pause / end state) — assert core mechanics (such as positive banked drift combo score, objective progression, pause overlay) deterministically pass.
5. Outputs a structured `qa_screenshots/report.json` with relative screenshot paths, runtime error count, FPS/tick info, and all assertion results, exiting `0` only when all checks pass.

## 3. Visual Self-Inspection, Cleanup & Handoff
Inspect the captured PNG screenshots carefully:
- Reject crushed-black/blank renders, clipped or overlapping HUD text, gameplay HUD leaking onto the title screen, cameras clipping into the player or losing the vehicle, blocky square rain particles, or primitive-only hero silhouettes.
- Remove any temporary scratch/probe scripts (e.g. `*.tmp.mjs`) before finishing so the repository contains only clean project files and zero personal machine paths.
- After fixing any issues, re-run `npx tsc --noEmit && npm run build && npm run playtest` and update `HANDOFF.md` with verified results.
