import { Game } from './game';

// ---------------------------------------------------------------------------
// Bootstrap: construct the game, drive the frame loop with clamped delta time,
// and expose a tiny debug hook used by the automated playtest script.
// ---------------------------------------------------------------------------

const app = document.getElementById('app')!;
const ui = document.getElementById('ui')!;

const game = new Game(app, ui);

let last = performance.now();
function frame(now: number) {
  const dt = (now - last) / 1000;
  last = now;
  game.update(dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// playtest / debug hook (no gameplay effect)
(window as unknown as { __game: Game }).__game = game;
(window as unknown as { __debug: () => unknown }).__debug = () => game.debugSnapshot();
(window as unknown as { __teleport: (x: number, z: number) => void }).__teleport =
  (x, z) => game.debugTeleport(x, z);
