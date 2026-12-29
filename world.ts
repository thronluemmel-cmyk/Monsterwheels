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
export function blocked(x: number, z: number, r: number, altitude = 0) {
  return (
    Math.abs(x) > 115 - r ||
    Math.abs(z) > 154 - r ||
    solids.some(
      ([a, b, w, d, top = 10]) =>
        altitude <= top &&
        Math.hypot(
          Math.max(0, Math.abs(a - x) - w),
          Math.max(0, Math.abs(b - z) - d),
        ) < r,
    )
  );
}
export function track(x: number, z: number) {
  return Math.hypot(x + 26, z - clamp(z, 48, 112)) - 26;
}
export function ground(x: number, z: number) {
  if (z < 22) return 0;
  const bank =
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
const terrain = new T.PlaneGeometry(260, 340, 260, 340).rotateX(-pi / 2),
  pos = terrain.attributes.position,
  colors = [];
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i),
    z = pos.getZ(i),
    a = Math.abs(track(x, z));
  pos.setY(i, ground(x, z));
  const color =
    z < 15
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
    205 * Math.cos(angle),
    -5,
    210 * Math.sin(angle),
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
  if (Math.abs(track(x, z)) < 11 || (Math.abs(x) < 13 && z < 58)) continue;
  if (i % 3 === 0) tree(x, z);
  else {
    const s = 1 + rand() * 4;
    solids.push([x, z, s * 0.36, s * 0.36]);
    box(x, ground(x, z), z, s, s * 1.25, s, 0x776b62, stone).rotation.y = i;
  }
}
for (const side of [-1, 1]) {
  for (let z = 50; z < 112; z += 6) {
    const x = side * 8.6;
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
    solids.push([x, z, 1.4, 1.4]);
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
for (let x = -100; x <= 100; x += 50) {
  for (let z = -146; z < -15; z += 6)
    if (Math.abs((z + 30) % 40) > 6 && Math.abs((z + 30) % 40) < 34)
      box(x, 0.025, z, 0.18, 0.025, 3, white);
  if (x === 100) continue;
  for (let z = -130; z <= -50; z += 40) {
    const a = x + 25;
    block(a, z, 34, 24, 0.23, 0xa7aab0);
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
      tree(a + 15 * s, z + 9 * s);
      box(a + 15 * s, 2.7, z - 10 * s, 0.17, 5.4, 0.17, steel);
      box(a + 15 * s, 5.4, z - 10 * s, 1.7, 0.2, 0.6, white);
    }
    sign(
      fixed,
      ["TURBO", "APEX", "MOTOR CO."][(-z - 50) / 40],
      a + 7,
      4.7,
      z + 8.7,
      8,
      1.5,
    );
  }
}
for (let z = -150; z < -15; z += 40)
  for (let x = -94; x < 100; x += 6)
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

// Three open stalls beside the garage.
const wood = 0x985230,
  trim = 0xf5dfaa;
box(35, 0.018, -2, 23, 0.035, 21, 0xc49965);
block(35, -12, 18, 0.4, 4, wood);
for (const x of [26, 32, 38, 44]) {
  block(x, -8, 0.22, 8, 1.54, wood);
  for (const z of [-12, -4]) block(x, z, 0.35, 0.35, 4.2, trim);
  for (const y of [0.4, 1.4]) box(x, y, -8, 0.27, 0.12, 8, trim);
}
for (const side of [-1, 1]) {
  box(35, 4.88, -8 + side * 2.35, 19, 0.24, 5.25, 0x793329).rotation.x =
    side * 0.37;
  box(35, 4, -8 + side * 4.8, 19, 0.24, 0.25, trim);
}
sign(fixed, "REITSTALL", 35, 5.18, -3, 6, 1.18);
for (const [i, name] of ["PFERD", "EINHORN", "ALIHORN"].entries()) {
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
    (Math.abs(x - 35) < 9.6 + r && Math.abs(z + 8) < 5 + r)
  );
}
batch(fixed);
