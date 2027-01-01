import * as T from "three";
import {scene,part,batch,pi,clamp,bounds} from "./world";

const root=new T.Group(),shell=new T.Group(),gear=new T.Group(),heat=new T.Group();
root.add(shell,gear,heat);
scene.add(root);
const alloy=0x9caec2,light=0xd2dce5,shadow=0x495b73,ink=0x162231;
const sphere=new T.SphereGeometry(.5,20,12),tube=new T.CylinderGeometry(.5,.5,1,16).rotateX(pi/2);
const wheel=new T.CylinderGeometry(.5,.5,1,14).rotateZ(pi/2);
const body=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,geo?:T.BufferGeometry)=>
  part(shell,x,y,z,w,h,d,c,geo);
// Loft a tapered fuselage around the twin engines.
const rings=[[-6,1.12,.71,1.55],[-3,1.38,.84,1.62],[.5,1.23,.99,1.66],[3,.83,.85,1.75],[5,.7,.69,1.67],[6.4,.51,.5,1.6],[8.18,.03,.03,1.48]];
const points:number[]=[],indices:number[]=[],colors:number[]=[];
for(const [i,[z,w,h,y]] of rings.entries())for(let j=0;j<20;j++){
  const a=j*pi/10;
  points.push(w*Math.sin(a),y+h*Math.cos(a),z);
  colors.push(...new T.Color(i>4?shadow:Math.cos(a)<-.3?light:alloy).toArray());
  const k=i*20+j,l=i*20+(j+1)%20;
  if(i)indices.push(k-20,k,l,l,l-20,k-20);
}
const fuselage=new T.BufferGeometry();
fuselage.setAttribute("position",new T.Float32BufferAttribute(points,3));
fuselage.setAttribute("color",new T.Float32BufferAttribute(colors,3));
fuselage.setIndex(indices);fuselage.computeVertexNormals();
const skin=new T.Mesh(fuselage,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));
skin.castShadow=true;
shell.add(skin);
function panel(coords:number[][],color:number,vertical=false){
  const outline=new T.Shape(coords.map(([a,b])=>new T.Vector2(a,b)));
  const geo=new T.ExtrudeGeometry(outline,{depth:.095,bevelSegments:1,bevelSize:.038,bevelThickness:.028});
  if(vertical)geo.rotateY(-pi/2);else geo.rotateX(pi/2);
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.48,metalness:.18}));
  m.castShadow=true;shell.add(m);return m;
}
panel([[-5.65,2],[-7.02,5.08],[-5.88,5.08],[-1.28,2.1]],shadow,true);
panel([[-6.98,5.08],[-5.91,5.08],[-5.57,4.87],[-6.87,4.87]],0xffb52b,true);
for(const s of [-1,1]){
  // Cranked delta wings, close-coupled foreplanes and paired intakes.
  panel([[s*.82,1.47],[s*5.68,-4.06],[s*5.48,-5.43],[s*.76,-5.38]],alloy).position.y=1.62;
  panel([[s*1.42,-5.06],[s*5.4,-5.06],[s*5.36,-5.41],[s*1.42,-5.36]],shadow).position.y=1.638;
  panel([[s*.74,4.5],[s*2.85,2.17],[s*2.61,1.59],[s*.77,2.37]],light).position.y=1.91;
  body(s*5.54,1.58,-4.47,.18,.2,1.92,shadow,tube);
  body(s*5.54,1.58,-3.48,.19,.19,.24,s<0?0x15ff93:0xff3126,sphere);
  body(s*.66,1.54,-4.8,1.31,1.31,3.8,shadow,tube);
  body(s*.66,1.54,-6.69,1.18,1.18,.36,ink,tube);
  body(s*.66,1.54,-6.89,.94,.94,.06,0x354651,tube);
  const flame=part(heat,s*.66,1.54,-7.23,.83,.83,1.49,0x73caff,sphere);
  flame.material=new T.MeshStandardMaterial({emissive:0x50caff,color:0x8ddafd});
  body(s*.52,1.11,1.35,.96,.7,1.88,shadow);
  body(s*.52,1.12,2.31,.84,.53,.06,ink);
  for(const [w,c,y] of [[.33,0xffffff,1.69],[.2,ink,1.713]]){
    body(s*3.49,y,-3.27,w,.022,1.28,c);
    body(s*3.49,y,-3.27,1.28,.022,w,c);
  }
  [ink,0xe93123,0xffc21b].forEach((c,i)=>body(s*.124,4.47-i*.19,-5.88,.067,.185,.9,c));
}
body(0,2.31,3.21,1.41,1.51,3.71,0x163d57,sphere);
body(0,2.38,3.02,1.43,1.52,.113,shadow,sphere);
body(0,2.86,3.59,.48,.12,1.66,0x95d3ef,sphere).rotation.x=.23;
for(const [x,z,r] of [[0,4,.32],[1.41,-1.44,.43],[-1.41,-1.44,.43]]){
  part(gear,x,.874,z,.132,1.02,.16,light);
  part(gear,x,r,z,.26,2*r,2*r,ink,wheel);
  part(gear,x,r,z,.285,r,r,alloy,wheel);
}
batch(shell);batch(gear);
const east=pi/2,home=new T.Vector3(-445,.07,-336);
export const jet={root,index:5,name:"Eurofighter",canFly:true,home,yaw:east,radius:5.7,
  color:alloy,accent:shadow,animate(_dt:number,_speed:number,_air:boolean){}};
type Mode="parked"|"roll"|"climb"|"cruise"|"return"|"approach"|"brake"|"taxi";
export let mode:Mode="parked";
let velocity=0,bank=0,nose=0,turn=0,elapsed=0,avoid=false;
const p=root.position;
const smooth=T.MathUtils.smoothstep;
export function resetJet(){
  mode="parked";velocity=bank=nose=turn=elapsed=0;avoid=false;
  p.copy(home);jet.yaw=east;
  root.rotation.set(0,east,0,"YXZ");gear.visible=true;heat.visible=false;
}
resetJet();
export function launch(){
  resetJet();mode="roll";
}
// Tangent arcs join the current heading to a westbound final approach.
const approachX=12,approachZ=-348,R=56;
let path:{yaw:number,distance:number,curve:number}[]=[];
function route(side:number){
  const cx=approachX-p.x-side*R*Math.cos(jet.yaw);
  const cz=approachZ+side*R*(1+Math.sin(jet.yaw))-p.z;
  const heading=Math.atan2(cx,cz);
  const arc=(a:number,b:number)=>R*T.MathUtils.euclideanModulo(side*(b-a),2*pi);
  return [{yaw:jet.yaw,distance:arc(jet.yaw,heading),curve:side/R},
    {yaw:heading,distance:Math.hypot(cx,cz),curve:0},
    {yaw:heading,distance:arc(heading,-east),curve:side/R}];
}
export function returnJet(){
  if(mode!=="cruise")return;
  const length=(a:typeof path)=>a.reduce((n,k)=>n+k.distance,0);
  const a=route(1),b=route(-1);
  path=length(a)<length(b)?a:b;
  mode="return";
}
function advance(dt:number){
  p.x+=velocity*dt*Math.sin(jet.yaw);
  p.z+=velocity*dt*Math.cos(jet.yaw);
}
export function pilot(dt:number,steer:number,drive:number,climb:number){
  elapsed+=dt;
  const lastY=p.y;
  let rate=0;
  if(mode==="roll"||mode==="climb"){
    velocity=Math.min(48,velocity+dt*6.5);
    p.x+=velocity*dt;
    p.z=-336-6*smooth(p.x,-445,-373);
    if(p.x> -328){
      mode="climb";
      const u=clamp((p.x+328)/202,0,1);
      p.y=.07+88*smooth(u,0,1);
      if(u>=1)mode="cruise";
    }
  }else if(mode==="cruise"){
    velocity=T.MathUtils.damp(velocity,46+drive*14,2.6,dt);
    if(p.x < -505||p.x>bounds.east||p.z<bounds.north||p.z>bounds.south)avoid=true;
    if(avoid){
      const target=Math.atan2((bounds.east-505)*.5-p.x,(bounds.south+bounds.north)*.5-p.z);
      const delta=Math.atan2(Math.sin(target-jet.yaw),Math.cos(target-jet.yaw));
      if(Math.abs(delta)<.15)avoid=false;
      rate=clamp(delta*3,-1.25,1.25);
    }else rate=-steer*1.03;
    jet.yaw+=rate*dt;
    advance(dt);
    p.y=clamp(p.y+climb*25*dt,83,142);
  }else if(mode==="return"){
    velocity=T.MathUtils.damp(velocity,46,2,dt);
    let remaining=velocity*dt;
    while(path.length&&remaining>0){
      const leg=path[0],distance=Math.min(remaining,leg.distance);
      const mid=leg.yaw+leg.curve*distance*.5;
      p.x+=Math.sin(mid)*distance;p.z+=Math.cos(mid)*distance;
      rate=leg.curve*velocity;
      jet.yaw=leg.yaw+=leg.curve*distance;
      remaining-=distance;leg.distance-=distance;
      if(leg.distance<1e-6)path.shift();
    }
    p.y=T.MathUtils.damp(p.y,88,1.4,dt);
    if(!path.length){
      mode="approach";p.x=approachX;p.z=approachZ;jet.yaw=-east;
    }
  }else if(mode==="approach"){
    velocity=T.MathUtils.damp(velocity,37,1,dt);
    p.x-=velocity*dt;
    p.y=.07+(88+Math.max(0,lastY-88)*Math.exp(-dt*2))*(1-smooth(-p.x,115,323));
    if(p.x<=-323){mode="brake";p.y=.07}
  }else if(mode==="brake"){
    velocity=Math.sqrt(25+10.98*Math.max(0,p.x+445));
    p.x-=velocity*dt;
    if(p.x<=-445){mode="taxi";turn=0}
  }else if(mode==="taxi"){
    turn=Math.min(pi,turn+dt*.82);
    jet.yaw=-east+turn;
    p.set(-445-6*Math.sin(turn),.07,-342-6*Math.cos(turn));
    velocity=4.92;
    if(turn===pi)resetJet();
  }
  bank=T.MathUtils.damp(bank,-rate*.64,4,dt);
  const pitch=mode==="roll"?-.16*smooth(p.x,-347,-328):mode==="approach"&&p.y<4?-.07:
    -Math.atan2((p.y-lastY)/dt,Math.max(1,velocity));
  nose=T.MathUtils.damp(nose,pitch,5,dt);
  root.rotation.set(nose,jet.yaw,bank,"YXZ");
  gear.visible=p.y<13;heat.visible=velocity>8;
  heat.scale.z=1+.016*Math.sin(elapsed*44);
  return velocity;
}
