import * as THREE from 'three';
import { softDotTexture } from '../world/textures';

// ---------------------------------------------------------------------------
// Lightweight FX: expanding EMP shockwave rings + spark burst particle pool.
// ---------------------------------------------------------------------------

interface Ring { mesh: THREE.Mesh; t: number; dur: number; maxR: number; }

export class FXPool {
  private scene: THREE.Scene;
  private rings: Ring[] = [];
  private sparkPoints: THREE.Points;
  private sparkData: Array<{ pos: THREE.Vector3; vel: THREE.Vector3; life: number }> = [];
  private readonly maxSparks = 400;
  private sparkGeo: THREE.BufferGeometry;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.maxSparks * 3), 3));
    this.sparkPoints = new THREE.Points(this.sparkGeo, new THREE.PointsMaterial({
      color: 0x9fd8ff, size: 0.28, map: softDotTexture(),
      transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.sparkPoints.frustumCulled = false;
    scene.add(this.sparkPoints);
    for (let i = 0; i < this.maxSparks; i++) {
      this.sparkData.push({ pos: new THREE.Vector3(0, -100, 0), vel: new THREE.Vector3(), life: 0 });
    }
  }

  /** Expanding flat ring used by the EMP pulse. */
  shockwave(center: THREE.Vector3, maxRadius: number, color = 0x66ddff) {
    const geo = new THREE.RingGeometry(0.9, 1, 48);
    const mat = new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: 0.9, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(center.x, 0.25, center.z);
    this.scene.add(mesh);
    this.rings.push({ mesh, t: 0, dur: 0.85, maxR: maxRadius });
    this.burst(center, 60, 0x9fd8ff, 9);
  }

  burst(center: THREE.Vector3, count: number, _color = 0x9fd8ff, speed = 6) {
    let spawned = 0;
    for (const s of this.sparkData) {
      if (s.life > 0) continue;
      s.pos.copy(center);
      s.vel.set((Math.random() - 0.5), Math.random() * 0.9 + 0.2, (Math.random() - 0.5))
        .normalize().multiplyScalar(speed * (0.4 + Math.random() * 0.8));
      s.life = 0.5 + Math.random() * 0.7;
      if (++spawned >= count) break;
    }
  }

  update(dt: number) {
    // rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.t += dt;
      const k = r.t / r.dur;
      if (k >= 1) {
        this.scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        (r.mesh.material as THREE.Material).dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const radius = 1 + (r.maxR - 1) * (1 - Math.pow(1 - k, 2.2));
      r.mesh.scale.setScalar(radius);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k);
    }
    // sparks
    const attr = this.sparkGeo.attributes.position as THREE.BufferAttribute;
    this.sparkData.forEach((s, i) => {
      if (s.life > 0) {
        s.life -= dt;
        s.vel.y -= 14 * dt;
        s.pos.addScaledVector(s.vel, dt);
        if (s.pos.y < 0.05) { s.pos.y = 0.05; s.vel.y *= -0.35; s.vel.x *= 0.7; s.vel.z *= 0.7; }
      }
      attr.setXYZ(i, s.pos.x, s.life > 0 ? s.pos.y : -100, s.pos.z);
    });
    attr.needsUpdate = true;
  }
}
