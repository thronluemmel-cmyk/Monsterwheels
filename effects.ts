import * as T from "three";
import { scene, ground, pi } from "./world";
import { trackTruck } from "./models";
const trucks = [0, 1, 2].map(trackTruck);
import { dirt } from "./courses";
const { lap, route } = dirt;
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
      Math.abs(x) < 8 && Math.abs(yaw) < 0.35 && z > 67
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
        : (ground(x + Math.sin(yaw), z + Math.cos(yaw)) -
            ground(x - Math.sin(yaw), z - Math.cos(yaw))) *
          0.5;
    car.root.rotation.set(
      -Math.atan(slope),
      yaw,
      Math.atan(
        (ground(x + Math.cos(yaw), z - Math.sin(yaw)) -
          ground(x - Math.cos(yaw), z + Math.sin(yaw))) *
          0.5,
      ),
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
import { register } from "./streets";
export { city } from "./streets";
for (let i = 0; i < 26; i++) {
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
    if(prof){
      const wing=b(side*1.22,1.52,-1.34,.16,1.64,1.97,0x7432aa);
      wing.rotation.z=-side*.62;
      for(let j=0;j<3;j++)
        b(side*1.23,1.56,-2.14+j*.73,.21,1.76,.08,0xc66fff).rotation.z=-side*.62;
    }
  }
  if(prof){
    g.name="Dr. Funke";
    const orb=new T.SphereGeometry(.5,14,10),spike=new T.ConeGeometry(.5,1,8);
    const metal=0x273450,skin=0xe9915a,ice=0x38faff,cream=0xfff6da;
    const ball=(x:number,y:number,z:number,w:number,h:number,d:number,col:number)=>
      part(g,x,y,z,w,h,d,col,orb);
    ball(0,1.72,-.17,1.06,1.03,.86,0xeceaf7);
    ball(0,2.38,-.1,1.14,1.23,1,skin);
    ball(0,2.57,-.36,1.31,1.15,.88,0xe6ecff);
    ball(0,2.28,.431,.204,.188,.225,0xfcac75);
    ball(0,2.075,.326,.44,.17,.092,0x502332);
    ball(0,2.11,.368,.325,.061,.05,cream);
    b(0,2.47,.428,.21,.076,.073,metal);
    ball(0,1.755,.298,.137,.157,.151,ice);
    for(const s of [-1,1]){
      ball(s*.55,2.32,-.052,.22,.33,.23,skin);
      ball(s*.55,2.42,-.105,.18,.43,.43,metal);
      ball(s*.63,2.43,-.11,.07,.29,.26,ice);
      for(let j=0;j<5;j++){
        const tuft=part(g,s*(.16+j*.126),3.12-j*.122,-.27,.41,.88-j*.065,.56,j%2?0xcbd6fb:0xf9fcff,spike);
        tuft.rotation.set(-.35-j*.11,0,-s*(.23+j*.245));
      }
      ball(s*.251,2.455,.361,.528,.457,.187,metal);
      ball(s*.251,2.46,.419,.43,.36,.15,ice);
      ball(s*.246,2.465,.475,.315,.268,.07,0x0b436b);
      ball(s*.216,2.45,.511,.115,.162,.042,0x0c1a34);
      ball(s*.264,2.518,.518,.086,.073,.035,0xffffff);
      ball(s*.283,2.697,.367,.472,.114,.166,0xf6f7ff).rotation.z=s*.31;
      ball(s*.113,2.176,.431,.303,.107,.099,cream).rotation.z=s*.23;
      b(s*.24,1.807,.201,.18,.43,.107,0xaabbdc).rotation.z=-s*.69;
      ball(s*.152,1.76,.268,.263,.171,.101,0x8739b8).rotation.z=s*.22;
      ball(s*.524,1.638,.214,.306,.346,.83,0xeff4ff).rotation.x=.26;
      ball(s*.385,1.54,.588,.282,.242,.25,metal);
      ball(s*.405,1.56,1.923,.42,.283,.44,metal);
      ball(s*.406,1.607,2.012,.29,.173,.315,0xff6824);
      ball(s*.402,1.632,2.147,.09,.13,.076,0x151925);
      part(g,s*.53,1.72,1.46,.223,.812,.3,cream,spike).rotation.set(-.7,0,-s*.34);
      ball(s*.31,1.26,2.585,.139,.095,.137,metal);
      for(let k=0;k<4;k++)
        part(g,s*(.096+k*.142),.83,2.552,.126,.205,.117,cream,spike).rotation.x=pi;
    }
    part(g,0,1.5,.57,1,1,1,metal,new T.TorusGeometry(.38,.053,6,16)).rotation.x=-.44;
    ball(0,1.167,1.78,1.63,.83,1.75,0x38aa44);
    ball(0,1.118,2.338,1.47,.55,.72,c);
    ball(0,.758,2.34,1.39,.31,.627,metal);
    for (let j = 0; j < 8; j++) {
      b(0, 1 + j * 0.14, -2 - j * 0.25, 0.74 - j * 0.07, 0.51, 0.55, c);
      b(0, 1.35 + j * 0.14, -2 - j * 0.25, 0.24, 0.35, 0.29, 0xff6111);
    }
  }
  batch(g);
  if (i === 22) {
    g.position.set(-75, 0, -198.5);
    continue;
  }
  register(g, i === 20 ? light : [], i);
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
const hunter = person(true);
actors.push((t) => {
  const a = t * 0.22;
  hunter.g.position.set(87 + Math.sin(a) * 4, 0, 116 + Math.cos(a) * 1.5);
  hunter.g.rotation.y = Math.atan2(4 * Math.cos(a), -1.5 * Math.sin(a));
  hunter.legs.forEach(
    (v, j) => (v.rotation.x = 0.35 * Math.sin(4 * t + j * pi)),
  );
});
let clock = 0;
export function life(dt: number) {
  clock += dt;
  for (const tick of actors) tick(clock, dt);
}
