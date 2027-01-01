import {ferryPorts} from "./world";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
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
  if (ferryPorts.some(port=>Math.abs(x-port)<10&&Math.abs(z-706)<7)|| (Math.abs(x-ferryPorts[1]-1)<6&&Math.abs(z-716)<4)||shore(x, z) > -2.65 || (Math.abs(x - 140) < 4.65 && z < 568))
    return false;
  p.set(x, 0.12, z);
  return true;
}

// The tail is also the centre line of the helicopter chute.
const rex=new T.Group();
scene.add(rex);
const path=new T.CatmullRomCurve3([
  [6,1,-24.5],[10,2,-24.6],[15,5,-24.6],[19,12,-22.6],
  [21,18,-18],[20,23,-12],[18,26,-6],[16,27,1],[14,27.5,7],[12,29,11],[10,31,14]
].map(([x,y,z])=>new T.Vector3(x,y,z)));
const green=0x269453,belly=0xb9e777,mint=0x5ddd77,forest=0x105235,ink=0x142536;
const sphere=new T.SphereGeometry(.5,16,12),tooth=new T.ConeGeometry(.5,1,7),
  snout=new RoundedBoxGeometry(1,1,1,2,.19);
const skins=new Map<number,T.MeshStandardMaterial>();
function toy(g:T.Group,x:number,y:number,z:number,w:number,h:number,d:number,c:number,geo:T.BufferGeometry=sphere){
  const m=part(g,x,y,z,w,h,d,c,geo);
  if(!skins.has(c))skins.set(c,new T.MeshStandardMaterial({color:c,roughness:.36,metalness:.09}));
  m.material=skins.get(c)!;
  return m;
}
const tailSkin=new T.TubeGeometry(path,76,1,14,false);
const verts=tailSkin.attributes.position;
const shades:number[]=[];
for(let i=0;i<verts.count;i++){
  const u=Math.floor(i/15)/76,center=path.getPointAt(u);
  const n=new T.Vector3().fromBufferAttribute(verts,i).sub(center);
  const r=.68+2.42*u+.085*Math.sin(110*u);
  const v=n.clone().multiplyScalar(r).add(center);
  verts.setXYZ(i,v.x,v.y,v.z);
  shades.push(...new T.Color(n.y<-.46?belly:Math.floor(u*32)%4===0?0x208750:green).toArray());
}
tailSkin.setAttribute("color",new T.Float32BufferAttribute(shades,3));
tailSkin.computeVertexNormals();
const vinyl=new T.MeshStandardMaterial({vertexColors:true,roughness:.48});
skins.set(-1,vinyl);
rex.add(new T.Mesh(tailSkin,vinyl));
for(let i=1;i<23;i++){
  const u=i/24,p=path.getPointAt(u),r=.68+2.42*u;
  const n=new T.Vector3(0,1,0).projectOnPlane(path.getTangentAt(u)).normalize();
  p.addScaledVector(n,r+.18);
  toy(rex,p.x,p.y,p.z,r*.63,r*.97,r*.68,forest,tooth).quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);
}
toy(rex,14.4,27.6,6.6,8.5,9.1,11,green).rotation.x=-.3;
toy(rex,13.4,26.8,8.1,7,7.8,9,belly);
toy(rex,11.8,30,11.4,6.6,8,7.6,green);
const head=new T.Group(),jaw=new T.Group();
rex.add(head);head.add(jaw);head.position.set(10,31,14);
toy(head,0,1.66,0,8.55,7.48,7.88,green);
toy(head,0,1.81,3.8,8.48,4.23,7.89,mint,snout).rotation.x=.067;
toy(head,0,-.17,4,7.54,.48,7.52,0x762136,snout);
toy(head,0,-1.03,1.14,6.9,3.55,1.7,0x4e1a31);
jaw.position.set(0,-1.32,.63);
toy(jaw,0,-.58,3.12,8.06,1.94,7.61,belly,snout);
toy(jaw,0,.32,3.08,7.34,.53,7.4,0xab2844,snout);
toy(jaw,0,.62,3.15,4.72,.59,5.75,0xf85b68);
for(const s of [-1,1]){
  // Hinged haunches, three toes and the two small clawed forearms.
  const x=14.5+s*3.43;
  toy(rex,x,26.35,5,4.5,7,5.47,green).rotation.x=-.47;
  toy(rex,x,23.89,4.7,2.52,4.2,2.69,mint).rotation.x=.37;
  toy(rex,x,22.26,5.78,3.95,1.77,5.17,green,snout);
  for(let k=-1;k<=1;k++)toy(rex,x+k*1.14,22,8.51,.94,1.86,.93,white,tooth).rotation.x=1.86;
  toy(rex,12+s*3.36,27.15,11.05,1.58,4.61,1.93,mint).rotation.x=-.52;
  toy(rex,12+s*3.36,25.9,12.95,1.55,1.43,3.33,green);
  for(const k of [-1,1])toy(rex,12+s*3.36+k*.4,25.43,14.39,.69,1.32,.67,white,tooth).rotation.x=2.53;
  toy(head,s*3.04,4.01,2.4,2.51,2.84,2.34,forest);
  toy(head,s*3.17,4.18,2.81,2.19,2.22,2.22,0xffc337);
  toy(head,s*3.17,4.2,3.64,1.14,1.63,.88,ink);
  toy(head,s*3,4.57,4.01,.44,.44,.31,white);
  toy(head,s*2.99,5.17,2.83,3.32,1.13,2.61,mint).rotation.z=s*.32;
  toy(head,s*2.35,3.4,6.23,1.26,.58,1.53,forest);
  toy(head,s*2.35,3.6,6.36,.74,.46,.99,ink);
  toy(head,s*2.67,1.96,7.66,1.15,.85,.39,forest);
  toy(head,s*2.67,2.05,7.8,.72,.54,.27,ink);
  toy(head,s*4.06,-.6,.59,.56,1.94,1.94,forest);
  toy(head,s*4.36,-.6,.59,.29,1.12,1.12,0xffa722);
  for(let k=0;k<5;k++){
    toy(head,s*3.6,-.62,2+k*1.16,.9,k%2?1.09:1.55,.97,white,tooth).rotation.x=Math.PI;
    toy(jaw,s*3.45,.77,1.8+k*1.08,.72,1.05,.8,white,tooth);
  }
  for(let k=0;k<3;k++){
    toy(head,s*(.63+k*1.2),-.55,7.31,1.09,1.21+k*.23,1.12,white,tooth).rotation.x=Math.PI;
    toy(jaw,s*(.52+k*1.14),.73,6.48,.78,.96,.78,white,tooth);
  }
}
batch(head);batch(jaw);batch(rex);
const bite=new T.Vector3(10,29.3,21.5);
export function dinoFrame(t:number,p:T.Vector3){
  rex.visible=p.lengthSq()<240*240;
  if(slideTime>=0)return;
  jaw.rotation.x=.25+.065*Math.sin(t*1.67)+.39*(1-T.MathUtils.smoothstep(p.distanceTo(bite),5,14));
  head.rotation.x=.1+.033*Math.sin(t*1.3);
  head.rotation.y=.095*Math.sin(t*.73);
}
function cutaway(open:boolean){
  for(const skin of skins.values()){
    skin.transparent=open;
    skin.depthWrite=!open;
    skin.opacity=open?.24:1;
    skin.needsUpdate=true;
  }
}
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
  if(slideTime>=1.15)cutaway(false);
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
  return path.getPointAt(u);
}
export function slideStep(dt:number,root:T.Object3D){
  const t=slideTime+=dt, p=root.position;
  head.rotation.y=0;
  head.rotation.x=.1-.17*smooth(t,0,.38)+.17*smooth(t,.72,1.05);
  jaw.rotation.x=.62+.34*smooth(t,0,.32)-.92*smooth(t,.63,.89);
  if(t>=1.15 && t-dt<1.15)cutaway(true);
  if(t>=8.56 && t-dt<8.56)cutaway(false);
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
  const offset=new T.Vector3(Math.max(p.x,9),0,p.z).normalize();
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
