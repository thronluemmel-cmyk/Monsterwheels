import * as T from "three";
import {
  scene,
  part,
  coast,
  blocked,
  lake,
  clamp,
  pi,
  batch,
  mudDepth,
  waterHole,
  ground,
} from "./world";

const round = new T.SphereGeometry(1, 14, 10),
  fin = new T.ConeGeometry(1, 1, 6);
function oval(
  g: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: number,
  geo: T.BufferGeometry = round,
) {
  return part(g, x, y, z, w, h, d, c, geo);
}
const ink = 0x141619,
  cream = 0xffecd4;
function mammal(seal: boolean, i: number) {
  const group = new T.Group(),
    body = new T.Group(),
    head = new T.Group();
  group.add(body);
  body.add(head);
  scene.add(group);
  const coat = seal
    ? [0x718493, 0x899aa4, 0x526372][i % 3]
    : [0xbe7940, 0x9d5429, 0xc3894e][i % 3];
  const light = seal ? 0xcad4d7 : 0xd19a5f;
  const limbs: T.Mesh[] = [];
  oval(body, 0, 0.53, 0, 0.52, 0.52, seal ? 1.18 : 0.82, coat);
  oval(body, 0, 0.39, 0.2, 0.48, 0.38, 0.72, light);
  if (seal) {
    oval(body, 0, 0.43, -0.82, 0.35, 0.32, 0.78, coat);
    oval(body, 0, 0.78, 0.62, 0.44, 0.61, 0.45, coat).rotation.x = 0.36;
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4;
      oval(
        body,
        0.43 * Math.sin(a),
        0.53 + 0.47 * Math.cos(a),
        0.55 * Math.cos(j * 4),
        0.081,
        0.065,
        0.115,
        0x526471,
      );
    }
  }
  head.position.set(0, seal ? 1.12 : 0.94, 0.77);
  oval(head, 0, 0, 0, 0.42, 0.4, 0.46, coat);
  oval(head, 0, -0.08, 0.32, 0.36, 0.28, 0.3, seal ? light : 0x804723);
  for (const side of [-1, 1]) {
    if (!seal) {
      oval(head, 0.26 * side, 0.33, -0.12, 0.112, 0.14, 0.08, 0x56301c);
      oval(head, 0.26 * side, 0.35, -0.06, 0.072, 0.089, 0.036, 0xe29b7a);
      oval(head, 0.12 * side, -0.04, 0.595, 0.05, 0.038, 0.03, ink);
    } else {
      oval(head, 0.125 * side, -0.093, 0.51, 0.167, 0.137, 0.135, cream);
      for (let j = 0; j < 3; j++)
        oval(
          head,
          0.31 * side,
          -0.08 - j * 0.046,
          0.58,
          0.24,
          0.009,
          0.012,
          cream,
        ).rotation.z = side * (0.18 - j * 0.18);
    }
    oval(head, 0.296 * side, 0.092, 0.298, 0.078, 0.082, 0.077, ink);
    oval(head, 0.299 * side, 0.12, 0.362, 0.024, 0.024, 0.019, 0xffffff);
    for (const end of [-1, 1]) {
      const leg = seal
        ? oval(
            group,
            side * (end === 1 ? 0.59 : 0.17),
            0.16,
            end === 1 ? 0.22 : -1.55,
            0.18,
            0.09,
            0.46,
            coat,
          )
        : oval(
            group,
            side * 0.305,
            0.245,
            end * 0.48,
            0.139,
            0.275,
            0.14,
            0x633418,
          );
      leg.rotation.y = side * (seal ? -0.55 : 0.04);
      limbs.push(leg);
    }
  }
  if (seal) oval(head, 0, 0.013, 0.62, 0.092, 0.066, 0.059, ink);
  batch(head);
  batch(body);
  const size = (seal ? 1.07 : 0.96) * (i % 4 === 2 ? 0.76 : 1);
  group.scale.setScalar(size);
  return { group, body, head, limbs, seal };
}
function shark() {
  const g = new T.Group(),
    tail = new T.Group();
  scene.add(g);
  g.add(tail);
  tail.position.z = -1.24;
  const blue = 0x334f69;
  oval(g, 0, 0, 0.15, 0.61, 0.62, 2.1, blue);
  oval(g, 0, -0.23, 0.42, 0.57, 0.45, 1.81, 0xd3e0e0);
  oval(g, 0, 0.88, -0.15, 0.12, 1.25, 0.55, blue, fin).rotation.x = -0.33;
  oval(tail, 0, 0, -0.63, 0.32, 0.33, 1.18, blue);
  for (const s of [-1, 1]) {
    oval(tail, 0, s * 0.31, -1.62, 0.105, 1.32, 0.37, blue, fin).rotation.x =
      s > 0 ? -0.56 : pi + 0.56;
    oval(g, s * 0.83, 0.04, 0.16, 0.24, 1.63, 0.51, blue, fin).rotation.z =
      -s * 1.35;
    oval(g, s * 0.362, 0.125, 1.72, 0.071, 0.071, 0.086, ink);
    for (let j = 0; j < 3; j++)
      oval(g, s * 0.543, 0.04, 0.84 + j * 0.125, 0.034, 0.21, 0.023, ink);
  }
  batch(g);
  batch(tail);
  return { g, tail };
}
const polar = (a: number, r: number) =>
  new T.Vector3(lake.x + r * Math.sin(a), 0, lake.z + r * Math.cos(a));
// Choose short, tree-free passages through the wooded bank.
function passage(start: number, limit: number) {
  for (let j = 0; j < 160; j++) {
    const a = start + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * 0.003;
    if (Math.abs(Math.abs(a) - pi / 2) < .15) continue;
    let clear = true;
    for (let k = 0; k < 200; k++) {
      const phase = (k * pi) / 100,
        u = a + 0.009 * Math.sin(phase);
      const depth =
        (limit + 14) * 0.5 * clamp(Math.cos(phase) * 1.24, -1, 1) +
        (limit - 14) * 0.5;
      if (depth < 0) continue;
      const p = polar(u, coast(u) + depth);
      if (p.z > 894 || blocked(p.x, p.z, 1.2, 1.1)) {
        clear = false;
        break;
      }
    }
    if (clear) return a;
  }
  return Math.abs(Math.abs(start)-pi/2)<.15?Math.sign(start)*(pi/2-.16):start;
}
const herd = [
  3.09, 3.24, 2.82, 3.48, 2.31, 2.08, 1.41, 1.29, 0.19, -0.24, -1.1, -1.24,
  -2.05, -2.24,
].map((a, i) => {
  const angle = passage(a, i < 4 ? 5 : 21);
  return { ...mammal(i % 2 === 1, i), angle, limit: i < 4 ? 5 : 21 };
});
const nursery=Array.from({length:6},shark);
const sharks = Array.from({ length: 6 }, shark);
function swim(i: number, t: number) {
  const a = t * (0.048 + i * 0.002) + i * 1.08 + pi;
  return polar(a, coast(a) * (0.79 + 0.073 * Math.sin(3 * a + i)));
}
let leapAt = 0,
  jumper = 0;
export function wildlife(t: number, player: T.Vector3) {
  const atTank=Math.hypot(player.x-120,player.z-529)<90;
  nursery.forEach(({g,tail},i)=>{
    g.visible=atTank;
    if(!atTank)return;
    const a=t*.22+i*2.09,side=i%2?1:-1,over=i>=4;
    const rx=over?9:2.52,rz=over?10:11.6;
    g.scale.setScalar(.52+.06*(i%2));
    g.position.set(120+(over?0:side*8.95)+rx*Math.sin(a),
      (over?8.42:i<2?3.18:5.27)+.32*Math.sin(a*2),529+rz*Math.cos(a));
    g.rotation.y=Math.atan2(rx*Math.cos(a),-rz*Math.sin(a));
    tail.rotation.y=.4*Math.sin(t*5+i);
  });
  const near = player.z > 246;
  herd.forEach(({ group, head, body, limbs, seal, angle, limit }, i) => {
    if (!near) {
      group.visible = false;
      return;
    }
    const phase = t * (0.104 + 0.006 * (i % 4)) + i * 1.87;
    const d = clamp(Math.cos(phase) * 1.24, -1, 1);
    const depth = (limit + 14) * 0.5 * d + (limit - 14) * 0.5;
    const a = angle + 0.009 * Math.sin(phase);
    const p = polar(a, coast(a) + depth);
    group.visible = p.distanceToSquared(player) < 155 ** 2;
    group.position.copy(p);
    group.rotation.y =
      angle + Math.atan2(0.115 * Math.cos(phase), -Math.sin(phase));
    const wet = T.MathUtils.smoothstep(-depth, 0, 2.5);
    const gait = t * (seal ? 4 : 8) + i;
    const motion = 1 - T.MathUtils.smoothstep(Math.abs(d), 0.9, 1);
    group.position.y =
      wet * (-0.61 + 0.048 * Math.sin(t * 3 + i)) +
      (seal ? -0.085 : 0.024) * (1 - wet) +
      motion * 0.039 * Math.sin(gait);
    head.rotation.y = 0.27 * Math.sin(t * 1.48 + i);
    head.rotation.x = (seal ? -0.15 : 0.24) + 0.17 * Math.sin(t * 1.84 + i);
    body.rotation.x = seal ? 0.1 * Math.sin(gait) * motion : 0;
    limbs.forEach((v, j) => {
      v.rotation.x =
        motion * (j === 0 || j === 3 ? 1 : -1) * 0.52 * Math.sin(gait);
      if (seal)
        v.rotation.y = (j < 2 ? 1 : -1) * (0.51 + 0.32 * Math.sin(gait));
    });
  });
  if (near && t > leapAt + 2) {
    jumper = (jumper + 1 + Math.floor(Math.random() * 5)) % 6;
    leapAt = t + 3 + Math.random() * 7;
  }
  sharks.forEach(({ g, tail }, i) => {
    if (!near) {
      g.visible = false;
      return;
    }
    const p = swim(i, t),
      v = swim(i, t + 0.05).sub(p);
    g.visible = p.distanceToSquared(player) < 210 ** 2;
    g.position.copy(p);
    g.position.y = -0.19 + 0.105 * Math.sin(t * 2 + i);
    g.rotation.y = Math.atan2(v.x, v.z);
    const u = clamp((t - leapAt) / 1.7, 0, 1);
    g.rotation.x = 0;
    if (i === jumper && u > 0 && u < 1) {
      g.position.y += 18 * u * (1 - u);
      g.rotation.x = 0.93 * (2 * u - 1) * Math.min(1, 12 * u, 12 * (1 - u));
    }
    tail.rotation.y = 0.44 * Math.sin(t * 5 + i);
    g.rotation.z = 0.07 * Math.cos(t * 3 + i);
  });
}
const splats = new T.InstancedMesh(
  new T.DodecahedronGeometry(1),
  new T.MeshStandardMaterial({ color: 0xffffff }),
  120,
);
scene.add(splats);
splats.frustumCulled = false;
splats.count = 0;
const drops: {
  p: T.Vector3;
  v: T.Vector3;
  age: number;
  size: number;
  blue: boolean;
}[] = [];
const dummy = new T.Object3D();
let last = 0;
export function spray(
  t: number,
  car: { root: T.Object3D; wheels: T.Object3D[] } | undefined,
  speed: number,
) {
  const dt = Math.min(0.09, t - last);
  last = t;
  if (car && Math.abs(speed) > 2) {
    car.root.updateMatrixWorld(true);
    for (const wheel of car.wheels) {
      const p = wheel.getWorldPosition(new T.Vector3());
      if (
        mudDepth(p.x, p.z) < 0.055 ||
        car.root.position.y > ground(p.x, p.z) + 1.2
      )
        continue;
      p.y = ground(p.x, p.z) + 0.32;
      const side = Math.sign(wheel.position.x);
      for (let j = 0; j < Math.ceil(dt * 46) && drops.length < 120; j++) {
        const v = new T.Vector3(
          side * (1 + Math.random() * 4),
          1.2 + Math.random() * Math.min(5, Math.abs(speed) * 0.35),
          -speed * (0.08 + Math.random() * 0.24),
        ).applyQuaternion(car.root.quaternion);
        drops.push({
          p: p.clone(),
          v,
          age: 0,
          blue: waterHole(p.x, p.z),
          size: 0.045 + Math.random() * 0.115,
        });
      }
    }
  }
  for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i];
    d.age += dt;
    d.v.y -= 16 * dt;
    d.p.addScaledVector(d.v, dt);
    if (d.age > 0.83 || d.p.y < ground(d.p.x, d.p.z)) drops.splice(i, 1);
  }
  drops.forEach((d, i) => {
    dummy.position.copy(d.p);
    dummy.scale.set(d.size, d.size * 1.32, d.size);
    dummy.updateMatrix();
    splats.setMatrixAt(i, dummy.matrix);
    splats.setColorAt(i, new T.Color(d.blue ? 0x85e6ff : 0x683617));
  });
  if (splats.instanceColor) splats.instanceColor.needsUpdate = true;
  splats.count = drops.length;
  splats.visible = !!drops.length;
  splats.instanceMatrix.needsUpdate = true;
}
