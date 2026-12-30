import * as T from "three";
import { formula } from "./courses";
import { scene, part, sign, batch, brand } from "./world";
const stands: T.Group[] = [];
const colors = [0xff3d35, 0x24cee5, 0xffc521, 0x235ccc, 0xffffff, 0x1b2843];
const fans: { x: number; y: number; z: number; i: number }[][] = [];
const block = new T.BoxGeometry();
const temp = new T.Object3D();
const steel = 0x20324b;
function stand(x: number, z: number, yaw: number, cols: number, rows: number) {
  const group = new T.Group();
  scene.add(group);
  group.position.set(x, 0, z);
  group.rotation.y = yaw;
  const w = cols * 1.35;
  const list: (typeof fans)[number] = [];
  for (let r = 0; r < rows; r++) {
    const y = 1.6 + r * 1.07,
      b = -r * 1.72;
    part(group, 0, y / 2, b, w, y, 1.77, steel);
    part(group, 0, y, b + 0.83, w, 0.12, 0.1, r % 2 ? 0xf04736 : 0xffffff);
    for (let j = 0; j < cols; j++) {
      const u = (j - (cols - 1) / 2) * 1.35,
        i = r * cols + j;
      part(group, u, y + 0.21, b, 1, 0.42, 0.89, colors[(r + j) % 2 ? 0 : 3]);
      if (i % 11 === 5) continue;
      const tone = [0xffc697, 0x9f6241, 0xe29d6e][i % 3];
      part(group, u, y + 0.8, b, 0.62, 0.75, 0.45, colors[(i * 7 + r) % 6]);
      part(group, u, y + 1.39, b, 0.44, 0.44, 0.43, tone);
      part(group, u, y + 1.64, b, 0.5, 0.13, 0.58, i % 3 ? steel : 0xff4933);
      for (const side of [-1, 1])
        part(
          group,
          u + side * 0.17,
          y + 0.47,
          b + 0.37,
          0.22,
          0.21,
          0.56,
          0x38435c,
        );
      list.push({ x: u, y: y + 1.04, z: b, i });
    }
  }
  const h = rows * 1.07 + 4.4;
  for (const side of [-1, 1])
    part(
      group,
      side * (w / 2 - 0.2),
      h / 2,
      2 - rows * 1.72,
      0.38,
      h,
      0.38,
      steel,
    );
  part(
    group,
    0,
    h,
    -rows * 0.8,
    w + 1,
    0.4,
    rows * 1.72 + 3,
    0xf5f2df,
  ).rotation.x = 0.075;
  sign(group,"NORDRING",0,h+.5,1.83,Math.min(w*.5,12),1.6);
  for(const side of [-1,1])brand(group,side*w*.37,h+1,1.9,Math.min(w*.23,5.6));
  batch(group);
  const limbs = new T.InstancedMesh(
    block,
    new T.MeshStandardMaterial(),
    list.length * 2 + 2 * list.filter((f) => f.i % 6 === 0).length,
  );
  limbs.frustumCulled = false;
  limbs.instanceMatrix.setUsage(T.DynamicDrawUsage);
  let n = 0;
  for (const f of list) {
    for (let j = 0; j < 2; j++) limbs.setColorAt(n++, new T.Color(0xf6b280));
    if (f.i % 6 === 0) {
      limbs.setColorAt(n++, new T.Color(0xffffff));
      limbs.setColorAt(n++, new T.Color(colors[Math.floor(f.i / 6) % 5]));
    }
  }
  group.add(limbs);
  stands.push(group);
  fans.push(list);
}
stand(405, -355, Math.PI / 2, 65, 6);
stand(238, -384, Math.PI / 2, 23, 4);
stand(237, -174, Math.PI / 2, 22, 4);
stand(331, -620, 0, 31, 5);
export function audience(t: number, p: T.Vector3) {
  stands.forEach((g, k) => {
    const dist = Math.hypot(p.x - g.position.x, p.z - g.position.z);
    g.visible = dist < 275;
    if (!g.visible) return;
    const m = g.children[g.children.length - 1] as T.InstancedMesh;
    let n = 0;
    function set(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      a: number,
    ) {
      temp.position.set(x, y, z);
      temp.scale.set(w, h, d);
      temp.rotation.z = a;
      temp.updateMatrix();
      m.setMatrixAt(n++, temp.matrix);
    }
    if (dist > 112 && m.userData.ready) return;
    for (const f of fans[k]) {
      const a = 0.43 * Math.sin(t * 5 + f.i * 1.71),
        q = dist < 67 ? 0.24 : 0.73;
      for (const s of [-1, 1]) {
        const rad = s * q + a;
        set(
          f.x + s * 0.34 - Math.sin(rad) * 0.34,
          f.y + Math.cos(rad) * 0.34,
          f.z + 0.1,
          0.15,
          0.78,
          0.17,
          rad,
        );
      }
      if (f.i % 6 === 0) {
        const x = f.x + 0.37 - Math.sin(a) * 1.4,
          y = f.y + Math.cos(a) * 1.4;
        set(
          (x + f.x + 0.37) / 2,
          (y + f.y) / 2,
          f.z + 0.15,
          0.05,
          1.44,
          0.05,
          a,
        );
        set(x + 0.37, y - 0.2, f.z + 0.15, 0.81, 0.53, 0.06, a * 0.64);
      }
    }
    m.instanceMatrix.needsUpdate = true;
    m.userData.ready = true;
  });
}
