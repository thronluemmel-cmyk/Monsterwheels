import * as T from "three";
import {
  scene,
  part,
  blocked,
  ground,
  pi,
  batch,
  ridgeDistance,
} from "./world";
const oval = new T.SphereGeometry(0.5, 10, 7),
  cone = new T.ConeGeometry(0.5, 1, 7);
export const herd: T.Group[] = [];
const motion: ((dt: number, t: number) => void)[] = [];
function spawn(
  kind: "deer" | "boar" | "goat",
  cx: number,
  cz: number,
  i: number,
) {
  const goat = kind === "goat",
    pig = kind === "boar",
    g = new T.Group(),
    head = new T.Group(),
    legs: T.Mesh[] = [];
  scene.add(g);
  g.add(head);
  g.name = kind;
  const coat = pig ? 0x583f33 : goat ? 0xe3d7c2 : i % 2 ? 0xa95928 : 0xc78044,
    feet = 0x34251e;
  const h = pig ? 0.67 : goat ? 0.84 : 1;
  part(g, 0, h, 0, pig ? 0.87 : 0.65, pig ? 0.87 : 0.71, 1.52, coat, oval);
  part(
    g,
    0,
    h - 0.13,
    -0.03,
    0.54,
    0.56,
    1.28,
    pig ? 0x513429 : 0xf0cd9d,
    oval,
  );
  part(g, 0, h + 0.09, -0.74, 0.19, 0.28, 0.2, pig ? feet : 0xffffff, oval);
  head.position.set(0, h + 0.08, 0.45);
  part(
    head,
    0,
    pig ? 0.03 : 0.24,
    0.23,
    0.42,
    pig ? 0.52 : 0.83,
    0.46,
    coat,
    oval,
  ).rotation.x = 0.48;
  const y = pig ? 0 : 0.57;
  part(head, 0, y, 0.45, 0.48, 0.44, 0.72, coat, oval);
  part(
    head,
    0,
    y - 0.09,
    0.76,
    pig ? 0.38 : 0.27,
    0.25,
    0.33,
    pig ? 0x9b6b5b : coat,
    oval,
  );
  part(
    head,
    0,
    y - 0.07,
    0.92,
    pig ? 0.26 : 0.18,
    0.14,
    0.08,
    pig ? 0x644337 : feet,
    oval,
  );
  for (const side of [-1, 1]) {
    part(head, side * 0.19, y + 0.08, 0.59, 0.08, 0.09, 0.08, 0x151720, oval);
    part(
      head,
      side * 0.2,
      y + 0.24,
      0.29,
      0.16,
      0.34,
      0.15,
      coat,
      oval,
    ).rotation.z = -side * 0.55;
    if (goat || (!pig && i % 3 === 0)) {
      part(
        head,
        side * 0.12,
        y + 0.37,
        0.38,
        0.12,
        0.54,
        0.12,
        feet,
        cone,
      ).rotation.x = -0.48;
      if (!goat)
        part(
          head,
          side * 0.16,
          y + 0.34,
          0.42,
          0.068,
          0.28,
          0.068,
          feet,
          cone,
        ).rotation.x = 0.67;
    }
    if (goat) part(head, 0, y - 0.27, 0.68, 0.12, 0.32, 0.13, feet, oval);
    if (pig)
      part(head, side * 0.165, -0.06, 0.79, 0.09, 0.18, 0.1, 0xf6efde, cone);
    for (const end of [-1, 1]) {
      const leg = part(
        g,
        side * 0.2,
        h * 0.45,
        end * 0.46,
        pig ? 0.17 : 0.11,
        h * 0.88,
        pig ? 0.2 : 0.13,
        coat,
      );
      legs.push(leg);
      part(leg, 0, -0.45, 0, 1.1, 0.2, 1.15, feet);
    }
  }
  // Keep joint meshes separate so their pivots still animate.
  batch(head);
  const size = 0.84 + 0.06 * (i % 4);
  g.scale.setScalar(size);
  const valid = (x: number, z: number) =>
    Math.hypot(x - cx, z - cz) < 32 &&
    (goat
      ? x > 248 && x < 427 && ridgeDistance(x, z) > 5.5
      : x > 56 && x < 223 && z > 81 && z < 515) &&
    !blocked(x, z, 1.25, ground(x, z));
  let x = cx,
    z = cz;
  for (let j = 0; j < 180 && !valid(x, z); j++) {
    x = cx + Math.cos(j * 2.4) * Math.sqrt(j);
    z = cz + Math.sin(j * 2.4) * Math.sqrt(j);
  }
  if (!valid(x, z)) return;
  herd.push(g);
  g.position.set(x, ground(x, z), z);
  let pause = i % 4,
    remaining = 0,
    yaw = i * 2.4,
    phase = 0;
  motion.push((dt, t) => {
    const p = g.position;
    if (pause > 0) {
      pause -= dt;
      head.rotation.x = 0.45 + 0.48 * Math.sin(t * 2 + i);
      return;
    }
    if (remaining <= 0) {
      for (let trial = 0; trial < 18; trial++) {
        const a = Math.random() * pi * 2,
          len = 3 + Math.random() * 12;
        let ok = true,
          last = p.y;
        for (let j = 0.45; j < len + 0.46; j += 0.45) {
          const u = p.x + j * Math.sin(a),
            v = p.z + j * Math.cos(a),
            e = ground(u, v);
          if (!valid(u, v) || Math.abs(last - e) > 0.42) {
            ok = false;
            break;
          }
          last = e;
        }
        if (ok) {
          yaw = a;
          remaining = len;
          break;
        }
      }
      if (remaining <= 0) {
        pause = 0.8;
        return;
      }
    }
    const delta = Math.atan2(
      Math.sin(yaw - g.rotation.y),
      Math.cos(yaw - g.rotation.y),
    );
    g.rotation.y += T.MathUtils.clamp(delta, -3 * dt, 3 * dt);
    if (Math.abs(delta) > 0.14) return;
    const step = Math.min(remaining, dt * (pig ? 1.03 : 1.55));
    p.x += step * Math.sin(yaw);
    p.z += step * Math.cos(yaw);
    p.y = ground(p.x, p.z);
    remaining -= step;
    phase += step * 4;
    head.rotation.x = (pig ? 0.32 : 0.08) + 0.07 * Math.sin(phase);
    legs.forEach(
      (v, j) =>
        (v.rotation.x = 0.4 * Math.sin(phase + (j === 0 || j === 3 ? 0 : pi))),
    );
    if (remaining <= 0) pause = 1 + Math.random() * 4;
  });
}
for (const [i, [x, z]] of [
  [78, 112],
  [98, 138],
  [186, 102],
  [124, 192],
  [196, 235],
  [72, 264],
  [97, 313],
  [184, 337],
  [166, 359],
  [201, 401],
  [77, 419],
  [144, 454],
  [192, 493],
  [94, 482],
].entries())
  spawn("deer", x, z, i);
for (const [i, [x, z]] of [
  [165, 141],
  [179, 169],
  [91, 219],
  [189, 288],
  [76, 371],
  [166, 429],
  [99, 499],
].entries())
  spawn("boar", x, z, i);
for (const [i, [x, z]] of [
  [281, 131],
  [309, 102],
  [346, 144],
  [370, 186],
  [330, 252],
  [300, 221],
  [266, 249],
].entries())
  spawn("goat", x, z, i);
export function roam(t: number, dt: number, p: T.Vector3) {
  motion.forEach((step, i) => {
    const a = herd[i];
    a.visible = a.position.distanceToSquared(p) < 110 * 110;
    if (a.visible) step(dt, t);
    else {
      a.userData.wait = (a.userData.wait || 0) + dt;
      if (a.userData.wait > 0.48) {
        step(a.userData.wait, t);
        a.userData.wait = 0;
      }
    }
  });
}
