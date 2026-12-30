# Reusable 3D Web Game Production Workspace

This workspace uses the reusable skills in `.claude/skills/`:
- `threejs-game-architect` — requirements breakdown (`PRD.md`), modular Vite + TypeScript + Three.js architecture, and cross-session `HANDOFF.md`.
- `threejs-visual-audio-craft` — stylized procedural 3D models, Canvas PBR textures, atmospheric lighting/fog/particles, tactile camera & controls, and procedural Web Audio SFX.
- `threejs-playtest-qa` — TypeScript check, Vite production build, and headless Chromium playtest + visual QA screenshots.

## General Engineering Rules
1. Start from the user's brief request: write `PRD.md` first, then build a complete, playable, visually rich 3D Web game (`Vite + TypeScript + Three.js`).
2. Keep the project 100% self-contained and offline-runnable after `npm install`: generate all textures, meshes, shaders, and audio procedurally (or use only open MIT packages from npm with provenance documented in `README.md`). Never depend on external CDN assets or private files.
3. Ensure clear progressive depth across stages/phases, immediate audiovisual feedback on player inputs, clean title/HUD/pause/victory/defeat screens, and zero runtime console errors.
4. Always verify with `npx tsc --noEmit && npm run build` and run a real headless browser playtest script (`scripts/playtest.mjs`) that saves screenshots to `qa_screenshots/` and checks pixel changes under simulated keyboard/mouse input.
5. End every session by writing/updating `HANDOFF.md` with completed features, verified test output, and prioritized polish items for the next session.
