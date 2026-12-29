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
export function traffic(
  dt: number,
  player: T.Vector3,
  driving: boolean,
  free: (x: number, z: number, r: number) => boolean,
) {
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
    const offset =
      !driving && player.y < 10 ? (across > 0 ? -1 : 1) * 5.5 * avoid : 0;
    x += Math.cos(yaw) * offset;
    z -= Math.sin(yaw) * offset;
    const flight =
      yaw === 0 && z > 67
        ? Math.max(0, 3.6 + 0.27 * (z - 67) - 0.034 * (z - 67) ** 2)
        : 0;
    const height = Math.max(ground(x, z), flight);
    const delta = (car.root.userData.push ??= new T.Vector2());
    delta.multiplyScalar(Math.exp(-dt * 2));
    const n = new T.Vector2(player.x - x - delta.x, player.z - z - delta.y),
      len = n.length();
    if (driving && len < 4.35 && Math.abs(player.y - height) < 2) {
      n.normalize().multiplyScalar(Math.min(0.16, (4.35 - len) * 0.48));
      delta.sub(n);
      if (free(player.x + n.x, player.z + n.y, 2.4)) {
        player.x += n.x;
        player.z += n.y;
      }
    }
    car.root.position.set(x + delta.x, height, z + delta.y);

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

import { part, batch } from "./world";
import { horse } from "./models";
const actors: ((t: number, dt: number) => void)[] = [];
function actor() {
  const g = new T.Group();
  scene.add(g);
  return g;
}
for (let i = 0; i < 16; i++) {
  const jeep = i % 3 === 0,
    g = actor(),
    c = [0xcb4941, 0x456981, 0xd3c855, 0x455b36][i % 4];
  part(g, 0, 0.65, 0, 1.9, 0.76, 4, c);
  part(g, 0, 1.21, -0.19, 1.7, jeep ? 0.94 : 0.63, jeep ? 3 : 2.28, 0x283b47);
  part(g, 0, jeep ? 1.69 : 1.55, -0.19, 1.78, 0.11, jeep ? 3.1 : 2.3, c);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      part(
        g,
        side * 0.92,
        0.39,
        end * 1.3,
        0.36,
        0.78,
        0.78,
        0x191c23,
        new T.CylinderGeometry(0.5, 0.5, 1, 10).rotateZ(pi / 2),
      );
    part(g, side * 0.64, 0.77, 2, 0.48, 0.2, 0.08, 0xffedb9);
  }
  batch(g);
  actors.push((t) => {
    const dir = i % 2 ? 1 : -1;
    g.position.set(
      (Math.floor(i / 2) - 4) * 50 - dir * 3,
      0,
      -300 + ((t * (8 + (i % 6)) + i * 63 + 270000) % 270),
    );
    if (dir < 0) g.position.z = -330 - g.position.z;
    g.rotation.y = dir > 0 ? 0 : pi;
  });
}
function person(hunter: boolean) {
  const g = actor(),
    h = hunter ? 0x455330 : 0xee587f;
  part(g, 0, 1.08, 0, 0.48, 0.66, 0.33, h);
  part(g, 0, 1.61, 0, 0.39, 0.45, 0.39, 0xf2ba82);
  part(g, 0, 1.85, 0, 0.46, 0.16, 0.45, hunter ? h : 0x603622);
  part(
    g,
    0,
    1.68,
    -0.22,
    0.42,
    hunter ? 0.12 : 0.62,
    0.17,
    hunter ? h : 0x603622,
  );
  if (hunter) part(g, 0, 1.81, 0, 0.66, 0.07, 0.63, h);
  const arms = [],
    legs = [];
  for (const s of [-1, 1]) {
    arms.push(part(g, s * 0.31, 1.18, 0.18, 0.15, 0.65, 0.16, h));
    legs.push(part(g, s * 0.14, 0.41, 0, 0.21, 0.8, 0.23, 0x273f55));
    part(g, s * 0.095, 1.65, 0.2, 0.045, 0.05, 0.02, 0x20232b);
  }
  return { g, arms, legs };
}
for (let i = 0; i < 6; i++) {
  const h = horse(
      0,
      "",
      [0xaf632c, 0xebe4d9, 0x43332a][i % 3],
      0x382020,
      0xfbc352,
      0xfbfdee,
    ),
    z = i < 3 ? 27 : 58,
    x = 66 + (i % 3) * 6;
  const girl = i % 3 === 0 ? person(false) : null;
  if (girl) {
    girl.g.position.set(x + 1.1, 0, z + 2);
    girl.g.rotation.y = -pi / 2;
    part(girl.g, 0, 1.24, 0.62, 0.18, 0.16, 0.34, 0xff9422);
  }
  actors.push((t, dt) => {
    const a = t * 0.32 + i,
      b = girl ? 0 : Math.sin(a);
    h.root.position.set(x + 1.4 * b, 0, z + 6 * b);
    h.root.rotation.y = girl
      ? 0
      : 0.22 + (pi * (1 - Math.tanh(6 * Math.cos(a)))) / 2;
    h.animate(dt, girl ? 0 : Math.abs(Math.cos(a)) * 0.45, false);
    h.head.rotation.x = girl
      ? 0.34 + 0.12 * Math.sin(t * 2)
      : 0.89 * Math.pow(b, 8);
    girl?.arms.forEach(
      (v, k) => (v.rotation.x = -1.38 + 0.35 * Math.sin(3 * t + k)),
    );
  });
}
for (let i = 0; i < 8; i++) {
  const hunter = i === 0 ? person(true) : null,
    g = hunter?.g || actor(),
    legs = hunter?.legs || [];
  if (!hunter) {
    const c = i % 2 ? 0xa35f34 : 0x6a4830;
    part(g, 0, 0.9, 0, 0.58, 0.54, 1.27, c);
    part(g, 0, 1.24, 0.62, 0.38, 0.84, 0.38, c).rotation.x = 0.35;
    part(g, 0, 1.63, 0.93, 0.43, 0.37, 0.65, c);
    part(g, 0, 1.59, 1.26, 0.24, 0.16, 0.1, 0x1d1b19);
    for (const s of [-1, 1]) {
      part(g, s * 0.19, 1.89, 0.8, 0.13, 0.31, 0.11, c).rotation.z = -s * 0.52;
      for (const k of [-1, 1])
        legs.push(part(g, s * 0.2, 0.36, k * 0.46, 0.11, 0.76, 0.14, c));
    }
    g.scale.setScalar(0.7 + i * 0.045);
  }
  actors.push((t) => {
    const a = t * 0.18 + i;
    g.position.set(65 + i * 4 + 3 * Math.sin(a), 0, 115 + 2 * Math.cos(a));
    g.rotation.y = a + pi / 2;
    legs.forEach(
      (v, j) =>
        (v.rotation.x = 0.37 * Math.sin(t * 4 + (j === 0 || j === 3 ? 0 : pi))),
    );
  });
}
let clock = 0;
export function life(dt: number) {
  clock += dt;
  for (const tick of actors) tick(clock, dt);
}
