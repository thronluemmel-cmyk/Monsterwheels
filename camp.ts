import * as T from "three";
import { scene, part, batch, sign, pi } from "./world";
const site = new T.Group();
scene.add(site);
site.position.set(13, 0, 316);
const wood = 0x87512c,
  iron = 0x29272b,
  khaki = 0xb39a69,
  skin = 0xefba82;
const cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 10),
  sphere = new T.SphereGeometry(0.5, 9, 6),
  cone = new T.ConeGeometry(0.5, 1, 7);
const flame: T.Mesh[] = [],
  people: { root: T.Group; arms: T.Group[]; legs: T.Mesh[] }[] = [];
function log(x: number, y: number, z: number, angle = 0, d = 2.6) {
  const l = part(site, x, y, z, 0.45, d, 0.45, wood, cylinder);
  l.rotation.order = "YXZ";
  l.rotation.set(pi / 2, angle, 0);
  return l;
}
for (const [x, z, c] of [
  [-9, -6, 0xe89b37],
  [0, -10, 0x217458],
  [9, -6, 0xcd643b],
  [-10, 4, 0x287a8e],
  [10, 4, 0xd39821],
]) {
  const tent = new T.Group();
  site.add(tent);
  tent.position.set(x, 0, z);
  tent.rotation.y = Math.atan2(-x, -z);
  const roof = new T.CylinderGeometry(2.15, 2.15, 4.2, 3)
    .rotateX(pi / 2)
    .rotateZ(pi);
  part(tent, 0, 1.08, 0, 1, 1, 1, c, roof);
  part(tent, 0, 0.78, 2.12, 0.54, 0.73, 0.02, 0x26202b, roof);
  for (const side of [-1, 1]) {
    part(
      tent,
      side * 0.93,
      1.63,
      2.15,
      0.095,
      3.8,
      0.095,
      0xf5dfaa,
    ).rotation.z = side * 0.525;
    part(
      tent,
      side * 1.65,
      0.42,
      2.65,
      0.62,
      0.9,
      0.51,
      side < 0 ? khaki : iron,
    );
    part(tent, side * 1.65, 0.44, 2.93, 0.48, 0.41, 0.13, wood);
  }
}
for (let j = 0; j < 20; j++) {
  const a = (j * pi) / 10;
  part(
    site,
    Math.cos(a) * 1.48,
    0.21,
    Math.sin(a) * 1.48,
    0.61,
    0.48,
    0.6,
    0x867969,
    sphere,
  );
}
for (let i = 0; i < 5; i++) log(0, 0.24 + i * 0.08, 0, i * 1.2, 2);
for (let i = 0; i < 8; i++) {
  const f = part(
    site,
    Math.cos(i) * 0.45,
    0.88,
    Math.sin(i) * 0.46,
    0.72,
    1.4,
    0.74,
    0xff8822,
    cone,
  );
  (f as T.Mesh).material = new T.MeshBasicMaterial({
    color: i % 2 ? 0xff6327 : 0xffdd50,
  });
  flame.push(f);
}
const glow = new T.PointLight(0xff9137, 9, 7);
glow.position.set(0, 1.7, 0);
site.add(glow);
for (let i = 0; i < 12; i++)
  log(-6 + (i % 3) * 0.51, 0.21 + Math.floor(i / 3) * 0.43, 1, 0, 1.4);
part(site, -5, 0.43, -2, 0.96, 0.85, 0.96, wood, cylinder);
part(site, -5, 1.06, -2, 0.4, 0.45, 0.4, khaki, cylinder);
for (const x of [-3, 3]) log(x, 0.32, 0);
log(0, 0.32, 3, pi / 2);
part(site, 5, 1, -1, 1.8, 0.57, 1, iron);
for (const s of [-1, 1]) part(site, 5 + s * 0.72, 0.5, -1, 0.12, 1, 0.12, iron);
for (let i = -3; i <= 3; i++) {
  part(site, 5 + i * 0.23, 1.33, -1, 0.07, 0.07, 1.06, 0xb7b2ac);
  if (i % 2)
    part(site, 5 + i * 0.23, 1.47, -1, 0.17, 0.17, 0.72, 0xaa4324, sphere);
}
part(site, -4, 3.5, 8, 0.13, 7, 0.13, wood);
part(site, -2.8, 6.12, 8, 2.4, 1.35, 0.1, 0x267d6a);
sign(site, "CAMP", -2.8, 6.15, 8.07, 2.18, 0.74);
for (const s of [-1, 1]) {
  part(site, s * 4, 1.25, 8, 0.17, 2.5, 0.17, wood);
  part(site, s * 4, 2.52, 8, 0.46, 0.64, 0.46, 0xffcc48);
  part(site, s * 4, 2.94, 8, 0.74, 0.36, 0.74, iron, cone);
}
for (const [i, [x, z, a]] of [
  [-5, -3, 0],
  [5, -2, 0],
  [0, 2.9, pi],
  [-3, 0, pi / 2],
  [3, 0, -pi / 2],
  [-5, 2, 0],
].entries()) {
  const root = new T.Group(),
    arms: T.Group[] = [],
    legs: T.Mesh[] = [];
  site.add(root);
  const seated = i >= 2 && i < 5;
  root.position.set(x, seated ? -0.14 : 0, z);
  root.rotation.y = a;
  part(root, 0, 1.14, 0, 0.56, 0.67, 0.4, khaki);
  part(root, 0, 1.74, 0, 0.49, 0.5, 0.49, skin, sphere);
  part(root, 0, 1.94, 0, 0.65, 0.2, 0.62, 0x285644, cylinder);
  part(root, 0, 1.44, 0.05, 0.54, 0.11, 0.44, 0xd03e23);
  part(root, 0, 1.27, 0.25, 0.13, 0.31, 0.06, 0xd03e23);
  for (const s of [-1, 1]) {
    part(root, s * 0.096, 1.78, 0.224, 0.046, 0.054, 0.03, iron);
    const arm = new T.Group();
    root.add(arm);
    arm.position.set(0.35 * s, 1.4, 0);
    part(arm, 0, -0.17, 0, 0.16, 0.34, 0.2, khaki);
    part(arm, 0, -0.51, 0, 0.15, 0.4, 0.16, skin);
    arms.push(arm);
    const leg = part(
      root,
      s * 0.154,
      seated ? 0.75 : 0.43,
      seated ? 0.31 : 0,
      0.23,
      0.84,
      0.29,
      0x204736,
    );
    legs.push(leg);
    if (seated) {
      leg.rotation.x = -1.52;
      part(root, s * 0.154, 0.49, 0.68, 0.22, 0.7, 0.23, 0x204736);
    }
  }
  if (i === 0) {
    part(arms[0], 0.23, -0.88, 0, 0.12, 1.03, 0.12, wood);
    part(arms[0], 0.23, -1.34, 0.04, 0.16, 0.3, 0.49, iron);
  }
  if (i === 1) part(arms[1], 0, -0.97, 0, 0.07, 0.79, 0.07, 0xcacccd);
  if (i === 5)
    part(root, 0, 1.12, 0.55, 0.42, 1.36, 0.41, wood, cylinder).rotation.z =
      pi / 2;
  people.push({ root, arms, legs });
}
for (let i = -8; i <= 8; i++) {
  const y = 3.65 + 0.011 * i * i;
  part(site, i * 0.5, y, 8, 0.53, 0.034, 0.034, iron).rotation.z = 0.044 * i;
  const bulb = part(
    site,
    i * 0.5,
    y - 0.1,
    8,
    0.145,
    0.2,
    0.145,
    0xffda73,
    sphere,
  );
  bulb.castShadow = false;
}
for (const s of [-1, 1]) part(site, s * 4, 3.4, 8, 0.095, 2.02, 0.09, wood);
for (let j = 0; j < 35; j++) {
  const a = j * 2.4,
    r = 4 + Math.sin(j) * 0.91;
  part(
    site,
    Math.cos(a) * r,
    0.016,
    Math.sin(a) * r,
    0.46,
    0.05,
    0.31,
    j % 2 ? 0xa38c65 : 0xc2b290,
    sphere,
  );
}
batch(site);
export function camping(t: number, p: T.Vector3) {
  site.visible = site.position.distanceToSquared(p) < 150 ** 2;
  if (!site.visible) return;
  glow.intensity = 10 + 2 * Math.sin(t * 13);
  flame.forEach((f, i) => {
    f.scale.y = 1.42 + 0.47 * Math.sin(i + t * 9);
    f.position.y = 0.48 + f.scale.y * 0.5;
    f.rotation.z = Math.sin(i + t * 6) * 0.23;
  });
  people.forEach(({ root, arms, legs }, i) => {
    const a = t * 3 + i;
    if (i === 5) {
      root.position.z = 3 + 3 * Math.sin(t * 0.6);
      root.rotation.y = 1.57 * (1 - Math.tanh(10 * Math.cos(t * 0.6)));
      legs.forEach((l, k) => (l.rotation.x = 0.46 * Math.sin(t * 6 + k * pi)));
    }
    arms.forEach((v, j) => {
      v.rotation.x =
        i === 0
          ? -1.98 + 0.78 * Math.sin(a)
          : i === 1
            ? -1.45 + 0.22 * Math.sin(a)
            : i === 5
              ? -1.19
              : -0.72 + 0.34 * Math.sin(a + j);
      v.rotation.z = i === 0 ? (j ? -0.36 : 0.36) : 0;
    });
  });
}
