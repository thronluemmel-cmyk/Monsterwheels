import * as T from "three";
export const scene = new T.Scene(),
  fixed = new T.Group();
scene.background = new T.Color(0x9bd5ed);
scene.fog = new T.FogExp2(0xc5dce3, 0.007);
scene.add(fixed, new T.HemisphereLight(0xfffaff, 0x9396ae, 1.9));
const sun = new T.DirectionalLight(0xffead1, 2.4);
sun.position.set(-45, 70, 35);
scene.add(sun, sun.target);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -38,
  right: 38,
  top: 38,
  bottom: -38,
  near: 1,
  far: 160,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.035;
export function followLight(p: T.Vector3) {
  sun.target.position.copy(p);
  sun.position.copy(p).add(new T.Vector3(-45, 70, 35));
}
export const pi = Math.PI,
  clamp = T.MathUtils.clamp;
export const steel = 0x293440,
  black = 0x11151c,
  white = 0xf6f3df,
  orange = 0xff5921,
  glass = 0x224968;
const cube = new T.BoxGeometry(),
  mats = new Map<number, T.MeshStandardMaterial>();
export function part(
  parent: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: number,
  geo: T.BufferGeometry = cube,
) {
  if (!mats.has(c))
    mats.set(
      c,
      new T.MeshStandardMaterial({
        color: c,
        roughness: c === black ? 0.92 : 0.52,
        metalness: 0.18,
      }),
    );
  const m = new T.Mesh(geo, mats.get(c));
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
export function sign(
  parent: T.Object3D,
  title: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  yaw = 0,
  bg = "#132032",
) {
  const el = document.createElement("canvas");
  el.width = 1024;
  el.height = 192;
  const ctx = el.getContext("2d")!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 192);
  ctx.fillStyle = "#ff702e";
  ctx.fillRect(0, 170, 1024, 22);
  ctx.font = "italic 1000 130px Arial";
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.fillText(title, 512, 138, 950);
  const map = new T.CanvasTexture(el);
  map.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map }),
  );
  m.position.set(x, y, z);
  m.rotation.y = yaw;
  parent.add(m);
}
const solids: number[][] = [];
function block(
  x: number,
  z: number,
  w: number,
  d: number,
  h: number,
  c: number,
  y = 0,
) {
  solids.push([x, z, w / 2, d / 2, y + h + 1]);
  return part(fixed, x, y + h / 2, z, w, h, d, c);
}
const bumps: number[][] = [];
export function bump(x: number, z: number) {
  let h = 0;
  for (const [a, b, w, d, t, c, s] of nearBumps(x, z)) {
    const dx = x - a,
      dz = z - b;
    if (Math.abs(dx) > 5 || Math.abs(dz) > 5) continue;
    const u = Math.max(0, Math.abs(dx * c - dz * s) - w),
      v = Math.max(0, Math.abs(dx * s + dz * c) - d);
    h = Math.max(h, t * Math.max(0, 1 - Math.hypot(u, v) / 1.12));
  }
  return h;
}
export const bounds = { west: -230, east: 230, north: -319, south: 308 };
export function blocked(
  x: number,
  z: number,
  r: number,
  altitude = 0,
  truck = false,
) {
  return (
    (!truck &&
      altitude < 1 &&
      nearBumps(x, z).some(
        ([a, b, w, d, t, c, s]) =>
          Math.hypot(
            Math.max(0, Math.abs((x - a) * c - (z - b) * s) - w),
            Math.max(0, Math.abs((x - a) * s + (z - b) * c) - d),
          ) < r,
      )) ||
    x < bounds.west + r ||
    x > bounds.east - r ||
    z < bounds.north + r ||
    z > bounds.south - r ||
    nearSolids(x, z).some(
      ([a, b, w, d, top = 10]) =>
        altitude <= top &&
        Math.hypot(
          Math.max(0, Math.abs(a - x) - w),
          Math.max(0, Math.abs(b - z) - d),
        ) < r,
    )
  );
}
function outer(x: number, z: number) {
  return Math.hypot(x + 104, z - clamp(z, 100, 202)) - 84;
}
export function track(x: number, z: number) {
  return Math.hypot(x + 26, z - clamp(z, 48, 112)) - 26;
}
export function ground(x: number, z: number) {
  if (z > 156 || (x < -85 && z > 20))
    return (
      Math.max(0, 1 - Math.abs(outer(x, z)) / 12) *
      Math.pow(Math.sin(z * 0.09 + x * 0.035), 2) *
      3
    );
  if (z < 22) return 0;
  const bank =
    clamp((10 - track(x, z)) / 3, 0, 1) *
    clamp((z - 22) / 10, 0, 1) *
    clamp((Math.abs(x) - 10) / 9, 0, 1) *
    clamp(Math.abs(z - 80) / 16 - 2, 0, 1) *
    clamp((track(x, z) + 3) * 0.26, 0, 3);
  const jump =
    clamp((z - 54) / 13, 0, 1) *
    clamp((71 - z) / 4, 0, 1) *
    3.6 *
    clamp((11 - Math.abs(x)) / 4, 0, 1);
  const hill =
    clamp((18 - Math.abs(x + 52)) / 9, 0, 1) *
    Math.max(0, 1 + Math.cos((z - 82) * 0.074)) *
    3.2;
  return bank + jump + hill;
}
let seed = 42;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function forestPath(x: number) {
  return 115 + 3 * Math.sin((x - 18) * 0.1);
}
function ridingPath(x: number, z: number) {
  return (
    (x > 15 &&
      z > 20 &&
      Math.abs(Math.hypot((x - 114) * 1.3, z - 157) - 120) < 4) ||
    (x > 88 && Math.abs(z - forestPath(x)) < 3) ||
    (Math.abs(x - 38) < 3 && z > 116) ||
    (z > 13 && z < 117 && Math.abs(x - (16 + 2 * Math.sin(z * 0.12))) < 2.8) ||
    (z > 46 &&
      z < 117 &&
      Math.abs(x - 38 + 3 * Math.sin((z - 46) * 0.11)) < 3) ||
    (x > 14 && x < 93 && Math.abs(z - forestPath(x)) < 3) ||
    (z > 10 && z < 15 && x > 15 && x < 39)
  );
}
const terrain = new T.PlaneGeometry(480, 640, 320, 426).rotateX(-pi / 2),
  pos = terrain.attributes.position,
  colors = [];
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i),
    z = pos.getZ(i),
    a = Math.min(Math.abs(track(x, z)), Math.abs(outer(x, z)));
  pos.setY(i, ground(x, z));
  const color = ridingPath(x, z)
    ? 0xbf905c
    : z < 15
      ? 0x515966
      : a < 8 || (Math.abs(x) < 9 && z < 55)
        ? a < 5 && a > 3
          ? 0x704831
          : 0xa77650
        : 0x829454;
  colors.push(
    ...new T.Color(color).multiplyScalar(0.82 + rand() * 0.32).toArray(),
  );
}
terrain.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
terrain.computeVertexNormals();
const land = new T.Mesh(
  terrain,
  new T.MeshStandardMaterial({ vertexColors: true }),
);
land.receiveShadow = true;
scene.add(land);
const box = (
  ...args: Parameters<typeof part> extends [unknown, ...infer P] ? P : never
) => part(fixed, ...args);
const stone = new T.DodecahedronGeometry(0.5);
for (let i = 0; i < 78; i++) {
  const angle = (i * 2 * pi) / 78,
    h = 24 + rand() * 55;
  box(
    420 * Math.cos(angle),
    -5,
    480 * Math.sin(angle),
    80,
    h * 2,
    76,
    0x677983,
    stone,
  );
}
function tree(x: number, z: number) {
  const y = ground(x, z);
  block(x, z, 0.55, 0.55, 4, 0x65402d, y);
  solids.push([x, z, 1.65, 1.65, y + 8]);
  for (let i = 0; i < 3; i++)
    box(
      x,
      y + 3 + i,
      z,
      4 - i,
      3.8,
      4 - i,
      [0x245345, 0x34705a, 0x659054][i],
      stone,
    );
}
for (let i = 0; i < 220; i++) {
  const x = rand() * 224 - 112,
    z = 22 + rand() * 127;
  if (x > 9 && (z < 123 || x > 51)) continue;
  if (Math.abs(track(x, z)) < 11 || (Math.abs(x) < 13 && z < 58)) continue;
  if (i % 3 === 0) tree(x, z);
  else {
    const s = 1 + rand() * 4;
    bumps.push([x, z, s * 0.24, s * 0.24, s * 0.29, 1, 0]);
    box(x, ground(x, z), z, s, s * 0.58, s, 0x776b62, stone).rotation.y = i;
  }
}
for (const side of [-1, 1]) {
  for (let z = 50; z < 112; z += 6) {
    const x = side * 8.6;
    bumps.push([x, z, 0.12, 0.12, 0.94, 1, 0]);
    box(x, ground(x, z) + 0.45, z, 0.24, 0.9, 0.24, white);
    box(x, ground(x, z) + 0.83, z, 0.28, 0.24, 0.28, orange);
  }
  for (let deg = 0; deg < 180; deg += 6) {
    const a = (deg * pi) / 180,
      x = -26 + 35 * Math.cos(a),
      z = 80 + side * (32 + 35 * Math.sin(a));
    if (side < 0 && Math.abs(x) < 15) continue;
    box(
      x,
      ground(x, z) + 0.45,
      z,
      0.7,
      0.9,
      3.55,
      deg % 12 ? orange : white,
    ).rotation.y = -side * a;
    bumps.push([
      x,
      z,
      0.35,
      1.78,
      0.9,
      Math.cos(-side * a),
      Math.sin(-side * a),
    ]);
  }
}
sign(fixed, "AIR TIME", -10, 3, 51, 6, 1.2, pi);
for (let i = 0; i < 5; i++)
  for (const s of [-1, 1])
    box(
      s * 1.3,
      ground(1, 56 + i * 2) + 0.08,
      56 + i * 2,
      3,
      0.04,
      0.45,
      white,
    ).rotation.set(-0.26, s * 0.45, 0, "XYZ");
// City grid with five north-south roads and four crossings.
for (let x = -200; x <= 200; x += 50) {
  for (let z = -316; z < -15; z += 6)
    if (Math.abs((z + 30) % 40) > 6 && Math.abs((z + 30) % 40) < 34)
      box(x, 0.025, z, 0.18, 0.025, 3, white);
  if (x === 200) continue;
  for (let z = -290; z <= -50; z += 40) {
    const a = x + 25;
    if (Math.abs(a) === 25 && z === -50) continue;
    // The curb follows the visible block, with a round instead of square corner.
    box(a, 0.115, z, 34, 0.23, 24, 0xa7aab0);
    solids.push([a, z, 16.3, 11.25, 1.3]);
    for (const s of [-1, 1]) {
      const b = a + s * 7.7,
        h = 8 + Math.floor(rand() * 10) * 3;
      block(
        b,
        z,
        13,
        17,
        h,
        [0xc08b68, 0x92a6b0, 0x647688, 0xd3c5a6][Math.floor(rand() * 4)],
      );
      box(b, h + 0.4, z, 8, 0.8, 10, steel);
      for (let y = 2; y < h; y += 3) {
        box(b, y, z, 13.12, 1.65, 17.1, glass);
      }
      for (let j = -5; j <= 5; j += 2.5)
        box(b + j, h / 2, z, 0.24, h, 17.3, 0xcacacc);
      box(b, 3.3, z, 14, 0.32, 19, s === 1 ? orange : steel);
      tree(a + 14.5 * s, z + 9 * s);
      box(a + 15 * s, 2.7, z - 10 * s, 0.17, 5.4, 0.17, steel);
      box(a + 15 * s, 5.4, z - 10 * s, 1.7, 0.2, 0.6, white);
    }
    sign(
      fixed,
      ["TURBO", "APEX", "MOTOR CO."][((-z - 50) / 40) % 3],
      a + 7,
      4.7,
      z + 8.7,
      8,
      1.5,
    );
  }
}
for (let z = -310; z < -15; z += 40)
  for (let x = -194; x < 200; x += 6)
    if (Math.abs(x % 50) > 6 && Math.abs(x % 50) < 44)
      box(x, 0.025, z, 3, 0.025, 0.18, white);
// Drive-through workshop
box(0, 0.02, 0, 30, 0.04, 24, 0x717c82);
box(0, 8.2, 0, 30, 0.4, 24, steel);
for (const s of [-1, 1]) {
  block(15 * s, 0, 0.4, 24, 8, steel);
  box(14.75 * s, 1.4, 0, 0.12, 0.55, 24, orange);
  sign(fixed, "MONSTER WHEELS", 14.6 * s, 5, 0, 15, 2.3, (-s * pi) / 2);
  for (let z = -10; z <= 10; z += 5) {
    box(14.5 * s, 4, z, 0.6, 8, 0.5, 0x556173);
    box(0, 7.8, z, 30, 0.45, 0.4, black);
    box(s * 6, 7.5, z, 8, 0.13, 0.38, 0xfffffe).material.emissive.setHex(white);
  }
  for (const t of [-1, 1]) {
    block(t * 12, s * 12, 6, 0.45, 8, steel);
    box(t * 9, 3, s * 12, 0.35, 6, 0.55, orange);
    for (const dx of [-2.4, 2.4])
      box(t * 6 + dx, 0.055, s * 6, 0.12, 0.025, 6, white);
    box(t * 6, 0.06, s * 3, 4.9, 0.025, 0.16, orange);
  }
  box(0, 7, s * 12, 18, 2, 0.5, steel);
  for (const f of [-1, 1])
    sign(
      fixed,
      s > 0 ? "02   /   OFFROAD" : "01   /   CITY",
      0,
      6.94,
      s * 12 + f * 0.28,
      10,
      1.78,
      f > 0 ? 0 : pi,
    );
}
// Batch static geometry by material, keeping signs independent.
export function batch(parent: T.Group) {
  const groups = new Map<string, T.Mesh[]>();
  for (const m of parent.children)
    if (m instanceof T.Mesh && !m.material.map) {
      const key = m.geometry.uuid + m.material.uuid;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(m);
    }
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const m = new T.InstancedMesh(
      list[0].geometry,
      list[0].material,
      list.length,
    );
    list.forEach((v, i) => {
      v.updateMatrix();
      m.setMatrixAt(i, v.matrix);
      parent.remove(v);
    });
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
  }
}

// Four open stalls beside the garage.
const wood = 0x985230,
  trim = 0xf5dfaa;
box(38, 0.018, -2, 28, 0.035, 21, 0xc49965);
block(38, -12, 24, 0.4, 4, wood);
for (const x of [26, 32, 38, 44, 50]) {
  block(x, -8, 0.22, 8, 1.54, wood);
  for (const z of [-12, -4]) block(x, z, 0.35, 0.35, 4.2, trim);
  for (const y of [0.4, 1.4]) box(x, y, -8, 0.27, 0.12, 8, trim);
}
for (const side of [-1, 1]) {
  box(38, 4.88, -8 + side * 2.35, 25, 0.24, 5.25, 0x793329).rotation.x =
    side * 0.37;
  box(38, 4, -8 + side * 4.8, 25, 0.24, 0.25, trim);
}
sign(fixed, "REITSTALL", 38, 5.18, -3, 6, 1.18);
for (const [i, name] of ["PFERD", "EINHORN", "PEGASUS", "ALIHORN"].entries()) {
  const x = 29 + i * 6;
  sign(fixed, name, x, 3.55, -3.6, 3.7, 0.76);
  for (const side of [-1, 1]) {
    box(x + side * 2.13, 0.36, -5, 1.1, 0.72, 1.4, 0xe5ac46);
    box(x + side * 2.13, 0.375, -5, 0.14, 0.76, 1.42, wood);
  }
}
export function underRoof(x: number, z: number, r = 0) {
  return (
    (Math.abs(x) < 15 + r && Math.abs(z) < 12 + r) ||
    (Math.abs(x - 38) < 12.6 + r && Math.abs(z + 8) < 5 + r)
  );
}
// The haunted house occupies the first city block east of the main avenue.
function hauntedHouse() {
  const x = 22,
    z = -50,
    slate = 0x323234,
    brick = 0xf3ebdf;
  box(25, 0.015, z, 34, 0.028, 24, 0x59644a);
  block(x, z, 12.9, 8.2, 3.83, brick);
  for (let row = 1; row < 20; row++)
    box(x, row * 0.19, z + 4.106, 12.9, 0.012, 0.014, 0xc3bdb3);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 20; i++)
      box(x, 3.85 + 0.165 * i, z, 12.88, 0.17, 8.2 - i * 0.41, brick);
    box(x, 5.38, z + s * 2.18, 13.55, 0.18, 5.59, slate).rotation.x = s * 0.65;
    for (let j = 0; j < 37; j++)
      box(
        x - 6.55 + j * 0.363,
        5.46,
        z + s * 2.18,
        0.052,
        0.09,
        5.61,
        0x474442,
      ).rotation.x = s * 0.65;
  }
  solids.push([x, z, 6.65, 4.35, 8.4]);
  box(x - 3.6, 7.14, z - 1, 0.78, 1.42, 0.8, slate);
  box(x - 3.6, 7.9, z - 1, 0.96, 0.15, 0.98, black);
  for (const [offset, w] of [
    [-4.28, 2.42],
    [2.42, 0.83],
    [4.37, 0.92],
  ]) {
    box(x + offset, 1.95, z + 4.16, w + 0.22, 1.84, 0.16, black);
    box(x + offset, 1.95, z + 4.25, w, 1.64, 0.055, 0xba551d);
    box(x + offset, 1.95, z + 4.3, 0.09, 1.69, 0.06, slate);
    box(x + offset, 2.1, z + 4.3, w, 0.08, 0.06, slate);
    box(x + offset, 1, z + 4.3, w + 0.35, 0.1, 0.4, white);
  }
  box(x - 0.9, 1.4, z + 4.22, 2.48, 2.76, 0.22, black);
  box(x - 0.52, 1.28, z + 4.36, 1.02, 2.53, 0.1, 0x353c3e);
  box(x - 0.52, 1.77, z + 4.44, 0.78, 1.25, 0.04, glass);
  for (let i = 0; i < 3; i++)
    box(
      x - 0.9,
      0.08 + i * 0.12,
      z + 5.25 - i * 0.34,
      3,
      0.16 + i * 0.24,
      0.44,
      0xbfbeb6,
    );
  block(x + 9, z, 5, 8, 3.1, brick);
  for (let j = 0; j < 14; j++)
    box(x + 9, 0.12 + 0.193 * j, z + 4.12, 4.48, 0.174, 0.14, steel);
  box(x + 9, 3.14, z, 5.25, 0.15, 8.5, slate);
  sign(
    fixed,
    "GRUSELHAUS ALBERSDORF",
    x + 1,
    3.41,
    z + 4.39,
    9.2,
    1.03,
    0,
    "#561416",
  );
  for (let i = 0; i < 8; i++) {
    const a = x - 5.8 + i * 2.23,
      b = z + 5.9 + (i % 2) * 0.48;
    box(a, 0.31, b, 0.74, 0.62, 0.7, orange, stone);
    box(a, 0.65, b, 0.1, 0.18, 0.1, wood);
    for (const s of [-1, 1])
      box(a + s * 0.105, 0.38, b + 0.311, 0.09, 0.11, 0.08, black).rotation.z =
        s * 0.48;
    box(a, 0.23, b + 0.312, 0.21, 0.05, 0.06, black);
  }
  for (const s of [-1, 1]) tree(25 + s * 14, -51);
}
hauntedHouse();
// Helipad, open to the sky beside the garage.
box(-29, 0.025, -5, 15, 0.05, 15, steel);
for (let i = 0; i < 48; i++) {
  const a = (i * pi) / 24;
  box(
    -29 + 6 * Math.cos(a),
    0.067,
    -5 + 6 * Math.sin(a),
    0.3,
    0.025,
    0.78,
    white,
  ).rotation.y = -a;
}
for (const s of [-1, 1])
  box(-29 + s * 1.6, 0.062, -5, 0.74, 0.025, 5, 0xffc535);
box(-29, 0.063, -5, 3.6, 0.026, 0.72, 0xffc535);
function fence(x: number, z: number, length: number, alongZ = false) {
  const count = Math.ceil(length / 3);
  for (let i = 0; i <= count; i++) {
    const d = length * (i / count - 0.5);
    box(x + (alongZ ? 0 : d), 0.7, z + (alongZ ? d : 0), 0.18, 1.4, 0.18, wood);
  }
  for (const y of [0.5, 1.09])
    box(x, y, z, alongZ ? 0.12 : length, 0.17, alongZ ? length : 0.12, trim);
  solids.push([
    x,
    z,
    alongZ ? 0.1 : length / 2,
    alongZ ? length / 2 : 0.1,
    1.5,
  ]);
}
for (const [x, z, width, depth] of [
  [38, 31, 26, 32],
  [72, 27, 26, 24],
  [72, 58, 26, 24],
]) {
  const span = (width - 8) / 2;
  for (const s of [-1, 1]) {
    fence(x + (s * width) / 2, z, depth, true);
    for (const t of [-1, 1])
      fence(x + (s * (span + 8)) / 2, z + (t * depth) / 2, span);
  }
  if (x === 38) {
    box(x, 0.02, z, width, 0.04, depth, 0xe6bb83);
    sign(fixed, "REITPLATZ", x + 8, 1.55, 14.86, 5, 1, pi);
    for (const s of [-1, 1])
      for (let i = 0; i < 5; i++)
        box(x + s * 8, 0.09, 25 + i * 2, 3, 0.14, 0.18, i % 2 ? white : orange);
  } else {
    for (let j = 0; j < 4; j++)
      box(x + 9, 0.39, z + j * 1.4, 1.5, 0.78, 1.2, 0xdfa33c);
    box(x - 9, 0.31, z, 1.36, 0.62, 3.25, wood);
    box(x - 9, 0.64, z, 1.16, 0.05, 3, 0x54aacf);
  }
}
sign(fixed, "TRUCKS  /  REITWEG", 20, 2, 23, 7, 1.16, pi);
for (let z = 32; z < 121; z += 8) {
  box(11, 0.7, z, 0.17, 1.4, 0.17, wood);
  box(11, 1.18, z, 0.21, 0.22, 0.21, orange);
}
sign(fixed, "JAGDHÜTTE", 45, 2, 116, 6, 1.1, pi / 2);
// Spruce forest with a clearing and a winding approach from the track.
const fir = new T.ConeGeometry(0.5, 1, 9);
for (let i = 0; i < 890; i++) {
  const x = 55 + rand() * 172,
    z = 80 + rand() * 225;
  if (
    ridingPath(x, z) ||
    Math.hypot(x - 88, z - 122) < 13 ||
    Math.abs(z - forestPath(x)) < 6 ||
    (x < 60 && z < 107)
  )
    continue;
  const h = 5 + rand() * 7;
  block(x, z, 0.49, 0.5, h * 0.65, 0x603620);
  solids.push([x, z, 1.4, 1.4, h + 1]);
  for (let j = 0; j < 3; j++)
    box(
      x,
      h * (0.42 + 0.18 * j),
      z,
      4.8 - j,
      h * 0.52,
      4.8 - j,
      [0x184434, 0x26583e, 0x38734b][j],
      fir,
    );
}
block(88, 125, 10, 7, 3.7, wood);
for (let j = 0; j < 16; j++)
  box(88, 0.13 + j * 0.23, 125, 10.26, 0.19, 7.22, j % 2 ? 0x754028 : 0x874624);
for (const s of [-1, 1]) {
  box(88, 4.57, 125 + s * 2.16, 11.5, 0.27, 5.04, 0x374733).rotation.x =
    s * 0.49;
  box(88 + s * 3, 2, 121.31, 1.74, 1.55, 0.24, trim);
  box(88 + s * 3, 2, 121.16, 1.52, 1.31, 0.1, 0xffb042);
  box(88 + s * 3, 2, 121.09, 0.1, 1.32, 0.08, wood);
  box(88 + s * 3, 2, 121.09, 1.52, 0.1, 0.08, wood);
}
for (let j = 0; j < 12; j++)
  box(88, 3.7 + j * 0.16, 125, 10, 0.16, 7 - j * 0.56, wood);
solids.push([88, 125, 5.7, 4.5, 6.5]);
box(88, 1.38, 121.26, 1.65, 2.76, 0.22, 0x402419);
box(88.56, 1.26, 121.12, 0.12, 0.12, 0.14, 0xffce6d);
box(88, 0.09, 120.66, 3, 0.18, 1.58, wood);
box(91.4, 5.51, 125, 0.78, 2.17, 0.9, steel);
sign(fixed, "JAGDHÜTTE", 88, 3, 121, 4.2, 0.78, pi, "#164937");

sign(fixed, "JAGDHÜTTE", 45, 2, 116, 6, 1.1, -pi / 2);
for (const [x, z] of [
  [45, 116],
  [20, 23],
])
  box(x, 1, z, 0.16, 2, 0.16, wood);
// Reflectors mark the playable perimeter, including the last city street.
function barrier(x: number, z: number, length: number, vertical: boolean) {
  const y = ground(x, z);
  box(
    x,
    y + 0.51,
    z,
    vertical ? 0.22 : length,
    1.1,
    vertical ? length : 0.22,
    steel,
  );
  box(
    x,
    y + 1.09,
    z,
    vertical ? 0.28 : length,
    0.13,
    vertical ? length : 0.28,
    orange,
  );
  box(
    x,
    y + 0.67,
    z,
    vertical ? 0.3 : 1.55,
    0.28,
    vertical ? 1.55 : 0.3,
    white,
  );
}
for (const x of [bounds.west, bounds.east]) {
  for (let z = bounds.north; z < bounds.south; z += 5)
    barrier(x, z + 2.5, 5, true);
}
for (const z of [bounds.north, bounds.south]) {
  for (let x = bounds.west; x < bounds.east; x += 5)
    barrier(x + 2.5, z, 5, false);
}
// Service deck. The west ramp joins the city end of the garage.
for (const x of [-11, -4]) {
  for (let z = -36; z <= -12; z += 3)
    box(x, (z + 36) * 0.35 + 0.53, z, 0.15, 1.06, 0.15, steel);
  box(x, 5.25, -24, 0.16, 0.15, 25.44, orange).rotation.x = -Math.atan(0.35);
  box(x, 4.52, -24, 0.24, 0.42, 25.44, orange).rotation.x = -Math.atan(0.35);
}
function deckRail(x: number, z: number, len: number, alongZ = false) {
  for (let d = -len / 2; d <= len / 2; d += 2)
    box(
      x + (alongZ ? 0 : d),
      8.94,
      z + (alongZ ? d : 0),
      0.16,
      1.08,
      0.16,
      steel,
    );
  for (const h of [0.3, 1.06])
    box(x, 8.4 + h, z, alongZ ? 0.18 : len, 0.16, alongZ ? len : 0.18, orange);
}
deckRail(-15, 0, 24, true);
deckRail(15, 0, 24, true);
deckRail(0, 12, 30);
deckRail(-13, -12, 4);
deckRail(5.5, -12, 19);
box(-7.5, 4.05, -24, 7, 0.32, 25.44, steel).rotation.x = -Math.atan(0.35);
sign(fixed, "SERVICE   ↑", -7.5, 4, -35, 6, 1, pi);
for (const [x, name, c] of [
  [-7.5, "WASH", 0x27dbfc],
  [6, "WERKSTATT", orange],
  [56, "PFLEGE", 0x4abde8],
  [66, "TIERARZT", 0xdf4458],
] as const) {
  const y = x < 15 ? 8.4 : 0;
  for (const k of [-1, 1]) {
    box(x + k * 2.85, y + 2, 0, 0.4, 4, 0.6, c);
    box(x + k * 2.5, y + 0.04, 0, 0.18, 0.08, 9, c);
  }
  box(x, y + 4, 0, 6, 0.45, 0.8, c);
  sign(fixed, name, x, y + 3.9, -0.45, 5, 1, pi);
  sign(fixed, name, x, y + 3.9, 0.45, 5, 1);
  if (x > 15) box(x, 0.02, 0, 6, 0.04, 9, wood);
}
for (let i = 0; i < 60; i++) {
  const a = (i * pi) / 30,
    x = -104 + 96 * Math.cos(a),
    z = (i < 30 ? 202 : 100) + 96 * Math.sin(a);
  if (z > 38 && x < -18)
    box(x, 0.7, z, 0.35, 1.4, 0.35, i % 2 ? white : orange);
}
for (let i = 0; i < 90; i++) {
  const x = 105 + rand() * 117,
    z = 17 + rand() * 58;
  if (!ridingPath(x, z)) tree(x, z);
}
for (let i = 0; i < 4; i++) {
  const x = 29 + i * 6;
  box(x, 4.5, -16, 6.1, 0.3, 7, 0x793329);
  block(x, -19, 0.3, 0.3, 4.5, wood);
  block(x - 3, -16, 0.25, 6, 1.5, wood);
}
block(-25, -51, 28, 14, 7, 0x252a26);
box(-25, 6, -42, 29, 0.45, 5, black);
for (let i = -14; i <= 14; i++)
  box(-25 + i, 3.2, -43.9, 0.11, 6.4, 0.21, 0x424a40);
for (const x of [-39, -28, -22, -11]) box(x, 3, -41, 0.5, 6, 0.5, steel);
sign(fixed, "WKST   /   WÄCHTERKASTE", -25, 5.25, -40, 15, 1.4, 0, "#191f19");
for (const [i, n] of [2, 3, 5, 1, 7, 8, 10].entries()) {
  const x = -37 + i * 4;
  const map = new T.TextureLoader().load("./" + n + ".webp");
  map.colorSpace = T.SRGBColorSpace;
  const panel = new T.Mesh(
    new T.PlaneGeometry(3.35, 3.35),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  panel.position.set(x, 2.52, -41.8);
  fixed.add(panel);
  box(x, 0.52, -42, 3.6, 0.98, 2, steel);
  box(x, 4.43, -42, 3.2, 0.08, 0.28, white);
}
for (const x of [-33, -17]) {
  const pane = new T.Mesh(
    new T.PlaneGeometry(10.7, 4.4),
    new T.MeshPhysicalMaterial({
      color: 0xbcecff,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
    }),
  );
  pane.position.set(x, 2.3, -40.65);
  fixed.add(pane);
}
solids.push([-25, -42, 14, 1.5, 7]);
batch(fixed);

function grid(rows: number[][]) {
  const cells = new Map<number, number[][]>();
  for (const row of rows) {
    const [x, z, w, d] = row;
    for (
      let i = Math.floor((x - w - 6) / 16);
      i <= Math.floor((x + w + 6) / 16);
      i++
    )
      for (
        let j = Math.floor((z - d - 6) / 16);
        j <= Math.floor((z + d + 6) / 16);
        j++
      ) {
        const key = i * 100 + j;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key)!.push(row);
      }
  }
  return (x: number, z: number) =>
    cells.get(Math.floor(x / 16) * 100 + Math.floor(z / 16)) || [];
}
const nearSolids = grid(solids),
  nearBumps = grid(bumps);
