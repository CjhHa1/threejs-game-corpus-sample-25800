import * as THREE from 'three';
import { bootPrintTexture } from '../world/textures';

// ---------------------------------------------------------------------------
// Footprints: a recycled pool of boot-print decals dropped on the snow with
// each player footstep (alternating left/right). Prints fade over ~18s.
// ---------------------------------------------------------------------------

const POOL = 140;
const LIFE = 18;             // seconds until fully faded

export class Footprints {
  private meshes: THREE.Mesh[] = [];
  private mats: THREE.MeshBasicMaterial[] = [];
  private life: number[] = [];
  private next = 0;
  private side = 1;

  constructor(scene: THREE.Scene) {
    const geo = new THREE.PlaneGeometry(0.3, 0.52);
    geo.rotateX(-Math.PI / 2);
    const tex = bootPrintTexture();
    for (let i = 0; i < POOL; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex, transparent: true, opacity: 0, depthWrite: false,
      });
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      m.renderOrder = 2;
      scene.add(m);
      this.meshes.push(m);
      this.mats.push(mat);
      this.life.push(0);
    }
  }

  /** Drop a print at the player's feet. Skipped off-snow (pier planks). */
  step(pos: THREE.Vector3, heading: number, heavy: boolean) {
    if (pos.y > 0.5) return;
    this.side *= -1;
    const i = this.next;
    this.next = (this.next + 1) % POOL;
    const m = this.meshes[i];
    // right vector of the travel direction; alternate feet
    const rx = Math.cos(heading);
    const rz = -Math.sin(heading);
    const off = 0.19 * this.side;
    m.position.set(
      pos.x + rx * off + (Math.random() - 0.5) * 0.04,
      0.02 + Math.random() * 0.012,
      pos.z + rz * off + (Math.random() - 0.5) * 0.04,
    );
    m.rotation.y = heading + Math.PI + (Math.random() - 0.5) * 0.14;
    m.visible = true;
    this.life[i] = LIFE;
    this.mats[i].opacity = heavy ? 0.62 : 0.42;
  }

  update(dt: number) {
    for (let i = 0; i < POOL; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) {
        this.life[i] = 0;
        this.meshes[i].visible = false;
        this.mats[i].opacity = 0;
      } else if (this.life[i] < LIFE * 0.4) {
        // fade out over the last 40% of life (keep initial strength)
        const peak = this.mats[i].opacity;
        this.mats[i].opacity = Math.min(peak, (this.life[i] / (LIFE * 0.4)) * 0.62);
      }
    }
  }

  reset() {
    for (let i = 0; i < POOL; i++) {
      this.life[i] = 0;
      this.meshes[i].visible = false;
      this.mats[i].opacity = 0;
    }
  }
}
