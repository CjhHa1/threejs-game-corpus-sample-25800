---
name: threejs-game-architect
description: Turn a brief natural-language game prompt into a complete, modular, playable 3D Web game (Vite + TypeScript + Three.js) with progressive depth and clean cross-session handoff.
---

# Three.js 3D Web Game Architect Skill

Use this skill whenever building a complete, playable 3D browser game from a short user request.

## 1. Planning & Scope Discipline (First Step)
Before writing source code, author a concise `PRD.md` inside the game workspace covering:
- **Core Fantasy & Loop**: What the player does every 5 seconds, every 30 seconds, and to win or lose.
- **Controls & Feel**: Exact keyboard/mouse bindings, camera rig behavior, and immediate feedback on every input (motion, audio, HUD, particles).
- **Stage Progression & Depth**: At least 3 escalating phases or evolving hazards (not a static single-mechanic clicker or endless reskin). Examples: weather/visibility shifts, new enemy/obstacle behaviors, resource pressure, terrain/route escalation, or unlockable tactical abilities.
- **Win / Lose / Restart Loop**: Crisp title overlay (`Play`), active HUD, pause (`Esc`), victory screen with run summary stats, defeat screen, and zero-reload instant restart.

## 2. Clean Engineering Architecture
Scaffold a standalone Vite + TypeScript + Three.js project (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/`) with zero external private dependencies or remote CDN assets:
- `src/main.ts` — bootstrap, canvas sizing, input binding, animation loop with clamped delta time (`dt = Math.min(rawDt, 0.05)`).
- `src/types.ts` — shared game state, entity interfaces, config constants.
- `src/world/` — procedural terrain/environment, landmarks, sky/weather/lighting, collision geometry.
- `src/entities/` — player actor/vehicle/vessel controller, AI agents/opponents/patrols, interactive objectives.
- `src/systems/` — physics/movement tuning, objective & phase escalation manager, camera rig (smooth follow/orbit/shake), particle effects.
- `src/audio/` — Web Audio API procedural sound synthesizer (ambient bed, movement/engine/sail loop, interaction/hit/alert/victory cues, mute toggle `M`).
- `src/ui/` — clean HUD overlay, interactive map/radar if applicable, title/pause/victory/defeat panels, on-screen controls legend.

## 3. Non-Negotiable Quality Bar
- **Zero external URLs / CDNs**: Everything (textures, shaders, geometries, audio) must be generated locally in code so the game runs 100% offline after `npm install`.
- **Responsive Viewport**: Must render cleanly at `1280x720` and `1440x900` without overflowing HUD panels or clipped text.
- **Deterministic Build**: `npx tsc --noEmit && npm run build` must succeed with 0 errors and 0 fatal warnings.
- **Readable Code & Documentation**: Maintain `README.md` with clear install/run commands (`npm install`, `npm run dev`, `npm run build`, `npm run preview`) and gameplay guide.

## 4. Cross-Session Handoff Protocol
At the end of every session, write or update `HANDOFF.md` in the workspace root so the next session can seamlessly continue without manual restatement:
1. Completed modules & verified features.
2. Current build & browser playtest status (with screenshot file paths and observed visual/gameplay findings).
3. Concrete prioritized polish targets for the next session (visual atmosphere, game feel, late-stage challenge, UI clarity).
