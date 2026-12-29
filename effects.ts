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

import { part, batch, sign } from "./world";
import { horse } from "./models";
const actors: ((t: number, dt: number) => void)[] = [];
function actor() {
  const g = new T.Group();
  scene.add(g);
  return g;
}
const motorists: {
  g: T.Group;
  x: number;
  offset: number;
  dir: number;
  dist: number;
  pace: number;
  light: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[];
  delay: number;
}[] = [];
for (let i = 0; i < 24; i++) {
  const fire = i >= 20 && i <= 22,
    police = i >= 16 && i < 20,
    prof = i === 23,
    jeep = i % 3 === 0;
  const g = actor(),
    c = fire
      ? 0xd82521
      : police
        ? 0x125fd0
        : prof
          ? 0x61ff31
          : [0xcd4959, 0x679dbb, 0xe38723, 0x316449][i % 4];
  const b = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
  ) => part(g, x, y, z, w, h, d, col);
  b(0, 0.68, 0, 2, 0.81, 4.35, c);
  b(
    0,
    1.31,
    -0.23,
    1.83,
    jeep || fire ? 1 : 0.69,
    prof ? 1 : jeep || fire ? 3 : 2.41,
    0x274159,
  );
  if (!prof)
    b(
      0,
      jeep || fire ? 1.83 : 1.69,
      -0.23,
      1.91,
      0.12,
      jeep || fire ? 3 : 2.44,
      c,
    );
  const light: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = [];
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      part(
        g,
        side * 0.95,
        0.42,
        end * 1.41,
        0.4,
        0.83,
        0.83,
        0x191c23,
        new T.CylinderGeometry(0.5, 0.5, 1, 10).rotateZ(pi / 2),
      );
    b(side * 0.65, 0.78, 2.2, 0.46, 0.21, 0.08, 0xfffcab);
    if (fire || police) {
      b(side * 1.02, 0.92, 0, 0.08, 0.3, 3.8, 0xe7ff53);
      sign(
        g,
        fire ? "FEUERWEHR" : "POLIZEI",
        side * 1.06,
        1.1,
        0,
        2.6,
        0.47,
        (side * pi) / 2,
      );
      const l = b(side * 0.48, 2.05, 0.74, 0.58, 0.25, 0.42, 0x165bd9);
      if (fire) l.position.y = 2.78;
      l.material = l.material.clone();
      light.push(l);
    }
    if (fire) {
      b(0, 1.66, -0.81, 2, 1.65, 2.68, c);
      b(side * 1.01, 1.71, -0.81, 0.06, 1, 2.2, 0xaab7be);
      b(side * 0.4, 2.56, 0, 0.1, 0.1, 4, 0xb0beca);
      for (let j = 0; j < 9; j++)
        b(0, 2.54, j * 0.44 - 1.8, 0.82, 0.1, 0.09, 0xffffff);
    }
    if (prof) {
      b(side * 1.25, 1.44, -1.34, 0.23, 1.6, 2, 0x923cc8).rotation.z =
        -side * 0.63;
      b(side * 0.22, 2.17, 0.29, 0.39, 0.29, 0.15, 0x02faff);
      b(side * 0.49, 1.28, 1.99, 0.23, 0.22, 0.21, 0xff391e);
      for (let j = 0; j < 4; j++)
        b(
          side * (0.15 + j * 0.11),
          2.64,
          -0.17,
          0.24,
          0.63,
          0.53,
          0xffffff,
        ).rotation.z = -side * 0.25 * j;
    }
  }
  if (prof) {
    b(0, 1.56, 0, 0.86, 0.81, 0.62, 0xffffff);
    b(0, 2.14, -0.08, 0.82, 0.76, 0.66, 0xffbc82);
    b(0, 1.07, 1.74, 1.44, 0.68, 1.63, c);
    b(0, 0.89, 2.5, 1.27, 0.13, 0.22, 0x273440);
    for (let j = 0; j < 8; j++) {
      b(0, 1 + j * 0.14, -2 - j * 0.25, 0.74 - j * 0.07, 0.51, 0.55, c);
      b(0, 1.35 + j * 0.14, -2 - j * 0.25, 0.24, 0.35, 0.29, 0xff6111);
    }
  }
  batch(g);
  if (i === 22) {
    g.position.set(-75, 0, -38.5);
    continue;
  }
  const dir = i % 2 ? 1 : -1;
  motorists.push({
    g,
    x: prof ? 0 : fire ? -50 : police ? 50 : (Math.floor(i / 2) - 4) * 50,
    offset: 0,
    dir,
    dist: prof ? 52 : (i * 91) % 560,
    pace: prof ? 17 : 9 + (i % 5),
    light: i === 20 ? light : [],
    delay: 0,
  });
}

export function city(
  dt: number,
  p: T.Vector3,
  driving: boolean,
  free: (x: number, z: number, r: number) => boolean,
) {
  let hit = false;
  for (const m of motorists) {
    const { g } = m,
      dir = m.dir;
    const start = m.dir > 0 ? -626 : -30;
    const z = start + dir * m.dist,
      x = m.x - dir * 3;
    m.delay = Math.max(0, m.delay - dt);
    const blockedAhead = motorists.some(
      (o) =>
        o !== m &&
        o.x === m.x &&
        o.dir === dir &&
        o.dist > m.dist &&
        o.dist - m.dist < 6,
    );
    if (!blockedAhead && !m.delay) m.dist += m.pace * dt;
    if (m.dist > 596) {
      m.dir *= -1;
      m.dist = 0;
      m.offset = 6 * m.dir;
      continue;
    }
    m.offset *= Math.exp(-dt * 1.5);
    const dx = p.x - x - m.offset,
      dz = p.z - z;
    if (driving && p.y < 2.8 && Math.abs(dx) < 2.44 && Math.abs(dz) < 4.4) {
      const side = Math.sign(dx) || 1,
        front = Math.sign(dz) || 1;
      const across = 2.44 - Math.abs(dx),
        along = 4.4 - Math.abs(dz);
      const ax = across < along ? side * across : 0,
        az = across >= along ? front * along : 0;
      const move = free(p.x + ax * 0.45, p.z + az * 0.45, 2.35);
      if (move) {
        p.x += ax * 0.45;
        p.z += az * 0.45;
      }
      const f = move ? 0.55 : 1;
      m.offset = T.MathUtils.clamp(m.offset - ax * f, -4, 4);
      m.dist = Math.max(0, m.dist - az * f * dir);
      m.delay = 0.33;
      hit = true;
    }
    g.position.set(x + m.offset, 0, start + dir * m.dist);
    g.rotation.y = (dir > 0 ? 0 : pi) - m.offset * 0.065;
    m.light.forEach((v, j) => {
      v.material.emissive.setHex(
        Math.floor(clock * 6) % 2 === j ? 0x108fff : 0x000000,
      );
      v.material.emissiveIntensity = 4;
    });
  }
  return hit;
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
