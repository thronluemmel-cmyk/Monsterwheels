import * as T from "three";
import { scene, ground, pi } from "./world";
import { trackTruck } from "./models";
const trucks = [0, 1, 2].map(trackTruck);
const turn = 26 * pi,
  lap = 128 + 2 * turn;
function route(distance: number) {
  let d = distance % lap;
  if (d < 64) return [0, 48 + d, 0];
  d -= 64;
  if (d < turn)
    return [-26 + 26 * Math.cos(d / 26), 112 + 26 * Math.sin(d / 26), -d / 26];
  d -= turn;
  if (d < 64) return [-52, 112 - d, -pi];
  d -= 64;
  return [
    -26 - 26 * Math.cos(d / 26),
    48 - 26 * Math.sin(d / 26),
    -pi - d / 26,
  ];
}
let distance = 0;
export function traffic(dt: number, player: T.Vector3) {
  distance += dt * 18;
  trucks.forEach((car, i) => {
    let [x, z, yaw] = route(distance + (lap * i) / 3 + 9);
    // Give the player room to cross without stopping the demonstration lap.
    const dx = player.x - x,
      dz = player.z - z;
    const across = dx * Math.cos(yaw) - dz * Math.sin(yaw);
    const along = dx * Math.sin(yaw) + dz * Math.cos(yaw);
    const avoid =
      Math.max(0, 1 - Math.abs(along) / 16) *
      Math.max(0, 1 - Math.abs(across) / 5.5);
    const offset = player.y < 10 ? (across > 0 ? -1 : 1) * 5.5 * avoid : 0;
    x += Math.cos(yaw) * offset;
    z -= Math.sin(yaw) * offset;
    const flight =
      yaw === 0 && z > 67
        ? Math.max(0, 3.6 + 0.27 * (z - 67) - 0.034 * (z - 67) ** 2)
        : 0;
    const height = Math.max(ground(x, z), flight);
    car.root.position.set(x, height, z);

    const slope =
      flight > 0
        ? 0.27 - 0.068 * (z - 67)
        : (ground(x, z + 1) - ground(x, z - 1)) * 0.5 * Math.cos(yaw);
    car.root.rotation.set(
      -Math.atan(slope),
      yaw,
      x === 0 || x === -52 ? 0 : 0.1,
      "YXZ",
    );
    for (const w of car.wheels) w.rotation.x += (dt * 18) / car.r;
  });
}
// Short, fading ribbons with additive halos, sampled by time rather than frame count.
const samples = 48;
const strips = [0xff44aa, 0xffce36, 0x33ffff, 0xa57aff].map((c, i) => {
  const geo = new T.PlaneGeometry(1, 1, 1, samples - 1);
  const rgb = new Float32Array(samples * 6);
  for (let j = 0; j < samples * 2; j++)
    new T.Color(c)
      .multiplyScalar((1 - Math.floor(j / 2) / samples) ** 1.4)
      .toArray(rgb, 3 * j);
  geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
  const strip = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  strip.visible = false;
  strip.frustumCulled = false;
  scene.add(strip);
  return strip;
});
let timer = 0,
  filled = 0;
export function trail(dt: number, p?: T.Vector3, angle = 0) {
  if (!p) {
    filled = timer = 0;
    for (const m of strips) m.visible = false;
    return;
  }
  timer += dt;
  if (timer < 0.022) return;
  timer %= 0.022;
  filled = Math.min(samples, filled + 1);
  strips.forEach((m, i) => {
    const attr = m.geometry.attributes.position;
    const data = attr.array as Float32Array;
    data.copyWithin(6, 0, data.length - 6);
    for (let j = 0; j < 2; j++) {
      const offset = (i - 1.5) * 0.117 + (j - 0.5) * 0.15;
      attr.setXYZ(
        j,
        p.x - 1.33 * Math.sin(angle) + offset * Math.cos(angle),
        p.y + 1.23 + offset * 0.38,
        p.z - 1.33 * Math.cos(angle) - offset * Math.sin(angle),
      );
    }
    attr.needsUpdate = true;
    m.geometry.setDrawRange(0, (filled - 1) * 6);
    m.visible = true;
  });
}
