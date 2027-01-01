import * as T from "three";
import { scene, fixed, part, sign, pi, batch, clamp } from "./world";
import { formula } from "./courses";
const { route, lap } = formula;
const station = (x: number, z: number) => formula.nearest(x, z, true);
const track = new T.Group();
scene.add(track);
const asphalt = 0x323944,
  red = 0xe53535,
  white = 0xf5f2e8,
  night = 0x132339;
// Shared edges prevent gaps on the outside of tight bends.
const segments = Math.ceil(lap / 3.5);
const pavement: number[] = [];
for (let i = 0; i < segments; i++) {
  const s = (i * lap) / segments,
    next = ((i + 1) * lap) / segments;
  const [x, z] = route(s);
  const [ax, az] = route(s, -12.6),
    [bx, bz] = route(s, 12.6),
    [cx, cz] = route(next, -12.6),
    [dx, dz] = route(next, 12.6);
  pavement.push(
    ax,
    0.026,
    az,
    cx,
    0.026,
    cz,
    bx,
    0.026,
    bz,
    bx,
    0.026,
    bz,
    cx,
    0.026,
    cz,
    dx,
    0.026,
    dz,
  );
  for (const side of [-1, 1]) {
    for (const edge of [11, 13]) {
      if (side === 1 && x > 420 && z > -460 && z < -316) continue;
      const [u, v] = route(s, side * edge),
        [b, c] = route(next, side * edge),
        curb = edge === 11;
      part(
        track,
        (u + b) / 2,
        curb ? 0.048 : 0.52,
        (v + c) / 2,
        curb ? 1.4 : 0.48,
        curb ? 0.042 : 1,
        Math.hypot(u - b, v - c) + 0.14,
        curb ? (i % 2 ? white : red) : i % 6 ? night : red,
      ).rotation.y = Math.atan2(b - u, c - v);
    }
  }
}
const road = new T.BufferGeometry();
road.setAttribute("position", new T.Float32BufferAttribute(pavement, 3));
road.computeVertexNormals();
// Wrap the aggregate and rubber streaks in track space, including across the lap seam.
const roadUV:number[]=[],repeats=Math.round(lap/37);
for(let i=0;i<segments;i++){
 const a=i/segments*repeats,b=(i+1)/segments*repeats;
 roadUV.push(0,a,0,b,1,a,1,a,0,b,1,b);
}
road.setAttribute("uv",new T.Float32BufferAttribute(roadUV,2));
function aggregate(){
 const n=512,bytes=new Uint8Array(n*n*4);
 let seed=73;
 for(let j=0;j<n;j++){
   const t=2*pi*j/n;
   for(let i=0;i<n;i++){
     seed=seed*16807%2147483647;
     const x=25.2*(i/n-.5),u=Math.abs(x-.33*Math.sin(t)-.07*Math.sin(3*t));
     const rut=Math.min(Math.abs(u-1.05),Math.abs(u-3.1),Math.abs(u-5.06));
     const line=Math.exp(-rut*rut*6);
     const grain=seed/2147483647-.5;
     const shade=T.MathUtils.clamp(221+grain*43-line*(27+9*Math.sin(t*2+x))-(i%57===0?13:0)+6*Math.sin(x*5+.9*Math.cos(t)),100,255);
     const index=4*(i+j*n);
     bytes[index]=bytes[index+1]=bytes[index+2]=shade;
     bytes[index+3]=255;
   }
 }
 const tex=new T.DataTexture(bytes,n,n);
 tex.wrapT=T.RepeatWrapping;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;
 return tex;
}
const racingSurface = new T.Mesh(
  road,
  new T.MeshStandardMaterial({
    color: asphalt, map:aggregate(),
    side: T.DoubleSide,
    roughness: 0.87,
  }),
);
racingSurface.receiveShadow = true;
scene.add(racingSurface);
part(track, 443, 0.01, -390, 20, 0.02, 132, 0x646e7a);
for (let j = 0; j < 20; j++)
  for (let k = 0; k < 2; k++)
    part(
      track,
      415.5 + j,
      0.045,
      -350 + k,
      1,
      0.05,
      1,
      (j + k) % 2 ? white : night,
    );
for (const x of [413, 437]) part(track, x, 3.8, -350, 0.6, 7.6, 0.6, night);
part(track, 425, 7, -350, 25, 2, 0.75, night);
for (const a of [0, pi])
  sign(
    track,
    "NORDRING   •   START / ZIEL",
    425,
    7,
    -350 + 0.4 * Math.cos(a),
    21,
    1.7,
    a,
  );
for (let i = 0; i < 10; i++) {
  const z = -439 + i * 10;
  part(track, 455, 2.4, z, 1, 4.8, 10, night);
  part(track, 451, 4.8, z, 10, 0.4, 10, i % 2 ? red : white);
  part(track, 451, 2.4, z - 4.88, 9, 4.8, 0.24, night);
  sign(track, "BOX " + String(i + 1).padStart(2,"0"), 446, 4.5, z, 7, 1, -pi / 2);
}
part(track, 448, 0.75, -429, 1.3, 1.5, 2.6, night);
part(track, 448, 2, -429, 0.32, 1.45, 3.1, 0x00d6cc);
sign(track, "RENNEN", 447.8, 2, -429, 2.9, 1, -pi / 2);
batch(track);
export const colors = [
  0xff3429, 0x06c1a8, 0x2662ff, 0xff9d13, 0xcd2cff, 0xe9eff5, 0xfc4894,
  0x70ed16, 0xffdc13, 0x506075,
];
function racer(i: number) {
  const root = new T.Group(),
    c = colors[i],
    wheels: T.Group[] = [];
  const b = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    col: number,
  ) => part(root, x, y, z, w, h, d, col);
  b(0, 0.29, 0, 1.36, 0.2, 4.5, night);
  b(0, 0.52, -0.65, 1.13, 0.53, 2.66, c);
  b(0, 0.47, 1.25, 0.47, 0.35, 2.2, c);
  b(0, 0.25, 2.22, 2.18, 0.15, 0.55, night);
  b(0, 0.87, -1.15, 0.52, 0.73, 1.06, c);
  b(0, 1.1, -2.05, 2, 0.22, 0.52, c);
  b(0, 0.78, -2, 0.23, 0.7, 0.12, night);
  part(
    root,
    0,
    0.94,
    0,
    0.29,
    0.32,
    0.29,
    white,
    new T.SphereGeometry(1, 12, 9),
  );
  b(0, 0.98, 0.2, 0.47, 0.13, 0.19, night);
  for (const side of [-1, 1]) {
    b(side * 0.69, 0.51, -0.26, 0.42, 0.46, 1.45, c);
    b(side * 0.73, 0.76, -0.28, 0.19, 0.04, 1.12, white);
    b(side * 0.98, 0.4, 2.24, 0.09, 0.38, 0.72, c);
    for (const end of [-1, 1]) {
      b(side * 0.61, 0.38, end * 1.49, 0.89, 0.11, 0.21, night);
      const tire = part(
        root,
        side * 1.02,
        0.405,
        end * 1.49,
        0.46,
        0.81,
        0.81,
        0x11151c,
        new T.CylinderGeometry(0.5, 0.5, 1, 16).rotateZ(pi / 2),
      );
      const hub = new T.Group();
      hub.position.copy(tire.position);
      root.add(hub);
      hub.add(tire);
      tire.position.set(0, 0, 0);
      wheels.push(hub);
      part(
        root,
        side * 1.26,
        0.405,
        end * 1.49,
        0.06,
        0.47,
        0.47,
        0x959daa,
        new T.CylinderGeometry(0.5, 0.5, 1, 14).rotateZ(pi / 2),
      );
    }
  }
  sign(root, "MW  " + (i + 1), 0, 1.11, -2.32, 1.66, 0.25, pi);
  root.visible = false;
  scene.add(root);
  return {
    root,
    wheels,
    yaw: 0,
    r: 0.405,
    truck: false,
    radius: 1.75,
    home: new T.Vector3(443, 0, -429),
    color: c,
    accent: white,
    max: 54,
    name: "Formel " + (i + 1),
  };
}
const racers = colors.map((_, i) => racer(i));
for (let j = 0; j < racers.length; j++) {
  const display = racers[j].root.clone();
  display.visible = true;
  display.position.set(451, 0, -439 + j * 10);
  display.rotation.y = -pi / 2;
  batch(display);
  scene.add(display);
}
let opponents: {
  car: (typeof racers)[number];
  s: number;
  lane: number;
  offset: number;
  pace: number;
}[] = [];
export const race = {
  phase: "",
  time: 0,
  s: 0,
  laps: 1,
  rank: 1,
  elapsed: 0,
  car: racers[0],
};
export function endRace() {
  racers.forEach((c) => (c.root.visible = false));
  document.getElementById("celebrate")?.remove();
  race.phase = "";
  opponents = [];
}
export function enter(i: number, versus: boolean) {
  endRace();
  Object.assign(race, {
    phase: "pit",
    time: 0,
    s: 0,
    laps: versus ? 3 : 1,
    rank: 1,
    elapsed: 0,
    car: racers[i],
  });
  const c = race.car;
  c.root.visible = true;
  c.root.position.copy(c.home);
  c.yaw = 0;
  c.root.rotation.set(0, 0, 0, "YXZ");
  if (versus)
    for (let k = 0; k < 3; k++) {
      const car = racers[(i + k + 1) % 10],
        lane = k % 2 ? -4 : 4,
        s = -7 - k * 7;
      car.root.visible = true;
      car.root.position.set(425 + lane, 0, -350 + s);
      car.root.rotation.set(0, 0, 0);
      opponents.push({ car, s, lane, offset: 0, pace: 21 + k * 2 });
    }
  return c;
}
export function grid(dt: number) {
  const c = race.car;
  if (race.phase === "finish") {
    race.elapsed += dt;
    return;
  }
  race.time += dt;
  if (race.phase === "pit") {
    const u = Math.min(1, race.time / 5),
      v = u * u * (3 - 2 * u);
    c.root.position.set(443 - 18 * v, 0, -429 + 79 * u);
    c.root.rotation.y = c.yaw = Math.atan2(-108 * u * (1 - u), 79);
    c.wheels.forEach((w) => (w.rotation.x += dt * 39));
    if (u === 1) {
      race.time = 0;
      race.phase = "count";
    }
  } else if (race.phase === "count" && race.time >= 3) {
    race.phase = "go";
    race.time = 0;
  }
}
export function lapStep(dt: number) {
  const p = race.car.root.position;
  race.time += dt;
  const s = station(p.x, p.z),
    delta = T.MathUtils.euclideanModulo(s - race.s + lap / 2, lap) - lap / 2;
  race.s += delta;
  const finish = lap * race.laps;
  const fraction =
    race.s >= finish && delta > 0
      ? clamp((finish - race.s + delta) / delta, 0, 1)
      : 1;
  race.rank = 1;
  for (const o of opponents) {
    const turn = route(o.s + 25)[2] - route(o.s)[2];
    const pace = o.pace / (1 + 0.85 * Math.abs(Math.sin(turn / 2)));
    if (o.s < finish) o.s += dt * pace * fraction;
    if (o.s >= finish || o.s > race.s) race.rank++;
    if (o.s >= finish) {
      o.car.root.visible = false;
      continue;
    }
    o.offset *= Math.exp(-dt * 1.8);
    const [x, z, a] = route(o.s, o.lane + o.offset),
      v = o.car.root;
    v.position.set(x, 0, z);
    v.rotation.y = a;
    o.car.wheels.forEach((w) => (w.rotation.x += (pace * dt) / 0.405));
    const side = (x - p.x) * Math.cos(a) - (z - p.z) * Math.sin(a),
      along = (x - p.x) * Math.sin(a) + (z - p.z) * Math.cos(a);
    if (race.s < finish && Math.abs(along) < 4.6 && Math.abs(side) < 2.65) {
      const push =
        (side < 0 ? -1 : 1) * Math.min(0.36, (2.65 - Math.abs(side)) * 0.56);
      o.offset = clamp(o.offset + push, -10 - o.lane, 10 - o.lane);
      const u = p.x - push * Math.cos(a),
        w = p.z + push * Math.sin(a);
      if (inCircuit(u, w)) {
        p.x = u;
        p.z = w;
      }
    }
  }
  if (race.s >= finish) {
    race.phase = "finish";
    race.time -= dt * (1 - fraction);
    if (race.laps === 3 && race.rank === 1) celebrate();
  }
}
function celebrate() {
  const el = document.createElement("div");
  el.id = "celebrate";
  el.setAttribute("role", "status");
  el.innerHTML = `<div class="flag"><span></span></div>
  <svg class="champion" viewBox="0 0 420 340" role="img" aria-label="Siegerpokal für Platz eins">
    <defs>
      <linearGradient id="cupGold"><stop stop-color="#b64705"/><stop offset=".14" stop-color="#ffbc0c"/><stop offset=".31" stop-color="#fff5a2"/><stop offset=".48" stop-color="#ffcb22"/><stop offset=".75" stop-color="#e87900"/><stop offset=".92" stop-color="#ffdb39"/><stop offset="1" stop-color="#9b3c05"/></linearGradient>
      <linearGradient id="cupFire" x2="0" y2="1"><stop stop-color="#ff2932"/><stop offset=".58" stop-color="#ff7d00"/><stop offset="1" stop-color="#ffe63f"/></linearGradient>
      <linearGradient id="rubber"><stop stop-color="#080c1a"/><stop offset=".4" stop-color="#485166"/><stop offset=".8" stop-color="#161931"/><stop offset="1" stop-color="#080d18"/></linearGradient>
      <g id="wing">
        <path d="M139 175Q73 167 57 112L74 121Q61 87 13 39Q75 49 94 87L83 43Q149 88 139 175Z" fill="url(#cupFire)" stroke="#521230" stroke-width="6"/>
        <path d="M131 155Q91 150 86 120L101 128L70 78Q98 95 108 112L106 89Q131 111 131 155Z" fill="#fff276"/>
        <path d="M126 91Q45 61 113 139L151 162" fill="none" stroke="url(#cupGold)" stroke-width="13"/>
      </g>
      <path id="glint" fill="#fff" d="M0 -22L4 -4L22 0L4 4L0 22L-4 4L-22 0L-4 -4Z"/>
    </defs>
    <use href="#wing"/><use href="#wing" transform="translate(420) scale(-1 1)"/>
    <g fill="url(#cupGold)" stroke="#692407" stroke-width="5" stroke-linejoin="round">
      <path d="M190 179H230Q219 231 264 244V257H156V244Q201 231 190 179Z"/>
      <path d="M111 49H309Q299 186 210 206Q121 186 111 49Z"/>
      <rect x="101" y="36" width="218" height="23" rx="10"/>
      <rect x="181" y="199" width="58" height="14" rx="6"/>
      <rect x="142" y="246" width="136" height="16" rx="6"/>
      <path d="M137 70Q145 141 183 166" stroke="#fffbc5" stroke-width="7" fill="none"/>
      <circle cx="210" cy="122" r="52" fill="#1e2544" stroke="#fded89"/>
      <path d="M179 106L207 83H235L223 145H237L233 161H177L180 145H196L204 109L188 119Z" stroke="#fc9014" stroke-width="2"/>
    </g>
    <rect x="119" y="260" width="182" height="57" rx="20" fill="url(#rubber)" stroke="#090b15" stroke-width="6"/>
    <path d="M131 274H289M131 302H289" stroke="#080819" stroke-width="11" stroke-dasharray="14 6"/>
    <rect x="146" y="269" width="128" height="38" rx="6" fill="url(#cupGold)"/>
    <text x="210" y="296" text-anchor="middle" fill="#381627" font-size="24" font-weight="1000" font-style="italic">SIEGER</text>
    <use href="#glint" x="143" y="42"/><use href="#glint" x="275" y="144"/><use href="#glint" x="167" y="246"/>
  </svg>`;

  for (let i = 0; i < 145; i++) {
    const c = document.createElement("i");
    c.style.cssText =
      "left:" +
      Math.random() * 100 +
      "%;background:hsl(" +
      Math.random() * 360 +
      " 100% 63%);animation-duration:" +
      (1.3 + Math.random() * 1.8) +
      "s;animation-delay:" +
      -Math.random() * 2 +
      "s";
    el.append(c);
  }
  document.body.append(el);
}
export function inCircuit(x: number, z: number) {
  return formula.nearest(x, z) < 11.2;
}
export function timing() {
  const time = race.time.toFixed(3).replace(".", ",") + " s";
  return race.phase === "pit"
    ? "Zur Startlinie …"
    : race.phase === "count"
      ? String(Math.ceil(3 - race.time))
      : race.phase === "finish"
        ? (race.laps === 1
            ? "Zeit"
            : race.rank === 1
              ? "Gewonnen! · Platz 1"
              : "Platz " + race.rank) +
          " · " +
          time
        : race.time < 0.9
          ? "LOS!"
          : "Runde " +
            Math.max(1, 1 + Math.floor(race.s / lap)) +
            "/" +
            race.laps +
            (race.laps === 3 ? " · Platz " + race.rank + "/4" : "") +
            " · " +
            time;
}
