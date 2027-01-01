import * as T from "three";
import { scene } from "./world";
// A bounded strip of world-space rear contact patches, shared by every street car.
const count = 1800,
  geo = new T.BufferGeometry();
const points = new T.BufferAttribute(new Float32Array(count * 12), 3).setUsage(
  T.DynamicDrawUsage,
);
const colors = new T.BufferAttribute(new Float32Array(count * 16), 4).setUsage(
  T.DynamicDrawUsage,
);
geo.setAttribute("position", points);
geo.setAttribute("color", colors);
const indices: number[] = [];
for (let i = 0; i < count * 4; i += 4)
  indices.push(i, i + 1, i + 2, i + 1, i + 2, i + 3);
geo.setIndex(indices);
geo.setDrawRange(0, 0);
const mesh = new T.Mesh(
  geo,
  new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
  }),
);
mesh.frustumCulled = false;
scene.add(mesh);
let cursor = 0,
  total = 0;
const last = [new T.Vector3(), new T.Vector3()];
let connected = false;
export let slip = 0;
export function grip() {
  slip = 0;
  connected = false;
}
export function slide(
  dt: number,
  steer: number,
  speed: number,
  asphalt: boolean,
) {
  if (!asphalt || speed < 6) {
    grip();
    return 0;
  }
  const strength = T.MathUtils.smoothstep(speed, 7, 23) * steer;
  slip = T.MathUtils.damp(slip, strength, strength === 0 ? 9 : 6, dt);
  return slip * 0.31;
}
export function printTracks(p: T.Vector3, yaw: number, wheels: T.Object3D[]) {
  const strength = Math.abs(slip);
  if (strength < 0.12) {
    connected = false;
    return;
  }
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  if (connected && Math.hypot(last[0].x - p.x, last[0].z - p.z) > 6)
    connected = false;
  for (let k = 0; k < (wheels.length===2?1:2); k++) {
    const wheel = wheels[k * 2].position;
    const x = p.x + c * wheel.x + s * wheel.z,
      z = p.z - s * wheel.x + c * wheel.z;
    const old = last[k];
    if (connected) {
      const length = Math.hypot(x - old.x, z - old.z);
      if (length < 0.16) continue;
      const dx = (0.16 * (z - old.z)) / length,
        dz = (0.16 * (old.x - x)) / length;
      const j = cursor * 4;
      for (let m = 0; m < 4; m++) {
        const side = m % 2 ? 1 : -1;
        points.setXYZ(
          j + m,
          (m < 2 ? old.x : x) + side * dx,
          0.048,
          (m < 2 ? old.z : z) + side * dz,
        );
        colors.setXYZW(j + m, 0.009, 0.009, 0.012, 0.12 + strength * 0.65);
      }
      cursor = (cursor + 1) % count;
      total = Math.min(total + 1, count);
      geo.setDrawRange(0, total * 6);
      points.needsUpdate = colors.needsUpdate = true;
    }
    old.set(x, 0, z);
  }
  connected = true;
}

// Clear only the short strips reached by the rotary brushes.
export function sweep(x: number, z: number) {
  let removed = 0;
  for (let j = 0; j < total * 4; j += 4) {
    if (!colors.getW(j)) continue;
    const dx = points.getX(j) - x,
      dz = points.getZ(j) - z;
    if (dx * dx + dz * dz > 10.24) continue;
    for (let k = 0; k < 4; k++) colors.setW(j + k, 0);
    removed++;
  }
  if (removed) colors.needsUpdate = true;
  return removed;
}
