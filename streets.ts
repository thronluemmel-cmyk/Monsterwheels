import * as T from "three";
import { sweep } from "./drift";
import { part, sign } from "./world";
// Intersections are numbered west to east, then north to south.
const nodes = Array.from(
  { length: 144 },
  (_, i) => new T.Vector2((i % 9) * 50 - 200, Math.floor(i / 9) * 40 - 630),
);
const exits = nodes.map((v, i) =>
  [i - 9, i + 9, i - 1, i + 1].filter(
    (j) => nodes[j] && nodes[j].distanceTo(v) <= 50,
  ),
);
const recent = new Map<number, number>(),
  visits = new Map<number, number>();
let time = 0;
const key = (a: number, b: number) => a * 144 + b;
// Each sweeper visits both lanes of every street, with the second half a tour ahead.
function circuit() {
  const unused = exits.map((e) => e.slice()),
    stack = [0],
    out: number[] = [];
  while (stack.length) {
    const end = stack[stack.length - 1],
      prev = stack[stack.length - 2],
      list = unused[end];
    if (!list.length) {
      out.push(stack.pop()!);
      continue;
    }
    const ahead = list.indexOf(end + end - prev),
      turn = list.findIndex((v) => v !== prev);
    stack.push(list.splice(Math.max(0, ahead >= 0 ? ahead : turn), 1)[0]);
  }
  out.pop();
  return out;
}
const itinerary = circuit();
function lane(a: number, b: number) {
  const dir = nodes[b].clone().sub(nodes[a]).normalize();
  return { dir, side: new T.Vector2(-dir.y, dir.x).multiplyScalar(2.85) };
}
function segment(a: number, b: number, c: number) {
  const A = lane(a, b),
    B = lane(b, c),
    corner = nodes[b];
  const start = nodes[a].clone().add(A.side).addScaledVector(A.dir, 9);
  const entry = corner.clone().add(A.side).addScaledVector(A.dir, -9);
  const end = corner.clone().add(B.side).addScaledVector(B.dir, 9);
  const turn = new T.CubicBezierCurve(
    entry,
    entry.clone().addScaledVector(A.dir, 5),
    end.clone().addScaledVector(B.dir, -5),
    end,
  );
  turn.arcLengthDivisions = 16;
  const road = entry.distanceTo(start);
  return { start, dir: A.dir, turn, road, length: road + turn.getLength() };
}
type Agent = {
  g: T.Group;
  light: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[];
  pace: number;
  a: number;
  b: number;
  c: number;
  index: number;
  leg: ReturnType<typeof segment>;
  dist: number;
  offset: number;
  yielding: boolean;
  passed: boolean;
  delay: number;
  clean: number;
  brush: T.Group[];
};
const drivers: Agent[] = [];
function choose(a: number, b: number) {
  let score = Infinity,
    best = a;
  for (const c of exits[b]) {
    if (c === a) continue;
    const k = key(b, c);
    const traffic = drivers.filter(
      (o) => (o.a === b && o.b === c) || (o.b === b && o.c === c),
    ).length;
    const cost =
      traffic * 6 +
      Math.max(0, 8 - (time - (recent.get(k) ?? -10))) +
      Math.random() * 3 +
      (visits.get(k) ?? 0) * 0.24;
    if (cost < score) {
      score = cost;
      best = c;
    }
  }
  recent.set(key(b, best), time);
  return best;
}
export function register(g: Agent["g"], light: Agent["light"], i: number) {
  const index = i >= 24 ? ((i - 24) * itinerary.length) / 2 : -1;
  const a = index >= 0 ? itinerary[index] : (i * 53 + 29) % 144;
  const b = index >= 0 ? itinerary[index + 1] : exits[a][i % exits[a].length];
  const c = index >= 0 ? itinerary[index + 2] : choose(a, b);
  const brush: T.Group[] = [];
  if (index >= 0) {
    part(g, 0, 1.7, -0.85, 2.1, 1.85, 2.7, 0xf49714);
    part(g, 0, 2.7, -0.85, 2.13, 0.14, 2.73, 0xd3e0de);
    sign(g, "CITY CLEAN", 0, 1.78, -2.23, 1.86, 0.52, Math.PI);
    part(g, 0, 2.32, 1.4, 0.4, 0.42, 0.4, 0xffbb1d);
    for (const side of [-1, 1]) {
      const arm = new T.Group();
      g.add(arm);
      arm.position.set(side * 1.25, 0.18, 2);
      brush.push(arm);
      part(g, side * 1.08, 1.52, -0.96, 0.08, 0.42, 2.45, 0xf3f7de);
      part(
        arm,
        0,
        0.2,
        0,
        1.95,
        0.28,
        1.95,
        0xe08719,
        new T.CylinderGeometry(0.42, 0.5, 1, 16),
      );
      for (let j = 0; j < 8; j++)
        part(
          arm,
          0.92 * Math.cos((j * Math.PI) / 4),
          0,
          0.92 * Math.sin((j * Math.PI) / 4),
          0.38,
          0.29,
          0.38,
          j % 2 ? 0x18202d : 0x525d66,
        );
    }
  }
  drivers.push({
    g,
    light,
    a,
    b,
    c,
    index,
    brush,
    leg: segment(a, b, c),
    dist: 5 + (i % 13),
    pace: index >= 0 ? 7 : i === 23 ? 16 : 9 + (i % 5),
    offset: 0,
    yielding: false,
    passed: false,
    delay: 0,
    clean: 0,
  });
}
const pos = new T.Vector2(),
  tangent = new T.Vector2();
export function city(
  dt: number,
  p: T.Vector3,
  driving: boolean,
  free: (x: number, z: number, r: number) => boolean,
  sirenYaw?: number,
) {
  time += dt;
  let hit = false;
  const emergency=driving && sirenYaw!==undefined && p.y<2.8;
  const fx=Math.sin(sirenYaw??0), fz=Math.cos(sirenYaw??0);
  for (const m of drivers) {
    let l = m.leg;
    const ax=m.g.position.x-p.x, az=m.g.position.z-p.z;
    const ahead=ax*fx+az*fz, sideGap=Math.abs(ax*fz-az*fx);
    // Keep intersections clear. Cross traffic waits before the junction,
    // vehicles already crossing finish their turn before pulling over.
    const parallel=Math.abs(l.dir.x*fx+l.dir.y*fz)>.72;
    if(!emergency || sideGap>24 || ahead>12) m.passed=false;
    else if(m.yielding && ahead< -10) m.passed=true;
    const alert=emergency && !m.passed && ahead> -4 && ahead<64 && sideGap<(parallel?10:21);
    const straight=m.c-m.b===m.b-m.a;
    const crossing=m.dist>l.road && !straight;
    const stop=alert && !crossing && (parallel || sideGap>8);
    m.yielding=stop || (m.yielding && emergency && !m.passed && ahead> -10 && ahead<68 && sideGap<22 && !crossing);
    const entering = m.dist >= l.road - 0.35 && m.dist <= l.road;
    const wait = drivers.some(
      (o) =>
        o !== m &&
        ((o.a === m.a &&
          o.b === m.b &&
          o.dist > m.dist &&
          o.dist - m.dist < 6.7) ||
          (entering &&
            ((o.b === m.b && o.dist > o.leg.road) ||
              (o.a === m.b && o.b === m.c && o.dist < 7)))),
    );
    m.delay = Math.max(0, m.delay - dt);
    const follow=m.passed && parallel && sideGap<5 && ahead<0 && ahead> -9;
    if (!wait && !m.delay && !m.yielding && !follow)
      m.dist +=
        dt *
        (m.dist >= l.road && m.c - m.b !== m.b - m.a
          ? Math.min(m.pace, 7)
          : m.pace);
    if (m.dist >= l.length) {
      m.dist -= l.length;
      const k = key(m.a, m.b);
      visits.set(k, (visits.get(k) ?? 0) + 1);
      m.a = m.b;
      m.b = m.c;
      if (m.index >= 0) {
        m.index = (m.index + 1) % itinerary.length;
        m.c = itinerary[(m.index + 2) % itinerary.length];
      } else m.c = choose(m.a, m.b);
      m.leg = l = segment(m.a, m.b, m.c);
    }
    if (m.dist <= l.road) {
      pos.copy(l.start).addScaledVector(l.dir, m.dist);
      tangent.copy(l.dir);
    } else {
      const t = (m.dist - l.road) / (l.length - l.road);
      l.turn.getPointAt(t, pos);
      l.turn.getTangentAt(t, tangent);
    }
    const s = tangent.x,
      c = tangent.y;
    const shoulder=m.yielding ? (m.index>=0?-2.8:-3.45) : 0;
    const lateral=shoulder-m.offset;
    m.offset=T.MathUtils.damp(m.offset,shoulder,m.yielding?5:2,dt);
    const dx = p.x - pos.x - c * m.offset,
      dz = p.z - pos.y + s * m.offset,
      across = dx * c - dz * s,
      along = dx * s + dz * c;
    if (
      driving &&
      p.y < 2.8 &&
      Math.abs(across) < 2.44 &&
      Math.abs(along) < 4.4
    ) {
      const side = 2.44 - Math.abs(across),
        end = 4.4 - Math.abs(along);
      const u = side < end ? side * Math.sign(across || 1) : 0,
        v = side >= end ? end * Math.sign(along || 1) : 0;
      const x = p.x + (u * c + v * s) * 0.45,
        z = p.z + (-u * s + v * c) * 0.45;
      const ok = free(x, z, 2.35);
      if (ok) {
        p.x = x;
        p.z = z;
      }
      m.offset = T.MathUtils.clamp(m.offset - u * (ok ? 0.55 : 1), m.yielding?-3.6:-2.6, 2.6);
      m.dist = T.MathUtils.clamp(
        m.dist - v * (ok ? 0.55 : 1),
        0,
        l.length - 0.001,
      );
      m.delay = 0.32;
      hit = true;
    }
    m.g.position.set(pos.x + c * m.offset, 0, pos.y - s * m.offset);
    m.g.rotation.y = Math.atan2(s, c) + lateral * 0.065;
    if (m.index >= 0) {
      m.brush.forEach((v, j) => (v.rotation.y += dt * (j ? 11 : -11)));
      if ((m.clean -= dt) <= 0) {
        sweep(m.g.position.x + s * 2, m.g.position.z + c * 2);
        m.clean = 0.09;
      }
    }
    m.light.forEach((v, j) => {
      v.material.emissive.setHex(Math.floor(time * 6) % 2 === j ? 0x108fff : 0);
      v.material.emissiveIntensity = 4;
    });
  }
  return hit;
}
