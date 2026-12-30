import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { AABB } from '../types';

// ---------------------------------------------------------------------------
// Shared modeling helpers:
//  - GeoBatch: accumulates hundreds of struts/plates/fittings and merges them
//    into one mesh per material (keeps lattice towers & cranes detailed yet cheap).
//  - Volumetric beam ShaderMaterial: soft silhouette falloff + axial attenuation
//    + drifting dust bands, apex at origin opening along local +Z.
// ---------------------------------------------------------------------------

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
const UP = new THREE.Vector3(0, 1, 0);

interface Bucket {
  mat: THREE.Material;
  geos: THREE.BufferGeometry[];
  cast: boolean;
  receive: boolean;
}

export class GeoBatch {
  private buckets = new Map<string, Bucket>();

  add(key: string, mat: THREE.Material, geo: THREE.BufferGeometry, m?: THREE.Matrix4, cast = true, receive = true) {
    let b = this.buckets.get(key);
    if (!b) {
      b = { mat, geos: [], cast, receive };
      this.buckets.set(key, b);
    }
    const g = geo.index ? geo.clone() : geo.clone();
    // keep only position/normal/uv so mergeGeometries never mismatches attributes
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
    }
    if (m) g.applyMatrix4(m);
    b.geos.push(g);
  }

  box(key: string, mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, cast = true) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
      new THREE.Vector3(w, h, d),
    );
    this.add(key, mat, UNIT_BOX, m, cast, true);
  }

  /** Strut (box or cylinder) stretched between two points. */
  strut(key: string, mat: THREE.Material, a: THREE.Vector3, b: THREE.Vector3, thickness: number, round = false, cast = true) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 1e-4) return;
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
    const s = round ? new THREE.Vector3(thickness, len, thickness) : new THREE.Vector3(thickness, len, thickness);
    const m = new THREE.Matrix4().compose(mid, q, s);
    this.add(key, mat, round ? UNIT_CYL : UNIT_BOX, m, cast, true);
  }

  build(parent: THREE.Object3D, mergeKeyPrefix = ''): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    let i = 0;
    for (const [, b] of this.buckets) {
      const merged = mergeGeometries(b.geos, false);
      b.geos.forEach((g) => g.dispose());
      if (!merged) continue;
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, b.mat);
      mesh.castShadow = b.cast;
      mesh.receiveShadow = b.receive;
      mesh.name = `${mergeKeyPrefix}${i++}`;
      parent.add(mesh);
      out.push(mesh);
    }
    this.buckets.clear();
    return out;
  }
}

/** Convenience: transform for placing an object at pos rotated by euler. */
export function matAt(x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );
}

// ---------------------------------------------------------------------------
// Volumetric light cone — geometry apex at origin, opens along +Z of length L.
// Attach to a group whose +Z axis IS the optical axis (no mismatched tilts!).
// ---------------------------------------------------------------------------

export function makeBeamGeometry(length: number, halfAngle: number, radialSegs = 28): THREE.BufferGeometry {
  const r = Math.tan(halfAngle) * length;
  const geo = new THREE.ConeGeometry(r, length, radialSegs, 12, true);
  geo.translate(0, -length / 2, 0);
  geo.rotateX(-Math.PI / 2); // now apex at (0,0,0), base circle at z = +length
  return geo;
}

export function makeBeamMaterial(color: THREE.ColorRepresentation, opacity: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uBoost: { value: 1.35 },
      uLength: { value: 20 },
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vLocal = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uBoost;
      uniform float uLength;
      uniform float uTime;
      varying vec3 vLocal;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        float t = clamp(vLocal.z / max(uLength, 0.001), 0.0, 1.0);
        float axial = pow(1.0 - t, 1.35) * smoothstep(0.0, 0.05, t);
        // feather silhouette edges so there is no hard triangle outline
        float facing = abs(dot(normalize(vNormalV), normalize(vViewDir)));
        float core = pow(facing, 1.35);
        float dust = 0.88 + 0.12 * sin(t * 26.0 - uTime * 2.4);
        float a = uOpacity * axial * (0.38 + 0.62 * core) * dust;
        gl_FragColor = vec4(uColor * uBoost, a);
      }
    `,
  });
}

export function makeBeamMesh(length: number, halfAngle: number, color: THREE.ColorRepresentation, opacity: number, radialSegs = 28): { mesh: THREE.Mesh; mat: THREE.ShaderMaterial } {
  const mat = makeBeamMaterial(color, opacity);
  mat.uniforms.uLength.value = length;
  const mesh = new THREE.Mesh(makeBeamGeometry(length, halfAngle, radialSegs), mat);
  return { mesh, mat };
}

/**
 * Distance along a downward light ray until it hits the snow plane or the roof/
 * wall of a container AABB. Used so light pools & cone tips sit on real surfaces.
 */
export function beamHitDistance(origin: THREE.Vector3, dir: THREE.Vector3, maxDist: number, colliders?: AABB[]): number {
  let best = maxDist;
  if (dir.y < -1e-4) best = Math.min(best, (0.06 - origin.y) / dir.y);
  if (colliders) {
    for (const c of colliders) {
      if (c.height < 1.5) continue;
      // slab test with entry point required to land on or below the box top
      let tmin = 0, tmax = best;
      let ok = true;
      const mins = [c.minX, -10, c.minZ], maxs = [c.maxX, c.height + 0.02, c.maxZ];
      const o = [origin.x, origin.y, origin.z], d = [dir.x, dir.y, dir.z];
      for (let i = 0; i < 3; i++) {
        if (Math.abs(d[i]) < 1e-7) {
          if (o[i] < mins[i] || o[i] > maxs[i]) { ok = false; break; }
        } else {
          let t1 = (mins[i] - o[i]) / d[i], t2 = (maxs[i] - o[i]) / d[i];
          if (t1 > t2) [t1, t2] = [t2, t1];
          tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
          if (tmin > tmax) { ok = false; break; }
        }
      }
      if (ok && tmin > 0.2 && tmin < best) {
        const hy = origin.y + dir.y * tmin;
        if (hy <= c.height + 0.1) best = tmin;
      }
    }
  }
  return Math.max(1, best);
}


/**
 * Merges direct-child Mesh instances of `root` into one mesh per material
 * (skipping Group/Sprite/InstancedMesh children and any mesh with userData.dynamic).
 * Keeps articulated hierarchies intact while collapsing dozens of static parts.
 */
export function mergeDirectMeshes(root: THREE.Object3D) {
  const buckets = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; cast: boolean; receive: boolean; meshes: THREE.Mesh[] }>();
  for (const child of [...root.children]) {
    if (!(child as THREE.Mesh).isMesh) continue;
    const m = child as THREE.Mesh;
    if (m.userData.dynamic || Array.isArray(m.material)) continue;
    m.updateMatrix();
    let b = buckets.get(m.material);
    if (!b) { b = { geos: [], cast: m.castShadow, receive: m.receiveShadow, meshes: [] }; buckets.set(m.material, b); }
    const ng = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const name of Object.keys(ng.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') ng.deleteAttribute(name);
    }
    ng.applyMatrix4(m.matrix);
    b.geos.push(ng);
    b.cast = b.cast || m.castShadow;
    b.receive = b.receive || m.receiveShadow;
    b.meshes.push(m);
  }
  for (const [mat, b] of buckets) {
    if (b.geos.length < 2) { b.geos.forEach((g) => g.dispose()); continue; }
    const merged = mergeGeometries(b.geos, false);
    b.geos.forEach((g) => g.dispose());
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, mat);
    mesh.castShadow = b.cast;
    mesh.receiveShadow = b.receive;
    for (const old of b.meshes) {
      root.remove(old);
      old.geometry.dispose();
    }
    root.add(mesh);
  }
}
