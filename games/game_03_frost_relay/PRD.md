# PRD — FROST RELAY（冰霜中继）

**Genre**: 3D stealth-tactics web game · Vite + TypeScript + Three.js · 100% offline / procedural

## Fantasy
A frozen industrial port at night. You are an infiltrator who must slip through a
snowbound container yard, blind the security network, kill three signal relay
towers, and escape by boat from the far pier before the patrol drones run you down.

## Core Loop
- **Every 5 s**: move between container cover, watch patrol cones and sweeping
  searchlights, manage your exposure (detection meter).
- **Every 30 s**: plan a route to the next relay tower, time an EMP pulse to
  cross a lit kill-zone, hold **E** at the tower console to power it down.
- **Win**: shut down all 3 relay towers, then reach the escape boat at the dock.
- **Lose**: a hunting drone touches you (captured), or the alarm fully locks on
  while you are exposed.

## Controls & Feel
| Input | Action | Feedback |
|---|---|---|
| W A S D | Move (camera-relative) | Footstep audio cadence, snow crunch, camera sway |
| Shift | Sprint | FOV kick, louder steps, detection fills faster |
| C | Crouch toggle | Lower stance, smaller detection signature |
| Mouse drag / Q E | Orbit camera | Smooth damped orbit |
| Wheel | Zoom | — |
| E (hold) | Hack relay console | Progress ring, rising synth tone, power-down blast |
| Space | EMP pulse | Shockwave ring, bass drop, all machines in radius go dark for ~6 s |
| Esc | Pause / resume | Dim overlay, loop frozen |
| M | Mute | HUD speaker icon |
| R | Restart (on end screens) | Zero-reload reset |

## Detection Model
- Patrol drones fly waypoint loops with a visible amber vision cone; searchlight
  masts sweep white beams along fixed arcs.
- Exposure grows when inside a cone/beam with line-of-sight (containers block it),
  scaled by distance, stance (crouch ≈ 0.45×) and speed (sprint ≈ 1.6×).
- Meter > 60 % → drones investigate (SUSPICIOUS). 100 % → HUNT: all active
  drones converge on your position; break line-of-sight to cool the meter.
- A drone within capture range during HUNT = defeat.

## Phase Escalation (progressive depth)
| Phase | Trigger | Change |
|---|---|---|
| 0 — Infiltration | start | 2 drones, 2 searchlights, light snow |
| 1 — First Blood | 1 tower down | +1 drone, searchlights sweep 1.5× faster, snow thickens, +1 EMP charge |
| 2 — Lockdown | 2 towers down | +1 faster drone, drones patrol 1.3× faster, blizzard, shorter EMP window |
| 3 — Extraction | 3 towers down | dock beacon turns green, all surviving drones converge on the pier; reach the boat |

## EMP
Radial pulse (≈ 13 m). Disables drones (drop + spark, 6 s) and searchlights
(6 s). Limited charges (start 2, +1 per tower), 12 s cooldown between pulses.

## Screens
Title (live orbiting 3D scene + objective + bindings + START) → HUD (objective,
tower count, detection eye, EMP charges, radar minimap) → Pause (Esc) →
Victory (run stats: time, towers, EMPs used, times spotted) / Defeat (captured) →
instant restart (R).

## Tech Non-negotiables
- No external URLs/CDNs: all textures via `CanvasTexture`, all meshes procedural,
  all audio synthesized with Web Audio.
- `dt = Math.min(rawDt, 0.05)` clamped loop; clean at 1280×720 and 1440×900.
- `npx tsc --noEmit && npm run build` = 0 errors; `scripts/playtest.mjs` headless
  Chromium playtest saves `qa_screenshots/*.png` + `report.json`, asserts 0
  runtime errors and real pixel change under simulated input.
