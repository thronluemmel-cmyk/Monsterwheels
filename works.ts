import * as T from "three";
import {kit} from "./coachwork";
import {tools} from "./frontier";
import {scene,annexBlocks,sign} from "./world";

const pi=Math.PI, gold=0xffb615,red=0xff4a13,iron=0x203046,white=0xf5f2d8,steel=0x98aabc,blue=0x1387aa;
const rock=new T.DodecahedronGeometry(.5),ball=new T.SphereGeometry(.5,10,7),round=new T.CylinderGeometry(.5,.5,1,12);
function group(parent:T.Object3D,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
function ease(t:number,a:number,b:number){
 const u=T.MathUtils.clamp((t-a)/(b-a),0,1);return u*u*(3-2*u);
}
function makeCrew(vest:number,skin:number){
 const root=new T.Group(),b=kit(),a=b.add;
 a(0,1,0,.53,.64,.34,vest);
 for(const y of [.83,.96])a(0,y,0,.54,.064,.35,white);
 for(const s of [-1,1])a(s*.16,1.16,0,.07,.34,.36,white);
 a(0,1.51,0,.46,.51,.44,skin,0,0,0,ball);
 a(0,1.51,-.14,.42,.3,.2,iron,0,0,0,ball);
 for(const s of [-1,1])a(s*.086,1.53,.205,.048,.075,.04,iron);
 a(0,1.68,.04,.57,.055,.61,gold,0,0,0,round);
 a(0,1.7,0,.51,.36,.51,gold,0,0,0,ball);
 a(0,1.8,0,.095,.18,.42,gold);
 b.make(root);
 for(const s of [-1,1]){
  const arm=group(root,s*.335,1.25),leg=group(root,s*.15,.74);
  const c=kit(),d=kit();
  c.add(0,-.23,0,.18,.55,.21,iron);
  c.add(0,-.09,0,.2,.29,.23,vest);
  c.add(0,-.51,.06,.21,.23,.26,gold,0,0,0,ball);c.make(arm);
  d.add(0,-.3,0,.237,.62,.27,0x235378);
  d.add(0,-.52,0,.24,.055,.28,white);
  d.add(0,-.65,.05,.255,.18,.4,iron);d.make(leg);
 }
 const shadow=new T.Mesh(new T.CircleGeometry(.51,13),new T.MeshBasicMaterial({color:0x321f10,transparent:true,opacity:.27,depthWrite:false}));
 shadow.rotation.x=-pi/2;shadow.scale.y=.68;shadow.position.y=-.018;root.add(shadow);
 const hammer=kit();hammer.add(0,-.55,.14,.065,.09,.66,0xbd7838);
 hammer.add(0,-.55,.44,.31,.16,.17,steel);hammer.make(root.children[1] as T.Group);
 return root;
}
const crew=[makeCrew(red,0xffbb87),makeCrew(0xcedb24,0x9b5431)];
function structure(trim=gold,glass=0x16799e){
 const g=new T.Group(),b=kit(),a=b.add;
 a(0,.18,0,12,.36,9,steel);
 a(0,1.8,0,11.58,2.9,8.52,glass);
 for(const s of [-1,1]){
  for(let i=-5;i<=5;i+=2){
   a(i,2.68,s*4.27,1.91,.73,.05,0x71d6e8);
   a(i-1,1.8,s*4.32,.16,3,.26,white);
  }
  for(let i=-4;i<=4;i+=2)a(s*5.86,1.8,i,.2,3,.16,white);
  a(0,.57,s*4.37,12,.4,.12,iron);
 }
 a(0,3.37,0,12,.26,9,trim);b.make(g);return g;
}
const towers=[structure(),structure(red,0x325774),structure(0x1ba1a7,0x205d61),structure(0xf18831,0x405577)];
function site(X:number,Z:number,offset:number,index:number){
 const floor=towers[index];
 const root=group(scene,X,.095,Z);root.name="Bauabschnitt "+X;
 const b=kit(),a=b.add;
 function block(x:number,z:number,w:number,d:number,h:number){
  const v=[X+x,Z+z,w,d,h];annexBlocks.push(v);return v;
 }
 // Crane, pick-up platform and permanent foundation.
 const mast=-24,boom=group(root,0,29,mast),truss=kit(),j=truss.add;
 block(0,mast,1.7,1.7,30);
 for(const s of [-1,1]){
  a(15*s,.26,mast,13,.52,10,iron);
  for(const u of [-1,1]){
   a(1.19*s,14.5,mast+u*1.19,.25,29,.25,gold);
   for(let i=0;i<10;i++)a(u<0?0:s*1.19,1.45+i*2.9,mast+(u<0?s*1.19:0),.14,3.77,.14,gold,0,u<0?0:pi/2,i%2?.69:-.69);
  }
  j(5,0,s*.94,29,.23,.23,gold);
  for(let k=0;k<19;k++)j(-8.5+k*1.5,.74,s*.94,.15,2.09,.15,gold,0,0,k%2?.79:-.79);
  j(5,1.51,s*.94,29,.22,.22,gold);
  j(4,3.7,s*.82,23,.105,.1,iron,0,0,-.19);
 }
 j(-8,-.4,0,3,2.3,2.6,steel);j(2,-1,0,2.4,2,2.3,blue);
 j(2,.03,0,2.7,.26,2.6,white);j(0,3,0,.45,6,.45,gold);
 j(0,6,0,.65,.65,.65,red,0,0,0,ball);truss.make(boom);
 const lift=group(boom,15),cable=kit(),hook=group(boom,15),rig=kit();
 cable.add(0,-.5,0,.1,1,.1,iron);cable.make(lift);
 rig.add(0,0,0,.9,1,.9,red);
 for(const s of [-1,1])for(const u of [-1,1])rig.add(s*2,-1.5,u*1.5,.085,5.84,.085,iron,-u*.54,0,s*.927);
 rig.make(hook);
 const cargo=floor.clone();boom.add(cargo);cargo.position.x=15;
 const levels=Array.from({length:6},()=>{const f=floor.clone();root.add(f);return f});
 // Scaffold on the street side, with timber decks and cross braces.
 for(let k=0;k<4;k++){
  const x=9+k*4;
  for(const z of [-19.2,-17.7])a(x,5.48,z,.13,10.96,.13,steel);
  if(k===3)continue;
  for(let f=0;f<3;f++){
   const h=f*3.5;
   a(x+2,h+.39,-18.46,4,.2,1.52,0xa76430);
   a(x+2,h+1.39,-17.7,4,.11,.11,gold);
   a(x+2,h+2.03,-17.7,.1,5.23,.1,steel,0,0,(k+f)%2?.85:-.85);
  }
 }
 block(15,-18.45,6,.83,11);
 a(0,1.1,mast,4,2.2,4,iron);
 a(0,2.18,mast,4.2,.27,4.2,gold);
 sign(root,"MW  /  0"+(index+1),0,1.22,mast+2.03,3.8,1.04);
 const base=block(15,mast,6,4.5,1);block(-15,mast,6,4.5,4);
 // Piles, safety rails, stacks of pipe and wheel tracks.
 for(const x of [-25,13,38]){
  const z=x>0?4.3:0;
  for(let k=0;k<16;k++)a(x+Math.cos(k*2.4)*k*.19,.39,z+Math.sin(k*2.4)*k*.18,3.7,5-k*.18,3.7,k%2?0xa86638:0xc38b51,0,k,0,rock);
  block(x,z,3.2,3.2,2.5);
 }
 for(const s of [-1,1]){
  for(const z of [-11,0])a(z?3:1,.015,z+s*1.28,z?25:22,.023,.47,0x976441);
  for(let i=0;i<5;i++){
   const x=s*(6+i*5);
   a(x,.57,9,4.88,.55,.24,white);
   for(let k=-2;k<=2;k++)a(x+k,.57,9,.48,.55,.26,red,0,0,-.29);
   for(const u of [-2,2])a(x+u,.47,9,.15,.93,.49,iron);
  }
  block(s*16,9,12.5,.15,1);
  for(let i=0;i<6;i++){
   const x=31*s+i%3*1.5,y=.76+Math.floor(i/3)*1.48;
   a(x,y,-14,1.47,8,1.47,steel,pi/2,0,0,round);
   a(x,y,-9.98,1.19,.08,1.19,iron,pi/2,0,0,round);
  }
  block(31*s+1.5,-14,2.22,4,3);
  for(const z of [6,12,16]){
   a(s*4,.08,z,.74,.15,.74,iron);
   a(s*4,.59,z,.68,.99,.68,red,0,0,0,new T.CylinderGeometry(.06,.5,1,9));
   a(s*4,.61,z,.39,.2,.39,white,0,0,0,round);
  }
 }
 b.make(root);
 function machine(i:number){
  const {car,arm}=tools[i],r=car.root.clone();root.add(r);r.scale.setScalar(1.22);
  const child=(g:T.Group)=>r.children[car.root.children.indexOf(g)] as T.Group;
  const joint=child(arm),wheels=car.wheels.map(child),dirt=kit();
  for(let k=0;k<8;k++)dirt.add((k%4-1.5)*.49,i===3?.89:.02,(i===3?.92:i===0?-5.31:-3.56)+Math.floor(k/4)*.69,.88,1.01,.92,0xb07442,0,k,0,rock);
  const load=dirt.make(joint),bound=block(0,0,2,3,3.6);
  function move(x:number,z:number,yaw:number,tilt:number,full:boolean,travel:number){
   r.position.set(x,0,z);r.rotation.y=yaw;joint.rotation.x=tilt;load.visible=full;
   for(const w of wheels)w.rotation.x=travel/.6;
   const sn=Math.abs(Math.sin(yaw)),cs=Math.abs(Math.cos(yaw));
   bound[0]=X+x;bound[1]=Z+z;bound[2]=3*sn+1.47*cs;bound[3]=3*cs+1.47*sn;
  }
  return {move,bound};
 }
 const dig=machine(0),truck=machine(3),loader=machine(1);
 const team=Array.from({length:6},(_,i)=>{
  const g=crew[i%2].clone();root.add(g);g.scale.setScalar(1.1);return g;
 });
 const gravel=kit();
 for(let i=0;i<10;i++)gravel.add(Math.sin(i*7)*.98,Math.cos(i)*.56,Math.sin(i)*.8,.51,.61,.45,0xa36135,0,i,0,rock);
 const stream=gravel.make(root);
 let time=offset,shift=offset;
 return (dt:number,p:T.Vector3)=>{
  root.visible=Math.hypot(X-p.x,Z-p.z)<245;
  if(!root.visible)return;
  // Hold the loading cycle when a player steps into a vehicle's path.
  const occupied=p.y<4&&[truck,loader,dig].some(({bound:[x,z,w,d]})=>Math.abs(p.x-x)<w+2.6&&Math.abs(p.z-z)<d+2.6);
  if(!occupied)time+=dt;
  shift+=dt;
  const t=time%20,swing=ease(t,1,4)-ease(t,5,8);
  dig.move(-18,0,pi/2-pi*swing,-.19+.57*(ease(t,0,1.8)-ease(t,6.6,8.5)),t>.6&&t<4.2,0);
  const out=ease(t,5,10),back=ease(t,14,18.4);
  // Semicircular turns around the unloading and loading bays.
  const angle=pi*(ease(t,12.4,14)+ease(t,18.4,20));
  truck.move(-9.7+27.7*(out-back)+4.35*Math.sin(angle),5.5*(Math.cos(angle)-1),pi/2+angle,-.94*(ease(t,10,11.1)-ease(t,11.7,12.4)),t>4.5&&t<10.9,27.7*(out+back)+5.5*angle);
  const drive=ease(t,1,8)-ease(t,10,18);
  loader.move(33-14*drive,4.3,pi/2-pi*(1-ease(t,0,1.8)+ease(t,16,18)),-.26+.73*(ease(t,8,10)-ease(t,18,20)),t>8.5&&t<19,-14*drive);
  stream.visible=t>=4.2&&t<4.85||t>=10.9&&t<11.75;
  if(t<6)stream.position.set(-11.4,4-3*ease(t,4.2,4.85),0);
  else stream.position.set(15,2.4-2*ease(t,10.9,11.75),3*ease(t,10.9,11.75));
  for(const [i,g] of team.entries()){
   g.visible=Math.hypot(X-p.x,Z-p.z)<86;if(!g.visible)continue;
   const u=(shift+i*3)%14,walk=u<5||u>=7&&u<12,s=i%2?1:-1;
   g.position.set(s*(6+14*(ease(u,0,5)-ease(u,7,12))),.04+Math.abs(Math.sin(u*7))*.041,[11,11,-16,-16,8,8][i]);
   g.rotation.y=walk?(u<5?1:-1)*s*pi/2:i<2?pi:0;
   const stride=walk?.64*Math.sin(u*7):0;
   g.children[1].rotation.x=walk?stride:-1.85+.65*Math.sin(u*9);
   g.children[3].rotation.x=-stride;g.children[2].rotation.x=-stride;g.children[4].rotation.x=stride;
  }
  const clock=108-Math.abs(108-shift%216),n=Math.min(5,Math.floor(clock/18)),u=clock-n*18;
  const count=n+Number(u>=11);
  base[4]=.64+count*3.5;
  levels.forEach((f,i)=>{f.visible=i<count;f.position.set(15,.52+i*3.5,mast)});
  boom.rotation.y=pi*(1-ease(u,4,8)+ease(u,14,17));
  const y=.52+20*ease(u,1,4)-(20-n*3.5)*ease(u,8,11);
  cargo.position.y=y;cargo.visible=u<11;
  hook.position.y=y+6.5-29+(20-n*3.5)*ease(u,11,14)-20*ease(u,17,18);
  lift.scale.y=-hook.position.y;
 };
}
const zones=[site(1010,287,42,0),site(1090,78,9,1),site(951,242,73,2),site(1080,244,54,3)];
export function worksFrame(dt:number,p:T.Vector3){for(const update of zones)update(dt,p)}
