import * as T from "three";
import { scene, part, batch, coast, lake, shore, clamp } from "./world";

const surface = new T.CircleGeometry(1, 512).rotateX(-Math.PI / 2);
const points2 = surface.attributes.position;
for (let i = 1; i < points2.count; i++) {
  const x = points2.getX(i),
    z = points2.getZ(i),
    r = coast(Math.atan2(x, z));
  points2.setXYZ(i, x * r, 0, z * r);
}
const water = new T.Mesh(
  surface,
  new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    vertexShader: `varying vec2 p;varying float radius;varying vec3 eye;
 void main(){radius=length(uv-.5)*2.;p=position.xz;eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 p;varying float radius;varying vec3 eye;uniform float time;
 void main(){
 float ripple=.8*sin(p.x*.27+p.y*.41+time)+.52*cos(p.y*.54-time);
 float waves=sin(3.1*p.y+ripple+sin(p.x*.8+time)+time*1.6)+sin(4.3*p.y-.41*p.x-time-1.6*ripple)+sin(1.7*p.x+.7*p.y+time*.43);
 float rim=smoothstep(0.82,1.,radius);
 vec3 c=mix(vec3(.015,.19,.32),vec3(.06,.68,.61),rim);
 c+=vec3(.28,.39,.39)*smoothstep(2.35,2.95,waves)+waves*.013;
 float glint=sin(p.x*.9+time*.6)+sin(p.y*8.+ripple*3.)+cos(p.x*1.8+p.y*5.-time);
 c+=vec3(.58,.68,.72)*smoothstep(2.6,3.,glint);
 // Interference of refracted wave fronts in the shallows.
 vec2 shelf=p*.85+vec2(.31*ripple,.13*waves);
 vec2 web=sin(shelf*2.7+sin(shelf.yx*1.6+time*.6)+time*.35);
 float lightNet=1.-smoothstep(.0,.23,abs(web.x+web.y*.78));
 c+=vec3(.11,.29,.19)*lightNet*rim*(1.-smoothstep(12.,60.,length(eye)));
 c=mix(c,vec3(.16,.83,.68),.22*rim);
 float foam=sin(94.*radius-time*1.35+.44*waves);
 c+=vec3(.13,.21,.18)*smoothstep(.86,1.,radius)*smoothstep(.35,1.,foam);
 c+=vec3(.018,.049,.075)*sin(p.x*.095+p.y*.06+ripple*.27);
 c+=.4*smoothstep(.989,1.,radius+waves*.002);
 vec3 normalWave=normalize(vec3(.048*ripple,1.,.026*waves));
 vec3 viewDir=normalize(eye);
 float fresnel=pow(1.-clamp(dot(viewDir,normalWave),0.,1.),4.);
 float skyBand=smoothstep(-.55,.65,ripple*.63+waves*.19);
 c=mix(c,mix(vec3(.29,.57,.88),vec3(.84,.92,1.),skyBand),.58*fresnel);
 c+=vec3(.9,.95,1.)*.23*smoothstep(2.42,2.95,glint)*smoothstep(.24,.91,rim);
 c+=vec3(.96,.81,.56)*pow(max(0.,dot(reflect(-viewDir,normalWave),normalize(vec3(-.6,.88,.44)))),140.);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  }),
);
water.position.set(lake.x, 0.12, lake.z);
scene.add(water);
export const boat = new T.Group();
scene.add(boat);
const hull = new T.Group();
boat.add(hull);
const orange = 0xff521d,
  navy = 0x102e48,
  white = 0xfff7dc;
const shape = new T.Shape();
shape.moveTo(-1, -2);
shape.lineTo(1, -2);
shape.lineTo(1, 0.75);
shape.quadraticCurveTo(0.85, 1.9, 0, 2.5);
shape.quadraticCurveTo(-0.85, 1.9, -1, 0.75);
shape.closePath();
for (const [y, h, c] of [
  [-0.17, 0.41, navy],
  [0.24, 0.15, orange],
  [0.39, 0.09, white],
]) {
  const geo = new T.ExtrudeGeometry(shape, {
    depth: h,
    bevelSize: 0.04,
    bevelThickness: 0.03,
    bevelSegments: 2,
  }).rotateX(Math.PI / 2);
  part(hull, 0, y + h, 0, 1, 1, 1, c, geo);
}
for (const s of [-1, 1]) {
  part(hull, s * 0.95, 0.58, -0.54, 0.14, 0.26, 3, white);
  part(hull, s * 0.87, 0.58, 1.2, 0.13, 0.26, 0.78, white).rotation.y =
    -s * 0.28;
  part(hull, s * 0.54, 0.58, 1.89, 0.13, 0.26, 1.05, white).rotation.y =
    -s * 0.74;
  part(
    hull,
    s * 0.83,
    0.81,
    0.76,
    0.14,
    0.11,
    0.21,
    s < 0 ? 0x00ff81 : 0xff2222,
  );
}
part(hull, 0, 0.68, -0.08, 1.29, 0.34, 0.65, navy);
part(hull, 0, 0.95, -0.43, 1.32, 0.71, 0.18, orange);
part(hull, 0, 0.72, 0.68, 1.58, 0.44, 0.3, navy);
part(hull, 0, 1.08, 0.82, 1.66, 0.44, 0.08, 0x65bedc).rotation.x = -0.3;
part(hull, 0, 0.55, -2.16, 0.63, 1.08, 0.52, navy);
part(hull, 0, 0.89, -2.16, 0.67, 0.12, 0.55, orange);
batch(hull);
const wake = new T.Group();
boat.add(wake);
const foam = new T.DodecahedronGeometry(0.5);
for (let i = 0; i < 32; i++)
  part(wake, 0, 0, 0, 0.4, 0.06, 0.65, 0xdfffff, foam);
export function moor() {
  boat.position.set(145, 0.12, 562);
  boat.rotation.set(0, 0, 0);
  wake.visible = false;
}
export function waterFrame(
  t: number,
  speed: number,
  reef?: T.Vector3,
  yaw = 0,
  v = 0,
) {
  if (reef) {
    scene.add(wake);
    wake.position.set(reef.x, 0.16, reef.z);
    wake.rotation.y = yaw;
    speed = v;
  } else if (wake.parent !== boat) {
    boat.add(wake);
    wake.position.set(0, 0, 0);
    wake.rotation.y = 0;
  }
  water.material.uniforms.time.value = t;
  hull.position.y = 0.033 * Math.sin(t * 2.7);
  hull.rotation.z = 0.025 * Math.sin(t * 1.8);
  hull.rotation.x = -speed * 0.002;
  wake.visible = Math.abs(speed) > 2;
  if (wake.visible)
    wake.children.forEach((v, i) => {
      const u = (i / 32 + t * 0.84) % 1;
      v.position.set(
        (i % 2 ? 1 : -1) * (0.87 + u * 1.85 + 0.14 * Math.sin(i)),
        0.035,
        -Math.sign(speed) * (1.6 + u * 6),
      );
      v.scale.set(0.74 * (1 - u), 0.07, 1 - u);
    });
}
export function sail(yaw: number, speed: number, dt: number) {
  const p = boat.position,
    x = p.x + Math.sin(yaw) * speed * dt,
    z = p.z + Math.cos(yaw) * speed * dt;
  boat.rotation.y = yaw;
  if (shore(x, z) > -2.65 || (Math.abs(x - 140) < 4.65 && z < 568))
    return false;
  p.set(x, 0.12, z);
  return true;
}

// The coil clears the ramp, both garage entrances and the workshop.
const dragon = new T.Group();
scene.add(dragon);
const emerald = 0x008349,
  lime = 0x70ff14,
  dark = 0x073834;
const path = new T.CatmullRomCurve3(
  [
    [-11, 3, -16],
    [-17, 7, -15],
    [-19, 13, -5],
    [-19, 15, 8],
    [-15, 16, 16],
    [0, 15, 20],
    [17, 15, 16],
    [19, 16, 1],
    [19, 22, -16],
    [0, 25, -23],
    [-18, 24, -20],
    [-20, 22, -4],
    [-19, 22, 12],
    [-13, 23, 19],
    [-6, 24, 20],
    [0, 25, 17],
  ].map(
    (a, i) =>
      new T.Vector3(a[0], a[1] + Math.max(0, Math.min(11, (i - 8) * 3)), a[2]),
  ),
);
const gem = new T.IcosahedronGeometry(1, 1),
  spike = new T.ConeGeometry(1, 1, 7);
const neon = new T.MeshStandardMaterial({
  color: lime,
  emissive: 0x55ff00,
  emissiveIntensity: 1.75,
});
function scale(
  parent: T.Group,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: number,
  geo: T.BufferGeometry = gem,
) {
  const m = part(parent, x, y, z, w, h, d, c, geo);
  if (c === lime) m.material = neon;
  return m;
}
for (let i = 0; i <= 106; i++) {
  const u = i / 106,
    p = path.getPointAt(u),
    r = 0.21 + 1.62 * clamp(u * 4, 0, 1);
  const q = new T.Quaternion().setFromUnitVectors(
    new T.Vector3(0, 0, 1),
    path.getTangentAt(u),
  );
  scale(
    dragon,
    p.x,
    p.y,
    p.z,
    r,
    r,
    r + 1,
    i % 3 === 0 ? 0x20cb39 : emerald,
  ).quaternion.copy(q);
  if (i % 2 === 0) {
    scale(
      dragon,
      p.x,
      p.y + r * 1.27,
      p.z,
      r * 0.54,
      r * 1.78,
      r * 0.52,
      lime,
      spike,
    ).quaternion.copy(q);
    for (const side of [-1, 1]) {
      const v = new T.Vector3(side * r * 0.92, 0, 0).applyQuaternion(q).add(p);
      scale(
        dragon,
        v.x,
        v.y,
        v.z,
        0.23 * r,
        0.34 * r,
        0.85 * r,
        lime,
      ).quaternion.copy(q);
    }
  }
}
const head = new T.Group();
head.position.set(0, 36, 18);
head.rotation.x = 0.39;
dragon.add(head);
scale(head, 0, 0, 0, 3.8, 3.35, 3.9, emerald);
scale(head, 0, 0.13, 3, 3, 1.45, 3.24, 0x22db47);
scale(head, 0, -1.23, 2.7, 2.8, 0.72, 2.8, dark);
const jaw=new T.Group();
jaw.position.set(0,-1.62,0);
head.add(jaw);
scale(jaw,0,-.63,2.75,2.8,.66,3,lime);
scale(jaw,0,-.24,2.92,2.29,.34,2.56,0xa82255);
for(const s of [-1,1]) for(let i=0;i<4;i++)
  scale(jaw,s*(2.22-i*.17),.06,2.1+i*.84,.23,.95,.23,white,spike);
batch(jaw);
for (const s of [-1, 1]) {
  scale(head, s * 2.78, 1.28, 1.9, 1.13, 0.91, 1.1, dark);
  scale(head, s * 2.79, 1.29, 2.32, 0.97, 0.68, 1, lime);
  scale(head, s * 2.8, 1.28, 3.27, 0.14, 0.54, 0.11, dark);
  scale(head, s * 2.52, 2.1, 1.87, 1.75, 0.48, 1.32, emerald).rotation.z =
    s * 0.39;
  scale(head, s * 1.39, 0.94, 5.19, 0.47, 0.29, 0.49, dark);
  const horn = scale(head, s * 3.1, 3.4, -1.2, 1.15, 6, 1.15, lime, spike);
  horn.rotation.set(-0.72, 0, -s * 0.44);
  for (let i = 0; i < 4; i++) {
    scale(
      head,
      s * (2.5 - 0.14 * i),
      -0.94,
      2 + i * 0.93,
      0.37,
      1.43,
      0.37,
      white,
      spike,
    ).rotation.x = Math.PI;
    scale(
      head,
      s * 3.47,
      1 - i * 0.89,
      -0.48,
      0.78,
      3.72,
      0.88,
      0x29dc50,
      spike,
    ).rotation.z = -s * 1.16;
  }
}
batch(head);
batch(dragon);
const glow = new T.PointLight(0x71ff19, 135, 18);
glow.position.set(0, 32, 17);
dragon.add(glow);
export function dragonFrame(t: number, p: T.Vector3) {
  dragon.visible = p.lengthSq() < 240 * 240;
  glow.visible = p.lengthSq() < 65 * 65;
  if(slideTime>=0)return;
  jaw.rotation.x=0;
  head.rotation.x = 0.39 + 0.045 * Math.sin(t * 1.3);
  head.rotation.y = 0.18 * Math.sin(t * 0.72);
  neon.emissiveIntensity = 1.6 + 0.37 * Math.sin(t * 2);
}
// Soft halos around the luminous spines, independent of post-processing.
const haloCanvas = document.createElement("canvas");
haloCanvas.width = haloCanvas.height = 64;
const ctx = haloCanvas.getContext("2d")!;
const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
fade.addColorStop(0, "rgba(125,255,36,.66)");
fade.addColorStop(0.4, "rgba(65,255,12,.26)");
fade.addColorStop(1, "rgba(45,255,0,0)");
ctx.fillStyle = fade;
ctx.fillRect(0, 0, 64, 64);
const points = [];
for (let i = 8; i < 107; i += 2) {
  const v = path.getPointAt(i / 106);
  v.y += 2.75 * clamp(i / 26, 0, 1);
  points.push(v);
}
dragon.add(
  new T.Points(
    new T.BufferGeometry().setFromPoints(points),
    new T.PointsMaterial({
      map: new T.CanvasTexture(haloCanvas),
      size: 7,
      blending: T.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    }),
  ),
);

// A helicopter-only ride along the same arc-length curve as the dragon.
const bite = new T.Vector3(0,31.9,22.4);
const entrance = new T.Vector3();
const landing = new T.Vector3();
const spark = new T.Group();
scene.add(spark);
const glowRing = new T.MeshBasicMaterial({color:0xbaff43,transparent:true,opacity:.8,depthWrite:false});
for(let i=0;i<2;i++){
  const hoop=new T.Mesh(new T.TorusGeometry(1.82,.043,6,40),glowRing);
  hoop.rotation.x=i*Math.PI/2;
  spark.add(hoop);
}
spark.visible=false;
let slideTime=-1;
const smooth=T.MathUtils.smoothstep;
export function nearMouth(p:T.Vector3){
  return p.distanceToSquared(bite)<5.4**2 || p.distanceToSquared(head.position)<5.2**2;
}
export function endSlide(root?:T.Object3D){
  if(slideTime>=0 && root){
    root.scale.setScalar(1);
    root.rotation.z=0;
  }
  slideTime=-1;
  spark.visible=false;
  jaw.rotation.x=0;
}
export function sliding(){return slideTime>=0}
export function beginSlide(p:T.Vector3,exit:T.Vector3){
  slideTime=0;
  entrance.copy(p);
  landing.copy(exit);
}
function channel(u:number){
  const pos=path.getPointAt(u);
  const side=new T.Vector3(pos.x,0,pos.z).normalize();
  return pos.addScaledVector(side,2.85*smooth(u,0,.24)).add(new T.Vector3(0,.27,0));
}
export function slideStep(dt:number,root:T.Object3D){
  const t=slideTime+=dt, p=root.position;
  head.rotation.y=0;
  head.rotation.x=.39-.18*smooth(t,0,.38)+.18*smooth(t,.72,1.05);
  jaw.rotation.x=1.04*(smooth(t,0,.32)-smooth(t,.63,.89));
  glow.visible=true;
  neon.emissiveIntensity=1.9+.36*Math.sin(6*t);
  const size=1-.78*smooth(t,0,.69)+.78*smooth(t,8.48,9.52);
  root.scale.setScalar(size);
  const target=new T.Vector3();
  if(t<.68){
    p.lerpVectors(entrance,bite,smooth(t,0,.68));
    target.copy(head.position);
  }else if(t<1.17){
    p.lerpVectors(bite,channel(1),smooth(t,.68,1.17));
    target.copy(channel(.99));
  }else if(t<8.48){
    const f=(t-1.17)/7.31;
    const u=1-f*(.52+.48*f);
    p.copy(channel(u));
    target.copy(channel(Math.max(0,u-.012)));
  }else{
    const f=smooth(t,8.48,9.52);
    p.lerpVectors(channel(0),landing,f);
    p.y+=1.55*Math.sin(f*Math.PI);
    target.copy(landing);
  }
  const yaw=Math.atan2(target.x-p.x,target.z-p.z);
  const turn=yaw-root.rotation.y;
  root.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*(1-Math.exp(-dt*12));
  root.rotation.z=.16*Math.sin(3*t)*smooth(t,1,1.6)*(1-smooth(t,8.18,8.65));
  spark.visible=t>.86 && t<9.5;
  spark.position.copy(p);spark.position.y+=size*1.35;
  spark.rotation.set(t*1.7,t*2,0);
  glowRing.opacity=.76*(1-smooth(t,8.65,9.48));
  if(t>=9.52){
    p.copy(landing);
    root.rotation.set(0,Math.PI,0);
    endSlide(root);
    return true;
  }
  return false;
}
export function slideCamera(camera:T.Camera,p:T.Vector3){
  const t=slideTime;
  const offset=new T.Vector3(p.x,0,p.z).normalize();
  const far=1-smooth(t,.9,1.72);
  offset.multiplyScalar(10+4*far);
  offset.x+=7*far;
  offset.y=5.8+3*smooth(t,7.6,8.8);
  const dest=p.clone().add(offset);
  dest.lerp(landing.clone().add(new T.Vector3(0,5,11)),smooth(t,8.65,9.52));
  camera.position.copy(dest);
  const aim=p.clone();
  aim.y+=.75;
  aim.lerp(head.position,.48*far);
  camera.lookAt(aim);
}
