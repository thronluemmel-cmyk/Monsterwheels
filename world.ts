import {snowHeight} from "./piste";
import {buildSpiral} from "./spiral";
import {residents,sidewalk} from "./people";
import { meadow } from "./meadow";
import { daylight, terrainFinish, canopy, towerShade } from "./daylight";
import { formula } from "./courses";
import * as T from "three";
export const scene = new T.Scene(),
  fixed = new T.Group();
daylight(scene);
const finish = terrainFinish();
scene.fog = new T.FogExp2(0xd3e6ee, 0.00565);
scene.add(fixed, new T.HemisphereLight(0xe1f2ff, 0xe9bc9c, 1.43));
export const sun = new T.DirectionalLight(0xffefd7, 3.02);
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
sun.shadow.radius=2;
export function followLight(p: T.Vector3) {
  showMeadow(p);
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
  const key = parent === fixed ? c + 0x1000000 : c;
  if (!mats.has(key))
    mats.set(
      key,
      new T.MeshStandardMaterial({
        color: c,
        roughness:
          c === glass
            ? 0.16
            : c === steel
              ? 0.36
              : c === black
                ? 0.89
                : parent === fixed
                  ? 0.72
                  : 0.38,
        metalness: c === glass ? 0.56 : c === steel ? 0.54 : 0.12,
      }),
    );
  const material = mats.get(key)!;
  if (!material.userData.finish) {
    material.userData.finish = true;
    material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        "varying float edgeLight;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
        edgeLight = clamp(position.y + .5, 0., 1.);`,
        );
      shader.fragmentShader =
        "varying float edgeLight;\n" +
        shader.fragmentShader
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
        diffuseColor.rgb *= mix(vec3(.83,.86,.90),vec3(1.06,1.035,1.),edgeLight);`,
          )
          .replace(
            "#include <opaque_fragment>",
            `float edge = 1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float rim = edge*edge*edge;
        float skyFacing = smoothstep(-.4,.75,(vec4(normal,0.) * viewMatrix).y);
        outgoingLight *= mix(vec3(.86,.87,.94),vec3(1.05,1.03,1.),skyFacing);
        outgoingLight += mix(vec3(.045,.065,.09),vec3(.16,.2,.26),skyFacing)*rim;
        vec3 worldN = (vec4(normal,0.) * viewMatrix).xyz;
        float bounce = max(0.,dot(worldN,vec3(.75,.28,-.6)));
        outgoingLight += vec3(.08,.125,.19)*bounce*bounce*(.25+edge*edge)*(1.-roughnessFactor*.65);
        // Warm highlights on sun-facing edges, cool ambient fill on shadow sides.
        float keyLight = max(0.,dot(worldN,vec3(-.5,.78,.39)));
        outgoingLight += vec3(.23,.135,.052)*keyLight*edge*edge*(1.-roughnessFactor*.55);
        outgoingLight *= mix(vec3(.94,.965,1.02),vec3(1.02,1.01,1.),keyLight);
        #include <opaque_fragment>`,
          );
    };
  }
  const m = new T.Mesh(geo, material);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
const wordmark=new T.TextureLoader().load("./monster-wheels.webp");
wordmark.colorSpace=T.SRGBColorSpace;
wordmark.anisotropy=4;
const ink=new T.MeshBasicMaterial({map:wordmark,alphaTest:.32});
export function brand(parent:T.Group,x:number,y:number,z:number,width:number,yaw=0) {
  const panel=new T.Mesh(new T.PlaneGeometry(width,width/2),ink);
  panel.position.set(x,y,z);
  panel.rotation.y=yaw;
  parent.add(panel);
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
export const annexBlocks:number[][]=[]; 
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
// Only loose stones carry an eighth entry. Guardrails use their original boxes.
const rollLimit=.64,bikeClearance=.63;
export function stoneRise(x:number,z:number){
  if(x < -116 || x>116 || z<18 || z>153)return 0;
  let height=0;
  for(const [a,b,,,,,,radius] of nearBumps(x,z)){
    if(!radius)continue;
    const h=radius*.29/.46;
    if(h>rollLimit)continue;
    const t=Math.max(0,1-((x-a)**2+(z-b)**2)/(radius+.67)**2);
    height=Math.max(height,h*t*t);
  }
  return height;
}
// Slide tangentially past larger stones, including a direct hit from rest.
export function stoneSlide(x:number,z:number,dx:number,dz:number,clear:(x:number,z:number)=>boolean){
  if(x < -117 || x>117 || z<17 || z>154)return false;
  const length=Math.hypot(dx,dz);
  for(const [a,b,,,h,,,radius] of nearBumps(x,z)){
    if(!radius||h<=rollLimit)continue;
    const dist=Math.hypot(x-a,z-b);
    if(!dist||dist>radius+bikeClearance+length)continue;
    const nx=(x-a)/dist,nz=(z-b)/dist;
    if(nx*dx+nz*dz>=0)continue;
    const tangent=dz*nx-dx*nz,side=tangent<0?-1:1;
    const step=Math.max(Math.abs(tangent),length*.52);
    for(const sign of [side,-side]){
      const u=x-sign*nz*step,v=z+sign*nx*step;
      if(clear(u,v))return {x:u,z:v};
    }
  }
  return false;
}
export const bounds = { west: -230, east: 1280, north: -653, south: 900 };
export const treeX=49.6,treeZ=7.6;
export function blocked(
  x: number,
  z: number,
  r: number,
  altitude = 0,
  truck = false,
  onHoof = false,
  amphibious = false,
  bike = false,
) {
  return (
    (altitude>4.9 && altitude<7.3 && Math.abs(x+51)<11.5+r && Math.abs(z+8.8)<7.6+r) ||
    (altitude<2 && ferryFence(x,z,r)) ||
    (altitude<5.4 && Math.hypot(x-treeX,z-treeZ)<r+(altitude>2.7?2.2:1.05)) ||
    (Math.abs(x-120)<14.2+r && Math.abs(z-529)<15+r && altitude>5.9 && altitude<10.2) ||
    (!amphibious &&
      z > 500 &&
      altitude < 1 && deckHeight(x,z)===undefined &&
      shore(x, z) < r &&
      !dock(x, z)) ||
    (!truck &&
      (onHoof || altitude < 1) &&
      nearBumps(x, z).some(
        ([a, b, w, d, t, c, s, rock]) =>
          bike && rock ? t>rollLimit && Math.hypot(x-a,z-b)<rock+bikeClearance :
          Math.hypot(
            Math.max(0, Math.abs((x - a) * c - (z - b) * s) - w),
            Math.max(0, Math.abs((x - a) * s + (z - b) * c) - d),
          ) < r,
      )) ||
    (z > -426 && z < -394 && altitude>42 && altitude<55 &&
      (Math.hypot(x+25,z+406)<5.2+r || Math.hypot(Math.abs(x+25)-6,z+410)<.9+r)) ||
    (Math.abs(x+275)<r+.6 && Math.abs(z+270)<8+r && altitude>2.65 && altitude<8.5) ||
    (Math.abs(x+350)<9+r && Math.abs(z+254)<7+r && altitude>1.3 && altitude<8.3) ||
    (Math.abs(x+417)<12+r && [-217,-245,-273].some(a=>Math.abs(z-a)<11+r) && altitude>3.1 && altitude<10.5) ||
    (x < bounds.west + r && (x < -505+r || z < -413+r || z > -128-r)) ||
    (x>460-r && z< -110+r) || x > bounds.east - r ||
    z < bounds.north + r ||
    z > bounds.south - r ||
    (x>475 && annexBlocks.some(([a,b,w,d,h])=>altitude<h&&Math.abs(a-x)<w+r&&Math.abs(b-z)<d+r)) ||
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
import { dirt } from "./courses";
export const track = (x: number, z: number) => dirt.nearest(x, z);
export const lake = { x: 140, z: 706, radius: Math.sqrt((172 * 450) / pi) };
// Shared radial outline. Keep the sandy landing and jetty in sheltered water.
export function coast(a: number) {
  const strength = T.MathUtils.smoothstep(1 + Math.cos(a), 0.045, 0.33);
  const offset =
    22 * Math.sin(3 * a + 0.6) +
    12 * Math.cos(5 * a - 0.8) +
    7 * Math.sin(9 * a) +
    3 * Math.cos(16 * a);
  return (
    lake.radius + strength * clamp(offset, -36, Math.cos(a) > 0.8 ? 20 : 34)
  );
}
export function shore(x: number, z: number) {
  return (
    Math.hypot(x - lake.x, z - lake.z) -
    coast(Math.atan2(x - lake.x, z - lake.z))
  );
}
export const ferryPorts=[140-coast(-pi/2)+9,140+coast(pi/2)-9];
export function deckHeight(x:number,z:number){
 if(Math.abs(z-716)<3.47&&x>ferryPorts[1]+4.5&&x<ferryPorts[1]+22.5)return .13;
 if(Math.abs(z-706)>8.95)return;
 const d=(x-ferryPorts[x<140?0:1])*(x<140?-1:1);
 if(d>=10&&d<=31&&(d>=14||Math.abs(z-706)>4.47))return .101;
 if(Math.abs(z-706)<=4.47&&d>=-7&&d<14)return d<=7?1.08:.101+.979*(14-d)/7;
}
function ferryFence(x:number,z:number,r:number){
 const d=(x-ferryPorts[x<140?0:1])*(x<140?-1:1);
 return (d>=-8&&d<7+r&&Math.abs(z-706)<4.6+r&&
   (Math.abs(z-706)>4.14-r||d< -7+r||(z<703.1+r&&Math.abs(d)<2+r)));
}
export function dock(x: number, z: number) {
  return Math.abs(x - 140) < 1.9 && z >= 544 && z <= 565;
}
function trailZ(x: number) {
  return (
    forestPath(x) +
    Math.sin((x - 220) * 0.049) * clamp((x - 220) / 40, 0, 1) * 9
  );
}
function returnZ(x: number) {
  return 235 + 7 * Math.sin((x - 350) * 0.05);
}
export function ridgeDistance(x: number, z: number) {
  if (x <= 350)
    return Math.min(Math.abs(z - trailZ(x)), Math.abs(z - returnZ(x)));
  const mid = (trailZ(350) + 235) / 2;
  return Math.abs(Math.hypot(x - 350, z - mid) - (235 - mid));
}
function lakePath(z: number) {
  return 140 + 12 * Math.sin((z - 540) * 0.039) * clamp((540 - z) / 40, 0, 1);
}
const basins = [
  [-118, 302, 26, 19],
  [-112, 462, 24, 16],
  [-121, 347, 12, 16],
  [-108, 417, 15, 12],
  [-145, 284, 12, 13],
];
export function waterHole(x: number, z: number) {
  return basins
    .slice(0, 2)
    .some(([a, b, w, d]) => Math.hypot((x - a) / w, (z - b) / d) < 1.07);
}
const pools = [
  ...basins,
  [0, 35, 5.6, 6.4],
  [0, 96, 6, 9],
  ...Array.from({ length: 18 }, (_, i) => {
    const [x, z] = dirt.route(105 + (i * (dirt.lap - 160)) / 18);
    return [x, z, 5 + (i % 2), 5 + (i % 3)];
  }),
];
function edge(a: number, x: number) {
  return 1 + 0.09 * Math.sin(3 * a + x) + 0.065 * Math.cos(7 * a - x);
}
export function mudDepth(x: number, z: number) {
  if (x > 9 || x < -225 || z < 16 || z > 565) return 0;
  for (const [a, b, w, d] of pools) {
    if (Math.abs(x - a) > w * 1.2 || Math.abs(z - b) > d * 1.2) continue;
    const u = (x - a) / w,
      v = (z - b) / d;
    const dist = Math.hypot(u, v) / edge(Math.atan2(v, u), a);
    if (dist >= 1.08) continue;
    return (
      0.36 *
      (1 -
        T.MathUtils.smoothstep(
          Math.hypot(u, v) / edge(Math.atan2(v, u), a),
          0.45,
          1.08,
        ))
    );
  }
  return 0;
}
function terrainHeight(x:number,z:number) {
  return dryGround(x,z) - mudDepth(x,z);
}
// Reuse the rendered offroad vertices. PlaneGeometry splits each quad
// along the diagonal from bottom left to top right.
const dirtTiles = new Map<number,T.BufferAttribute | T.InterleavedBufferAttribute>();
export function ground(x: number, z: number) {
  if(x>=990&&x<=1070&&z>=422&&z<=570)return snowHeight(x,z)+.059;
  const deck=deckHeight(x,z);if(deck!==undefined)return deck;
  if (x >= -240 && x < 120 && z >= 15 && z < 580) {
    const col = Math.floor(x/120), row = Math.floor((z+60)/120);
    const pos = dirtTiles.get(row*4+col);
    if(pos) {
      const u=(x-col*120)/1.5, v=(z+60-row*120)/1.5;
      const i=Math.min(79,Math.floor(u)), j=Math.min(79,Math.floor(v));
      const a=u-i, b=v-j, k=j*81+i;
      const right=pos.getY(k+1), bottom=pos.getY(k+81);
      return crushHeight(x,z)+(a+b<=1 ? (1-a-b)*pos.getY(k)+a*right+b*bottom
        : (a+b-1)*pos.getY(k+82)+(1-a)*bottom+(1-b)*right);
    }
  }
  return terrainHeight(x,z);
}
function dryGround(x: number, z: number) {
  if (x > 230 && z > 15 && z < 460) {
    const smooth = T.MathUtils.smoothstep;
    const rise =
      smooth(x, 230, 395) * smooth(z, 15, 105) * (1 - smooth(z, 260, 460));
    const crags =
      12 * Math.sin(0.071 * x) * Math.cos(0.051 * z) +
      5 * Math.sin(0.14 * z + 0.08 * x);
    return (1-smooth(x,420,480))*rise * (39 + smooth(ridgeDistance(x, z), 5, 36) * (7 + crags));
  }
  if (z < 20 || z > 573 || x > 12 || x < -225) return 0;
  const d = track(x, z);
  if (d > 13) return 0;
  const blend =
    (1 - T.MathUtils.smoothstep(d, 6, 13)) * T.MathUtils.smoothstep(z, 20, 32);
  const bank = blend * T.MathUtils.smoothstep(d, 4, 10) * 1.5;
  if (z > 156 || x < -85) {
    const rollers = 2.3 * (1 - Math.cos(((z - 265) * pi) / 19.5));
    const u =
      T.MathUtils.smoothstep(z, 265, 280) *
      (1 - T.MathUtils.smoothstep(z, 445, 460));
    return (
      bank +
      blend *
        (rollers * u + 2.6 * Math.sin(z * 0.09 + x * 0.035) ** 2 * (1 - u))
    );
  }
  const jump =
    clamp((z - 54) / 13, 0, 1) *
    clamp((71 - z) / 4, 0, 1) *
    3.6 *
    clamp((11 - Math.abs(x)) / 4, 0, 1);
  const hill =
    clamp((18 - Math.abs(x + 52)) / 9, 0, 1) *
    Math.max(0, 1 + Math.cos((z - 82) * 0.074)) *
    3.2;
  return bank + jump + hill * blend;
}
let seed = 42;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function forestPath(x: number) {
  return 115 + 3 * Math.sin((x - 18) * 0.1);
}
export function ridingPath(x: number, z: number) {
  return (
    (x > 15 &&
      z > 20 &&
      Math.abs(Math.hypot((x - 114) * 1.3, z - 157) - 120) < 4) ||
    (x >= 38 && ridgeDistance(x, z) < 4.4) ||
    (z >= 229 && z < 544 && Math.abs(x - lakePath(z)) < 4) ||
    (Math.abs(x - 38) < 3 && z > 116 && z < 245) ||
    (z > 13 && z < 117 && Math.abs(x - (16 + 2 * Math.sin(z * 0.12))) < 2.8) ||
    (z > 46 &&
      z < 117 &&
      Math.abs(x - 38 + 3 * Math.sin((z - 46) * 0.11)) < 3) ||
    (x > 14 && x < 93 && Math.abs(z - forestPath(x)) < 3) ||
    (z > 10 && z < 15 && x > 15 && x < 39)
  );
}
// Separate tiles so distant terrain is culled on mobile.
for (let tx = -240; tx < 460; tx += 120)
  for (let tz = -660; tz < 900; tz += 120) {
    const originalDetail =
      tz < -60 || (tz === -60 && tx >= 0) ? 8 : tz >= 540 ? 48 : 80;
    // Keep both sides of the launch ramp and the lakeside bend at the same resolution.
    const offroad = tx<=0 && tz>=-60 && tz<=540;
    const detail = offroad ? 80 : originalDetail;
    const terrain = new T.PlaneGeometry(120, 120, detail, detail)
        .rotateX(-pi / 2)
        .translate(tx + 60, 0, tz + 60),
      pos = terrain.attributes.position,
      distanceToTrack = new Float32Array(pos.count),
      colors = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        z = pos.getZ(i),
        a = track(x, z);
      distanceToTrack[i]=Math.min(16,a);
      pos.setY(i, terrainHeight(x, z));
      const color =
        z > 516 && shore(x, z) < (z < 580 && Math.abs(x - 140) < 80 ? 23 : 5)
          ? 0xf2d092
          : ridingPath(x, z)
            ? 0xbf905c
            : x > 230 && z > 15 && z < 460 && ground(x, z) > 15
              ? ground(x, z) > 50
                ? 0xeaf5fa
                : 0x778588
              : z < 15 && x < 231
                ? 0x515966
                : a < 8 || (Math.abs(x) < 9 && z < 55)
                  ? a < 5 && a > 3
                    ? 0x704831
                    : 0xa77650
                  : 0x829454;
      if(i < (originalDetail+1)**2) rand(); // Keep the placement of existing scenery stable.
      colors.push(
        ...new T.Color(color)
          .multiplyScalar(0.96 + 0.08 * Math.sin(x * 12.98 + z * 2.675))
          .toArray(),
      );
    }
    if(offroad) dirtTiles.set(((tz+60)/120)*4+tx/120,pos);
    terrain.setAttribute("rut",new T.BufferAttribute(distanceToTrack,1));
    terrain.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    terrain.computeVertexNormals();
    const land = new T.Mesh(terrain, finish);
    land.receiveShadow = true;
    scene.add(land);
  }
const box = (
  ...args: Parameters<typeof part> extends [unknown, ...infer P] ? P : never
) => part(fixed, ...args);
// A single crush lane. The tyre contact surface follows the roofs and both approach plates.
function crushHeight(x:number,z:number){
  const u=z-45;
  if(u < -1.5 || u > 9.5 || Math.abs(x) > 8)return 0;
  const edge=clamp(8-Math.abs(x),0,1);
  const height=u<0 ? .4*(u+1.5) : u>8 ? .4*(9.5-u) : .6+.35*Math.min(1,Math.min(u,8-u)/.86)+.09*Math.sin(u*pi/2)**2;
  return height*edge;
}
const junkWheel=new T.CylinderGeometry(.5,.5,1,12).rotateX(pi/2);
for(let row=0;row<4;row++)for(let lane=-1;lane<=1;lane++){
  const i=row*3+lane+1,x=lane*4.68,z=46+row*2;
  const paint=[0xc04632,0xc89036,0x36699a,0x839277,0x8c374d][i%5];
  const base=ground(x,z)-crushHeight(x,z);
  const crushed=(dx:number,y:number,dz:number,w:number,h:number,d:number,c:number)=>
    box(x+dx,base+y,z+dz*.78,w,h,d*.78,c);
  crushed(0,.37,0,4.59,.48,2.38,paint);
  for(const end of [-1,1]){
    crushed(end*1.52,.38,0,1.05,.44,2.44,black);
    crushed(end*.58,.42,0,.045,.36,2.397,0x542a22);
    crushed(end*.48,.549,0,.16,.056,2.404,steel);
    crushed(end*1.31,.799,0,.07,.319,1.94,glass).rotation.z=end*.5;
    crushed(end*1.8,.776,0,.094,.035,2.02,0x6a4129).rotation.y=.22*i;
  }
  crushed(0,.61,0,4.42,.15,2.32,0x683824);
  crushed(0,.79,0,2.65,.38,2.13,0x20323d);
  crushed(0,.956,0,2.41,.12,2.18,paint).rotation.z=.041*Math.sin(i+1);
  for(const s of [-1,1]){
    crushed(s*1.72,.69,0,1.05,.14,2.31,paint).rotation.z=-s*.19;
    crushed(s*2.26,.3,0,.12,.19,2.39,steel);
    crushed(s*1.28,.8,0,.13,.43,2.16,paint).rotation.z=s*.53;
    crushed(.08,.81,1.078*s,.11,.31,.06,paint);
    for(const end of [-1,1]){
      box(x+end*1.53,base+.32,z+s*.897,.65,.65,.145,black,junkWheel);
      box(x+end*1.53,base+.32,z+s*.974,.32,.32,.024,steel,junkWheel);
      crushed(end*2.27,.53,.74*s,.085,.14,.36,end>0?0xffdda5:0xb82418);
      crushed(end*.69,.82,s*1.071,.032,.24,.02,0x99acb4).rotation.z=s*.51;
    }
  }
  for(let n=0;n<5;n++)
    crushed(Math.sin(i+n)*.94,1.017,.34*(n-2),.36,.034,.12,0x713720).rotation.y=n;
}
for(const side of [-1,1]){
  const z=49+side*4.75;
  for(let j=-7;j<=7;j++){
    if(j%2===0)continue;
    const x=j*.934;
    box(x,ground(x,z)-.06,z,.96,.13,1.63,Math.abs(j)>5?orange:steel).rotation.x=side*.381;
    for(const dz of [-.49,0,.49])
      box(x,ground(x,z+dz)+.017,z+dz,.88,.036,.105,black).rotation.x=side*.381;
  }
}

const stone = new T.DodecahedronGeometry(0.5);
for (let i = 0; i < 78; i++) {
  const angle = (i * 2 * pi) / 78,
    h = 24 + rand() * 55;
  // The western airfield extends past the original decorative mountain ring.
  const ridgeX=115+620*Math.cos(angle),ridgeZ=120+1250*Math.sin(angle);
  const behindBase=ridgeX< -225 && ridgeZ> -510 && ridgeZ< -30;
  box(
    behindBase?Math.min(ridgeX,-576):ridgeX>400&&ridgeZ> -160?ridgeX+910:ridgeX,
    -5,
    ridgeZ,
    80,
    h * 2,
    76,
    0x677983,
    stone,
  );
}
function tree(x: number, z: number) {
  if((Math.abs(z-496)<11&&x>-10&&x<392)||(Math.abs(z-706)<12&&(x<0||x>300))||(z>485&&z<590&&Math.abs(x)<11)||(Math.abs(z-577)<11&&x>-86&&x<11)||(z>567&&z<718&&Math.abs(x+75)<11)||(Math.abs(x-381)<11&&z>485&&z<718))return;
  const y = ground(x, z);
  canopy(x,z,6,2.1);
  block(x, z, 0.55, 0.55, 4, 0x65402d, y);
  solids.push([x, z, 1.65, 1.65, y + 8]);
  for (let i = 0; i < 3; i++)
    box(
      x+Math.sin(i*3+x)*.54,
      y + 3 + i*.98,
      z+Math.cos(i*2+z)*.48,
      4 - i,
      3.8,
      4 - i,
      [0x216048, 0x519048, 0x96bb4c][i],
      stone,
    );
}
for (let i = 0; i < 220; i++) {
  const x = rand() * 224 - 112,
    z = 22 + rand() * 127;

  if (x > 9 && (z < 123 || x > 51 || Math.abs(x - 38) < 8)) continue;
  if (Math.abs(track(x, z)) < 11 || (Math.abs(x) < 13 && z < 58)) continue;
  if (i % 3 === 0) tree(x, z);
  else {
    const s = 1 + rand() * 4;
    bumps.push([x, z, s * 0.24, s * 0.24, s * 0.29, 1, 0, s*.46]);
    box(x, ground(x, z), z, s, s * 0.58, s, 0x776b62, stone).rotation.y = i;
  }
}
for (let i = 0; i < Math.floor(dirt.lap / 6); i++) {
  for (const side of [-1, 1]) {
    const [x, z, a] = dirt.route(i * 6, side * 9.3);
    if ((z < 50 && x > -16) || track(x, z) < 7) continue;
    const rail = i % 8 >= 5,
      w = rail ? 0.55 : 0.26,
      d = rail ? 4.7 : 0.26;
    box(
      x,
      ground(x, z) + 0.49,
      z,
      w,
      0.98,
      d,
      i % 2 ? white : orange,
    ).rotation.y = a;
    if (!rail)
      box(x, ground(x, z) + 0.91, z, 0.29, 0.2, 0.29, i % 2 ? orange : white);
    bumps.push([x, z, w / 2, d / 2, 1, Math.cos(a), Math.sin(a)]);
  }
}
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
export type Deck = {x:number,z:number,y:number,w:number,d:number,garage:boolean};
export const garageDeck:Deck={x:0,z:0,y:19.8,w:11.3,d:11.9,garage:true};
const decks=new Map<number,Deck[]>();
const deckKey=(x:number,z:number)=>Math.floor(x/32)*128+Math.floor(z/32);
// Weather footprints use actual roof edges, independent of flight collision margins.
// Each entry stores centre x/z, half-width, half-depth and roof height.
export const weatherRoofs:number[][]=[
  [0,0,15.2,12.2,garageDeck.y],
  [38,-8,12.55,5,6], [56,0,5.2,6.2,4.85], [66,0,5.2,6.2,4.85],
  [83,-170,7.5,9.5,7.2], [-33,-210,7.5,9.5,7.2],
  [120,529,14.25,15.25,10.15], [146,529,5.5,5,4.8],
  [-350,-254,9.5,7.4,8.2], [-282,-256,3.5,3.5,3.6],
  ...[-217,-245,-273].map(z=>[-417,z,12.5,11.6,10.3])
];
function registerDeck(deck:Deck){
  if(!deck.garage)weatherRoofs.push([deck.x,deck.z,deck.w,deck.d,deck.y]);
  const {x,z,w,d}=deck;
  for(let i=Math.floor((x-w)/32);i<=Math.floor((x+w)/32);i++)
    for(let j=Math.floor((z-d)/32);j<=Math.floor((z+d)/32);j++){
      const key=i*128+j;
      if(!decks.has(key))decks.set(key,[]);
      decks.get(key)!.push(deck);
    }
}
registerDeck(garageDeck);
export function deckAt(x:number,z:number){
  return decks.get(deckKey(x,z))?.find(a=>Math.abs(x-a.x)<=a.w&&Math.abs(z-a.z)<=a.d);
}
export function fitsDeck(a:Deck,x:number,z:number,r:number) {
  if(Math.abs(x-a.x)>a.w-r || Math.abs(z-a.z)>a.d-r)return false;

  if(a.x===-25 && a.z===-410){
    if(Math.hypot(x+25,z+406)<5.2+r)return false;
    if(Math.hypot(Math.abs(x+25)-6,z+410)<.9+r)return false;
  }
  return true;
}
function towerDeck(x:number,z:number,h:number,w=6.5,d=8.5){
  towerShade(x,z,h,w,d);
  const y=h+1.04;
  registerDeck({x,z,y,w,d,garage:false});
  box(x,h+.52,z,w*2,1.04,d*2,steel);
  const line=0xffc15c;
  for(const s of [-1,1]){
    box(x+s*(w-.2),y+.015,z,.14,.026,d*2,line);
    box(x,y+.015,z+s*(d-.2),w*2,.026,.14,line);
    box(x+s*(w-.08),y+.21,z,.16,.42,d*2,steel);
    box(x,y+.21,z+s*(d-.08),w*2,.42,.16,steel);
  }

}
const padRing=new T.TorusGeometry(2.84,.086,5,32).rotateX(pi/2);
function helipad(x:number,y:number,z:number){
  box(x,y+.033,z,1,.28,1,white,padRing);
  for(const s of [-1,1])box(x+s,y+.027,z,.47,.04,3.43,white);
  box(x,y+.027,z,2,.04,.47,white);
}

export const snacks = [
  [-125, -90],
  [125, -290],
  [-75, -530],
];
const civic: [number, number, string, number, number][] = [
  [-75, -210, "FEUERWEHR", 0xe74736, 10],
  [75, -490, "POLIZEI", 0x1465ce, 13],
  [125, -170, "STUDIO • MODE", 0xf747a8, 32],
  [-25, -410, "DR. FUNKE", 0x7826bd, 43],
];
// Tinted office glass with recessed frames, blinds and reflected sky.
export const facade=new T.MeshStandardMaterial({color:0x274668,roughness:.22,metalness:.36});
facade.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 pane=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
    vec3 face=(vec4(normal,0.)*viewMatrix).xyz;
    float axis=abs(face.x)>.5?pane.z:pane.x;
    vec2 grid=vec2(axis*.42,pane.y/3.);
    vec2 cell=fract(grid);
    float seed=fract(sin(dot(floor(grid),vec2(23.37,13.71))+floor(pane.x+pane.z-axis))*4375.);
    float closeUp=1.-smoothstep(32.,95.,length(vViewPosition));
    float refl=reflect(-normalize(vViewPosition),normal).y;
    vec3 light=mix(vec3(.026,.066,.132),vec3(.25,.55,.78),smoothstep(-.4,.62,refl));
    light+=vec3(.18,.20,.21)*(1.-smoothstep(.0,.105,abs(refl-.24)));
    light*=.58+.46*seed;
    if(seed>.84)light=mix(light,vec3(.96,.62,.27),.62);
    if(cell.y>.76 && seed<.43)light*=.63+.15*sin(pane.y*40.)*closeUp;
    outgoingLight=mix(outgoingLight,light,.76);
    outgoingLight*=1.-.7*closeUp*smoothstep(.45,.49,abs(cell.x-.5));
    #include <opaque_fragment>`);
};
// Continue the city grid north, preserving its original junctions.
for (let x = -200; x <= 200; x += 50) {
  for (let z = -646; z < -15; z += 6)
    if (Math.abs((z + 30) % 40) > 6 && Math.abs((z + 30) % 40) < 34)
      box(x, 0.025, z, 0.18, 0.025, 3, white);
  if (x === 200) continue;
  for (let z = -610; z <= -50; z += 40) {
    const a = x + 25;
    if (
      [...snacks, ...civic, [-25, -330], [25, -50]].some(
        ([u, v]) => a === u && z === v,
      )
    )
      continue;
    // The curb follows the visible block, with a round instead of square corner.
    const arcade = a === 75 && z === -170,
      dispatch = a === -25 && z === -210;
    if (arcade || dispatch) {
      const x = arcade ? 83 : -33,
        other = arcade ? 67 : -17;
      block(other, z, 13, 17, 17, 0x546887);
      for (let j = 2; j < 17; j += 3) box(other, j, z, 13.2, 1.5, 17.2, glass);
      towerDeck(other,z,17);
      const neon = arcade ? 0xff299a : 0xff4333,
        blue = 0x27dbff;
      box(x, 0.02, z, 15, 0.04, 19, 0x20304a);
      block(x, z - 9, 15, 0.5, 7, steel);
      for (const side of [-1, 1]) {
        block(x + side * 7.25, z, 0.5, 18, 7, 0x192138);
        block(x + side * 4.9, z + 8.8, 5.1, 0.42, 6, 0x182338);
        box(x + side * 4.9, 2.8, z + 9.04, 4.6, 3.8, 0.1, glass);
        box(x + side * 2.45, 2.5, z + 9.08, 0.22, 5, 0.22, neon);
        for (let i = -8; i <= 8; i += 2)
          box(
            x + side * 6.92,
            2.8,
            z + i,
            0.12,
            5.6,
            0.15,
            i % 4 ? blue : neon,
          );
      }
      for (let i = -6; i <= 6; i += 2) {
        box(x + i, 0.057, z, 0.04, 0.018, 17, blue);
        box(x, 0.057, z + i, 14, 0.018, 0.04, blue);
      }
      box(x, 7, z, 15, 0.38, 19, steel);
      for (const y of [5.1, 7.2])
        box(x, y, z + 9.35, 15, 0.16, 0.18, y > 6 ? blue : neon);
      sign(
        fixed,
        arcade ? "NEON ARCADE" : "EINSATZLEITSTELLE",
        x,
        6.12,
        z + 9.53,
        14.9,
        1.92,
        0,
        arcade ? "#61228b" : "#0759a6",
      );
      if (arcade) {
        for (let i = -1; i <= 1; i++) {
          const u = x + i * 4,
            c = [neon, orange, blue][i + 1];
          block(u, z - 6, 3, 2.65, 3.7, 0x14162c);
          box(u, 2.4, z - 4.64, 2.62, 1.87, 0.15, c);
          box(u, 1.32, z - 4.26, 3, 0.32, 1, steel);
          sign(
            fixed,
            ["BOWLING", "BASKETBALL", "TURBO"][i + 1],
            u,
            3.95,
            z - 4.6,
            3.5,
            0.7,
          );
          for (let j = -1; j <= 1; j++)
            box(
              u + 0.63 * j,
              1.58,
              z - 4.1,
              0.25,
              0.24,
              0.25,
              j ? c : white,
              stone,
            );
          if (i === 0) box(u, 2.42, z - 4.48, 1.32, 1.32, 0.42, orange, stone);
          else if (i < 0)
            for (let k = -1; k <= 1; k++)
              box(u + 0.6 * k, 2.4, z - 4.48, 0.33, 1.34, 0.2, white, stone);
          else
            for (let j = 0; j < 4; j++)
              for (let k = 0; k < 6; k++)
                box(
                  u + (k - 2.5) * 0.38,
                  1.82 + j * 0.38,
                  z - 4.5,
                  0.38,
                  0.38,
                  0.1,
                  (j + k) % 2 ? white : steel,
                );
        }
      } else {
        block(x, z - 4, 9, 2, 1.3, steel);
        for (const side of [-1, 1]) {
          box(x + side * 2, 2.2, z - 4, 3.6, 1.8, 0.3, glass);
          sign(
            fixed,
            side < 0 ? "POLIZEI" : "FEUERWEHR",
            x + side * 2,
            2.2,
            z - 3.8,
            3.5,
            0.72,
          );
          box(x + side * 4.8, 8, z, 0.3, 2, 0.3, steel);
          box(x + side * 4.8, 9, z, 0.8, 0.7, 0.8, blue);
        }
      }
      continue;
    }
    const clinic=a===-125 && z===-130;
    sidewalk(a+((a+z/2)%4===0?16.25:-16.25),z);
    if(clinic){
      box(a-8.5,.115,z,17,.23,24,0xa7aab0);
      solids.push([a-8.5,z,8,11.25,1.3]);
      box(a+8.5,.012,z,17,.024,24,0x768390);
    }else{
      box(a, 0.115, z, 34, 0.23, 24, 0xa7aab0);
      solids.push([a, z, 16.3, 11.25, 1.3]);
    }
    for (const s of [-1, 1]) {
      const b = a + s * 7.7,
        h = 8 + Math.floor(rand() * 10) * 3;
      if(clinic && s===1){
        // Recess the east tower to leave an open ambulance apron at road level.
        rand();
        const teal=0x027b91, coral=0xea392c, front=z+3;
        block(b,z-3,13,12,19,0xe5f2f6);
        towerDeck(b,z-3,19,6.5,6);
        for(let level=7;level<19;level+=3){
          box(b,level,z-3,13.13,1.8,12.14,glass).material=facade;
          box(b,level-.97,z-3,13.32,.19,12.3,teal);
          for(let k=-2;k<=2;k++)box(b+k*2.35,level,front+.1,.12,1.8,.12,white);
        }
        for(const a of [-1,1]){
          box(b+a*5.87,9.5,front+.12,.8,19,.48,teal);
          box(b+a*2.75,1.73,front+.09,4.92,3.35,.17,glass);
          box(b+a*1.04,1.62,front+.22,2,3.19,.08,0x52bbd5);
          box(b+a*.17,1.34,front+.32,.065,.75,.07,white);
          box(b+a*2.5,1.15,front+.29,4.94,.18,.05,white);
          box(b+3.1+a*1.72,.035,z+8.8,.115,.045,6.38,white);
          box(b-2+a*2.43,1.98,front+2.48,.21,3.96,.21,steel);
        }
        box(b,4.05,front+1.23,11.67,.42,2.88,teal);
        sign(fixed,"NOTAUFNAHME",b-2,3.96,front+2.71,5.17,.82,0,"#c52622");
        sign(fixed,"KRANKENHAUS",b,5.31,front+.33,10.75,1.48,0,"#00637e");
        box(b,13,front+.28,5.1,5.1,.38,white);
        box(b,13,front+.53,4.12,1.36,.18,coral);
        box(b,13,front+.53,1.36,4.12,.18,coral);
        for(let k=0;k<5;k++)box(b-1.6,.04,z+7+k*1.1,3.31,.04,.48,white);
        continue;
      }
      block(
        b,
        z,
        13,
        17,
        h,
        [0xc08b68, 0x92a6b0, 0x647688, 0xd3c5a6][Math.floor(rand() * 4)],
      );
      towerDeck(b,z,h);
      box(b, h, z, 13.43, 0.44, 17.42, 0xe1e0cf);
      for (const front of [-1, 1]) {
        box(b, 1.52, z + front * 8.74, 4.7, 3.04, 0.2, steel);
        for (const half of [-1, 1]) {
          box(
            b + half * 1.12,
            1.41,
            z + front * 8.88,
            2.1,
            2.73,
            0.14,
            0x467695,
          );
          box(b + half * 0.27, 1.29, z + front * 9, 0.08, 0.75, 0.09, white);
        }
        box(b, 3.05, z + front * 9.55, 5.51, 0.19, 2.1, 0x1d2c3b);
      }
      for (let j = -6; j <= 6; j += 3)
        box(b + s * 6.58, h / 2, z + j, 0.16, h, 0.14, steel);
      for (let y = 2; y < h; y += 3) {
        box(b, y, z, 13.12, 1.65, 17.1, glass).material=facade;
        // Thin reflective lintels emphasise the floor divisions.
        box(b,y+.84,z,13.2,.09,17.22,0xaccada);
      }
      for (let j = -5; j <= 5; j += 2.5)
        box(b + j, h / 2, z, 0.24, h, 17.3, 0xcacacc);
      box(b, 3.3, z, 14, 0.32, 19, s === 1 ? orange : steel);
      tree(a + 14.5 * s, z + 9 * s);
      box(a + 15 * s, 2.7, z - 10 * s, 0.17, 5.4, 0.17, steel);
      box(a + 15 * s, 5.4, z - 10 * s, 1.7, 0.2, 0.6, white);
    }
    if(!clinic)sign(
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
for (let z = -630; z < -15; z += 40)
  for (let x = -194; x < 200; x += 6)
    if (Math.abs(x % 50) > 6 && Math.abs(x % 50) < 44)
      box(x, 0.025, z, 3, 0.025, 0.18, white);
// Eastbound access boulevard from the city, with a separate lane to the paddock.
box(327, 0.015, -70, 254, 0.03, 20, 0x394251);
box(444, 0.015, -202, 20, 0.03, 266, 0x394251);
for (let x = 208; x < 432; x += 8) box(x, 0.047, -70, 4, 0.02, 0.23, white);
for (let z = -83; z > -328; z -= 8) box(444, 0.047, z, 0.23, 0.02, 4, white);
for (const side of [-1, 1]) {
  box(318, 0.046, -70 + side * 9, 232, 0.02, 0.26, orange);
  box(444 + side * 9, 0.046, -206, 0.24, 0.02, 254, orange);
}
for (const [x, z, yaw, label] of [
  [452, -70, -pi / 2, "←  BOXENGASSE"],
  [444, -313, 0, "BOXEN  ↑"],
  [444, -92, pi, "CITY  →"],
] as const) {
  for (const side of [-1, 1])
    box(
      x + side * 7.6 * Math.cos(yaw),
      3.7,
      z - side * 7.6 * Math.sin(yaw),
      0.25,
      7.4,
      0.25,
      steel,
    );
  sign(fixed, label, x, 6.6, z, 15.6, 2.4, yaw, "#114677");
}
const navyBase=0x103e91;
// Drive-through workshop
box(0, 0.02, 0, 30, 0.04, 24, 0x717c82);
box(0, 8.2, 0, 30, 0.4, 24, steel);
const railLight=new T.MeshStandardMaterial({color:0xc2ffff,emissive:0x30dcff});
for(const side of [-1,1]){
  for(const height of [.45,6.85])
    box(side*14.12,height,0,.11,.105,23.8,white).material=railLight;
  box(0,5.91,side*12,17.8,.12,.48,white).material=railLight;
  for(let i=-16;i<16;i++)for(let row=0;row<2;row++)
    box((i+.5)*.54,.067,side*(10.65+row*.54),.54,.016,.54,(i+row)%2?black:white);
  for(const end of [-1,1]){
    for(let i=0;i<9;i++)
      box(side*9,.52+i*.57,end*12,.39,.2,.6,black).rotation.z=side*.38;
    for(let i=-3;i<=3;i++)
      box(side*6+i*.54,.043,end*6,.048,.014,5.7,0x394659);
    for(let i=0;i<5;i++)
      box(side*12,2.4+i*.52,end*12,4,.22,.52,0x283747);
  }
}
for (const s of [-1, 1]) {
  block(15 * s, 0, 0.4, 24, 8, navyBase);
  box(14.75 * s, 1.4, 0, 0.12, 0.55, 24, orange);
  brand(fixed,14.12*s,5.25,0,8.75,(-s*pi)/2);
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
  // Only merge plain static finishes. Animated and emissive materials keep their identity.
  const tintable=(v:T.Mesh)=>parent===fixed && v.material instanceof T.MeshStandardMaterial &&
    v.material.userData.finish && !v.material.transparent && !v.material.emissive.getHex() &&
    v.material.side===T.FrontSide && v.material.roughness===.72;
  const groups = new Map<string, T.Mesh[]>();
  for (const m of parent.children)
    if (m instanceof T.Mesh && !m.material.map) {
      const span=m.geometry===fir?80:200;
      const region =
        parent === fixed
          ? [
              Math.floor(m.position.x / span),
              Math.floor(m.position.z / span),
            ].join("/")
          : "";
      const key = m.geometry.uuid + (tintable(m) ? "tint" : m.material.uuid) + region;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push(m);
    }
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const src=list[0].material as T.MeshStandardMaterial;
    const colored=tintable(list[0]);
    const surface=colored ? src.clone() : src;
    if(colored){
      surface.color.setHex(0xffffff);
      surface.onBeforeCompile=src.onBeforeCompile;
    }
    const m = new T.InstancedMesh(
      list[0].geometry,
      surface,
      list.length,
    );
    list.forEach((v, i) => {
      v.updateMatrix();
      m.setMatrixAt(i, v.matrix);
      if(colored)m.setColorAt(i,(v.material as T.MeshStandardMaterial).color);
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
// Kennel faces into the stable forecourt. Keep the left aisle free.
block(26,4.6,2.52,2.7,1.55,0x542d22);
box(26,.14,4.6,2.98,.22,3.18,wood);
for(const s of [-1,1]){
  for(let j=0;j<7;j++){
    const c=j%2?0xb15b30:0xc7713d;
    box(26,.35+j*.21,4.6+s*1.35,2.58,.2,.08,c);
    box(27.27,.35+j*.21,4.6+s*1.015,.082,.2,.67,c);
  }
  for(const x of [24.72,27.28])box(x,.92,4.6+s*1.36,.129,1.55,.14,trim);
  box(27.334,.86,4.6+s*.641,.112,1.29,.135,trim);
  box(26,2.13,4.6+s*.824,3.25,.182,1.97,0x125058).rotation.x=s*.532;
  for(let i=0;i<8;i++)
    box(24.59+i*.4,2.218,4.6+s*.824,.052,.054,1.97,0x268287).rotation.x=s*.532;
  box(27.63,2.13,4.6+s*.824,.12,.199,1.97,trim).rotation.x=s*.532;
}
for(let j=0;j<9;j++)box(26,1.62+j*.105,4.6,2.56,.107,2.87-j*.303,wood);
box(26,2.64,4.6,3.36,.156,.162,0x27aaa5);
box(27.327,.85,4.6,.062,1.265,1.146,0x26181a);
box(27.394,1.481,4.6,.107,.115,1.38,trim);
box(27.32,.267,4.6,.49,.105,1.16,0x358e93,stone);
sign(fixed,"HUNDEHÜTTE",27.68,1.886,4.6,2.17,.515,pi/2,"#124447");
// Water and kibble in banded bowls, a spare sack, and a tennis ball.
const bowl=new T.CylinderGeometry(.42,.5,1,18);
const bowlRim=new T.TorusGeometry(.426,.061,6,20).rotateX(pi/2);
for(const s of [-1,1]){
  const z=4.6+s*1.54;
  box(27.77,.172,z,.79,.263,.79,s<0?0xc84331:0x138fca,bowl);
  box(27.77,.303,z,.794,.793,.794,0xeaf0e8,bowlRim);
  box(27.77,.292,z,.762,.025,.762,s<0?0x723925:0x4becff,bowl);
  if(s<0)for(let k=0;k<28;k++){
    const r=Math.sqrt(k)*.052;
    box(27.77+Math.sin(k*2.4)*r,.39-.25*r,z+Math.cos(k*2.4)*r,.117,.091,.119,k%2?0x8c4c26:0xce8042,stone);
  }
  else box(27.86,.312,z+.072,.064,.013,.26,white,stone);
}
box(26.56,.529,2.677,.82,1,.629,0xe99539,stone);
box(26.56,1,2.677,.16,.12,.59,trim);
box(26.91,.54,2.677,.11,.43,.65,0x236c67);
box(26.99,.53,2.677,.057,.12,.328,white);
for(const s of [-1,1])box(27,.53,2.677+s*.159,.07,.217,.132,white,stone);
box(26.91,.201,6.51,.34,.34,.34,0xbbea32,stone);

export function underRoof(x: number, z: number, r = 0) {
  if(Math.abs(x-120)<14.2+r && Math.abs(z-529)<15+r)return true;
  if(Math.abs(x+350)<9+r && Math.abs(z+254)<7+r) return true;
  return (
    (Math.abs(x+417)<12+r && [-217,-245,-273].some(a=>Math.abs(z-a)<11+r)) ||
    (Math.abs(x+275)<1+r && Math.abs(z+270)<8+r) ||
    (Math.abs(x - 83) < 7.5 + r && Math.abs(z + 170) < 9.5 + r) ||
    (Math.abs(x + 33) < 7.5 + r && Math.abs(z + 210) < 9.5 + r) ||
    (Math.abs(x) < 15 + r && Math.abs(z) < 12 + r) ||
    (x > 50 - r && x < 72 + r && Math.abs(z) < 6.4 + r) ||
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
// Alternating branch tips form a serrated skirt around each layer.
const fir = new T.ConeGeometry(.5,1,12).toNonIndexed();
const tips=fir.attributes.position;
for(let i=0;i<tips.count;i++){
  const x=tips.getX(i),z=tips.getZ(i);
  if(Math.hypot(x,z)<.1)continue;
  const tip=Math.round(Math.atan2(x,z)*6/pi)%2;
  tips.setXYZ(i,x*(tip?1.12:.72),tip?-.54:-.24,z*(tip?1.12:.72));
}
fir.computeVertexNormals();
for (let i = 0; i < 1780; i++) {
  const x = 55 + rand() * 172,
    z = 80 + rand() * 450;
  if (
    (x > 102 && x < 174 && z > 510) ||
    ridingPath(x, z) ||
    ridgeDistance(x, z) < 7 ||
    (z > 222 && Math.abs(x - lakePath(z)) < 7) ||
    Math.hypot(x - 88, z - 122) < 13 ||
    Math.abs(z - forestPath(x)) < 6 ||
    (x < 60 && z < 107)
  )
    continue;
  const h = 5 + rand() * 7;
  if(Math.abs(z-496)<11||(Math.abs(x-146)<10&&z>496))continue;
  canopy(x,z,h,2.55);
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
      (i%3 ? [0x124333,0x23633d,0x458548] : [0x184441,0x246759,0x539765])[j],
      fir,
    ).rotation.y=i+j*.46;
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
    barrier(x===bounds.east&&z< -110?460:x === bounds.west && z>=-413 && z< -128 ? -505 : x, z + 2.5, 5, true);
}
for (const z of [bounds.north, bounds.south]) {
  for (let x = bounds.west; x < bounds.east; x += 5)
    barrier(x + 2.5, z, 5, false);
}
for(const z of [-413,-128])
  for(let x=-505;x<bounds.west;x+=5) barrier(x+2.5,z,5,false);
const aqua=0x22cbe8,red=0xe74736,teal=0x16877d;
const blueFrame=0x125fd4, navyFrame=0x083584;
buildSpiral(scene);
export const wallZ=21.95,wallX=-6.6;
for(const s of [-1,1]){
  block(wallX,s*(wallZ-.22),6.2,.44,24.8,navyFrame);
  for(const a of [-1,1]){
    box(wallX+a*2.91,12.4,s*wallZ,.36,24.8,.21,orange);
    box(wallX+a*1.41,12.4,s*wallZ,.8,24.8,.07,0x243450);
    for(let i=0;i<6;i++)box(wallX+a*.62,2.15+i*4,s*(wallZ+.06),1.52,.26,.07,0xffcb29).rotation.z=-a*.55;
  }
  sign(fixed,"KRALLENKÖNIG",wallX,4,s*(wallZ+.09),5.41,.94,s<0?pi:0);
}
for(const [i,y] of [8.4,14,19.8].entries()){
  if(i)box(0,y-.2,0,30,.4,24,0x61758b);
  box(15.45,y-.2,0,.9,.4,14,orange);
  for(const s of [-1,1]){
    box(0,y-.29,s*12,30.4,.53,.42,orange);
    box(0,y-.14,s*12.23,30,.083,.045,0xffdb4d);
    box(-15,y-.24,0,.38,.48,24.3,orange);
    box(15,y-.24,0,.38,.48,24.3,orange);
    if(i<2){
      box(0,y+.53,s*11.88,30,1.05,.24,navyFrame);
      box(0,y+1.09,s*11.88,30,.11,.29,orange);
      box(14.86,y+.53,s*9.5,.24,1.05,5,blueFrame);
      box(-14.86,y+.53,s*6,.24,1.05,12,blueFrame);
      for(const x of [-9,0,9])box(x,y+5.1,s*6,5,.095,.34,white).material=railLight;
      sign(fixed,i?"02  /  SERVICE":"01  /  WASCHSTRASSE",0,y+4.41,s*12.14,12,1.18,s<0?pi:0);
    }
    box(15.7,y+2.35,s*6.86,.42,4.7,.45,blueFrame);
    box(11.9,y+.035,s*5.82,7.8,.047,.19,orange);
    for(const x of [6,10,14])
      box(x,y+.046,s*.61,1.75,.045,.27,0xffcd28).rotation.y=-s*.69;
  }
  box(15.72,y+4.57,0,.42,1.25,14.18,navyFrame);
  sign(fixed,["01   WASCHSTRASSE","02   SERVICE","03   AUTO-SHOW"][i],15.96,y+4.57,0,12.9,1.12,pi/2);
  sign(fixed,i===2?"ZUR ABFAHRT":"WEITER NACH OBEN",15.45,y+4.57,0,12,1,-pi/2);
  sign(fixed,["WASCHEN  →","SERVICE  →","DACH  →"][i],23.51,y+2.16,4.85,5.4,1,pi+.96,"#0b4189");
}
for(const side of [-1,1]){
  // Blue lift towers with recessed bays and diagonal bracing.
  for(const x of [-12.85,12.85]){
    const z=side*10.48;
    for(const dx of [-1.57,1.57]){
      box(x+dx,10,z,.62,20,2.84,blueFrame);
      box(x+dx,10,z+side*1.49,.18,20,.14,0x48aaff);
      box(x+dx,1.27,z,1.02,2.54,3.17,navyFrame);
    }
    box(x,10,z-side*1.31,3.5,20,.28,navyFrame);
    for(let k=0;k<8;k++){
      const y=.42+k*2.42;
      box(x,y,z,3.48,.24,2.98,blueFrame);
      box(x,y+.08,z+side*1.51,2.67,.17,.12,0xffb521);
      const paint=[0xff3d24,0xfbc321,0x17cab0,0x42a5ff][(k+(x>0?1:0))%4];
      box(x,y+.65,z,2.26,.56,1.24,paint);
      box(x,y+1.09,z,1.27,.45,1.15,glass);
      box(x,y+1.31,z,1.38,.13,1.22,paint);
      for(const a of [-1,1])box(x+a*.72,y+.42,z+side*.6,.61,.61,.21,black,stone);
    }
  }
  for(const x of [-9,9]){
    box(x,14,side*11.73,.46,12,.49,blueFrame);
    box(x,10.06,side*11.73,.43,4.1,.46,blueFrame).rotation.z=Math.sign(x)*.68;
  }
}
helipad(-7.65,19.8,0);
helipad(7.65,19.8,0);
box(20,20.23,7,8.2,.88,.25,orange);
sign(fixed,"AUTO-SHOW  →",20,21,6.82,7,1.1,pi);
for(const s of [-1,1]){
  box(-20+s*4,2.22,9,.36,4.44,.36,blueFrame);
  for(let k=0;k<4;k++)box(-20+s*4,.51+k*.74,9,.39,.27,.39,0xffcc24);
}
sign(fixed,"AUFFAHRT  ↑",-20,4.64,9.3,8.5,1.05,0,"#083888");
sign(fixed,"AUSFAHRT",-20,4.64,8.7,8.5,1.05,pi);
for(let z=11;z<20;z+=3)for(const s of [-1,1])
  box(-20+s*.76,.06,z,2,.048,.29,orange).rotation.y=-s*.61;
// Drive-through wash tunnel with moving brushes and spray.
function faceJunction(first:number,x:number){
  const turn=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),pi/2);
  for(const item of fixed.children.slice(first)){
    item.position.set(x+item.position.z,item.position.y,x-item.position.x);
    item.quaternion.premultiply(turn);
  }
}
const washStart=fixed.children.length;
const brushes: T.Group[] = [];
const barrel = new T.CylinderGeometry(0.5, 0.5, 1, 20);
for (const s of [-1, 1]) {
  for (const z of [-3, 3]) {
    box(-7.5 + s * 3.1, 10.55, z, 0.46, 4.3, 0.55, aqua);
    box(-7.5, 12.67, z, 6.65, 0.45, 0.6, aqua);
    sign(
      fixed,
      "WASCHEN",
      -7.5,
      12.65,
      z + s * 0.34,
      5,
      0.83,
      s < 0 ? pi : 0,
      "#075266",
    );
  }
  box(-7.5 + s * 2.7, 8.48, 0, 0.15, 0.16, 7, white);
  const g = new T.Group();
  scene.add(g);
  brushes.push(g);
  g.position.set(-7.5,10.32,-s*2.34);
  for (let j = 0; j < 14; j++) {
    const y = -1.52 + j * 0.235;
    part(g, 0, y, 0, 1.42, 0.235, 1.42, j % 2 ? aqua : 0x165ca2, barrel);
    for (let k = 0; k < 6; k++) {
      const a = (k * pi) / 3 + j * 0.26;
      part(
        g,
        Math.sin(a) * 0.74,
        y,
        Math.cos(a) * 0.74,
        0.22,
        0.21,
        0.38,
        j % 3 ? 0x53e8fd : white,
      ).rotation.y = a;
    }
  }
  batch(g);
}
faceJunction(washStart,-7.5);
const spray = new T.Group();
scene.add(spray);
spray.visible = false;
const bead = new T.IcosahedronGeometry(0.5, 0);
const foam = new T.InstancedMesh(
  bead,
  new T.MeshBasicMaterial({ color: 0xe6fcff }),
  90,
);
const drops = new T.InstancedMesh(
  bead,
  new T.MeshBasicMaterial({ color: 0x42caff }),
  110,
);
foam.frustumCulled = drops.frustumCulled = false;
spray.add(foam, drops);
const particle = new T.Object3D();
export function washEffects(time: number, on: boolean, field=false) {
  spray.visible = on;
  if (!on) return;
  spray.rotation.y=pi/2;
  if(field) spray.position.set(-350,-8.4,-261.5);
  else spray.position.set(-7.5,0,-7.5);
  brushes.forEach((g, i) => (g.rotation.y = (i ? 1 : -1) * time * 6));
  for (const group of [foam, drops]) {
    for (let i = 0; i < group.count; i++) {
      const water = group === drops,
        t = (i * 0.618 + time * (water ? 1.45 : 0.66)) % 1,
        s = i % 2 ? 1 : -1;
      const a = i * 19.7,
        size = 0.12 + 0.14 * Math.abs(Math.sin(a));
      particle.position.set(
        -7.5 + s * (water ? 2.65 - t * 1.5 : 1.91 + 0.48 * Math.sin(a)),
        water ? 12.32 - 3.85 * t : 8.6 + 0.77 * Math.sin(pi * t),
        (water ? 2.88 : 3.26) * Math.cos(i * 3.7),
      );
      particle.scale.set(
        water ? 0.067 : size,
        water ? 0.41 : size,
        water ? 0.067 : size,
      );
      particle.updateMatrix();
      group.setMatrixAt(i, particle.matrix);
    }
    group.instanceMatrix.needsUpdate = true;
  }
}
// Recessed drive-on lift and tool board.
const serviceStart=fixed.children.length;
for (const s of [-1, 1]) {
  const x = -8 + s * 3.1;
  box(x, 16, 0, 0.52, 4, 0.72, orange);
  box(x, 14.24, 0, 1, 0.48, 1.22, steel);
  box(x, 15.7, 0.39, 0.27, 0.54, 0.11, black);
  box(x, 15.79, 0.46, 0.12, 0.12, 0.06, 0x55ff82);
  box(-8 + s * 1.4, 14.08, 0, 1.12, 0.16, 6.4, 0xe8522a);
  for (let k = -3; k <= 3; k++)
    box(-8 + s * 1.4, 14.17, k, 0.92, 0.035, 0.16, 0x343b44);
  box(-8, 18.27, s * 2.4, 6.6, 0.94, 0.18, steel);
  sign(fixed, "HEBEBÜHNE", -8, 18.27, 2.52 * s, 6, 0.84, s < 0 ? pi : 0);
}
faceJunction(serviceStart,-8);
box(-13.65, 14.75, 0, 1.5, 1.5, 10, red);
box(-13.65, 15.56, 0, 1.8, 0.16, 10.4, 0xc0cbd2);
box(-14.35, 17, 0, 0.18, 2.55, 10, 0x192833);
for (let j = -4; j <= 4; j++) {
  for (let k = 0; k < 3; k++)
    box(-12.86, 14.34 + 0.42 * k, j, 0.1, 0.1, 0.73, white);
  box(-14.14, 17, j, 0.14, 1.35, 0.14, 0xb7cdda);
  box(-14.14, 16.37, j, 0.18, 0.54, 0.24, j % 2 ? red : orange);
  if (j % 2) box(-14.11, 17.64, j, 0.27, 0.27, 0.68, 0x94a9bb);
  else
    box(
      -14.11,
      17.65,
      j,
      0.42,
      0.42,
      0.14,
      white,
      new T.TorusGeometry(0.5, 0.15, 5, 10),
    ).rotation.y = pi / 2;
}
// Single-storey stable annex. Both lanes remain open to riders.
for (const x of [56, 66]) {
  const vet = x === 66,
    c = vet ? teal : 0x2876ad;
  box(x, 0.04, 0, 10, 0.08, 12, vet ? 0xc1dbd6 : 0xab9375);
  for (const s of [-1, 1]) {
    block(x + s * 4.8, 0, 0.3, 11.8, 4.25, vet ? 0xf0eeda : wood);
    box(x, 4.27, 3 * s, 10.4, 0.28, 6.28, 0x8e4130).rotation.x = s * 0.14;
    sign(
      fixed,
      vet ? "TIERARZT" : "PFLEGEPLATZ",
      x,
      3.54,
      s * 6.32,
      7,
      0.83,
      s < 0 ? pi : 0,
      vet ? "#10665b" : "#294e68",
    );
    box(x + s * 3.95, 0.65, 0, 1.22, 1.3, 6.4, c);
    box(x + s * 3.95, 1.35, 0, 1.39, 0.14, 6.6, trim);
    for (let j = -2; j <= 2; j++) {
      box(x + s * 3.29, 0.78, j, 0.07, 0.07, 0.68, white);
      const bx = x + s * 3.94;
      part(fixed, bx, 1.65, j, 0.31, 0.48, 0.31, j % 2 ? white : c, barrel);
      part(fixed, bx, 1.94, j, 0.18, 0.14, 0.18, j % 2 ? c : white, barrel);
    }
  }
  if (vet) {
    for (const s of [-1, 1]) {
      box(x + 3.99, 2.55, s * 6, 0.42, 1.56, 0.14, red);
      box(x + 3.99, 2.55, s * 6, 1.56, 0.42, 0.14, red);
    }
    box(x - 4.5, 2.75, 0, 0.21, 1.7, 2.9, black);
    for (let j = 0; j < 13; j++)
      box(
        x - 4.37,
        2.7 + 0.26 * Math.sin(j * 1.7),
        -1.2 + j * 0.2,
        0.04,
        0.08,
        0.23,
        0x77ffa9,
      ).rotation.x = 0.93 * Math.cos(j * 1.7);
    for (let j = 0; j < 4; j++)
      part(
        fixed,
        x + 3.92,
        1.56 + j * 0.28,
        2.65,
        0.59,
        0.27,
        0.59,
        white,
        barrel,
      );
  } else {
    for (const s of [-1, 1]) {
      part(fixed, x + s * 3.65, 0.44, 4, 0.92, 0.88, 0.92, 0x315e86, barrel);
      part(fixed, x + s * 3.65, 0.89, 4, 0.83, 0.03, 0.83, 0x50c5fc, barrel);
      for (let k = 0; k < 4; k++) {
        box(x + s * 4.45, 2.66, k - 1.6, 0.17, 1.05, 0.17, trim);
        box(x + s * 4.32, 2.15, k - 1.6, 0.33, 0.31, 0.71, orange);
        for (let j = 0; j < 6; j++)
          box(
            x + s * 4.05,
            2.1,
            k - 1.9 + j * 0.11,
            0.29,
            0.26,
            0.055,
            0x533428,
          );
      }
    }
    for (let j = 0; j < 4; j++)
      box(
        x - 3.9,
        1.51 + j * 0.17,
        2.68,
        0.88,
        0.16,
        0.68,
        j % 2 ? white : aqua,
      );
    part(
      fixed,
      x + 4.43,
      2.6,
      3.83,
      1.3,
      1.3,
      0.22,
      0x26bd9b,
      new T.TorusGeometry(0.5, 0.088, 7, 22),
    ).rotation.y = pi / 2;
  }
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
block(-25, -331.0, 28, 14, 7, 0x252a26);
box(-25, 6, -322.0, 29, 0.45, 5, black);
for (let i = -14; i <= 14; i++)
  box(-25 + i, 3.2, -323.9, 0.11, 6.4, 0.21, 0x424a40);
for (const x of [-39, -28, -22, -11]) box(x, 3, -321.0, 0.5, 6, 0.5, steel);
sign(
  fixed,
  "WKST   /   WÄCHTERKASTE",
  -25,
  5.25,
  -320.0,
  15,
  1.4,
  0,
  "#191f19",
);
for (const [i, n] of [2, 3, 5, 1, 7, 8, 10].entries()) {
  const x = -37 + i * 4;
  const map = new T.TextureLoader().load("./" + n + ".webp");
  map.colorSpace = T.SRGBColorSpace;
  const panel = new T.Mesh(
    new T.PlaneGeometry(3.35, 3.35),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
  panel.position.set(x, 2.52, -321.8);
  fixed.add(panel);
  box(x, 0.52, -322.0, 3.6, 0.98, 2, steel);
  box(x, 4.43, -322.0, 3.2, 0.08, 0.28, white);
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
  pane.position.set(x, 2.3, -320.65);
  fixed.add(pane);
}
solids.push([-25, -322.0, 14, 1.5, 7]);
// Alternating trail markers, spruce slopes and rocky outcrops.
for (let i = 0; i < 750; i++) {
  const x = 234 + rand() * 218,
    z = 28 + rand() * 408;
  if (ridgeDistance(x, z) < 8) continue;
  const y = ground(x, z);
  if (y < 29) tree(x, z);
  else {
    const size = 2 + rand() * 7;
    box(x, y, z, size, size * 1.35, size, 0x69767a, stone).rotation.y = i;
    solids.push([x, z, size * 0.38, size * 0.38, y + size * 0.7]);
  }
}
function marker(x: number, z: number, title = "", yaw = 0) {
  const y = ground(x, z);
  box(x, y + 1, z, 0.2, 2, 0.2, wood);
  box(x, y + 1.65, z, 0.24, 0.34, 0.24, white);
  box(x, y + 1.65, z, 0.25, 0.16, 0.25, red);
  if (title) sign(fixed, title, x, y + 2.35, z, 5.4, 0.95, yaw, "#154f44");
}
for (let x = 65; x < 350; x += 16) {
  marker(x, trailZ(x) - 4.5);
  marker(x, returnZ(x) + 4.5);
}
for (let z = 249; z < 532; z += 17) marker(lakePath(z) + 4.6, z);
for (let a = -pi / 2; a < pi / 2; a += 0.23) {
  const mid = (trailZ(350) + 235) / 2;
  marker(350 + (240 - mid) * Math.cos(a), mid + (240 - mid) * Math.sin(a));
}
marker(98, trailZ(98) + 4.8, "BERGPASS ↑", -pi / 2);
marker(143, returnZ(143) + 5, "← SEE   •   STALL ↑", pi / 2);
marker(42, returnZ(42) + 5, "STALL →", pi / 2);
marker(151, 244, "SEE ↑", pi);
marker(420, 175, "GIPFELWEG", pi);

for (let i = 0; i < 130; i++) {
  const x = -208 + rand() * 184,
    z = 163 + rand() * 357;
  if (
    track(x, z) > 15 &&
    !basins.some(([a, b, w, d]) => Math.hypot((x - a) / w, (z - b) / d) < 1.4)
  )
    tree(x, z);
}
for (let i = 0; i < 400; i++) {
  const a = rand() * 2 * pi,
    r = coast(a) + 8 + rand() * 38,
    x = 140 + r * Math.sin(a),
    z = 706 + r * Math.cos(a);
  if (track(x, z) < 13 || z > 893 || (z < 590 && Math.abs(x - 140) < 88))
    continue;
  tree(x, z);
}
// Layered enamel badge with swept flame tips on both approaches.
const badgeCanvas=document.createElement("canvas");
badgeCanvas.width=2048; badgeCanvas.height=320;
const gBadge=badgeCanvas.getContext("2d")!;
gBadge.lineJoin="round";
const crest=new Path2D("M 25 40 Q240 130 390 42 L2000 24 L1890 255 L455 302 Q300 302 68 189 L304 210 Q167 177 25 40 Z");
gBadge.lineWidth=25; gBadge.strokeStyle="#13182f";gBadge.stroke(crest);
gBadge.fillStyle="#ce2535";gBadge.fill(crest);
gBadge.lineWidth=9;gBadge.strokeStyle="#ff9f20";gBadge.stroke(crest);
gBadge.fillStyle="#ffbf23";
gBadge.fill(new Path2D("M140 90 Q290 160 500 81 L390 153 L460 240 L188 154 L324 174Z"));
gBadge.transform(1,-.018,-.22,1,0,0);
gBadge.font="1000 193px Arial, sans-serif";gBadge.textAlign="center";
const gold=gBadge.createLinearGradient(0,100,0,255);
gold.addColorStop(0,"#fffde3");gold.addColorStop(.51,"#fff19c");gold.addColorStop(.52,"#ffbf1e");gold.addColorStop(1,"#ff832a");
for(let j=12;j>=0;j-=3){
  gBadge.lineWidth=19;gBadge.strokeStyle="#351740";gBadge.strokeText("ULTIMATIVE GARAGE",1194,245+j,1420);
  gBadge.fillStyle=j?"#8b2c33":gold;gBadge.fillText("ULTIMATIVE GARAGE",1194,245+j,1420);
}
const enamel=new T.CanvasTexture(badgeCanvas);
enamel.colorSpace=T.SRGBColorSpace;enamel.anisotropy=4;
for(const side of [-1,1]){
  const plate=new T.Mesh(new T.PlaneGeometry(29,4.35),new T.MeshBasicMaterial({map:enamel,alphaTest:.35}));
  plate.position.set(-7,31.2,12.7+side*.34);plate.rotation.y=side>0?0:pi;fixed.add(plate);
  box(-7+side*7,26,12.7,.8,10,.64,orange).rotation.z=side*.19;
}
solids.push(
  [-75, -198.5, 1.2, 2.4, 3],
  ...Array.from({ length: 10 }, (_, i) => [451, -439 + i * 10, 2.4, 1.15, 1.4]),
  [448, -429, 0.7, 1.4, 3],
  [455, -394, 0.55, 50, 5],
);
// Perimeter plinths leave a central turning bay and the ramp clear.
for(const side of [-1,1]){
  box(0,19.6,side*13.7,30.5,.4,2.9,steel);
  for(const [depth,h] of [[13.52,20.25],[16.65,22.7]]){
    box(0,h-.23,side*depth,23,.46,3.2,navyFrame);
    if(h>21)for(const x of [-10.8,-5.7,0,5.7,10.8])
      box(x,21,side*depth,.33,3.19,3.16,blueFrame);
    for(const k of [-1,1])box(0,h-.09,side*(depth+k*1.62),23,.18,.06,orange);
  }
  for(const k of [-1,1]){
    const d=side>0?5.4:12;
    box(side*13.34,20,k*(12-d/2),4,.45,d,navyFrame);
    box(side*11.32,20.12,k*(12-d/2),.06,.18,d,orange);
  }
}
// Civic buildings and the fashion district.
const pink = 0xf747a8,
  cyan = 0x26e6df;
for (const [x, z, title, c, h] of civic) {
  block(x, z, 27, 15, h, c);
  towerDeck(x,z,h,13.5,7.5);
  for (let j = 8; j < h; j += 3) {
    box(x, j, z, 27.34, 1.84, 15.4, glass);
    box(x, j + 0.96, z, 27.6, 0.15, 15.55, x === -25 ? cyan : white);
  }
  for (let j = -1; j <= 1; j++) {
    box(x + j * 8, 2.72, z + 7.61, 7.36, 5.44, 0.18, steel);
    for (let k = 0; k < 5; k++)
      box(
        x + j * 8,
        0.68 + k,
        z + 7.73,
        6.87,
        0.78,
        0.12,
        j === 0 ? glass : 0x72889a,
      );
  }
  sign(fixed, title, x, 6.5, z + 7.95, 21, 1.96);
  if (c === pink) {
    for (const s of [-1, 1]) {
      box(x + 8 * s, 3, z + 7.93, 2.3, 3.8, 0.26, pink);
      box(x + 8 * s, 4, z + 7.93, 4.1, 1.3, 0.28, pink);
    }
  }
}
for (const s of [-1, 1]) {
  const tube = new T.CatmullRomCurve3(
    Array.from(
      { length: 42 },
      (_, i) =>
        new T.Vector3(
          -25 + s * (10 + 2 * Math.cos(i * 0.52)),
          6 + i,
          -400 + 1.2 * Math.sin(i * 0.52),
        ),
    ),
  );
  scene.add(
    new T.Mesh(
      new T.TubeGeometry(tube, 92, 0.64, 9),
      new T.MeshStandardMaterial({ color: cyan, emissive: 0x086464 }),
    ),
  );
  box(-25 + 6 * s, 47, -410, 0.32, 10, 0.32, steel);
  box(-25 + 6 * s, 52, -410, 2, 2, 2, cyan, stone);
}
const lab=new T.Group();
scene.add(lab);
const sphere=new T.SphereGeometry(.5,16,12);
function ball(g:T.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,c:number){
  return part(g,x,y,z,w,h,d,c,sphere);
}
function atLab(x:number,y:number,z:number,parent=lab){
  const g=new T.Group(); parent.add(g);g.position.set(x,y,z);return g;
}
const statue=atLab(-25,48,-406);
statue.rotation.x=.32;
ball(statue,0,0,0,10,10,8,0xffbc82);
ball(statue,0,-1,4,2,1.45,1.36,0xf89759);
ball(statue,0,-2.16,3.55,3.55,1.12,.51,black);
ball(statue,0,-2,3.78,2.77,.5,.21,white);
part(statue,0,.62,3.8,2,.61,.8,steel);
const gorilla=atLab(-25,18,-400);
const fur=0x433561,skin=0x917394;
ball(gorilla,0,0,0,4.2,4.6,2.6,fur);
ball(gorilla,0,-.17,1,3.1,3.1,1.2,skin);
ball(gorilla,0,1.85,.54,3.18,3.25,2.64,fur);
ball(gorilla,0,1.42,1.82,2.33,1.43,1.14,skin);
const arms:T.Group[]=[];
const spider=atLab(-32,18,-400);
ball(spider,0,-.62,0,3.25,3,2.7,0xf47816);
ball(spider,0,.69,.28,2.4,2.34,2.6,0xffb538);
const legs:T.Group[]=[];
const snake=atLab(-18,20,-400);
const links=Array.from({length:23},(_,j)=>{
  const g=atLab(0,-j*.49,0,snake);
  const w=j===0?2.36:1.55-j*.058;
  ball(g,0,0,0,w,j===0?2.12:.96,w,j%4?0x13ba82:0xb9ed38);
  return g;
});
for(const side of [-1,1]){
  const eye=side*2.15;
  ball(statue,eye,.65,3.66,4.72,4.32,1.57,steel);
  ball(statue,eye,.65,4.15,3.92,3.47,1.04,cyan);
  ball(statue,eye-.55,1.38,4.59,1.46,.56,.25,white).rotation.z=.62;
  for(let k=0;k<5;k++)part(statue,side*(.66+k*1.14),4.31-k*.49,0,2.7,6,3.7,white,new T.ConeGeometry(.5,1,7)).rotation.z=-side*(.11+.28*k);
  ball(gorilla,side*1.5,2,.49,.79,.93,.6,skin);
  ball(gorilla,side*.62,2.32,1.71,.76,.72,.44,white);
  ball(gorilla,side*.56,2.31,1.91,.37,.45,.18,black);
  ball(gorilla,side*.33,1.53,2.35,.27,.19,.12,black);
  ball(gorilla,side*.96,-2,0,1.48,1.88,1.68,fur);
  ball(gorilla,side*1.13,-2.83,.21,1.55,.88,1.52,skin);
  const arm=atLab(side*1.45,.78,0,gorilla);
  arms.push(arm);
  ball(arm,side*.66,.63,0,1.96,2.76,1.83,fur).rotation.z=-side*.59;
  ball(arm,side*1.32,2.04,-.35,1.42,2.26,1.53,fur);
  ball(arm,side*1.32,3.35,-.65,1.45,1.48,1.39,skin);
  for(const g of [spider,links[0]]){
    ball(g,side*.54,.53,1.16,.94,1,.65,white);
    ball(g,side*.51,.51,1.46,.45,.53,.27,black);
  }
  for(let j=0;j<4;j++){
    const leg=atLab(side,1-j*.77,0,spider);legs.push(leg);
    part(leg,side*.74,.33,0,1.72,.28,.31,black).rotation.z=side*.42;
    part(leg,side*1.82,.31,-.18,1.19,.28,.35,0xfe922c).rotation.z=-side*.57;
  }
}
batch(statue);
function climb(t:number,p:T.Vector3){
  lab.visible=Math.hypot(p.x+25,p.z+410)<230;
  if(!lab.visible)return;
  spider.position.y=24+11*Math.sin(t*.38);
  legs.forEach((g,j)=>g.rotation.z=.31*Math.sin(t*5+j*2));
  gorilla.position.y=24+12*Math.sin(t*.29+2)+.18*Math.cos(6*t);
  arms.forEach((arm,j)=>arm.rotation.z=(j?1:-1)*.48+.65*Math.sin(3*t));
  snake.position.y=30+9*Math.sin(t*.37+4);
  links.forEach((g,j)=>{
    g.position.x=1.08*Math.sin(2.4*t-j*.38);
    g.rotation.z=-.52*Math.cos(2.4*t-j*.38);
  });
}
for (const [x, z] of snacks) {
  box(x, 0.008, z, 34, 0.016, 24, 0x646e7a);
  for (const side of [-1, 1]) {
    tree(x + side * 13, z - 8);
    for (let i = 0; i < 4; i++)
      box(x + side * (6 + i * 3), 0.028, z + 5, 0.12, 0.02, 6, white);
  }
  block(x, z, 8, 4, 3.65, 0xffa639);
  box(x, 2, z + 2.06, 6.9, 2.5, 0.18, steel);
  box(x, 1.24, z + 2.45, 7.6, 0.24, 1.2, white);
  for (let j = -4; j <= 4; j++)
    box(x + j, 3.52, z + 1.5, 1, 0.29, 3.6, j % 2 ? red : white).rotation.x =
      0.15;
  sign(fixed, "POMMES • BURGER", x, 4.26, z + 2, 8, 1.21);
  for (let i = -2; i <= 2; i++) {
    box(x + i, 1.56, z + 2.42, 0.51, 0.36, 0.53, 0xffd25c, stone);
    box(x + i, 1.57, z + 2.42, 0.54, 0.11, 0.58, red);
  }
}
function clerk(x: number, z: number) {
  box(x, 1.18, z, 0.61, 0.8, 0.42, teal);
  box(x, 1.85, z, 0.52, 0.56, 0.52, 0xffbd83);
  box(x, 2.16, z, 0.63, 0.16, 0.71, red);
  for (const s of [-1, 1]) {
    box(x + 0.13 * s, 1.88, z + 0.27, 0.06, 0.07, 0.05, black);
    box(x + 0.36 * s, 1.28, z + 0.18, 0.19, 0.53, 0.2, 0xffbd83);
  }
}
snacks.forEach(([x, z]) => clerk(x, z + 2.08));
// Glass tunnel with sealed tanks on both sides and overhead.
const pool = new T.Group();
scene.add(pool);
const glassMat = new T.MeshPhysicalMaterial({
  color: 0x48deff,
  transparent: true,
  opacity: 0.18,
  depthWrite: false,
  side: T.DoubleSide,
});
const fish: T.Group[] = [];
const reefLight=new T.MeshStandardMaterial({color:0xbfffff,emissive:0x15bbd7});
const coral=new T.CylinderGeometry(.29,.5,1,6);
for (const s of [-1, 1]) {
  block(120+s*4.5,529,.15,30,7,0x20729b).material=glassMat;
  block(120+s*14,529,.36,30,10,0x0c405b);
  box(120+s*9.25,.12,529,9.4,.24,30,0xd1ae76);
  for(let n=0;n<40;n++){
    const x=120+s*(5.6+rand()*7),z=515+rand()*28;
    const h=.68+rand()*1.34,tilt=rand()-.5;
    box(x,.42,z,1.9,1,1.52,0x39716c,stone);
    const color=[0x30c7a8,0xb6eb66,0xff796b,0xcd69ef][n%4];
    for(const k of [-1,0,1]){
      const stem=box(x+k*.26,.74+h*.36,z+k*.12,.24,k?h*.68:h,.23,color,coral);
      stem.rotation.z=tilt-k*.42;
    }
  }
  for(let j=0;j<=10;j++){
    box(120+s*4.5,3.5,514+j*3,.22,7,.25,steel);
    box(120+s*4.35,3.5,514+j*3,.065,7,.09,cyan).material=reefLight;
  }
  for(const y of [.24,6.83])box(120+s*4.32,y,529,.14,.12,30,cyan).material=reefLight;
  box(120+s*3.82,.076,529,.22,.025,30,0xffbe40);
}
for(const z of [514,544]){
  for(const s of [-1,1])block(120+s*9.25,z,9.5,.28,10,0x116c89);
  box(120,8.5,z,9,3,.34,steel);
  const dir=z===514?-1:1;
  sign(fixed,"AQUARIUM",120,8.35,z+dir*.25,16,2.1,dir<0?pi:0);
  for(const side of [-1,1]){
    for(let i=0;i<4;i++)
      box(120+side*(6+i*2.1),3.6,z+dir*.2,1.76,5.7,.1,0x1596a9);
    box(120+side*9.2,6.75,z+dir*.24,9.4,.13,.14,cyan).material=reefLight;
  }
}
box(120,10,529,28.5,.3,30.5,0x124668);
box(120,7,529,9,.1,30,cyan).material=glassMat;
for(let j=0;j<10;j++){
  box(120,6.94,514+j*3,9,.12,.19,steel);
  box(120,.02,515.5+j*3,8.98,.08,2.965,j%2?0x729ba6:0x7aaab8);
}
for (let j = 0; j < 80; j++) {
  const g = new T.Group(),
    c = [orange, cyan, pink, 0xffec66, 0x6199fc][j % 5];
  pool.add(g);
  fish.push(g);
  if (j % 7 === 0) {
    part(
      g,
      0,
      0,
      0,
      0.92,
      0.6,
      0.92,
      c,
      new T.SphereGeometry(0.5, 12, 8, 0, 2 * pi, 0, pi / 2),
    );
    for (let k = -2; k <= 2; k++)
      part(g, k * 0.14, -0.38, 0, 0.045, 0.84, 0.06, c);
  } else {
    part(g, 0, 0, 0, 0.37, 0.52, 1.09, c, stone);
    part(g, 0, 0, -0.52, 0.16, 0.54, 0.38, c, stone);
    for (const s of [-1, 1])
      part(g, s * 0.12, 0.07, 0.29, 0.098, 0.1, 0.1, black, stone);
  }
  batch(g);
}
const bubbles = new T.InstancedMesh(
  new T.SphereGeometry(0.055, 6, 4),
  new T.MeshBasicMaterial({ color: 0xc2ffff }),
  110,
);
pool.add(bubbles);
bubbles.frustumCulled = false;
const mat4 = new T.Matrix4();
export function animateTown(t: number, p: T.Vector3) {
  climb(t,p);
  walkTown(t,p);
  pool.visible = Math.hypot(p.x - 120, p.z - 529) < 95;
  if (!pool.visible) return;
  fish.forEach((g, j) => {
    const a = t * (0.26 + (j % 4) * 0.048) + j * 2.39,
      top = j % 6 === 1;
    g.position.set(
      top ? 10 * Math.sin(a) : (j % 2 ? 1 : -1) * (9 + 3.2 * Math.cos(a)),
      top ? 8.67 : 3.75 + 1.33 * Math.sin(j + t * 0.64),
      top ? 10 * Math.cos(a) : 13 * Math.sin(a),
    );
    g.position.x += 120;
    g.position.z += 529;
    g.rotation.y = top
      ? a + pi / 2
      : Math.atan2((j % 2 ? -1 : 1) * 3.2 * Math.sin(a), 13 * Math.cos(a));
    if (j % 7 === 0) g.scale.y = 0.94 + 0.15 * Math.sin(t * 3 + j);
  });
  for (let i = 0; i < 110; i++)
    bubbles.setMatrixAt(
      i,
      mat4.makeTranslation(
        120 + (i % 2 ? 1 : -1) * (5.18 + (i % 8)),
        0.55 + ((t * 0.92 + i * 0.29) % 6.68),
        515 + ((i * 13) % 28),
      ),
    );
  bubbles.instanceMatrix.needsUpdate = true;
}
// Open lakeside shop
for (const s of [-1, 1]) {
  block(146 + s * 5, 529, 0.25, 9, 4.5, wood);
  block(146 + s * 3.6, 533.5, 2.8, 0.28, 4.5, wood);
  for (let k = 0; k < 3; k++) {
    box(146 + s * 4.5, 1 + k, 529, 1, 0.16, 6, trim);
    for (let j = 0; j < 5; j++)
      box(
        146 + s * 4.4,
        1.36 + k,
        527 + j,
        0.56,
        0.55,
        0.48,
        j % 2 ? orange : teal,
      );
  }
}
block(146, 524.5, 10, 0.3, 4.5, wood);
box(146, 4.6, 529, 11, 0.4, 10, teal);
block(146, 527.8, 5, 1.2, 1.26, wood);
clerk(146, 526.8);
// Nautical storefront, built into the static scenery.
const buoyRing=new T.TorusGeometry(.5,.105,8,28);
const lureBall=new T.SphereGeometry(.5,12,8);
for(const side of [-1,1]){
 const x=146+side*3.6;
 for(let k=0;k<11;k++)box(x,.15+.28*k,533.66,2.77,.264,.063,k%2?0xa66039:0xb76d45);
 for(const offset of [-1.29,1.29])box(x+offset,1.55,533.74,.14,3.1,.19,0xffe6ad);
 box(x,.24,533.73,2.82,.33,.23,teal);
 box(x,2.82,533.76,2.39,.18,.21,0xffe6ad);
 box(x,1.64,533.79,1.81,1.81,1,orange,buoyRing);
 for(const d of [-1,1]){
  box(x+d*.91,1.64,533.79,.4,.32,.4,white);
  box(x,1.64+d*.91,533.79,.32,.4,.4,white);
 }
 box(x,1.64,533.86,.13,1.04,.13,white);
 box(x,1.57,533.88,.42,.56,.42,side===1?red:teal,lureBall);
 box(x,2.12,533.88,.14,.24,.14,red);
 box(146+side*1.76,1.49,527.91,.54,.42,.55,teal);
}
box(146,1.29,527.8,5.25,.12,1.39,0xffe6ad);
for(let k=0;k<21;k++){
 const x=141+k*.5,c=k%2?teal:0xfff3ca;
 box(x,4.52,534.18,.5,.13,1.26,c).rotation.x=.17;
 box(x,4.34,534.78,.5,.22,.11,c);
}
sign(fixed, "SEE-SHOP", 146, 3.74, 533.8, 8, 1.32);
for (const s of [-1, 1])
  for (let z = 546; z <= 565; z += 4)
    box(140 + s * 1.93, 0.44, z, 0.25, 0.9, 0.25, wood);
for (let i = 0; i < 44; i++)
  box(140, 0.21, 544 + i * 0.49, 4, 0.28, 0.46, i % 2 ? 0xa86640 : 0xc38c5b);
for (const z of [545, 563])
  box(
    138,
    1,
    z,
    1.1,
    1.1,
    0.22,
    orange,
    new T.TorusGeometry(0.45, 0.095, 8, 20),
  );
marker(143, 545, "BOOT ↑", pi);
for (let i = 0; i < 6; i++) {
  const x = 153 + i * 8,
    z = 538 + i * 1.1;
  box(x, 1.28, z, 0.12, 2.56, 0.12, wood);
  box(
    x,
    2.64,
    z,
    4.4,
    1.12,
    4.4,
    i % 2 ? orange : aqua,
    new T.ConeGeometry(0.5, 1, 10),
  );
  box(x, 0.08, z + 2, 1.5, 0.1, 3, i % 2 ? white : 0xffb03d);
}

// Wet clay follows the local camber, above the sunken wheel surface.
const wet = new T.MeshStandardMaterial({
  color: 0x66371d,
  roughness: 0.19,
  metalness: 0.18,
});
const mudTime = { value: 0 };
export function animateMud(t: number) {
  mudTime.value = t;
}
wet.onBeforeCompile = (shader) => {
  shader.uniforms.mudTime = mudTime;
  shader.vertexShader =
    "varying vec2 clay;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\nclay=position.xz;",
    );
  shader.fragmentShader =
    "varying vec2 clay; uniform float mudTime;\n" +
    shader.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
 float drift=sin(clay.x*2.7+sin(clay.y*2.2)+mudTime*.65);
 float streak=sin(clay.y*13.+drift+mudTime)+sin(clay.y*8.-clay.x*2.-mudTime*.7);
 float shine=smoothstep(1.69,2.,streak);
 diffuseColor.rgb*=.88+.12*drift+.08*streak;
 diffuseColor.rgb+=vec3(.18,.13,.09)*shine;`,
    );
};
const rim = new T.MeshStandardMaterial({ color: 0x412719, roughness: 0.73 });
const shallow = new T.MeshStandardMaterial({
  color: 0x368d9c,
  roughness: 0.18,
  metalness: 0.29,
});
shallow.onBeforeCompile = wet.onBeforeCompile;
for (const [x, z, w, d] of pools) {
  for (const [size, mat] of [
    [1.14, rim],
    [1, waterHole(x, z) ? shallow : wet],
  ] as const) {
    const g = new T.RingGeometry(0.0001, size, 48, 9).rotateX(-pi / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i),
        v = pos.getZ(i),
        k = edge(Math.atan2(v, u), x);
      const a = x + w * k * u,
        b = z + d * k * v;
      pos.setXYZ(i, a, dryGround(a, b) + (size === 1 ? 0.06 : 0.018), b);
    }
    g.computeVertexNormals();
    const patch = new T.Mesh(g, mat);
    patch.receiveShadow = true;
    scene.add(patch);
  }
}
function boulder(x: number, z: number, i: number) {
  if (mudDepth(x, z) > 0.02) return;
  const r = 0.42 + 1.04 * rand(),
    h = r * (0.48 + 0.38 * rand());
  const m = box(
    x,
    ground(x, z) - 0.06,
    z,
    r * 2,
    h * 2.2,
    r * 1.78,
    [0x79614b, 0x645751, 0x95816d, 0x584c42][i % 4],
    stone,
  );
  m.rotation.y = i * 1.82;
  bumps.push([x, z, 0.35 * r, 0.32 * r, h, 1, 0]);
}
for (let i = 0; i < 236; i++) {
  const [x, z] = dirt.route((i * dirt.lap) / 236, 6 * Math.sin(i * 2.14));
  if (Math.abs(x) < 8 && z < 82) continue;
  boulder(x, z, i);
}
// Tents and camp furniture leave an open path through the centre.
for (const [a, b] of [
  [-9, -6],
  [0, -10],
  [9, -6],
  [-10, 4],
  [10, 4],
])
  solids.push([13 + a, 316 + b, 1.84, 1.84, 3.25]);
solids.push(
  [13, 316, 1.35, 1.35, 2],
  [18, 315, 1, 0.6, 1.5],
  [8, 314, 0.5, 0.5, 1.3],
);
for (const [x, z, w, d] of basins) {
  for (let j = 0; j < 20; j++) {
    const t = j * 2.4,
      k = edge(t, x) * 1.13;
    const a = x + w * k * Math.cos(t),
      b = z + d * k * Math.sin(t);
    box(a, 0.07, b, 0.47, 0.29, 0.45, 0x715645, stone);
    for (let n = -1; n <= 1; n++)
      box(
        a + n * 0.12,
        0.3,
        b - 0.22,
        0.056,
        0.67 + 0.22 * Math.sin(j),
        0.068,
        0x728133,
      ).rotation.z = n * 0.34;
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 22; i++) {
      const v = z - d - 12 + i * 0.8,
        u = x + side * 1.35 + 1.6 * Math.sin(i * 0.14);
      if (mudDepth(u, v) > 0.04) continue;
      box(
        u,
        dryGround(u, v) + 0.058,
        v,
        0.54,
        0.04,
        0.91,
        i % 3 ? 0x573824 : 0x70462c,
      ).rotation.y = 0.26 * Math.cos(i * 0.14);
    }
}
// Keep sight lines and the pit approach clear.
const ringSafe = (x: number, z: number) =>
  x > 248 &&
  x < 408 &&
  z < -100 &&
  z > -600 &&
  !(x > 380 && z > -418 && z < -295) &&
  formula.samples.every((v) => (v.x - x) ** 2 + (v.z - z) ** 2 > 21 ** 2);
const tyre = new T.TorusGeometry(0.44, 0.16, 6, 12).rotateX(pi / 2);
for (let i = 0; i < 260; i++) {
  const x = 247 + rand() * 164,
    z = -600 + rand() * 498;
  if (!ringSafe(x, z)) continue;
  if (i % 4 === 0) tree(x, z);
  else if (i % 11 === 0) {
    for (let j = 0; j < 6; j++)
      for (let k = 0; k < 3; k++)
        box(
          x + j - 2.5,
          0.18 + 0.33 * k,
          z,
          1,
          1,
          1,
          j % 2 ? black : red,
          tyre,
        );
    box(x, 3, z, 0.1, 6, 0.1, white);
    box(x + 1.3, 5.2, z, 2.6, 1.3, 0.12, red);
    box(x + 1.6, 1, z + 1, 0.63, 0.94, 0.46, orange);
    box(x + 1.6, 1.7, z + 1, 0.52, 0.52, 0.52, white, stone);
    for (const q of [-1, 1])
      box(x + 1.6 + q * 0.17, 0.32, z + 1, 0.2, 0.65, 0.26, steel);
  } else
    for (let j = 0; j < 15; j++) {
      const u = x + rand() * 5 - 2.5,
        v = z + rand() * 4 - 2;
      box(u, 0.26, v, 0.08, 0.51, 0.08, 0x366230);
      box(
        u,
        0.57,
        v,
        0.33,
        0.32,
        0.32,
        [white, 0xffca33, 0xea4d74][j % 3],
        stone,
      );
    }
}
for (const [x, z, w, d, h] of [
  [400, -355, 6, 44, 12],
  [235, -384, 4, 16, 9],
  [235, -174, 4, 16, 9],
  [331, -623, 22, 4, 11],
])
  solids.push([x, z, w, d, h]);
// West airfield. Build in local coordinates with the main gate at (0,0).
// The approach follows the city street west across the former perimeter.
box(-373,-.12,-270.5,266,.24,285,0x829454);
box(-240,.022,-270,80,.035,18,0x424e56);
for(const side of [-1,1])box(-240,.054,-270+side*8,80,.018,.17,white);
for(let x=-208;x>=-265;x-=8)box(x,.055,-270,4,.02,.22,white);

function airfield() {
  const first=fixed.children.length;
  const olive=0x516547, dark=0x283739, cement=0x91998f, yellow=0xffc539;

  box(0,.01,-100,210,.02,200,0x728151);
  box(0,.027,-48,18,.024,168,0x424e56);
  box(-25,.028,-73,82,.03,115,0x798188);
  box(17,.028,-62,80,.031,46,0x798188);
  const solid=(x:number,z:number,w:number,d:number,h:number)=>solids.push([z-275,-270-x,d/2,w/2,h]);
  function fence(x:number,z:number,length:number,side=false){
    solid(x,z,side?.36:length,side?length:.36,3.8);
    const count=Math.ceil(length/5);
    for(let i=0;i<=count;i++){
      const v=length*(i/count-.5);
      box(x+(side?0:v),1.85,z+(side?v:0),.21,3.7,.21,dark);
    }
    for(let i=0;i<10;i++) box(x,.31+i*.36,z,side?.09:length,i===0?.58:.063,side?length:.09,i===0?cement:dark);
    for(let i=0;i<length;i++) box(x+(side?0:i-length/2),1.9,z+(side?i-length/2:0),.045,3.1,.045,dark);
  }
  fence(0,-200,210);
  for(const s of [-1,1]){
    fence(s*105,-100,200,true);
    fence(s*56.5,0,97);
    solid(s*8,0,1,1,8);
    box(s*8,4,0,1,8,1,olive);
    for(let i=0;i<4;i++) box(s*8,1+i*.7,0,1.04,.34,1.04,yellow);
    box(s*8,8.35,0,.48,.6,.48,orange);
    box(s*6,.06,-17,.16,.03,52,yellow);
  }
  box(0,7.36,0,17,2,1.15,dark);
  sign(fixed,"MILITÄRBASIS",0,7.36,0.63,15,1.95,0,"#354830");
  sign(fixed,"AUSFAHRT",0,7.36,-0.63,14,1.9,pi);
  // Gatehouse and flag
  box(-14,.48,-7,6,.96,6,cement);
  box(-14,1.95,-9.88,6,2.4,.22,olive);
  box(-16.88,1.95,-7,.22,2.4,6,olive);
  for(const side of [-1,1]){
    box(-14+side*2.88,2,-4.14,.24,2.4,.24,dark);
    box(-11.1,2,-7+side*2.88,.24,2.4,.24,dark);
  }
  box(-11.15,1,-7,.63,.1,6,dark);
  box(-14,1,-4.1,6,.1,.63,dark);
  box(-12.4,1.05,-5.7,2.6,.1,1.34,wood);
  box(-12.8,1.38,-5.42,.72,.56,.11,dark);
  box(-12.8,1.38,-5.485,.66,.48,.035,0x68badc);
  box(-12,.83,-6.84,.77,.25,.83,dark);
  box(-12,1.2,-7.2,.77,1,.18,dark);
  sign(fixed,"WACHE",-10.44,3.28,-7,4.6,.88,pi/2,"#243631");
  sign(fixed,"WACHE",-14,3.28,-3.44,4.6,.88,0,"#243631");
  box(-14,3.4,-7,7,.4,7,olive);
  solid(-14,-7,6,6,3.6);
  box(12,5,-5,.15,10,.15,white);
  [black,0xd92925,yellow].forEach((c,i)=>box(14,9.5-i*.8,-5,4,.8,.09,c));
  // Three open hangars face the apron.
  for(const [i,x] of [-53,-25,3].entries()){
    const z=-142;
    for(const s of [-1,1]){
      box(x+s*11,4,z,.7,8,24,olive);
      solid(x+s*11,z,.7,24,8);
      box(x+s*5.7,9,z,11.9,.45,25,dark).rotation.z=-s*.18;
      for(let j=0;j<7;j++) box(x+s*11,4,z-11+j*3.7,1,8,.35,dark);
      box(x+s*10,3.7,z+12,1.7,7.4,.5,cement);
    }
    box(x,4,z-12,22,8,.65,olive);
    solid(x,z-12,22,.65,8);
    box(x,7.6,z+12,22,1.25,.7,olive);
    box(x,.035,z,22,.025,24,cement);
    sign(fixed,"HALLE 0"+(i+1),x,7.6,z+12.39,8,1.22);
    for(let j=0;j<5;j++)box(x,6.85,z-9+j*4,7,.12,.4,white);
  }
  for(const [i,z] of [-32,-75,-118].entries()){
    const arch=new T.CylinderGeometry(1,1,1,18,1,false,0,pi).rotateZ(pi/2);
    box(-86,0,z,21,9,9,olive,arch);
    box(-86,2,z,19,4,16,cement);
    solid(-86,z,21,18,9);
    box(-75.48,2.2,z,.36,4.4,8,dark);
    for(let j=0;j<6;j++)box(-75.24,.52+j*.64,z,.16,.08,7.9,steel);
    sign(fixed,"B 0"+(i+1),-75.1,3.1,z,4,1.2,pi/2);
  }
  for(const x of [-39,-27,-15]){
    for(const s of [-1,1]) box(x+s*4,.065,-31,.16,.03,11,white);
    box(x,.065,-36.5,8,.03,.16,white);
    for(let i=0;i<6;i++)box(x-2.5+i,.18,-35.6,1,.28,.44,i%2?yellow:dark);
  }
  for(const x of [-53,-25,3]){
    for(let i=0;i<6;i++)box(x,.067,-126+i*5,.18,.025,3,yellow);
    for(const s of [-1,1])box(x+s*8,.067,-130,1.3,.025,21,yellow);
  }
  for(const z of [-54,-92]){
    for(let i=0;i<5;i++){
      const x=-62+i*2.35;
      solid(x,z,2.25,5,2.24);
      box(x,1.13,z,2.25,2.2,5,i%2?olive:0xa59467);
      for(const s of [-1,1])box(x+s*.91,1.13,z,.13,2.25,5.1,dark);
    }
  }
  // Drive-through wash tent and field workshop, open at both ends.
  for(const [x,wash] of [[-16,true],[-40,false]] as const){
    const z=-75, trim=wash?0x2ad5ff:yellow;
    box(x,.055,z,16,.035,20,0x444f52);
    for(const s of [-1,1]){
      box(x+s*4.4,.083,z,.19,.02,20,trim);
      for(const end of [-1,1]){
        box(x+s*7,3,z+end*9,.34,6,.34,dark);
        solid(x+s*7,z+end*9,.34,.34,6);
        for(let j=0;j<4;j++)box(x+s*7,.5+j*.55,z+end*9,.37,.24,.37,trim);
      }
      box(x,5.75,z+s*9,14.4,1.42,.3,dark);
      sign(fixed,wash?"WASCHZELT":"REPARATUR",x,5.75,z+s*9.18,11,1.34,s<0?pi:0,wash?"#135474":"#744314");
      box(x,4.97,z+s*9,12,.1,.28,trim);
      if(wash){
        box(x+s*7,2.95,z,.15,5.9,18,olive);
        solid(x+s*7,z,.35,18,6);
        box(x+s*3.6,7,z,7.65,.2,19,olive).rotation.z=-s*.29;
        for(let k=-2;k<=2;k++)
          box(x+s*3.6,7.1,z+k*4.55,7.66,.14,.16,0x36472d).rotation.z=-s*.29;
        box(x+s*2.7,4.58,z,.17,.19,7,steel);
        for(let k=-3;k<=3;k++)box(x+s*2.7,4.39,z+k,.29,.26,.23,trim);
        box(x+s*3.9,.095,z,.5,.04,13,black);
        for(let k=-15;k<=15;k++)box(x+s*3.9,.122,z+k*.4,.5,.03,.12,steel);
        box(x+s*5.96,1.5,z-3,1.65,3,2.8,0x29748f);
        solid(x+s*5.96,z-3,1.65,2.8,3);
        for(const y of [.36,2.6])box(x+s*5.96,y,z-3,1.69,.2,2.86,steel);
        const hose=new T.TorusGeometry(.8,.087,6,24).rotateY(pi/2);
        for(let k=0;k<4;k++)box(x+s*(6.38-.16*k),1.6,z+3,1,1,1,0x169bd3,hose);
        box(x+s*5.8,1.58,z+3.83,.16,1.68,.16,0x169bd3);
        box(x+s*5.8,2.58,z+3.8,.26,.7,.25,black).rotation.x=.25;
        box(x+s*5.8,2.92,z+3.92,.21,.23,.22,yellow);
      }else{
        box(x+s*5.6,2,z,.68,4,.72,orange);
        box(x+s*4.8,.19,z,2.3,.28,.8,steel);
        solid(x+s*5.6,z,.7,.8,4);
        box(x+s*1.53,.1,z,1.15,.06,8,steel);
        for(let k=-4;k<=4;k++)box(x+s*1.53,.14,z+k,1,.04,.16,yellow);
        box(x+s*6.45,.88,z+4,1.6,1.76,4,0xb53529);
        solid(x+s*6.45,z+4,1.6,4,3.8);
        for(let k=0;k<4;k++)box(x+s*5.62,.38+k*.36,z+4,.08,.08,3.5,white);
        box(x+s*6.45,1.82,z+4,1.8,.15,4.2,steel);
        box(x+s*7,2.9,z+4,.2,2.15,4,dark);
        // Spanners, hammer and screwdriver on the tool boards.
        for(let k=0;k<4;k++){
          const u=z+2.7+k*.86;
          box(x+s*6.8,2.85,u,.14,1.04,.12,white);
          if(k<2)for(const d of [-1,1])box(x+s*6.8,3.42,u+d*.15,.15,.38,.14,white).rotation.x=d*.52;
          else if(k===2)box(x+s*6.8,3.43,u,.22,.28,.67,cement);
          else box(x+s*6.8,2.47,u,.24,.57,.24,orange);
        }
        for(let k=0;k<3;k++)box(x+s*6.25,.33+k*.64,z-4,1,1,1,black,new T.TorusGeometry(.87,.31,7,20).rotateX(pi/2));
        solid(x+s*6.25,z-4,2.3,2.3,2);
      }
    }
  }
  for(const [u,v,r] of [[0,0,3.5],[-2,3,1.6],[2,-3,1.9]])
    box(-16+u,.088,-75+v,r,.015,r*.74,0x408fae,new T.CylinderGeometry(1,1,1,24));
  // Landing zone and marked runway
  const pad=new T.CylinderGeometry(10,10,.055,48);
  box(30,0,-61,1,2,1,dark,pad);
  box(30,.09,-61,1,1,1,yellow,new T.TorusGeometry(8.7,.19,5,64).rotateX(pi/2));
  for(const s of [-1,1]){
    box(30+s*2.7,.084,-61,1.3,.04,10,white);
    box(72+s*12,.068,-100,.23,.04,174,white);
    for(let j=0;j<18;j++)box(72+s*14,.24,-185+j*10,.42,.46,.42,cyan);
    for(let j=-4;j<=4;j++)box(72+j*2.4,.064,-100+s*80,1.24,.04,10,white);
  }
  box(30,.084,-61,6,.04,1.36,white);
  box(72,.025,-100,27,.05,178,0x394251);
  for(let j=0;j<15;j++)box(72,.066,-170+10*j,.48,.03,5,white);
  box(33,7,-118,7,14,7,cement);
  box(33,14,-118,11,1,11,olive);
  box(33,16,-118,9,3,9,glass);
  box(33,18,-118,11,1,11,dark);
  box(33,20,-118,.3,5,.3,white);
  box(33,22.7,-118,.65,.65,.65,red);
  solid(33,-118,10,10,23);
  // Painted concrete aprons and inset joints beneath the hangars.
  const sand=0xafac85,gunmetal=0x323d46,light=0xffedb5;
  box(0,.045,-101,108,.016,55,0x646e73);
  box(15,.046,-47,126,.015,15,0x4c5961);
  box(0,.056,-63,14,.01,126,0x414951);
  for(let n=0;n<12;n++){
    box(0,.073,-4-10*n,.23,.012,4,white);
    for(const a of [-1,1])box(a*6.6,.072,-5-10*n,.14,.012,9.95,white);
  }
  for(const a of [-1,1]){
    for(let i=0;i<9;i++){
      box(a*7.7,.45,-2-i*.95,.83,.88,.95,i%2?olive:cement);
      box(a*7.7,.96,-2-i*.95,.82,.16,.95,i%2?yellow:dark);
    }
    box(a*8,6.98,0,1.44,.76,1.72,light);
    box(a*8,8.52,0,1.55,.32,1.72,dark);
    box(a*7,4.2,-4,.32,8,.35,white);
    for(let i=0;i<5;i++)box(a*7,1.14+i*1.52,-4,.33,.79,.37,red);
    for(let i=0;i<6;i++)box(a*(6+i*.38),.08,-11,.21,.019,2.1,yellow).rotation.y=.48;
  }
  for(let j=0;j<7;j++){
    box(-60+j*13,.059,-100,.06,.008,52,gunmetal);
    box(-13,.058,-81-j*7,80,.008,.062,gunmetal);
  }
  for(const [i,x] of [-53,-25,3].entries()){
    const z=-142;
    box(x,.049,z,21,.018,23,0x778686);
    box(x,7.53,z+12.15,22.7,1.51,.18,0x304544);
    box(x,6.76,z+12.41,22.6,.15,.19,yellow);
    for(const a of [-1,1]){
      const u=x+a*10.25;
      box(u,3.54,z+12.42,1.69,7,.28,gunmetal);
      for(let j=0;j<6;j++)box(u,.65+j*.9,z+12.61,1.7,.31,.11,yellow).rotation.z=a*.34;
      box(u,6.28,z+12.59,1.29,.49,.22,light);
      box(x+a*8.6,3.16,z+11.85,1.72,6.32,.56,olive);
      for(let j=0;j<8;j++){
        box(x+a*8.6,.57+j*.7,z+12.16,1.73,.11,.08,sand);
        box(x+a*10.46,4,z-10+j*3,.35,8,.26,steel);
        box(x+a*5.7,9.31,z-10+j*3,11.86,.13,.28,sand).rotation.z=-a*.18;
      }
      box(x+a*5,.07,z+21,.22,.022,31,yellow);
      box(x+a*5,.07,z+35,2.6,.022,.22,yellow);
      box(x+a*5.5,4,z-11.53,8.7,3.66,.25,glass);
      for(let j=0;j<5;j++)box(x+a*(2+j*1.76),4,z-11.36,.18,3.7,.12,cement);
    }
    for(let j=0;j<3;j++)box(x,6.67,z-6+j*6,7,.12,.43,light);
    box(x,10.32,z,.6,.35,25.4,gunmetal);
    for(let j=0;j<5;j++)box(x,10.69,z-8+j*4,2.5,.57,1.7,cement);
  }
  // Reinforced bunker portals, service lamps, gantry rails and watchtower glazing.
  for(const z of [-32,-75,-118]){
    for(const a of [-1,1]){
      box(-75.17,2.42,z+a*4.55,.77,4.84,1,gunmetal);
      for(let j=0;j<5;j++)box(-74.76,.45+j*.89,z+a*4.55,.12,.34,.92,yellow);
      box(-74.92,4.86,z+a*3.1,.42,.46,1.6,light);
      box(-73,.059,z+a*4.51,5.7,.04,.22,white);
    }
    box(-75.45,5.1,z,.82,.43,10.3,gunmetal);
    box(-75,2.19,z,.1,4.31,.15,steel);
  }
  for(let i=0;i<4;i++){
    const a=pi*.5*i;
    const side=(u:number,y:number,d:number,w:number,h:number,b:number,c:number)=>{
      box(33+Math.cos(a)*u+Math.sin(a)*d,y,-118-Math.sin(a)*u+Math.cos(a)*d,w,h,b,c).rotation.y=a;
    };
    for(let k=-2;k<=2;k++)side(2.2*k,16,4.56,.21,3.16,.22,gunmetal);
    for(let j=0;j<3;j++){
      side(0,3+j*3.72,3.51,5.62,1.41,.2,glass);
      side(0,3.82+j*3.72,3.77,6,.22,.7,sand);
    }
    side(0,14.4,5.5,11,.16,.16,yellow);
    side(0,18.42,5.51,11,.17,.13,white);
  }
  for(const x of [-65,48])for(const z of [-22,-100,-158]){
    box(x,6.25,z,.41,12.5,.41,gunmetal);
    box(x,12.4,z,4,1.78,.65,gunmetal);
    for(let k=-1;k<=1;k++)for(const a of [-1,1])box(x+k*1.24,12.43,z+a*.38,1.03,1.27,.14,light);
  }
  for(const a of [-1,1]){
    box(72+12.25*a,.078,-100,.24,.018,174,white);
    for(let j=0;j<33;j++)box(72+a*11.05,.08,-18-5*j,.6,.019,1.3,0x9bacb6);
    for(let j=0;j<9;j++)box(72+a*7.6,.077,-26-18*j,1.47,.018,4,white);
  }
  const rotation=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),pi/2);
  const gate=new T.Vector3(-275,0,-270);
  for(const mesh of fixed.children.slice(first)){
    mesh.position.applyQuaternion(rotation).add(gate);
    mesh.quaternion.premultiply(rotation);
  }
}
airfield();

batch(fixed);
const walkTown=residents(scene);
const showMeadow=meadow(fixed,ground,ridingPath);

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
        const key = i * 256 + j;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key)!.push(row);
      }
  }
  return (x: number, z: number) =>
    cells.get(Math.floor(x / 16) * 256 + Math.floor(z / 16)) || [];
}
// CRAGS
// Reserve the rock faces before building the collision grid.
export const outcrops:number[][]=[];
for(let i=0;i<64;i++){
 const [x,z]=dirt.route(53+i*dirt.lap/64,(i%3===0?-1:1)*(16+i%5));
 if(x>9||x< -220||z<57||z>517||track(x,z)<15||waterHole(x,z))continue;
 const r=3.1+(i%4)*.68,h=3.6+Math.sin(i*37)**2*6.2;
 outcrops.push([x,z,r,h]);
 solids.push([x,z,r*.68,r*.68,h]);
}
// Iron Wolves: open doorways, solid workshop walls, benches and bike lifts.
solids.push([-51,-16,11,.24,7],[-51,-14.7,10.7,.83,1.65],[-60.34,-1.31,.64,.64,1.6]);
for(const s of [-1,1])solids.push([-51+s*10.9,-9,.29,7,6],[-51+s*9.6,-12.7,.79,.79,1.8]);
for(const dx of [-10.5,-3.5,3.5,10.5])solids.push([-51+dx,-2,.34,.4,6]);
for(const dx of [-7,0,7])solids.push([-51+dx,-8,2.31,.89,2.9]);
for(const x of [-57,-45]){
 for(const d of [-1,1])solids.push([x+d*1.93,.04,.255,.28,2.9]);
}
// West of Iron Wolves, aligned with its forecourt.
export const timeSite={x:-76,z:-7.5} as const;
for(const dx of [-7.42,7.42])solids.push([timeSite.x+dx,timeSite.z,1.56,2.65,8.52]);
const nearSolids = grid(solids),
  nearBumps = grid(bumps);
