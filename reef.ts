import * as T from "three";
import {part,batch,clamp} from "./world";

export const ocean=new T.Scene();
const V=T.Vector3,sea=-80,pi=Math.PI;
const color=new T.Color(0x087d99);
ocean.background=color;
ocean.fog=new T.FogExp2(color,.029);
const sun=new T.DirectionalLight(0xfff8cf,2.1);
sun.position.set(17,45,-8);
const sky=new T.HemisphereLight(0xadffff,0x296383,1.9);
ocean.add(sky,sun);
const reef=new T.Group();
ocean.add(reef);
const stone=new T.IcosahedronGeometry(.5,0),round=new T.SphereGeometry(.5,10,7);
const tube=new T.CylinderGeometry(.3,.52,1,7);
const beds=[0xf65a68,0xff9634,0xe54493,0x9861d8,0x24bba5];
const sand=(x:number,z:number)=>-124+3*Math.sin(x*.087)*Math.cos(z*.091)+2*Math.cos(z*.18+x*.065)+
  18*T.MathUtils.smoothstep(Math.hypot(x,z),76,112)+14*Math.exp(-((x-9)**2+(z+26)**2)/560);
let seed=149;
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const schools:T.Group[]=[],jellies:T.Group[]=[],gems:T.Group[]=[];
const prop=new T.Group(),light=new T.SpotLight(0xb9ffff,420,39,.63,.66,1.45);
let initialized=false,vertical=0,velocity=0;
export let found=0;
const hull=new V();
const pillars:{x:number,z:number,top:number}[]=[];
function build(){
 const floor=new T.PlaneGeometry(270,270,135,135).rotateX(-pi/2);
 const pos=floor.attributes.position,tints=[];
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=sand(x,z);
  pos.setY(i,y);
  const c=new T.Color(0xdacb92).lerp(new T.Color(0x33797d),.4+.34*Math.sin(z*.12+x*.21)).multiplyScalar(.84+.15*Math.sin(z*1.7+x*.4)+random()*.2);
  tints.push(c.r,c.g,c.b);
 }
 floor.setAttribute("color",new T.Float32BufferAttribute(tints,3));floor.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true});
 mat.onBeforeCompile=s=>{
  s.uniforms.tide=wave;
  s.fragmentShader="uniform float tide;\n"+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=vViewPosition.xy*.7+vec2(vViewPosition.z*.5,tide*.22);
   float glint=sin(p.x+sin(p.y+tide*.4))+cos(p.y*1.8+sin(p.x));
   diffuseColor.rgb+=vec3(.11,.29,.26)*pow(abs(glint)*.5,7.);
  `);
 };
 ocean.add(new T.Mesh(floor,mat));
 const surface=new T.Mesh(new T.PlaneGeometry(310,310,64,64).rotateX(pi/2),new T.ShaderMaterial({
  uniforms:{tide:wave,water:{value:color}},
  vertexShader:`varying vec3 wp;void main(){wp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 wp;uniform float tide;uniform vec3 water;
  void main(){
   vec2 p=wp.xz;
   float t=tide*.8;
   float d=distance(cameraPosition,vec3(p.x,-80.,p.y));
   float r=sin(p.x*.62+sin(p.y*1.1+t))+cos(p.y*1.27+t*.4+sin(p.x*.8));
   float light=.25+pow(abs(r)*.5,4.)*.52;
   gl_FragColor=vec4(mix(water,vec3(.39,.92,.99),light*exp(-d*.029)),1.);
   #include <colorspace_fragment>
  }`
 }));
 surface.position.y=sea;ocean.add(surface);
 const bubbleGeo=new T.BufferGeometry(),pts=[];
 for(let i=0;i<4500;i++)pts.push(random()*216-108,random()*48-130,random()*216-108);
 bubbleGeo.setAttribute("position",new T.Float32BufferAttribute(pts,3));
 plankton=new T.Points(bubbleGeo,new T.PointsMaterial({color:0x9de8e8,size:.083,transparent:true,opacity:.7}));
 ocean.add(plankton);
 for(let i=0;i<290;i++){
  const a=random()*pi*2,r=4+random()*104,x=Math.cos(a)*r,z=Math.sin(a)*r,y=sand(x,z);
  const h=1+random()*3;
  part(reef,x,y,z,h*1.8,h,h*1.5,i%2?0x527787:0x437579,stone).rotation.y=a;
  if(i%3===0){
   for(let j=0;j<6;j++)part(reef,x+j*.34-1,y+h*.54,z,.32,1+random()*4,.36,j%2?0x3fba79:0x77ca57,tube).rotation.z=Math.sin(j)*.4;
  }else{
   const c=beds[i%5];
   for(let j=-2;j<=2;j++){
    const tall=h*(.84-.11*Math.abs(j));
    part(reef,x+j*.46,y+h*.41+tall*.38,z,.36,tall,.34,c,tube).rotation.z=-j*.42;
    part(reef,x+j*.46+Math.sin(j*.42)*tall*.48,y+h*.41+tall*(.38+.48*Math.cos(j*.42)),z,.39,.45,.39,i%2?0xffbe66:0xff9ec2,round);
   }
  }
 }
 // Sunken schooner with broken masts, rigging and brass portholes.
 const deck=sand(0,20)+3;
 for(let k=0;k<8;k++)part(reef,0,deck-3+k*.5,20,14+k*.88,.51,4+k*.57,k%2?0x743c26:0x985032);
 for(let i=-4;i<=4;i++){
  part(reef,i*2,deck-.43,16.3,1.07,1.07,.33,0xe8a234,round);
  part(reef,i*2,deck-.43,16.14,.75,.75,.19,0x112333,round);
 }
 for(const s of [-1,1]){
  const x=s*5;
  part(reef,x,deck+6,20,.43,13,.44,0x654130);
  part(reef,x,deck+10,20,8,.27,.25,0x57301c);
  for(let j=0;j<9;j++)part(reef,x+j*.8-3.2,deck+7.6,20+.55*Math.cos(j*.6),.83,4.7-random(),.16,0xdac694);
 }
 part(reef,0,deck+1.6,20,5,2,4,0x945334);
 part(reef,0,deck+2.7,20,5.6,.24,4.6,0x372535);
 // A chain of basalt arches.
 for(let k=0;k<4;k++)for(let i=0;i<=12;i++){
  const a=i*pi/12,x=-38+10*Math.cos(a),z=-25+k*9;
  part(reef,x,sand(-38,z)+13*Math.sin(a),z,4.7,5.4,5.3,0x47647b,stone).rotation.z=a;
 }
 // Coral pinnacles around the descent channel.
 for(const side of [-1,1])for(let i=0;i<11;i++){
  const x=side*(15+random()*9),z=i*5-24,base=sand(x,z),h=10+random()*17;
  pillars.push({x,z,top:base+h});
  for(let j=0;j<4;j++)part(reef,x,base+(j+.1)*h/4,z,11-j,h*.47,9-j,j%2?0x36536c:0x41607a,stone).rotation.y=i+j;
  for(let k=0;k<8;k++){
   const y=base+h*(.38+.58*random()),u=x-side*3;
   part(reef,u,y,z,4.7,.58,3.8,beds[k%5],round).rotation.z=side*.16;
   for(let j=-1;j<2;j++)part(reef,u-side,y+.54,z+j*.61,.32,1.6,.32,beds[(k+1)%5],tube).rotation.x=.37*j;
  }
 }
 batch(reef);
 for(let i=0;i<9;i++){
  const school=new T.Group();schools.push(school);ocean.add(school);
  for(let j=0;j<10;j++){
   const x=random()*13-6,y=random()*4-2,z=random()*8-4,c=[0xffcf34,0xff6a2a,0x3c9fee][i%3];
   part(school,x,y,z,1.7,.8,.42,c,round);
   part(school,x-.91,y,z,.77,.85,.16,c,stone);
   part(school,x,y,z,.28,.8,.43,0xf7f7ff,round);
   for(const s of [-1,1])part(school,x+.46,y+.09,z+s*.16,.16,.17,.1,0x182338,round);
  }
  batch(school);
 }
 for(let i=0;i<15;i++){
  const g=new T.Group();jellies.push(g);ocean.add(g);
  g.position.set(Math.sin(i*2)*31,0,Math.cos(i*3)*38);
  part(g,0,0,0,2.2,1.48,2.2,0xee8ef9,round);
  for(let j=-2;j<=2;j++)part(g,j*.33,-1,0,.1,1.8+.58*Math.cos(j*3),.12,0xffbdff,tube);
  batch(g);
 }
 for(const [x,z,h] of [[0,2,11],[0,12,31],[-38,-8,40],[42,40,22],[10,-40,15]]){
  const g=new T.Group();g.position.set(x,sea-h,z);ocean.add(g);gems.push(g);
  const ring=new T.Mesh(new T.TorusGeometry(1.34,.12,8,32),new T.MeshBasicMaterial({color:0xffb11c}));
  g.add(ring,new T.Mesh(new T.OctahedronGeometry(.78),new T.MeshBasicMaterial({color:0xffed75})));
 }
}
const wave={value:0};
let plankton:T.Points;
export function fitSub(sub:T.Group){
 const rim=new T.TorusGeometry(1.23,.12,9,36);
 for(const x of [-2,-1.7,1.7,2])part(sub,x,0,0,1,.95,.95,0x183754,rim).rotation.y=pi/2;
 part(sub,2.67,0,0,1.85,1.95,1.95,0x16749a,round);
 for(const s of [-1,1]){
  part(sub,-2.3,-.24,s*1.25,1.48,.2,1.75,0xe77516);
  part(sub,.2,-1.26,s*.75,4.6,.19,.22,0x182d44);
  part(sub,2.57,-.61,s*.68,.48,.42,.42,0xfff9bf,round);
  for(let i=-1;i<2;i++)part(sub,i*1.25,0,s*1.31,.34,.34,.34,0xffbd37,rim);
 }
 prop.position.x=-3.48;sub.add(prop);
 for(let i=0;i<3;i++){
  const a=i*2*pi/3;
  part(prop,0,.46*Math.cos(a),.46*Math.sin(a),.19,.94,.31,0xf27314,round).rotation.x=a;
 }
 light.position.set(2.6,-.6,0);light.target.position.set(15,-7,0);sub.add(light,light.target);
 light.visible=false;
}
export function launch(sub:T.Group){
 if(!initialized){build();initialized=true}
 ocean.add(sub);sub.position.set(0,-90,-16);sub.rotation.set(0,-pi/2,0);
 velocity=vertical=found=0;light.visible=true;
 gems.forEach(g=>g.visible=true);
}
export function dive(sub:T.Group,yaw:number,dt:number,drive:number,climb:number,steer:number){
 const q=sub.position;
 velocity=T.MathUtils.damp(velocity,drive*14,3,dt);
 vertical=T.MathUtils.damp(vertical,climb*8,5,dt);
 const x=q.x+Math.sin(yaw)*velocity*dt,z=q.z+Math.cos(yaw)*velocity*dt;
 const belowArch=Math.abs(x+38)<14&&z> -29&&z<6&&q.y<sand(-38,z)+16;
 const archWall=belowArch&&(Math.abs(x+38)>6||q.y>sand(-38,z)+9);
 const mast=Math.abs(Math.abs(x)-5)<5&&Math.abs(z-20)<4&&q.y<sand(0,20)+18;
 const rock=pillars.some(p=>q.y<p.top+2&&(x-p.x)**2+(z-p.z)**2<32);
 if(Math.hypot(x,z)<99&&!mast&&!archWall&&!rock){q.x=x;q.z=z}
 const wreck=Math.abs(q.x)<13&&Math.abs(q.z-20)<6;
 const arch=Math.abs(q.x+38)<14&&q.z> -29&&q.z<6;
 let shelf=-140;
 for(const p of pillars)if((q.x-p.x)**2+(q.z-p.z)**2<32)shelf=Math.max(shelf,p.top+2.1);
 if(Math.abs(Math.abs(q.x)-5)<5&&Math.abs(q.z-20)<4)shelf=Math.max(shelf,sand(0,20)+18);
 const floor=Math.max(shelf,sand(q.x,q.z)+2.6,wreck?sand(0,20)+7:-140,
  arch&&q.y>sand(-38,q.z)+10?sand(-38,q.z)+17:-140);
 q.y=clamp(q.y+vertical*dt,floor,arch&&q.y<=sand(-38,q.z)+10?sand(-38,q.z)+8.8:sea-3.5);
 sub.rotation.set(steer*.15,yaw-pi/2,vertical*.042,"YZX");
 prop.rotation.x+=dt*(4+Math.abs(velocity)*2);
 for(const g of gems)if(g.visible&&g.position.distanceTo(q)<4){g.visible=false;found++}
}
export function view(sub:T.Group,cam:T.PerspectiveCamera,yaw:number,t:number,first:boolean){
 const q=sub.position;
 wave.value=t;plankton.position.y=Math.sin(t*.3)*2;
 const depth=clamp((sea-q.y)/44,0,1);
 color.setHex(0x067f9f).lerp(hullColor,depth);
 sky.intensity=2.2-depth*.94;sun.intensity=2.3-depth;
 schools.forEach((g,i)=>{
  const a=t*.22+i*1.93;
  g.position.set(Math.sin(a)*(16+i*7),-91-i*3+Math.sin(t+i),Math.cos(a)*(16+i*7));
  g.rotation.y=a;
 });
 jellies.forEach((g,i)=>{g.position.y=-94-i%6*3+Math.sin(t*.82+i);g.scale.y=1+.17*Math.sin(3*t+i)});
 gems.forEach(g=>{g.rotation.y=t*1.5});
 hull.set(Math.sin(yaw),0,Math.cos(yaw));
 cam.position.copy(q).addScaledVector(hull,first?3.8:-12);
 if(!first){cam.position.x+=hull.z*6;cam.position.z-=hull.x*6}
 cam.position.y=first?q.y:Math.min(sea-.45,q.y+5);
 cam.position.y=Math.max(cam.position.y,sand(cam.position.x,cam.position.z)+2);
 if(!first){
  for(const p of pillars)if(cam.position.y<p.top+1&&(cam.position.x-p.x)**2+(cam.position.z-p.z)**2<28){
    cam.position.lerp(q,.49);break;
  }
 }
 cam.lookAt(q.x+hull.x*9,q.y+(first?vertical*.45:-1.3),q.z+hull.z*9);
}
const hullColor=new T.Color(0x05294d);
export function sonar(q:T.Vector3,yaw:number){
 const nearest=gems.filter(g=>g.visible).sort((a,b)=>a.position.distanceToSquared(q)-b.position.distanceToSquared(q))[0];
 if(!nearest)return "🏆 5/5";
 const v=nearest.position.clone().sub(q),angle=Math.atan2(v.x,v.z)-yaw;
 const arrow=["↑","↖","←","↙","↓","↘","→","↗"][(Math.round(angle*4/pi)%8+8)%8];
 return "💎 "+found+"/5  "+arrow+" "+Math.round(v.length())+" m "+(Math.abs(v.y)<3?"":v.y>0?"⬆ höher":"⬇ tiefer");
}
