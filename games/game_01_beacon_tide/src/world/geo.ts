import * as THREE from 'three';

/** 确定性随机数（mulberry32），保证岛屿/礁石造型每次一致 */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 两点之间的圆截面杆件（桅杆、栏杆立柱、索具支杆等） */
export function beamBetween(
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
  mat: THREE.Material,
  radialSegments = 8,
  topRadius = radius,
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(topRadius, radius, len, radialSegments, 1), mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/** 沿折线/曲线生成圆管（弯曲船舷扶手、护舷木、包边绳） */
export function tubeThrough(
  points: THREE.Vector3[],
  radius: number,
  mat: THREE.Material,
  closed = false,
  tubularSegments = 32,
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal');
  return new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegments, radius, 6, closed), mat);
}

/** 细绳线（静索横绳梯、帆边绳索）——单条线节省 draw call */
export function lineSegments(points: THREE.Vector3[], color: number, opacity = 1): THREE.LineSegments {
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
  return new THREE.LineSegments(geo, mat);
}
