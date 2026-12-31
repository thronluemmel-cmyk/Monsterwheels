import * as T from "three";
import {scene,sun,facade,part,white,black,pi,weatherRoofs,annexBlocks} from "./world";
import {group,V,line,colors,orb,type Car} from "./frontier";
import {rainGear} from "./models";
export let weather=0,mode=0;
export const skies=["Wechsel","Sonne","Regen","Gewitter","Schnee","Regenbogen"];
export function setSky(i:number){weather=i}
export function daylight(i:number){mode=i}
const hemi=scene.children.find(o=>o instanceof T.HemisphereLight) as T.HemisphereLight;
const wet=group(),rainbow=group();
const roofs=weatherRoofs.concat(annexBlocks);
const nearby:number[][]=[];
function covered(x:number,y:number,z:number){
 for(let i=0;i<nearby.length;i++){
  const r=nearby[i];
  if(y<r[4]&&Math.abs(x-r[0])<=r[2]&&Math.abs(z-r[1])<=r[3])return true;
 }
 return false;
}
const flakes=new Float32Array(660*3);
for(let i=0;i<flakes.length;i++)flakes[i]=Math.random()*32-16;
const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(new Float32Array(flakes.length),3));
const snow=new T.Points(geo,new T.PointsMaterial({color:white,size:.105}));
wet.add(snow);
const drops=new T.InstancedMesh(new T.BoxGeometry(.025,.69,.025),new T.MeshBasicMaterial({color:0xbadfff,transparent:true,opacity:.64}),420);
wet.add(drops);drops.frustumCulled=snow.frustumCulled=false;
colors.forEach((c,i)=>rainbow.add(new T.Mesh(new T.TorusGeometry(50-1.6*i,.86,6,56,pi),new T.MeshBasicMaterial({color:c}))));
const puddles=new T.InstancedMesh(orb,new T.MeshStandardMaterial({color:0x86b9d1,metalness:.6,roughness:.08}),72);
scene.add(puddles);const mat=new T.Matrix4();
puddles.count=0;
for(let i=0;i<72;i++){
 const x=(i%8-4)*50+3,z=-66-63*Math.floor(i/8),w=3+i%5;
 if(roofs.some(r=>Math.abs(x-r[0])<=r[2]+w/2&&Math.abs(z-r[1])<=r[3]+1.25))continue;
 puddles.setMatrixAt(puddles.count++,mat.makeScale(w,.028,2.5).setPosition(x,.067,z));
}
const spray=group();for(let i=0;i<18;i++)part(spray,0,0,0,.09,.16,.09,0xbbefff,orb);
const lamps=group(),wipers=group();
const front=new T.SpotLight(0xfff0c9,245,32,.6,.62,1.45);
front.position.set(0,1,2.6);front.target.position.set(0,0,15);lamps.add(front,front.target);
for(const s of [-1,1]){
 const m=part(lamps,s*.76,.11,2.36,.41,.13,.08,white);(m as T.Mesh).material=new T.MeshBasicMaterial({color:0xfff4b4});
 const a=group(s*.39,.88,wipers);part(a,0,.25,0,.04,.5,.055,black);
}
const day=new T.Color(0xd3e6ee),night=new T.Color(0x263957);
let age=0;
export function sky(dt:number,t:number,p:T.Vector3,car:Car|undefined,speed:number,flying:boolean,depth:boolean){
 age+=dt;
 const darkness=mode===0?T.MathUtils.smoothstep(-Math.cos(age*pi/180),-.35,.7):mode===2?1:0;
 const kind=weather||[1,2,6,1,3,6,1,4][Math.floor(age/48)%8];
 const icy=kind===4||(p.x>888&&p.x<1180&&p.z>421&&p.z<601),rain=!icy&&(kind===2||kind===3);
 const bolt=kind===3&&t%8<.19;
 scene.backgroundIntensity=depth?.09:1-darkness*.89-(rain?.09:0);
 scene.environmentIntensity=.72-darkness*.41;
 sun.intensity=bolt?5:3.02-2.47*darkness-(rain?.46:0);hemi.intensity=1.43-darkness*.65;
 scene.fog!.color.copy(day).lerp(night,darkness);
 if(depth)scene.fog!.color.setHex(0x116684);
 (scene.fog as T.FogExp2).density=depth?.025:rain?.009:.00565;
 facade.emissive.setHex(0xffbb60);facade.emissiveIntensity=darkness*.56;
 wet.visible=!depth&&(rain||icy);
 nearby.length=0;
 if(wet.visible)for(const r of roofs){
  if(Math.abs(p.x-r[0])<=r[2]+17&&Math.abs(p.z-r[1])<=r[3]+17)nearby.push(r);
 }
 const exposed=wet.visible&&!covered(p.x,p.y,p.z);
 rainGear.visible=exposed&&!car;
 wet.position.copy(p);snow.visible=icy;drops.visible=rain;puddles.visible=rain;
 if(wet.visible){
  let count=0;
  for(let i=0;i<(rain?1260:flakes.length);i+=3){
   flakes[i+1]-=dt*(icy?3.6:22);if(flakes[i+1]<-10)flakes[i+1]+=26;
   const x=flakes[i],y=flakes[i+1],z=flakes[i+2];
   // Clip at the bottom of the streak. Keep the simulation running outside open doors.
   if(covered(p.x+x,p.y+y-(rain?.35:.06),p.z+z))continue;
   if(rain)drops.setMatrixAt(count,mat.makeTranslation(x,y,z));
   else geo.attributes.position.setXYZ(count,x,y,z);
   count++;
  }
  if(rain){drops.count=count;drops.instanceMatrix.needsUpdate=true}
  else {geo.setDrawRange(0,count);geo.attributes.position.needsUpdate=true}
 }
 rainbow.visible=!depth&&(kind===5||kind===6);rainbow.position.set(p.x,p.y-2,p.z+85);
 spray.visible=!!car&&exposed&&rain&&!flying&&Math.abs(speed)>2&&p.y<1;
 if(spray.visible&&car){spray.position.copy(p);spray.rotation.y=car.yaw;spray.children.forEach((m,i)=>{
  const u=(t*2+i*.19)%1;m.position.set((i%2?1:-1)*(1+u),Math.sin(u*pi)*.64,-1-u*2);
 })}
 lamps.visible=!!car&&(rain||darkness>.25);wipers.visible=!!car&&rain&&exposed;
 if(car){
  for(const g of [lamps,wipers]){g.position.copy(p);g.position.y+=car.truck?1.49:.53;g.quaternion.copy(car.root.quaternion)}
  wipers.children.forEach(m=>m.rotation.z=.8*Math.sin(t*7));
 }
}
