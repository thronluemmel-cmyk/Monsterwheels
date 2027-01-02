import {gates,runX,snowHeight} from "./piste";
import {chair,liftPoint} from "./frontier";
import * as sea from "./reef";
import * as T from "three";
import {group,line,V,orb,tow,bus,trash,tools,stationCar,cart,sub,standby,ferry,docks,wheelSeat,wheelTime,rides,red,blue,wood,mint,yellow,colors,type Car} from "./frontier";
import {part,scene,sign,pi,glass,black,white,steel,deckAt,clamp} from "./world";
import {patrol,engine,ambulance,fleet,hero,extras,riderPose,horse,shadow} from "./models";

export const dragons=[0x29b972,0xb94135,0x765ae5].map((c,i)=>{
 const dragon=horse(2,["Smaragd","Glut","Nebel"][i],c,0x233d46,yellow,red);
 const {root,head}=dragon;
 root.position.set(658+i*8,0,490);dragon.home.copy(root.position);
 const tail=root.children[0],horn=new T.ConeGeometry(.15,.55,7);
 for(let k=0;k<12;k++){
  const size=.68-.046*k;
  part(tail,0,1.14+.09*Math.sin(k*.71),-1-k*.19,size,size,.46,c,orb);
  part(tail,0,1.2+size*.5,-1-k*.19,.77,.71,.83,yellow,horn).rotation.x=-.58;
 }
 for(const s of [-1,1]){
  part(head,.34*s,.99,.1,1,1.7,1,yellow,horn).rotation.z=-s*.69;
  part(head,.25*s,.65,.49,.25,.19,.15,yellow,orb);
  part(head,.26*s,.65,.566,.058,.14,.05,black,orb);
  part(head,.22*s,.1,.76,.55,.52,.62,white,horn).rotation.x=pi;
 }
 return {...dragon,index:2,color:c,accent:yellow};
});
export let outing="",progress=0,rideYaw=0;
const origin=new V(),offset=new V();
let owner:T.Group=hero,seatIndex=0,from=0,rideSpeed=0;
const skis=group(0,0,hero);
for(const s of [-1,1]){
 part(skis,s*.18,.04,0,.18,.08,2.16,red);
 part(skis,s*.18,.12,1.17,.18,.08,.36,orangeColor()).rotation.x=-.48;
 line(skis,new V(s*.48,1.14,.18),new V(s*.63,.02,-.88),.045,steel);
 part(skis,s*.63,.11,-.8,.17,.05,.18,black);
}
skis.visible=false;
export let hits=0;
let elapsed=0, lane=0,vehicle:Car|undefined;
export let roadSpeed=0;
export function enterTrack(car:Car,speed:number){
 const {x,y,z}=car.root.position;
 if(y>.5||speed<=0||Math.cos(car.yaw)>-.35)return false;
 const arena=car.truck&&Math.abs(x-677)<4.6&&z<=112&&z>=89;
 const cloud=Math.abs(x-796)<4&&z<=540&&z>=536;
 if(!arena&&!cloud)return false;
 beginRide(arena?"Arena":"Wolkenstraße",car);
 lane=clamp(x-(arena?677:796),-2,2);
 progress=((arena?112:540)-z)/rides[outing].getLength();
 rideSpeed=speed;
 origin.set(arena?677:796,0,arena?115:544);
 return true;
}
// REEF stays at its lake coordinates. Only its visual copy enters the separate dive scene.
const reefRig=new T.Group();
export let diveModel=sub;
function launchDive(car?:Car){
 diveModel=sub;
 if(car?.name==="REEF"){
  const body=car.root.clone();
  body.visible=true;body.position.set(0,-1.46,0);body.rotation.set(0,pi/2,0);
  for(const child of body.children)if(child instanceof T.Mesh&&child.material===shadow)child.visible=false;
  reefRig.add(body);diveModel=reefRig;
 }
 sea.launch(diveModel);
 if(diveModel===sub)owner.position.copy(sub.position);
 rideYaw=0;
}
function recoverDive(){
 sea.release(sub);
 if(diveModel===reefRig){
  reefRig.removeFromParent();reefRig.clear();diveModel=sub;
  if(vehicle)vehicle.yaw=rideYaw;
 }else{
  rideYaw=-1.87;owner.rotation.y=rideYaw;
  scene.add(sub);sub.position.set(docks[1]+1,.48,716);sub.rotation.set(0,0,0);
 }
}
export function beginRide(name:string,car?:Car){
 hits=0;skis.visible=name==="Skiabfahrt";elapsed=0;
 seatIndex=(21-Math.round(wheelTime*.6))%12;
 vehicle=car;lane=roadSpeed=0;outing=name;progress=rideSpeed=0;owner=car?.root||hero;
 origin.copy(owner.position);rideYaw=owner.rotation.y;offset.set(0,0,0);
 if(name==="Skilift"){riderPose(true);owner.position.copy(chair.position);owner.rotation.y=rideYaw=pi}
 if(name==="Skiabfahrt"){owner.position.set(1030,36.16,450);owner.rotation.y=rideYaw=0}
 if(name==="Riesenrad")rideYaw=0;
 if(name==="Tauchen")launchDive(car);
 if(name==="Fähre"){from=origin.x<140?0:1;standby.visible=false;ferry.position.x=docks[from]}
 if(name==="Tauchen")hero.visible=false;
 stationCar.visible=name!=="Achterbahn";
 cart.visible=name==="Achterbahn"||name==="Wildwasser";
 if(cart.visible)riderPose(true);
}
export function endRide(normal=false){
 if(!outing)return;
 if(!normal||["Tauchen","Riesenrad"].includes(outing))owner.position.copy(origin);
 if(outing==="Skilift"){chair.position.copy(liftPoint(570));riderPose(false)}
 if(cart.visible){
  riderPose(false);stationCar.visible=true;
  if(normal&&outing==="Achterbahn")owner.position.set(630,.05,334);
 }
 if(owner===hero)hero.visible=true;
 owner.rotation.set(0,rideYaw,0,"YXZ");
 if(outing==="Tauchen")recoverDive();
 if(outing==="Fähre"){ferry.position.x=docks[1];standby.visible=true}
 cart.visible=false;
 skis.visible=false;outing="";
}
export function moveRide(dt:number,steer:number,drive:number,climb:number){
 const p=owner.position;
 if(outing==="Skilift"){
  progress=Math.min(1,progress+dt/10);
  chair.position.copy(liftPoint(570-120*progress));
  p.copy(chair.position);p.y-=.53;
  owner.rotation.y=rideYaw=pi;
  if(progress===1){
   chair.position.copy(liftPoint(570));riderPose(false);
   outing="Skiabfahrt";skis.visible=true;progress=0;
   rideYaw=0;owner.rotation.y=0;p.set(1030,36.16,450);
  }
  return;
 }
 if(outing==="Skiabfahrt"){
  elapsed+=dt;
  const before=450+progress*130;
  rideSpeed=T.MathUtils.damp(rideSpeed,drive<-.1?2:9+drive*6,3,dt);
  progress=Math.min(1,progress+rideSpeed*dt/130);
  const z=450+progress*130;
  lane=clamp(lane-steer*dt*7,-5.1,5.1);
  const x=runX(z)+lane;
  p.set(x,snowHeight(x,z)+.16,z);
  rideYaw=Math.atan2(runX(z+.5)-runX(z-.5)-steer*.38,1);
  owner.rotation.set(Math.atan(snowHeight(x,z-.5)-snowHeight(x,z+.5)),rideYaw,steer*.29,"YXZ");
  for(const g of gates)if(before<g.z&&z>=g.z){
   if(Math.abs(lane-g.lane)<1.93){hits++;notify("✅ "+hits+" / 7")}
   else notify("🚩 Tor verpasst");
  }
  if(progress===1){
   const score=elapsed+(7-hits)*3;
   let best=score;
   try{best=Math.min(score,Number(localStorage.getItem("mw.ski.best"))||score);localStorage.setItem("mw.ski.best",String(best))}catch{}
   notify("🏁 "+hits+"/7 · "+score.toFixed(1)+" s · 🏆 "+best.toFixed(1)+" s");
   endRide(true);
  }
  return;
 }
 if(outing==="Tauchen"){
  rideYaw-=steer*dt*1.56;
  sea.dive(diveModel,rideYaw,dt,drive,climb,steer);
  if(diveModel===sub)p.copy(sub.position);
  return;
 }
 if(outing==="Fähre"){
  progress=Math.min(1,progress+dt/15);
  ferry.position.x=T.MathUtils.lerp(docks[from],docks[1-from],T.MathUtils.smoothstep(progress,0,1));
  p.set(ferry.position.x,1.08+(vehicle?0:.05),706);rideYaw=from?-pi/2:pi/2;owner.rotation.y=rideYaw;
  if(progress===1){p.x+=from?-25:25;p.y=vehicle?.101:.151;endRide(true)}
  return;
 }
 if(outing==="Riesenrad"){
  progress+=dt/20;p.copy(wheelSeat(seatIndex));p.y-=.15;
  if(progress>=1)endRide(true);return;
 }
 const path=rides[outing],car=owner!==hero;
 elapsed+=dt;
 const coaster=outing==="Achterbahn";
 const v=car?(outing==="Arena"?24:32):19;
 const here=path.getPointAt(progress);
 if(car){
  const stunt=outing==="Arena"&&here.x<691&&here.z<91&&here.z>8;
  const target=stunt?Math.max(21,25+drive*6):drive<-.05||climb>0?0:drive>.05?v*(.45+.8*drive):14;
  rideSpeed=T.MathUtils.damp(rideSpeed,target,target===0?6:2.5,dt);
  roadSpeed=rideSpeed;
  lane=clamp(lane+steer*dt*Math.min(6,rideSpeed),-2,2);
  if(vehicle)for(const wheel of vehicle.wheels)wheel.rotation.x+=rideSpeed*dt/vehicle.r;
 }else{
  const target=coaster?(progress>.93?3:progress<.22?9:Math.sqrt(Math.max(80,610-19*here.y))):v;
  rideSpeed=T.MathUtils.damp(rideSpeed,target,3,dt);
 }
 progress=Math.min(1,progress+rideSpeed*dt/path.getLength());
 const q=path.getPointAt(progress),t=path.getTangentAt(progress),m=cart.visible?cart:owner;
 if(outing==="Arena"&&q.z<81&&q.z>65&&q.x<680){
  const f=(81-q.z)/16;
  q.y=4+10*f*(1-f);
  t.set(0,.625*(1-2*f),-1).normalize();
 }
 const vertical=outing==="Arena"&&q.z<52&&q.z>10&&q.x<692;
 rideYaw=vertical?pi:Math.atan2(t.x,t.z);
 if(car){q.x-=Math.cos(rideYaw)*lane;q.z+=Math.sin(rideYaw)*lane;}
 m.position.copy(q);
 m.rotation.set(vertical?-Math.atan2(t.y,-t.z):-Math.asin(t.y),rideYaw,0,"YXZ");
 if(cart.visible){
  const ahead=path.getTangentAt(Math.min(1,progress+.017));
  cart.rotation.z=clamp((t.z*ahead.x-t.x*ahead.z)*1.5,-.4,.4);
  p.set(0,.45,-.12).applyQuaternion(cart.quaternion).add(q);
  owner.quaternion.copy(cart.quaternion);
 }
 if(progress===1){if(car){
  let best=elapsed;
  try{const id="mw-record-"+outing;best=Math.min(Number(localStorage.getItem(id))||elapsed,elapsed);localStorage.setItem(id,String(best))}catch{}
  notify(outing+" · "+elapsed.toFixed(2)+" s · Rekord "+best.toFixed(2)+" s");
 }endRide(true)}
}
export function rideCamera(cam:T.PerspectiveCamera){
 const p=owner.position;
 if(outing==="Skilift"){cam.position.copy(p).add(new V(8,4,8));cam.lookAt(p);return}
 if(outing==="Skiabfahrt"){
  cam.position.set(p.x,Math.max(p.y+4,snowHeight(p.x,p.z-7)+2.7),p.z-7);
  cam.lookAt(p.x+.7*Math.sin(rideYaw),p.y+.97,p.z+1);return;
 }
 if(cart.visible){
  const path=rides[outing],back=path.getPointAt(Math.max(0,progress-7/path.getLength()));
  if(progress*path.getLength()<7)back.addScaledVector(path.getTangentAt(0),progress*path.getLength()-7);
  back.y=Math.max(back.y+3,p.y+1.6);cam.position.copy(back);
  cam.lookAt(p.clone().addScaledVector(path.getTangentAt(progress),2).add(new V(0,1,0)));return;
 }
 if(outing==="Fähre"){cam.position.copy(p).add(new V(from?13:-13,8,15));cam.lookAt(p);return}
 if(outing==="Riesenrad"){
  p.copy(wheelSeat(seatIndex));p.y-=.15;
  owner.rotation.y=0;
  cam.position.copy(p).add(new V((709-p.x)*.34,4,14));cam.lookAt(p);return;
 }
 const d=11;
 let a=rideYaw;
 if(outing==="Arena"&&p.z<52&&p.x<692)a=pi*.62;
 cam.position.set(p.x-Math.sin(a)*d,p.y+d*.37,p.z-Math.cos(a)*d);
 cam.lookAt(p.x,p.y+1,p.z);
}
export const duties=new Map<Car,string>([[ambulance,"Patient abholen"],[patrol,"Bankräuber verfolgen"],[engine,"Drehleiter"],[bus,"Buslinie fahren"],[trash,"Müll abholen"],[tow,"Pannenhilfe"]]);
const route=[[-5,-110],[50,-150],[100,-230],[150,-310],[50,-350]];
const marker=group(),stranded=fleet[5].root.clone(),thief=fleet[6].root.clone();
scene.add(stranded,thief);marker.visible=stranded.visible=thief.visible=false;
part(marker,0,0,0,2.4,3,2.4,yellow,new T.ConeGeometry(.5,1,8)).rotation.x=pi;
function person(){
 const h=group();part(h,0,.91,0,.63,.94,.43,blue);part(h,0,1.68,0,.61,.66,.6,0xffbd83,orb);
 for(const a of [-1,1])part(h,a*.17,.32,0,.22,.71,.24,steel);
 return h;
}
// Keep the refuse collection route independent of the relocated bus stop.
const firstBusStop=new V(50,0,-127);
const passengers=route.map(([x,z],i)=>{
 const px=i===0?firstBusStop.x+7.5:x+4,pz=i===0?firstBusStop.z:z+4;
 const h=person();h.position.set(px,0,pz);
 const bin=group(x-3,z-3);part(bin,0,.63,0,.84,1.26,.86,mint);part(bin,0,1.31,0,1,.14,1,steel);
 part(scene,px,1.55,pz+1,.11,3.1,.11,steel);sign(scene,"BUS",px,3,pz+1,1.23,.57);
 return {bin,h};
});
const victim=person(),kitty=group(),ladder=group();
part(kitty,0,.52,0,.62,.81,1,orangeColor(),orb);
part(kitty,0,.94,.39,.66,.62,.65,orangeColor(),orb);
function orangeColor(){return 0xf98b34}
for(const a of [-1,1]){
 part(kitty,.24*a,1.27,.41,.19,.31,.27,black,new T.ConeGeometry(.56,1,5));
 part(ladder,.62*a,.5,0,.12,1,.12,white);
}
for(let j=0;j<21;j++)part(ladder,0,j/21,0,1.29,.012,.09,steel);
const bank=group(50,-390);sign(bank,"BANK",8,5.1,9.21,6,1.6);
let job:Car|undefined,stage=0,clock=0,win=0;
const dest=new V();
const roof=deckAt(32.7,-290)!;
export function clearDuty(){
 job=undefined;marker.visible=stranded.visible=thief.visible=victim.visible=kitty.visible=ladder.visible=false;
 scene.add(stranded);passengers.forEach(({h,bin})=>h.visible=bin.visible=true);
}
clearDuty();
export function startDuty(c:Car){
 clearDuty();job=c;stage=clock=0;
 if(c===ambulance){dest.set(50,0,-70);victim.visible=true;victim.position.copy(dest);victim.position.x+=2}
 else if(c===tow){dest.set(588,0,114);stranded.visible=true;stranded.position.copy(dest)}
 else if(c===engine){dest.set(32.7,0,-270);victim.visible=kitty.visible=true;victim.position.set(32.7,roof.y,-282.8);kitty.position.copy(victim.position);kitty.position.x+=1.2}
 else if(c===patrol){thief.visible=true;thief.position.set(50,0,-379);dest.copy(thief.position)}
 else if(c===bus)dest.copy(firstBusStop);
 else dest.set(route[0][0],0,route[0][1]);
 marker.visible=true;
}
export function dutyText(c:Car|undefined){
 if(!c||job!==c)return "";
 const p=c.root.position,d=dest.distanceTo(p),angle=Math.atan2(dest.x-p.x,dest.z-p.z)-c.yaw;
 const arrow=["↑","↖","←","↙","↓","↘","→","↗"][T.MathUtils.euclideanModulo(Math.round(angle*4/pi),8)];
 const action=c===patrol?"Verfolgen":c===engine?"Leiter ausfahren":c===ambulance?(stage?"Klinik":"Patient"):c===tow?(stage?"Werkstatt":"Pannenauto"):String(stage+1)+" / 5";
 return action+" "+arrow+" "+Math.round(d)+" m"+(d<9&&c!==patrol?" · Anhalten":"");
}
export function tickDuty(dt:number,c:Car|undefined,speed:number){
 if(!job||c!==job)return;
 const p=c.root.position;
 if(c===patrol){
   const path=[[50,-390],[50,-270],[150,-270],[150,-390],[50,-390]];
   const i=stage%4,a=path[i],b=path[i+1];
   clock+=dt;const t=Math.min(1,clock/11);
   thief.position.set(T.MathUtils.lerp(a[0],b[0],t),0,T.MathUtils.lerp(a[1],b[1],t));
   thief.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);dest.copy(thief.position);
   if(t===1){clock=0;stage++}
 }
 marker.position.copy(dest);marker.position.y=5+Math.sin(performance.now()*.003);
 if(dest.distanceTo(p)>8||(c!==patrol&&Math.abs(speed)>1))return;
 if(c===engine){
  clock+=dt;ladder.visible=true;
  const base=p.clone();base.y+=2.9;
  const end=new V(32.7,roof.y,-282.8),ratio=Math.min(1,clock/3,Math.max(0,(6-clock)/3));
  ladder.position.copy(base);ladder.scale.y=base.distanceTo(end)*ratio;
  ladder.quaternion.setFromUnitVectors(new V(0,1,0),end.clone().sub(base).normalize());
  if(clock>=3){victim.position.lerpVectors(base,end,ratio);kitty.position.copy(victim.position);kitty.position.x+=.66}
  if(clock<6)return;
 }
 if((c===ambulance||c===tow)&&stage===0){
  stage++;victim.visible=false;
  if(c===tow){
   c.root.add(stranded);stranded.position.set(0,1.3,-1.3);stranded.rotation.set(0,0,0);stranded.scale.setScalar(.78);
   dest.set(600,0,86);
  }else dest.set(-117,0,-118);
  return;
 }
 if(c===trash||c===bus){
  const spot=passengers[stage];
  if(c===bus)spot.h.visible=false;else spot.bin.visible=false;
  stage++;
  if(stage<route.length){dest.set(route[stage][0],0,route[stage][1]);return}
 }
 clearDuty();notify("★ Geschafft!");
}
let until=0;
export function notify(msg:string){
 const e=document.getElementById("news")!;e.textContent=msg;e.hidden=false;until=performance.now()+3500;
}
export function notices(){if(performance.now()>until)document.getElementById("news")!.hidden=true}
