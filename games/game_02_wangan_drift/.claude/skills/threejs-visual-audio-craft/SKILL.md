---
name: threejs-visual-audio-craft
description: Craft high-bar stylized 3D visuals, detailed multi-part procedural modeling, procedural PBR textures, atmospheric lighting, responsive camera/input juice, and Web Audio soundscapes in Three.js without external asset packs.
---

# Three.js Visual & Audio Craft Skill

Apply this skill to elevate a playable prototype into a visually striking, tactile 3D game comparable to top web 3D showcase pieces.

## 1. Detailed Procedural 3D Modeling (No Primitive-Only Slabs)
Build hero subjects, enemies, vehicles, and landmarks with rich multi-part silhouettes using `ExtrudeGeometry` (with bevels), `LatheGeometry`, `TubeGeometry`, subdivided curved meshes, and articulated sub-parts inside structured `THREE.Group` hierarchies:
- **Vessels & Maritime Props**: Curved hull ribs/keel + bowsprit, planked deck with gunwale rails, helm wheel, glowing cabin portholes & stern lantern, rigging shrouds/stays (`TubeGeometry`/`CylinderGeometry`), and **subdivided curved billowing sails** (real vertex curvature bulging with wind & scaling smoothly with sail amount so the sail stays volumetric from rear follow angles rather than vanishing edge-on). Landmarks such as lighthouses should feature terraced stone bases, tapered masonry towers, gallery railings, glass lantern rooms with visible rotating optics, and rocky shore shelves.
- **Vehicles & Track Architecture**: Layered sports-car chassis with sloped cabin/windshield glass, flared wheel arches, spoked rims with glowing brake calipers, rear diffuser, dual exhaust pipes, multi-element spoiler, distinct headlight lenses + taillight light-bars + underglow. Tracks and mountain/highway worlds need bridge piers, steel tunnel ribs, overhead gantries/neon signs, crisp dashed lane markings, reflective wet-asphalt sheen, and layered city skylines + terraced mountain silhouettes.
- **Characters, Drones & Tactical Landmarks**: Articulated agents with separate torso/coat, hood/helmet, glowing visor/goggles, shoulder pads, tactical backpack with radio antenna & status LED, belt gear, and animated limb stride/crouch poses. Drones should have multi-rotor arms, ducted/spinning blades, armored core, glowing sensor eye, navigation strobes, and readable volumetric vision cones. Industrial harbors should combine corrugated containers with corner castings & snow drifts, gantry cranes, light towers, truss relay towers with dish arrays & console screens, and moored extraction craft.
- **Weather & Particles**: Render rain with **elongated slanted streaks** (`LineSegments` or stretched oriented quads — never square `Points` sprites). Use soft radial alpha canvas textures for snow, sea spray, tire smoke, sparks, and EMP shockwaves.

## 2. Procedural Canvas PBR Textures & Night Readability
- Generate reusable `THREE.CanvasTexture` maps (albedo + bump/roughness) in `src/world/textures.ts` for wood planks, weathered corrugated metal, stitched sailcloth, wet asphalt with road markings, snow-dusted concrete, stone masonry, and ocean normal ripples.
- **Never Ship Crushed-Black Night Scenes**:
  - Use `THREE.ACESFilmicToneMapping` (`exposure` `1.05`–`1.35`) and `SRGBColorSpace`.
  - Layer hemisphere ambient fill + shadow-casting directional moon/key light (`PCFSoftShadowMap`) + a subtle rim/fill light on the hero subject + emissive local point/spot lights (headlights, lanterns, street lamps, searchlight cones, beacon shafts).
  - Use atmospheric fog (`THREE.FogExp2`) and a custom gradient/star/storm sky dome so foreground, midground, and background separate cleanly while the player, road/water surface, and threats remain immediately legible in every weather phase.
  - **Skyline & Mountain Silhouette Polarity**: Distant mountain ridges must remain **darker** than the horizon glow behind them and stay at moderate elevation angles — never build tall pale-gray ridge rings against a pitch-black star sky (which reads as inverted black teeth hanging from the top of the frame).
  - **Headless / WebGL Performance Budget**: Batch repetitive props (guardrail posts, street lamps, trees, rocks, city buildings) with `THREE.InstancedMesh` or merged geometry and keep active particles modest so even software WebGL stays responsive during automated playtests.

## 3. Camera Craft, Framing & Tactile Feedback
- **Title Framing**: Title screen overlays a live animated 3D hero scene (slow orbiting camera) with the hero subject clearly lit and framed — **never** obscured by sails, poles, or walls, and **always hide all gameplay HUD panels** while on the title screen.
- **Follow Camera Discipline**: Smooth critically-damped follow camera with speed-based FOV kick, turning lead, and brief impact micro-shake.
  - During extreme maneuvers (e.g., high-angle drifting), blend look-at and camera offset smoothly toward the vehicle's actual position and travel direction so the car **never** leaves the viewport.
  - When shrinking camera distance for obstacle avoidance (containers/walls), enforce a **minimum safe distance (`>= 2.5m`) plus upward/lateral offset** so the camera never clips inside the character's head/backpack or blocks the view during interactions/hacking.
- **Action Feedback & Spatial Affordances**: Every meaningful player action (steering, drifting, sail trim, EMP pulse, lighting/hacking a landmark, taking damage) triggers simultaneous visual + audio + HUD confirmation. Use glowing landmark beams, directional compass/radar cues, volumetric cones, and ground warning rings.

## 4. Procedural Web Audio Soundscape
Build a lazy-initialized (unlocked on first user gesture) `SoundEngine` using `AudioContext`:
- Continuous modulated ambient layer (storm wind/waves, engine RPM pitch sweep, snowy harbor wind).
- Distinct short synthesized SFX for interact/activate, boost/drift screech, EMP discharge, alarm ping, collision thud, objective complete chord, victory fanfare, defeat sting.
- Always expose a clean mute toggle (`M` key + HUD button).

## 5. HUD & UI Polish
- Minimal, crisp dark translucent HUD cards with high contrast typography; never block the center 60% of the viewport and never let bottom legends/bars overlap each other at `1280x720` or narrower widths.
- Show objective progress, phase/escalation announcements (toast banner when weather worsens, alert rises, or new lap hazards activate), and clean end-of-run summary metrics.
