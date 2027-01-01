import {coach,rim} from "./coachwork";
import {snowHeight,runX,gates} from "./piste";
import {fitSub} from "./reef";
import {ferryPorts} from "./world";
import * as T from "three";
import {scene,part,sign,batch,pi,steel,glass,orange,white,black,annexBlocks,coast} from "./world";
import {extras,hero,stud,trackTruck,shadow} from "./models";
import {dog} from "./kennel";
const ink=0x172b48,silver=0xabc8df,cream=0xfff0be;
export const V=T.Vector3;
export const red=0xe83740,blue=0x187ace,yellow=0xffc326,mint=0x20c999,pink=0xf460af,wood=0x945334;
export const colors=[red,orange,yellow,mint,blue,0x9752ec,pink];
export const orb=new T.SphereGeometry(.5,12,8),cyl=new T.CylinderGeometry(.5,.5,1,16),cone=new T.ConeGeometry(.5,1,12);
export function group(x=0,z=0,parent:T.Object3D=scene,y=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
const pipe=new T.CylinderGeometry(.5,.5,1,6,1,true);
export function line(g:T.Object3D,a:T.Vector3,b:T.Vector3,w:number,c:number){
 const p=a.clone().lerp(b,.5),m=part(g,p.x,p.y,p.z,w,a.distanceTo(b),w,c,pipe);
 m.quaternion.setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize());return m;
}
export function label(g:T.Group,text:string,x:number,z:number,y=4,w=14){
 for(const s of [-1,1])sign(g,text,x,y,z+s*.08,w,w*.19,s<0?pi:0,"#153052");
 for(const s of [-1,1])part(g,x+s*w*.45,y/2,z,.17,y,.17,steel);
}
export const east=group();
const tile=(x:number,z:number,w:number,d:number,c:number,h=.045)=>part(east,x,h-.025,z,w,.05,d,c);
tile(880,395,800,1010,0x74b861,0);
type Street={axis:number,lo:number,hi:number,v:boolean};
const streets:Street[]=[];
function road(axis:number,lo:number,hi:number,v=false){
 streets.push({axis,lo,hi,v});
}
function pave(){
 for(const r of streets){
  const {axis,lo,hi,v}=r;
  const strip=(a:number,b:number,o:number,w:number,c:number,h:number)=>{
   if(b<=a)return;
   const u=(a+b)/2;
   tile(v?axis+o:u,v?u:axis+o,v?w:b-a,v?b-a:w,c,h);
  };
  strip(lo,hi,0,18,0x8995a0,.041);
  strip(lo,hi,0,16,0x35475d,.05);
  const crossings=streets.filter(q=>q.v!==v&&q.lo<=axis&&q.hi>=axis&&q.axis>=lo&&q.axis<=hi).sort((a,b)=>a.axis-b.axis);
  function paint(a:number,b:number){
   if(b-a<1)return;
   for(const side of [-1,1]){
    strip(a,b,side*7.42,.24,white,.067);
    strip(a,b,side*7.93,.16,0x233145,.068);
    for(let i=a+8;i<b-2;i+=20)strip(i,i+.65,side*7.08,.32,yellow,.078);
   }
   for(let i=a+2;i<b-1;i+=9)strip(i,Math.min(i+4,b),0,.22,0xffcb55,.073);
  }
  let a=lo;
  for(const q of crossings){
   paint(a,q.axis-9);a=q.axis+9;
   if(v){
    tile(axis,q.axis,18,18,0x35475d,.057);
    if(axis>500&&q.axis>=170&&q.axis<=845)for(let k=-3;k<=3;k++)
      tile(axis+k*1.94,q.axis-11,.92,3.2,0xe1e7eb,.078);
   }
  }
  paint(a,hi);
 }
}
export const stops:[string,number,number][]=[
 ["🏁 Monsterarena",677,126],["🚧 Baustelle",968,94],["🎢 Freizeitpark",685,361],["Flughafen",1000,355],
 ["🧚 Feenwasserfall",674,571],["Regenbogen",796,549],["⛷ Skigebiet",1002,579],["🐾 Hundespielplatz",642,753],["⛺ Camping",1004,757]
];
for(const z of [-70,170,395,620,845])road(z,z===-70?444:z===620?381:540,1200);
for(const x of [540,860,1200])road(x,-70,845,true);
export const access=stops.map(([title,x,z],i)=>{
 const axis=i===0?677:i===2?685:x,entrance=i===2?359:i===7?793:i===8?796:i===1?120:i===6?596:z;
 const end=[170,395,620,845].find(n=>n>entrance)!;
 road(axis,entrance,end,true);
 const width=i===2?154:i===0?94:i===3?172:56;
 const depth=i===2?22:i===3?58:36;
 const cx=i===3?1008:axis;
 tile(cx,entrance,width+2,depth+2,0xbcc5cc,.066);
 tile(cx,entrance,width,depth,0x536477,.076);
 for(const side of [-1,1])for(let n=13;n<width*.5-2;n+=5)
  tile(cx+side*n,entrance+depth/2-5,.14,9,white,.083);
 if(i!==0&&i!==2)label(east,title,axis+16,entrance+4,4.2,15);
 label(east,title,axis+18,end-13,3.6,15);
 return [axis,entrance,end];
});
label(east,"OSTPARK",496,-70,7,21);for(const m of east.children.slice(-4)) {const p=m.position;p.set(496+(p.z+70),p.y,-70-(p.x-496));m.rotation.y+=pi/2}
const [west,right]=ferryPorts;
export const docks=[west,right];
road(381,496,706,true);road(706,right+20,381);
road(-75,577,706,true);road(706,-75,west-20);
road(496,0,381);road(146,496,518,true);road(0,496,577,true);road(577,-75,0);
pave();
tile(146,515,20,16,0x475465,.072);
for(const x of docks){const sign=x>140?1:-1;
 tile(x+sign*20.5,706,21,18,wood,.09);label(east,"AUTOFÄHRE",x+sign*21,696);
 for(let j=0;j<21;j++)tile(x+sign*(10.5+j),706,.94,17.95,j%2?0xc58a60:0xb4774e,.101);
 for(const a of [-1,1])for(let i=0;i<5;i++){
  const u=x+sign*(12+i*4);
  part(east,u,.84,706+a*8,.42,1.68,.42,wood,cyl);
  part(east,u,1.63,706+a*8,.45,.32,.45,white,cyl);
 }}
label(east,"TAUCHBASIS",right+15,720,3.8,9);
tile(right+13.5,716,18,7,wood,.12);
for(let i=0;i<18;i++)tile(right+5+i,716,.94,6.94,i%2?0xc58a60:0xb4774e,.13);
export function building(x:number,z:number,w:number,d:number,h:number,name:string,c=blue){
 annexBlocks.push([x,z,w/2,d/2,h]);
 part(east,x,h/2,z,w,h,d,white);part(east,x,h,z,w+1,.6,d+1,c);
 part(east,x,h*.49,z+d/2,w*.94,h*.65,.2,glass);
 for(let a=-w*.45;a<w*.48;a+=3)part(east,x+a,h*.49,z+d/2+.1,.13,h*.7,.18,c);
 for(const a of [-1,1]){
  part(east,x+a*w*.49,h/2,z,.49,h,d+.6,c);
  part(east,x+a*w*.22,h*.37,z+d/2+.24,.17,h*.69,.28,white);
  part(east,x+a*1.24,1.67,z+d/2+.32,2.38,3.34,.3,ink);
  part(east,x+a*1.24,1.78,z+d/2+.52,2.02,2.71,.12,glass);
  part(east,x+a*.31,1.38,z+d/2+.67,.08,.91,.14,yellow);
 }
 part(east,x,.36,z+d/2+.12,w,.68,.34,steel);
 part(east,x,3.62,z+d/2+1.24,7.3,.34,2.89,c);
 part(east,x,h+.68,z,w+.59,.21,d+.59,ink);
 for(let i=0;i<3;i++)part(east,x-w*.26+i*2,h+1.1,z,1.76,.81,2.9,silver);
 sign(east,name,x,h*.87,z+d/2+.3,Math.min(w*.9,21),2.1,0);
}
// Park roads include the verges. Keep the whole crown away from traffic.
function onStreet(x:number,z:number,pad=0){
 return streets.some(({axis,lo,hi,v})=>{
   const along=v?z:x;
   return along>=lo-9-pad&&along<=hi+9+pad&&Math.abs((v?x:z)-axis)<9+pad;
 });
}
function clearForTrees(x:number,z:number){
 if(onStreet(x,z,4))return false;
 if(x>550&&x<800&&z> -56&&z<166)return false;
 return !streets.some(({axis,lo,hi,v})=>{
  const along=v?z:x;
  return along>=lo-13&&along<=hi+13&&Math.abs((v?x:z)-axis)<13;
 })&&!stops.some(([,u,w],i)=>Math.abs(u-x)<(i===3?100:i===2?84:36)&&Math.abs(w-z)<47);
}
function grove(x:number,z:number,k:number){
 if(!clearForTrees(x,z))return;
 const h=4+k%8;
 part(east,x,h*.28,z,.48,h*.56,.48,wood);
 for(let i=0;i<3;i++)part(east,x,h*(.45+i*.21),z,h*(.52-.096*i),h*.58,h*(.52-.096*i),i===2&&x>880&&z>420&&z<590?white:[0x186856,0x288e64,0x55af69][i],cone);
}
for(let k=0;k<260;k++){
 const z=-90+k*3.75,x=[504,828,898,1240][k%4]+Math.sin(k*62)*8;
 if([-70,170,395,620,845,706].every(a=>Math.abs(a-z)>20))grove(x,z,k);
}
for(let i=0;i<35;i++){
 const h=18+16*Math.sin(i)**2,x=904+i*7;
 part(east,x,h/2,429,39,h,36,0x92aec8,cone);
 part(east,x,h*.8,429,16,h*.41,15,white,cone);
}
tile(1030,511,276,172,0xe6f7ff,.035);tile(1110,531,86,75,0x93d8ef,.049);
building(970,463,22,14,7,"BERGHÜTTE",red);
// A continuous ski hill, shared with the physics sampler.
const hill=new T.PlaneGeometry(80,148,80,148).rotateX(-pi/2).translate(1030,0,496);
const vertices=hill.attributes.position;
for(let i=0;i<vertices.count;i++){
 const x=vertices.getX(i),z=vertices.getZ(i);
 vertices.setY(i,snowHeight(x,z)+.059);
}
hill.computeVertexNormals();
east.add(new T.Mesh(hill,new T.MeshStandardMaterial({color:0xe6f5ff})));
const summit=(x:number,z:number,y=0)=>new V(x,snowHeight(x,z)+.1+y,z);
for(let z=451;z<=578;z++){
 const x=runX(z),u=runX(z-1);
 for(const d of [-1,1]){
  line(east,summit(x+d*5.9,z),summit(u+d*5.9,z-1),.16,0x459be6);
  if(z%6===0){
   const b=summit(x+d*6.4,z);
   line(east,b,b.clone().add(new V(0,1.3,0)),.15,red);
   if(z>456)line(east,summit(runX(z-6)+d*6.4,z-6,1),summit(x+d*6.4,z,1),.075,orange);
  }
 }
}
for(const [i,{z,lane}] of gates.entries())for(const d of [-1,1]){
 const x=runX(z)+lane+1.93*d,b=summit(x,z),c=i%2?blue:red;
 part(east,x,b.y+1.22,z,.105,2.48,.105,c);
 part(east,x+d*.55,b.y+1.94,z,1.1,.71,.075,c);
 part(east,x+d*.55,b.y+1.94,z,1.12,.14,.08,white);
}
for(let j=0;j<68;j++){
 const z=438+(j*17.53)%127,x=1030+(j%2?1:-1)*(20+Math.sin(j*17)**2*17),h=4+(j*13%9),y=snowHeight(x,z);
 part(east,x,y+h*.17,z,.44,h*.48,.44,wood);
 for(let i=0;i<3;i++){
  const w=h*(.52-.096*i);
  part(east,x,y+h*(.38+i*.22),z,w,h*.6,w,0x146356,cone);
  part(east,x,y+h*(.45+i*.22),z,w*.86,h*.54,w*.86,white,cone);
 }
}
for(const z of [450,480,510,540,570]){
 const y=snowHeight(1016,z);
 part(east,1013,y+3.45,z,.63,7,.63,steel,cyl);
 part(east,1013,y+6.9,z,7.5,.4,.59,ink);
 for(const x of [1010,1016])part(east,x,y+7,z,.35,.85,.85,black,orb);
}
export const liftPoint=(z:number)=>new V(1016,snowHeight(1016,z)+3,z);
for(const x of [1010,1016])for(let z=450;z<570;z+=2){
 line(east,new V(x,snowHeight(1016,z)+7,z),new V(x,snowHeight(1016,z+2)+7,z+2),.115,ink);
}
export const chair=group(1016,570,scene,3);
part(chair,0,0,0,2.73,.26,1.28,red);
part(chair,0,.62,.56,2.73,1.26,.19,blue);
part(chair,0,2.28,0,3,.18,1.83,red);
part(chair,0,3.14,0,.17,1.83,.17,steel);
for(const d of [-1,1])part(chair,d*1.29,1.1,0,.15,2.23,.15,steel);
part(chair,0,.68,-.58,2.68,.11,.14,yellow);
batch(chair);
for(let i=0;i<5;i++){
 const seat=chair.clone(),z=460+i*24;
 seat.position.set(1010,snowHeight(1016,z)+3,z);seat.rotation.y=pi;scene.add(seat);
}
for(const [x,z,title] of [[1030,439,"GIPFEL"],[1032,573,"ZIEL"]] as const){
 const y=snowHeight(x,z);
 for(const d of [-1,1])part(east,x+d*6,y+2.6,z,.6,5.2,.6,red);
 part(east,x,y+5,z,12.7,1.46,.6,blue);
 for(const d of [-1,1])sign(east,title,x,y+5,z+d*.33,8,1.2,d===1?0:pi);
}
label(east,"SKILIFT",1007,575,4,10);
building(934,16,27,15,8,"BAUHOF",orange);
tile(1005,44,174,128,0xcda271,.034);
for(let i=0;i<6;i++)part(east,1046+i*5,1,34,6,6+i,7,0xb78043,cone);
building(954,301,53,24,11,"TERMINAL 1");
tile(1030,235,289,31,steel);
for(let i=0;i<26;i++)tile(895+i*10,235,4,.5,white,.06);
part(east,918,11,286,6,22,6,white,cyl);part(east,918,22,286,13,6,13,glass,cyl);
part(east,918,25,286,14,1,14,orange,cyl);
building(603,72,21,11,7,"FARBWERK",pink);
tile(697,37,173,149,0xbb7449,.031);
tile(677,112,94,12,0x535f70,.055);
tile(677,113,9,7,orange,.087);
tile(714,108,11,18,0x455b70,.079);
tile(648,93,126,10,0x7d685e,.06);
tile(603,86,24,16,0x7d685e,.06);
for(const x of [615,778])for(let i=0;i<5;i++){
 part(east,x+(x<650?-1:1)*i*2,i+1,37,2,2,92,i%2?blue:orange);
 for(let j=0;j<20;j++)part(east,x+(x<650?-1:1)*i*2,i+2.3,j*4.5-6,.9,1.5,.95,colors[(i+j)%7],orb);
}
export const rides:Record<string,T.CatmullRomCurve3>={};
function route(id:string,points:number[][],width:number,col:number,rainbow=false){
 const path=rides[id]=new T.CatmullRomCurve3(points.map(([x,y,z])=>new V(x,y,z)));
 path.arcLengthDivisions=900;
 path.updateArcLengths();
 const pts=path.getSpacedPoints(240);
 let side=new V(1,0,0);
 const edges:T.Vector3[][]=[];
 for(let i=0;i<pts.length;i++){
  const t=path.getTangentAt(i/240);
  if(id==="Arena"&&pts[i].x<691&&pts[i].z>10)side.set(-1,0,0);
  else side.set(t.z,0,-t.x).normalize();
  const edge=[pts[i].clone().addScaledVector(side,-width/2),pts[i].clone().addScaledVector(side,width/2)];
  edges.push(edge);
  if(i){
   const prev=edges[i-1];
   const geo=new T.BufferGeometry().setFromPoints([prev[0],prev[1],edge[1],prev[0],edge[1],edge[0]]);
   geo.computeVertexNormals();
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:rainbow?colors[Math.floor(i/4)%7]:col,side:T.DoubleSide}));
   if(id==="Arena"&&pts[i].x<680&&pts[i].z>65&&pts[i].z<81)continue;
   if(id==="Wildwasser"){
    geo.setAttribute("uv",new T.Float32BufferAttribute([0,(i-1)/5,1,(i-1)/5,1,i/5,0,(i-1)/5,1,i/5,0,i/5],2));
    flumeFaces.push(geo);
   }else if(id==="Arena"){
    geo.setAttribute("uv",new T.Float32BufferAttribute([0,(i-1)/6,1,(i-1)/6,1,i/6,0,(i-1)/6,1,i/6,0,i/6],2));
    trackFaces.push(geo);
   }else east.add(m);
   const normal=new V().crossVectors(t,side).normalize();
   for(const a of [0,1]){
    line(east,prev[a],edge[a],.26,id==="Arena"?0x172842:white);
    if(id!=="Skiabfahrt"){
     const u=edge[a].clone().addScaledVector(normal,.52);
     line(east,u,prev[a].clone().addScaledVector(normal,.52),.16,i%12<6?yellow:white);
     if(i%3===0)line(east,u,edge[a],.16,steel);
    }
   }
   if(id==="Achterbahn"||id==="Arena"){
    if(id!=="Arena"&&i%2===0)line(east,edge[0],edge[1],.13,0x9e1630);
    if(id==="Achterbahn"){
     for(const a of [-.88,.88])line(east,pts[i-1].clone().addScaledVector(side,a),pts[i].clone().addScaledVector(side,a),.19,white);
     if(i%4===0){
      const cross=pts[i].clone().addScaledVector(normal,-.49);
      for(const d of [-1,1])part(east,cross.x+side.x*d*1.55,cross.y+.65,cross.z+side.z*d*1.55,.29,.29,.29,i%8?yellow:white,orb);
     }
     if(i%12===0&&pts[i].y>4)for(const d of [-4,4])line(east,pts[i].clone().addScaledVector(normal,-.28),new V(pts[i].x+d,.08,pts[i].z),.38,blue);
    }
   }
   const overVillage=id==="Wolkenstraße"&&Math.hypot(pts[i].x-674,pts[i].z-486)<65;
   if(i%6===0&&pts[i].y>3&&id!=="Arena"&&!overVillage){
    const base=pts[i].clone();base.y=0;
    line(east,pts[i].clone().addScaledVector(normal,-.3),base,.53,steel);
    part(east,base.x,.29,base.z,1.58,.58,1.58,0x7b879a);
   }
  }
 }
}
annexBlocks.push([677,73,4.4,15.8,4],[680,29,8,11,2],[796,530,4,5,3]);
const trackFaces:T.BufferGeometry[]=[];
const loop=[[677,.12,112],[677,.12,90],[677,4,81],[677,6,73],[677,4,65],[677,.12,56]];
for(let k=0;k<=20;k++){const a=k*pi/10;loop.push([677+k*.35,.14+12*(1-Math.cos(a)),29-12*Math.sin(a)])}
loop.push([684,.12,6],[702,.12,-13],[745,.12,12],[749,.12,68],[714,.12,99]);
route("Arena",loop,9,orange);
// Repeating aggregate, bolted edge panels and two scuffed rubber lanes.
const trackMat=new T.MeshStandardMaterial({color:0xffffff,roughness:.65,side:T.DoubleSide});
trackMat.onBeforeCompile=s=>{
 s.vertexShader="varying vec2 courseUV;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncourseUV=uv;");
 s.fragmentShader="varying vec2 courseUV;\n"+s.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float u=abs(courseUV.x-.5),v=fract(courseUV.y);
 float grit=fract(52.982*fract(dot(floor(courseUV*390.),vec2(.06711,.005837))));
 float tread=abs(u-.156+.006*sin(courseUV.y*5.));
 float rubber=1.-smoothstep(.034,.094,tread+grit*.017);
 vec3 road=mix(vec3(.94,.148,.019),vec3(.18,.044,.02),rubber*(.42+.23*grit));
 if(u>.39)road=vec3(.012,.029,.054);
 if(u>.401&&u<.421)road=vec3(1.,.76,.24);
 if(u>.435&&u<.486&&fract(v*4.+u*6.)<.48)road=vec3(.85,.12,.021);
 if(v<.007)road*=.48;
 diffuseColor.rgb=road*(.83+.24*grit);
 `);
};
const courseMesh=new T.Mesh(mergeGeometries(trackFaces),trackMat);courseMesh.receiveShadow=true;east.add(courseMesh);
trackFaces.length=0;
for(let i=0;i<5;i++){
 const z=67+i*3,x=677+Math.sin(i);
 part(east,x,.6,z,5,.82,2.1,colors[i]).rotation.z=.15*Math.cos(i);
 part(east,x,.98,z,2.8,.67,1.94,glass).rotation.z=.12;
 part(east,x,1.38,z,2.8,.16,2,colors[i]).rotation.z=.12;
 for(const a of [-1,1])for(const b of [-1,1])part(east,x+a*1.65,.45,z+b,1,1,.46,black,orb);
}
for(let i=0;i<14;i++)for(let j=-1;j<2;j++)
 part(east,705+107*Math.cos(i*2.15)+j*9,30+7*Math.sin(i)+5*(1-Math.abs(j)),489+52*Math.sin(i*2.15),25,13,16,white,orb);
route("Wolkenstraße",[[796,.1,540],[796,9,493],[782,28,443],[712,44,448],[670,61,493],[629,51,534],[595,31,495],[594,15,453],[624,.1,425]],8,white,true);
route("Achterbahn",[[626,.38,334],[626,.38,319],[626,26,275],[639,5,239],[664,19,228],[673,16,247],[660,5,270],[680,14,291],[665,5,332],[647,1,349],[631,.4,348],[626,.38,342],[626,.38,334]],3,red);
const flumeFaces:T.BufferGeometry[]=[];
route("Wildwasser",[[761,.15,336],[761,15,297],[747,18,246],[782,5,217],[807,16,256],[800,1,314],[780,.14,335]],4,0x38caff);
const currentTime={value:0};
const flumeMat=new T.MeshStandardMaterial({roughness:.19,side:T.DoubleSide});
flumeMat.onBeforeCompile=s=>{
 s.uniforms.currentTime=currentTime;
 s.vertexShader="varying vec2 streamUV;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nstreamUV=uv;");
 s.fragmentShader="varying vec2 streamUV;uniform float currentTime;\n"+s.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 float v=streamUV.y-currentTime*.74;
 float u=streamUV.x;
 float surge=sin(v*14.+sin(u*21.))+cos(u*51.+sin(v*8.));
 float edge=smoothstep(.32,.49,abs(u-.5));
 diffuseColor.rgb=mix(vec3(.016,.37,.67),vec3(.69,1.,1.),clamp(.24+.12*surge+edge*.66+.31*smoothstep(1.46,1.9,surge),0.,1.));
 `);
};
const flumeMesh=new T.Mesh(mergeGeometries(flumeFaces),flumeMat);east.add(flumeMesh);flumeFaces.length=0;
tile(723,319,50,53,0x63358b);
for(let k=0;k<12;k++)for(const x of [698,748])part(east,x,.6,294+k*4,1,1.2,4,k%2?pink:yellow);
const wheel=group(709,253,scene,22),seats:T.Group[]=[];
for(let i=0;i<12;i++){
 const a=i*pi/6,x=19*Math.cos(a),y=19*Math.sin(a);
 line(wheel,new V(),new V(x,y,0),.35,white);
 line(wheel,new V(x,y,0),new V(19*Math.cos(a+pi/6),19*Math.sin(a+pi/6),0),.74,orange);
 line(wheel,new V(x,y,0),new V(x,y,1.42),.34,steel);
 const seat=group(x,3,wheel,y);seats.push(seat);
 part(seat,0,-1,0,4,1.6,3,colors[i%7]);part(seat,0,2.38,0,4,.22,3,yellow);
 for(const s of [-1,1])part(seat,1.81*s,.7,0,.14,3.45,.14,white);
}
for(const side of [-1,1])for(const s of [-1,1]){
 line(east,new V(709,22,253+side*6),new V(709+s*12,0,253+side*6),1.15,blue);
 part(east,709+s*12,.52,253+side*6,3,1,3,white);
}
line(east,new V(709,22,247),new V(709,22,259),1.8,steel);
tile(709,253,42,18,0x44356c,.065);
tile(709,265,14,29,0xf2bc76,.066);
for(const s of [-1,1])for(let i=0;i<6;i++){
 const x=709+s*6.7,z=260+i*3.4;
 part(east,x,.6,z,.29,1.2,.29,ink,cyl);
 part(east,x,1.28,z,.51,.51,.51,i%2?pink:yellow,orb);
 if(i)part(east,x,.91,z-1.7,.1,.1,3.4,cream);
}
label(east,"HIMMELSRAD",721,266,3,9);
for(let i=0;i<4;i++)building(600+i*38,206,16,9,5,["POPCORN","EIS","TICKETS","ZUCKERWATTE"][i],colors[i]);

for(let i=0;i<21;i++){
 const x=674+(i-10)*5,h=24+6*Math.cos(i);
 if(i===0)annexBlocks.push([642,529,24,6,18],[706,529,24,6,18]);
 if(Math.abs(x-674)>9)part(east,x,h*.31,529,13,h,15,0x587574,orb);
 else part(east,x,23,529,15,8,14,0x527675,orb);
}
for(let i=0;i<22;i++){
 part(east,665+i*.85,.6,530+Math.sin(i),2,1.7,2,white,orb);
}
for(let i=0;i<9;i++){
 const a=i*.68,x=674+36*Math.sin(a),z=480+26*Math.cos(a);
 if(i===0)continue;
 annexBlocks.push([x,z,2.7,2.7,6]);
 part(east,x,2.6,z,6,5.2,6,0xffe6ad,cyl);
 part(east,x,5.48,z,10,5.3,10,colors[i%7],orb);
 part(east,x,1.5,z+3,2,3,.18,wood);
 for(const s of [-1,1])part(east,x+s*1.9,3,z+2.34,1,1,.42,yellow,orb);
 for(let j=0;j<6;j++)part(east,x+3.8*Math.sin(j),7.04,z+3.8*Math.cos(j),1,.59,1,white,orb);
}
for(let i=0;i<6;i++){
 const x=932+i*37;
 annexBlocks.push([x,719,3.3,1.45,3.3]);

 part(east,x,1.5,719,6.6,2.96,2.9,white);
 part(east,x,1.9,720.47,5.8,1,.06,glass);
 for(const s of [-1,1])part(east,x+s*1.76,.46,720.4,1,1,.55,black,orb);
}
building(1099,775,18,12,6,"CAMPING",mint);
for(let i=0;i<6;i++){
 const x=607+i*11;
 part(east,x,1.55,721,.37,3,.35,orange);
 part(east,x,2.94,721,3,.22,.33,yellow);
}
for(const z of [686,743])for(let i=0;i<8;i++)part(east,605+i*4,.94,z,.38,1.9,.38,red);
label(east,"PFOTENPARK",640,764,5,14);
export type Car=typeof extras[number];
const roundWheel=new T.CylinderGeometry(.5,.5,1,16).rotateZ(pi/2);
function shade(parent:T.Group,w:number,d:number){
 const m=new T.Mesh(new T.PlaneGeometry(w,d),shadow);
 m.rotation.x=-pi/2;m.position.y=.107;parent.add(m);
}
function special(name:string,x:number,z:number,c:number,kind:string){
 const root=group(x,z),g=group(0,0,root),arm=group(0,0,root,1),wheels:T.Group[]=[];
 const small=["snow","kart","cart"].includes(kind),l=small?2.5:5,w=small?1.52:2.23,r=small?.28:.49;
 shade(root,w*2,l*1.52);
 const b=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>part(g,x,y,z,w,h,d,c);
 b(0,r,0,w,.35,l,steel);b(0,r+.34,0,w,.46,l,c);
 for(const side of [-1,1]){
  for(const z of [-1,1]){
   const wh=group(side*w*.46,z*l*.31,root,r);wheels.push(wh);
   part(wh,0,0,0,.4,r*2,r*2,black,roundWheel);part(wh,.21*side,0,0,.04,r*1.3,r*1.3,steel,roundWheel);
   part(wh,.241*side,0,0,.06,r*.8,r*.8,c,roundWheel);
   for(let j=0;j<10;j++)part(wh,0,r*Math.sin(j*pi/5),r*Math.cos(j*pi/5),.44,r*.24,.08,black).rotation.x=-j*pi/5;
   batch(wh);rim(wh,side,r,false);
  }
  b(side*w*.36,r+.4,l*.5,.34,.18,.09,white);
  b(side*w*.36,r+.4,-l*.5,.34,.18,.09,red);
 }
 b(0,r+.12,l*.51,w*.94,.16,.17,black);
 for(let j=-2;j<=2;j++)b(j*.13,r+.36,l*.51,.07,.29,.07,steel);
 if(!small){
  for(const a of [-1,1]){
   b(a*1.1,2.1,2.32,.13,1.1,.16,c);
   b(a*1.26,2.15,2.22,.39,.11,.08,steel);
   b(a*1.43,2.05,2.22,.15,.41,.13,black);
   b(a*1.01,2.91,1.46,.21,.23,.21,yellow);
   b(a*1.17,.82,.39,.25,.13,.98,steel);
   b(a*1.12,1.55,1.06,.08,.08,.39,black);
  }
  b(0,1.28,2.47,1.28,.34,.15,black);
  for(let i=-1;i<=1;i++)b(0,1.28+i*.1,2.555,1.2,.03,.04,steel);
 }
 if(small){
  b(0,1,-.28,1,.65,.78,glass);
  if(kind==="kart"){
   part(g,0,.4,0,3,.48,3,black,cyl);
   part(g,0,.68,0,2.82,.15,2.82,c,cyl);
  }
  if(kind==="snow"){
   b(0,1.58,.51,1.19,.53,.094,glass).rotation.x=-.44;
   b(0,1.84,.39,1.25,.071,.12,ink);
   for(const a of [-1,1]){
    b(a*.78,.13,.86,.27,.15,2.2,black).rotation.x=-.1;
    b(a*.78,.41,2.13,.27,.16,.47,c).rotation.x=-.49;
    line(g,new V(a*.68,.66,1),new V(a*.78,.19,1.48),.105,silver);
   }
   for(const wheel of wheels)wheel.visible=false;
   for(let i=0;i<9;i++)b(0,.098,-1.22+i*.147,1.19,.11,.08,steel);
  }
  if(kind==="cart")for(let i=0;i<3;i++)b(.44*i-.44,1,-.8,.4,.6,.62,colors[i]);
 }else{
  const long=kind==="bus"||kind==="rv",cab=long?0:1.41;
  b(0,1.51,cab,2.19,1,long?5:1.91,c);
  b(0,2.16,cab,2.21,1,long?5:1.89,glass);
  b(0,2.73,cab,2.31,.2,long?5.1:2.06,white);
  for(const a of [-1,1]){
   b(a*1.22,2.1,2.19,.24,.31,.22,black);
   for(let j=0;j<(long?5:2);j++)b(a*1.11,2.14,2.37-j*1.08,.12,1,.115,c);
   if(long)sign(g,name,1.166*a,1.366,0,2.1,.37,a*pi/2);
  }
  sign(g,name,0,1.39,2.59,1.39,.3);
  if(kind==="trash"){b(0,1.86,-1.03,2.29,1.93,2.92,mint);b(0,1.72,-2.53,1.88,.94,.18,black)}
  if(kind==="tow"){b(0,1.17,-1,2.39,.19,3.75,steel);b(0,1.8,.21,2.23,1.6,.19,yellow)}
  if(["crane","dig","load","dump"].includes(kind)){
  for(const side of [-1,1]){
   b(side*.84,2.97,1.59,.36,.19,.33,ink);
   part(g,side*.84,3.16,1.59,.26,.36,.26,orange,cyl);
   for(let j=0;j<6;j++)b(side*1.13,1.31,-2+j*.39,.11,.44,.18,j%2?yellow:ink).rotation.x=.36;
  }
 }
 if(kind==="dump"){
   arm.position.z=-2.45;
   part(arm,0,.18,1.34,2.36,.26,2.83,c);
   for(const a of [-1,1])part(arm,a*1.12,.73,1.35,.17,1.03,2.8,c);
   part(arm,0,.61,.12,2.33,.81,.14,c);
  }
  if(["crane","dig","load"].includes(kind)){
   b(0,1.37,-1.09,2.18,.79,2.94,c);
   arm.position.set(0,1.76,-.77);
   const length=kind==="crane"?9:kind==="dig"?5:3.3;
   line(arm,new V(),new V(0,length*.7,-length),.46,c);
   line(arm,new V(.14,0,-.7),new V(.14,length*.68,-length),.17,steel);
   part(arm,0,length*.32,-length,.24,length*.78,.28,steel);
   if(kind==="crane"){
    part(arm,0,-.23,-length,.86,.84,.63,yellow);
    part(arm,0,-1,-length,1,1,1,ink,new T.TorusGeometry(.42,.095,7,18,pi*1.6)).rotation.z=pi/2;
    for(let i=0;i<8;i++)part(arm,0,i*.7+.4,-i-.6,.52,.47,.54,i%2?yellow:ink);
   }else{
    const w=kind==="load"?2.96:1.72;
    part(arm,0,-.51,-length,w,.21,1.6,ink);
    part(arm,0,-.16,-length+.61,w,.97,.26,ink);
    for(const a of [-1,1])part(arm,a*(w*.5-.08),-.25,-length,.16,.84,1.56,steel);
    for(let i=-2;i<=2;i++)part(arm,i*w*.2,-.55,-length-.91,.18,.19,.5,yellow);
   }
  }
 }
  if(kind==="dump"){
   for(const a of [-1,1]){
    for(let i=0;i<5;i++)part(arm,a*1.225,.71,.24+i*.55,.1,.97,.11,steel).rotation.x=.17;
    part(arm,a*1.15,1.27,1.35,.24,.14,2.95,ink);
   }
   for(let j=0;j<4;j++)part(arm,j*.61-.91,.72,-.028,.13,1.1,.1,orange);
   part(arm,0,1.34,2.65,2.54,.12,.92,c);
   batch(arm);
  }
  if(kind==="crane"||kind==="dig"||kind==="load"){
   for(const s of [-1,1]){
    const anchor=kind==="load"?.77:.31;
    const reach=kind==="crane"?9:kind==="load"?3.3:5;
    line(arm,new V(s*anchor,-.04,-.2),new V(s*anchor,reach*.32,-reach*.68),.16,ink);
    line(arm,new V(s*anchor,reach*.32,-reach*.68),new V(s*anchor,reach*.67,-reach),.11,silver);
    line(arm,new V(0,reach*.67,-reach),new V(s*anchor,reach*.67,-reach),.2,c);
    if(kind==="load"){
     line(arm,new V(s*anchor,reach*.67,-reach),new V(s*anchor,.09,-reach+.51),.21,c);
     line(arm,new V(s*anchor,.56,-.92),new V(s*anchor,0,-reach+.48),.17,steel);
    }
    if(kind==="dig"){
     for(let i=0;i<3;i++)line(arm,new V(s*.24,i*.08,-.24),new V(s*.24,3.55+i*.08,-5),.05,ink);
     line(arm,new V(s*.21,3.49,-5),new V(s*.21,-.19,-4.58),.19,c);
    }
    if(kind==="crane"){
     b(s*1.28,1,-1.69,.44,.51,.51,ink);
     part(g,s*1.43,.68,-1.69,.19,.59,.19,silver,cyl);
     part(g,s*1.43,.38,-1.69,.6,.16,.6,steel,cyl);
    }
   }
   batch(arm);
  }
  if(kind==="tow"){
   for(const s of [-1,1]){
    line(g,new V(s*.69,1.29,-1.88),new V(s*.69,2.25,-.11),.16,ink);
    line(g,new V(s*.69,2.25,-.11),new V(0,2.25,-.11),.18,yellow);
    b(s*.74,1.27,-1.8,.37,.11,1.92,ink);
   }
   part(g,0,2.15,-.26,.66,.72,.66,steel,cyl).rotation.z=pi/2;
   line(g,new V(0,2.4,-.36),new V(0,1.38,-2.61),.065,steel);
   part(g,0,1.19,-2.74,1,1,1,silver,new T.TorusGeometry(.24,.062,6,16,pi*1.65));
  }
 coach(g,kind,c);batch(g);
 const car={root,wheels,home:root.position.clone(),r,truck:false,max:kind==="snow"?34:kind==="kart"?13:26,radius:small?1.24:2.2,color:c,accent:white,name,yaw:0};
 root.userData.kind=kind;extras.push(car);return {car,arm};
}
for(const [i,x,z] of [[0,667,133],[2,789,546]]){
 const v=trackTruck(i);v.home.set(x,0,z);v.root.position.copy(v.home);v.root.userData.trackStart=i===0?Math.atan2(10,-21):pi;v.yaw=v.root.rotation.y=v.root.userData.trackStart;shade(v.root,6.6,7.4);
 extras.push({...v,max:33,color:orange,accent:white});
}
export const tools=[special("Bagger",938,82,yellow,"dig"),special("Radlader",958,82,orange,"load"),special("Mobilkran",978,82,red,"crane"),special("Kipper",998,82,yellow,"dump")];
export const tow=special("Abschlepper",588,83,yellow,"tow").car,bus=special("Linie 7",939,329,blue,"bus").car,trash=special("Müllabfuhr",928,85,mint,"trash").car;
special("Gepäckwagen",978,327,orange,"cart");special("Wohnmobil",964,769,white,"rv");
special("Autoscooter",718,327,red,"kart");special("Autoscooter",732,312,blue,"kart");
special("Schneemobil",986,552,red,"snow");special("Schneemobil",968,552,blue,"snow");
for(let j=0;j<3;j++){
 const g=group(720+j*9,309+j*5);
 part(g,0,.58,0,3,.57,3,black,cyl);part(g,0,.96,0,2,.61,2,colors[j+2],cyl);part(g,0,1.44,0,1,.63,.95,glass);
}
export const jetliner=group(1010,235);
part(jetliner,3.15,3.71,0,38,5.6,5.36,white,orb);
part(jetliner,15,4.35,0,11,2.38,4,glass,orb);
part(jetliner,-12,7,0,5,10,.63,blue).rotation.z=.34;
part(jetliner,-11,5,0,6,.45,13,blue);
for(const a of [-1,1]){
 part(jetliner,1,3,a*9,6,.68,20,white).rotation.y=-a*.32;
 part(jetliner,4,2,a*7,2.54,5.73,2.54,blue,cyl).rotation.z=pi/2;
 part(jetliner,6.94,2,a*7,2.24,.17,2.24,black,cyl).rotation.z=pi/2;
 for(let j=0;j<14;j++)part(jetliner,-6+1.32*j,4.43,a*2.52,.62,.7,.25,glass,orb);
 for(const k of [-1,1])part(jetliner,5+k*8,.61,a*1.45,1.27,.61,1.27,black,cyl).rotation.x=pi/2;
}
batch(jetliner);
export const ferry=group(right,706);
part(ferry,0,.48,0,14,.91,9,blue);part(ferry,0,1,0,14,.16,9,steel);
for(const s of [-1,1])part(ferry,0,1.45,s*4.29,14,.8,.2,yellow);
part(ferry,0,2.91,-3.96,4,3.9,1.3,white);part(ferry,0,4,-3.96,4.05,1,1.39,glass);
export const sub=group(right+1,716,scene,.48);
part(sub,0,0,0,6.9,2.66,2.66,yellow,orb);part(sub,0,1.4,0,1.3,1.6,.92,orange);
for(const s of [-1,1])for(let i=-1;i<2;i++)part(sub,i*1.25,0,s*1.19,.76,.76,.32,blue,orb);
part(sub,0,2.4,0,.21,1,.24,steel);part(sub,.23,2.9,0,.68,.26,.25,steel);
fitSub(sub);
for(const s of [-1,1]){
 for(const y of [1.71,2.1])part(ferry,0,y,s*4.29,14,.075,.075,white);
 for(let i=-6;i<=6;i+=2){
  part(ferry,i,1.66,s*4.29,.1,1,.1,white);
  part(ferry,i,.76,s*4.57,.82,.82,.34,black,new T.TorusGeometry(.45,.14,6,14));
 }
 part(ferry,0,.32,s*4.51,13.97,.23,.09,red);
 part(ferry,0,1.095,s*2.52,13.93,.025,.13,yellow);
 part(ferry,s*2.13,3.8,-3.92,.17,1.24,1.4,orange);
 for(let i=-2;i<=2;i++)part(ferry,i*.85,4,-3.96,.07,1.1,1.48,white);
}
for(let i=-3;i<=3;i++)part(ferry,i*2,1.094,0,1,.024,.15,white);
for(const side of [-1,1]){
 for(const x of [-4.6,4.6]){
  part(ferry,x,1.65,side*4.44,1,1,1,orange,new T.TorusGeometry(.45,.115,7,24));
  for(const d of [-1,1])part(ferry,x+d*.45,1.65,side*4.44,.26,.23,.26,white);
 }
}
part(ferry,0,4.95,-3.93,4.73,.27,2.14,blue);
part(ferry,0,5.97,-3.94,.13,2.3,.13,white);
part(ferry,.53,6.7,-3.93,1,.61,.09,red);
part(ferry,-1.47,5.48,-3.8,.57,1.26,.58,ink,cyl);
part(ferry,-1.47,5.96,-3.8,.59,.24,.59,red,cyl);
batch(ferry);
export const standby=ferry.clone();standby.position.x=west;scene.add(standby);
for(const s of [-1,1]){
 const x=s>0?right:west;
 const ramp=group(x+s*10.5,706,scene,.5905);
 ramp.rotation.z=-s*Math.atan(.979/7);
 part(ramp,0,-.09,0,Math.hypot(7,.979),.18,8.94,steel);
 for(let i=-5;i<=5;i++)part(ramp,i*.63,.014,0,.11,.03,8.68,ink);
 for(const d of [-1,1])part(ramp,0,.04,d*4.19,7.06,.08,.28,yellow);
 batch(ramp);
 for(const d of [-1,1])for(let i=0;i<4;i++){
  part(east,x+s*(8+i*2),.59,706+d*5,.49,1.23,.49,ink,cyl);
  part(east,x+s*(8+i*2),1.07,706+d*5,.5,.31,.5,yellow,cyl);
 }
}
export const cart=group();cart.visible=false;
function wagon(g:T.Group){
 part(g,0,.37,0,2,.42,3.3,blue);
 part(g,0,.68,1.14,2.05,.61,1.12,orange);
 part(g,0,.96,-.73,1.5,1.35,.38,0x243650);
 part(g,0,.68,-.18,1.51,.27,1.06,black);
 part(g,0,1.36,.41,1.87,.15,.15,yellow);
 part(g,0,.62,-1.49,1.96,.68,.39,red);
 part(g,0,.79,-1.7,1.92,.1,.05,yellow);
 for(const d of [-1,1]){
  part(g,d*.68,.55,-1.71,.31,.16,.09,cream,orb);
  part(g,d*.99,.84,-.4,.15,.17,2.2,white);
 }
 for(const a of [-1,1]){
  part(g,a*.94,.73,0,.24,.68,3.21,red);
  part(g,a*.94,1.14,.42,.12,.59,.13,yellow);
  part(g,a*.62,.69,1.71,.41,.19,.09,white);
  for(const z of [-1,1])part(g,a*.89,.21,z,.39,.39,.32,black,cyl).rotation.z=pi/2;
 }
 for(const d of [-1,1]){
  part(g,d*.68,1.04,-.7,.16,1.3,.52,orange);
  part(g,d*.95,1.08,-1.34,.16,.66,.23,steel);
  part(g,d*.9,1.34,-1.38,.22,.21,.23,yellow,orb);
  part(g,d*.75,.63,-1.74,.35,.17,.1,red);
  for(let i=0;i<3;i++)part(g,d*1.09,.79,-.56+i*.34,.09,.46,.16,yellow).rotation.x=.4;
 }
 part(g,0,1.44,-.94,1.28,.21,.09,orange);
 part(g,0,1.18,-.95,1.21,.23,.08,steel);
 for(let i=-3;i<=3;i++)part(g,i*.15,1.18,-1.01,.08,.17,.055,silver);
 batch(g);
}
wagon(cart);
export const stationCar=group(626,334,scene,.38);
stationCar.rotation.y=pi;wagon(stationCar);
export const pet=dog.clone(),pony=stud[0].root.clone(),playDog=dog.clone();
scene.add(pet,pony,playDog);pet.scale.setScalar(.54);pony.scale.setScalar(.56);
pet.position.set(613,.07,758);pony.position.set(619,.08,758);playDog.position.set(640,.08,747);
const ball=part(scene,640,.31,748,.55,.55,.55,red,orb);
let throwAt=-20,trick=false;
export function play(t:number,roll:boolean){throwAt=t;trick=roll}
// Merge the tiny coloured pieces per fairy, so a group needs just one draw per figure.
const fairyFinish=new T.MeshStandardMaterial({vertexColors:true,roughness:.43});
const sprites=Array.from({length:16},(_,i)=>{
 const f=group(0,0);
 part(f,0,-.11,0,1.05,1.13,1.06,colors[i%7],cone);
 part(f,0,.83,-.06,.81,.65,.79,i%2?0x784536:yellow,orb);
 part(f,.23,1.1,-.13,.37,.45,.36,yellow,orb);
 for(const d of [-1,1]){
  part(f,d*.13,.67,.316,.066,.094,.069,ink,orb);
  part(f,d*.46,.16,.03,.12,.58,.13,0xffcb88,orb).rotation.z=d*.95;
 }
 part(f,0,.62,0,.72,.72,.72,0xffcb88,orb);
 for(const a of [-1,1])part(f,a*.48,.18,0,.64,.98,.2,white,orb).rotation.z=-a*.7;
 const surfaces=f.children.map(child=>{
  const m=child as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>;
  m.updateMatrix();
  const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
  g.applyMatrix4(m.matrix);
  const a=new Float32Array(g.attributes.position.count*3);
  for(let k=0;k<a.length;k+=3)m.material.color.toArray(a,k);
  g.setAttribute("color",new T.BufferAttribute(a,3));return g;
 });
 f.clear();f.add(new T.Mesh(mergeGeometries(surfaces),fairyFinish));return f;
});
export function wheelSeat(index:number){return seats[index].getWorldPosition(new V())}
export let wheelTime=0;
export function parkFrame(t:number,p:T.Vector3,dt:number,eye:T.Vector3){
 atmosphere(t,p);
 wheelTime=(wheelTime+dt)%20;
 wheel.rotation.z=wheelTime*pi/10;
 for(const seat of seats)seat.rotation.z=-wheel.rotation.z;
 localMotion(t,p);
 const inVillage=Math.hypot(p.x-674,p.z-480)<100;
 sprites.forEach((g,i)=>{
  g.visible=inVillage;
  if(!inVillage)return;
  const a=i*3+t*.4;
  g.position.set(674+25*Math.sin(a),2.3+Math.sin(t*2+i),480+19*Math.cos(a));
  g.rotation.y=a;
  const distance=Math.min(g.position.distanceTo(eye),g.position.distanceTo(p)+2);
  g.scale.setScalar(T.MathUtils.smoothstep(distance,3.8,7.2));
  g.visible=distance>3.8;
 });
 if(!pet.children[0].userData.ready){
   for(const puppy of [pet,playDog])puppy.children.forEach((m,i)=>{
     if(m instanceof T.InstancedMesh){
      const src=dog.children[i] as T.InstancedMesh;
      if(src.instanceColor){m.count=src.count;m.instanceMatrix.copy(src.instanceMatrix);m.instanceColor=src.instanceColor.clone() as T.InstancedBufferAttribute;m.instanceMatrix.needsUpdate=true;m.userData.ready=true}
     }
   });
 }
 const u=Math.min(1,(t-throwAt)/4);
 playDog.position.set(640,.12+(trick?1.3*Math.sin(pi*u):.08*Math.sin(20*u)),747-(trick?0:14*Math.sin(pi*u)));
 playDog.rotation.set(0,u<.5?pi:0,trick?pi*2*u:0);
 ball.position.z=trick||u===1?748.6:u<.27?747-14*u/.27:u<.5?733:playDog.position.z+.62;
 ball.position.y=trick||u===1?.36:u<.27?.32+4*Math.sin(pi*u/.27):u<.5?.3:.74;
}
// Paved links from arrival bays to the activities.
tile(1005,105,182,30,0xb99770,.042);
tile(1012,282,30,105,0x646e79,.04);
tile(1036,280,76,15,0x646e79,.038);
for(let i=0;i<10;i++)tile(1012,246+i*8,.29,5,yellow,.07);
for(let i=0;i<8;i++){
 const x=950+i*11;
 tile(x,323,.24,16,white,.089);
}
tile(678,303,194,88,0x56865a,.012);
tile(627,326,31,42,0xc0ad8e,.06);
tile(689,346,175,12,0xc69075,.046);
tile(689,303,13,91,0xdfba89,.048);
tile(687,222,194,12,0xdfba89,.047);
tile(759,341,16,17,0xc69075,.046);
tile(640,777,10,37,0xc79962,.046);
tile(995,758,13,77,0xaa8763,.047);
tile(1021,742,217,12,0xc8a777,.049);
tile(1021,702,217,10,0xc8a777,.049);
tile(1101,722,10,40,0xc8a777,.048);
tile(966,770,42,9,0xc8a777,.049);
tile(997,773,12,36,0xc8a777,.049);
tile(639,763,10,55,0xd7b47e,.042);
tile(674,547,9,37,0x82c4b8,.043);
for(let i=0;i<8;i++){
 const x=608+22*i;
 for(const z of [339,354]){
  if(Math.abs(x-626)<8||Math.abs(x-685)<12||Math.abs(x-761)<10)continue;
  detailBed(x,z);
 }
}
function detailBed(x:number,z:number){
 if(onStreet(x,z,4))return;
 part(east,x,.36,z,7,.72,2.3,0x845447);
 for(let i=-2;i<=2;i++){
  part(east,x+i*1.33,.82,z,2.3,1.52,2,0x318e52,orb);
  part(east,x+i*1.33,1.57,z,.68,.5,.68,i%2?pink:yellow,orb);
 }
}
// Neighbourhood details are folded into the same spatial batches as the buildings.
const detail=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,geo?:T.BufferGeometry)=>part(east,x,y,z,w,h,d,c,geo);
const post=(x:number,z:number,h:number,c:number)=>detail(x,h/2,z,.24,h,.24,c);
function gateway(x:number,z:number,title:string,c:number,w=16){
 for(const s of [-1,1]){
  const u=x+s*w/2;
  annexBlocks.push([u,z,.82,.82,8.5]);
  detail(u,3.8,z,1.3,7.6,1.45,ink);
  detail(u,3.8,z+.73,.66,7.3,.15,c);
  for(let i=0;i<4;i++)detail(u,i*.72+.55,z+.87,1.3,.29,.12,yellow).rotation.z=s*.28;
  detail(u,8.24,z,1.3,1.3,1.3,yellow,orb);
  detail(u,1,z,2,2,2,steel);
 }
 detail(x,7.45,z,w+2,2.4,1.4,ink);
 detail(x,8.83,z,w+2.6,.41,1.74,c);
 for(let i=-6;i<=6;i++)detail(x+i*w/14,8.83,z+.88,.24,.24,.16,cream,orb);
 sign(east,title,x,7.53,z+.74,w-1,2,0,"#112c48");
}
gateway(677,106,"MONSTER ARENA",orange);
gateway(714,100,"ZIEL",blue,12);
gateway(685,350,"STERNENPARK",pink,19);
gateway(796,542,"SKY RUSH",0x913cf8,12);
for(const [x,z] of [[677,110],[714,100],[796,543]]){
 for(let i=-5;i<=5;i++)for(let j=0;j<3;j++)
  tile(x+i*.8,z+j*.8,.8,.8,(i+j)%2?white:ink,.156);
}
for(const s of [-1,1]){
 for(let i=0;i<7;i++){
  const z=91-i*5.7;
  detail(677+s*5.3,1,z,1.27,2,5.6,i%2?white:red);
  detail(677+s*5.3,2.03,z,1.3,.18,5.65,ink);
 }
 for(let i=0;i<5;i++){
  const z=118+i*5;
  detail(677+s*1.1,.118,z,.61,.038,3.1,yellow).rotation.y=s*.75;
 }
 for(let i=0;i<6;i++){
  const x=696+s*74,z=-8+18*i;
  post(x,z,12,ink);
  detail(x,11.7,z,4,.9,.16,colors[i]);
  detail(x,10.75,z,4,.93,.16,white);
  if(i%2===0){
   detail(x,13,z,.45,3.2,6,ink);
   for(let j=0;j<4;j++)for(let k=0;k<2;k++)
    detail(x-s*.27,12.4+k*1.4,z+j*1.48-2.2,.3,1.16,1.16,cream);
  }
 }
 for(const x of [675,686]){
  line(east,new V(x,0,29+s*21),new V(x,14,29+s*12),1.25,ink);
  detail(x,.53,29+s*21,2.2,1.06,2.2,silver);
 }
}
for(const z of [69,74]){
 const ring=new T.TorusGeometry(4,.25,6,32);
 detail(677,7,z,1,1,1,0xff5221,ring);

}
for(let i=0;i<5;i++){
 const x=677+Math.sin(i),z=67+i*3;
 for(const a of [-1,1])for(const b of [-1,1]){
  detail(x+a*1.6,.46,z+b*1.1,.47,.47,.09,silver,orb);
  detail(x+a*2.49,.63,z+b*.66,.14,.29,.45,a>0?yellow:red);
 }
}
// Covered fan sections on the infield, facing the launch ramp.
function crew(x:number,y:number,z:number,c:number,helmet=false){
 const skin=[0xb86c43,0xffc692,0x904933,0xffae78][Math.abs(Math.floor(x+z))%4];
 for(const d of [-1,1]){
  detail(x+d*.14,y+.32,z,.21,.63,.24,ink);
  detail(x+d*.14,y+.08,z+.04,.25,.16,.34,black);
  detail(x+d*.36,y+(helmet?.89:1.28),z,.17,.62,.22,c).rotation.z=helmet?d*.17:-d*.52;
  detail(x+d*(helmet?.42:.53),y+(helmet?.57:1.61),z,.19,.2,.22,skin);
 }
 detail(x,y+.91,z,.59,.65,.34,c);
 detail(x,y+1.47,z,.45,.46,.43,skin);
 detail(x,y+1.72,z,.52,.17,.5,helmet?yellow:ink);
 detail(x,y+1.65,z+.23,.53,.065,.22,helmet?yellow:c);
 if(helmet){
  for(const a of [-1,1])detail(x+.18*a,y+.95,z,.071,.58,.36,cream);
  detail(x,y+.78,z,.61,.09,.38,cream);
  for(const a of [-1,1])detail(x+.095*a,y+1.47,z+.22,.046,.067,.04,ink);
 }
}
for(const s of [-1,1]){
 const x=677+s*20;
 annexBlocks.push([x+s*3,67,4.7,18,11]);
 for(let row=0;row<4;row++){
  const u=x+s*row*2;
  detail(u,row*.63+.67,67,2.1,1.3+row*1.26,36,row%2?ink:blue);
  for(let i=0;i<16;i++){
   const z=51.5+i*2.08;
   if(i===7||i===8)continue;
   detail(u+s*.61,row*1.26+1.78,z,.23,1.1,1.37,s===1?orange:red);
   crew(u,1.31+row*1.26,z,colors[(i*3+row*5+(s+1))%7]);
  }
 }
 for(const v of [50,61,73,84]){
  detail(x+s*7,5,v,.42,10,.42,ink);
  line(east,new V(x+s*7,6,v),new V(x-s*2,10,v),.24,silver);
  line(east,new V(x+s*7,9,v),new V(x-s*2,10,v),.27,ink);
 }
 detail(x+s*2,10,67,11.8,.47,37,ink).rotation.z=-s*.12;
 for(let j=0;j<12;j++){
  const v=50.5+j*3;
  detail(x-s*3.9,10.66,v,.4,.88,2.98,j%2?white:s===1?blue:red);
  detail(x-s*3.9,10.12,v,.45,.2,2.6,cream);
  detail(x-s*1.1,.84,v,.46,1.68,2.94,j%2?white:ink);
 }
 for(let i=0;i<5;i++){
  const z=85+i*4,u=677+s*9.7;
  for(let j=0;j<3;j++)detail(u,.42+j*.79,z,2.48,.8,2.48,j===1?orange:black,cyl);
  detail(u,2.43,z,1.3,.04,1.3,ink,cyl);
  annexBlocks.push([u,z,1.2,1.2,2.45]);
 }
 // Tyre pylons with machined hubs, tread blocks and checkered flags.
 const u=677+s*14;
 annexBlocks.push([u,105,3.8,1.65,11]);
 detail(u,1.08,105,7,2.12,3,ink);
 detail(u,1.88,105,7.2,.31,3.3,orange);
 detail(u,5.1,105,1,1,1,black,new T.TorusGeometry(2.42,1.03,8,32));
 for(let j=0;j<24;j++){
  const a=j*pi/12;
  detail(u+3.4*Math.cos(a),5.1+3.4*Math.sin(a),105,.45,.61,2.05,0x303542).rotation.z=a;
 }
 for(const [z,r,c] of [[105,3.35,silver],[106,2.9,red],[106.16,1.44,ink],[106.33,.81,yellow]])
  detail(u,5.1,z,r,z===105?1.95:.24,r,c,cyl).rotation.x=pi/2;
 for(let j=0;j<8;j++)detail(u+Math.cos(j*pi/4),5.1+Math.sin(j*pi/4),106.19,.25,.25,.23,cream,orb);
 post(u,104,13,steel);
 for(let a=0;a<6;a++)for(let b=0;b<4;b++)
  detail(u+s*(a+.5)*.81,10.3+b*.81,104+.4*Math.sin(a),.84,.82,.16,(a+b)%2?white:black);
}
for(let i=0;i<11;i++){
 const a=i*pi/10;
 for(const d of [-1,1]){
  const x=680.5+d*9;
  const z=29-14*Math.cos(a),y=12+14*Math.sin(a);
  detail(x,y,z,.77,1.3,4.5,i%2?orange:ink).rotation.x=a;
  detail(x,y,z,1,1,1,cream,orb);
  if(i%2===0)line(east,new V(x,y,z),new V(x,0,z),.42,ink);
 }
}
// The stadium has its own steelwork, cast lettering and track surface.
const gateLights=new T.InstancedMesh(new T.SphereGeometry(.31,10,6),new T.MeshBasicMaterial(),8);
const flares=new T.InstancedMesh(new T.ConeGeometry(.45,1,7),new T.MeshBasicMaterial(),56);
scene.add(gateLights,flares);
const rig=new T.Object3D(),lampTint=new T.Color();
for(const d of [-1,1]){
 for(let j=0;j<4;j++)gateLights.setMatrixAt((d+1)*2+j,new T.Matrix4().makeTranslation(677+d*6,1.1+j*1.38,107.18));
 for(const z of [106,73,45]){
  const x=677+d*(z===106?18:12);
  annexBlocks.push([x,z,.94,.94,16]);
  for(const a of [-1,1])for(const b of [-1,1])detail(x+a*.72,7.5,z+b*.72,.16,15,.16,silver);
  for(let i=0;i<9;i++){
   const h=i*1.66;
   detail(x,h,z,1.64,.15,1.64,steel);
   for(const a of [-1,1])line(east,new V(x+a*.72,h,z+.72),new V(x-a*.72,h+1.66,z+.72),.12,silver);
  }
  detail(x,15.2,z,5.96,2.7,.74,ink);
  for(let i=-2;i<=2;i++)for(let j=0;j<2;j++){
   const u=x+i*1.12,y=14.62+j*1.13;
   detail(u,y,z+.48,.99,.99,.34,steel);
   detail(u,y,z+.68,.84,.84,.11,cream);
   detail(u,y,z+.75,.6,.6,.11,white);
  }
 }
 // Tubular handrails, braces, diagonal hazard panels and an overhead gantry.
 for(let i=0;i<10;i++){
  const z=50+i*3.6,x=677+d*18.6;
  detail(x,2.47,z,.155,1.68,.16,silver);
  for(const y of [2.4,3.21])detail(x,y,z+1.8,.11,.13,3.7,silver);
  detail(x-d*.13,1.18,z+1.8,.15,1.17,3.52,i%2?0x19375f:0xdc3720);
  for(let j=0;j<3;j++)detail(x-d*.225,1.18,z+.8+j,.08,1.16,.41,cream).rotation.x=.54;
 }
 for(let k=0;k<8;k++){
  const x=677+d*(1.9+k*.81);
  detail(x,9.25,106,.17,1.45,.19,silver).rotation.z=k%2?.62:-.62;
 }
 for(let i=0;i<3;i++){
  const w=4.75-i*.87,x=677+d*(2.5+w/2);
  detail(x,11.86-i*.7,106,w,.53,.78,ink).rotation.z=d*.18;
  detail(x,11.86-i*.7,106.45,w,.28,.18,i===0?cream:orange).rotation.z=d*.18;
 }
 for(let i=0;i<8;i++){
  const x=677+d*4.68,z=92+i*3.66;
  detail(x,.31,z,.5,.61,3.62,i%2?0xd33724:white);
  detail(x,.66,z,.52,.11,3.64,ink);
  detail(x,.75,z,.26,.12,2.9,yellow);
 }
}
detail(677,9.96,106,16,.21,.6,ink);
const badgeShape=new T.Shape();
badgeShape.moveTo(-2.87,1.82);badgeShape.lineTo(2.87,1.82);badgeShape.lineTo(2.42,-.57);badgeShape.lineTo(0,-1.94);badgeShape.lineTo(-2.42,-.57);badgeShape.closePath();
const badgeGeo=new T.ExtrudeGeometry(badgeShape,{depth:.53,bevelSegments:2,bevelThickness:.11,bevelSize:.12});
detail(677,10.91,106,1,1,1,orange,badgeGeo);
detail(677,10.91,106.18,.92,.9,1,ink,badgeGeo);
for(const d of [-1,1]){
 const u=677+d*1.06;
 for(let j=0;j<4;j++){
  const up=(j%2===0)===(d<0);
  line(east,new V(u-1+j*.5,up?10.86:12.06,107),new V(u-.5+j*.5,up?12.06:10.86,107),.29,d<0?white:yellow);
 }
}
for(const x of [677,714]){
 const z=x===677?106:100;
 for(const d of [-1,1])for(let i=0;i<6;i++)detail(x+d*(.5+i*.86),6.24,z,.48,.12,1.19,cream);
}
function atmosphere(t:number,p:T.Vector3){
 const near=Math.abs(p.x-677)<140&&Math.abs(p.z-70)<154;
 flares.visible=gateLights.visible=near;
 if(!near)return;
 for(let i=0;i<8;i++){
  gateLights.setColorAt(i,lampTint.setHex(i%4<2?0x41ffad:0x651419));
 }
 gateLights.instanceColor!.needsUpdate=true;
 for(let j=0;j<56;j++){
  const a=(j%28)*pi/14,k=.73+.28*Math.sin(t*9+j*53)+.22*Math.cos(t*14+j);
  rig.position.set(677+(4.2+k*.53)*Math.cos(a),7+(4.2+k*.53)*Math.sin(a),j<28?69:74);
  rig.rotation.set(.18*Math.sin(t*7+a),0,a-pi/2);
  rig.scale.set(.8,1.82*k,.76);rig.updateMatrix();
  flares.setMatrixAt(j,rig.matrix);flares.setColorAt(j,lampTint.setHex(j%3?0xff7922:0xffdc46));
 }
 flares.instanceMatrix.needsUpdate=flares.instanceColor!.needsUpdate=true;
}

// Station platforms, roof stripes, brass railings and queue lights.
for(const [x,z,title,c] of [[626,334,"BLITZBAHN",red],[761,336,"WILDWASSER",blue]] as const){
 tile(x+4,z,13,22,0xc0ad8e,.105);
 for(let i=-8;i<=8;i++)tile(x+4,z+i,12.8,.075,0x765540,.12);
 for(const a of [-1,1])for(const b of [-1,1]){
  const u=x+2+a*5,v=z+b*8;
  detail(u,2.7,v,.52,5.4,.52,ink);
  detail(u,.5,v,.9,1,.9,c);
  detail(u,4.6,v,1.2,.48,1.2,yellow);
 }
 for(let i=0;i<12;i++)
  detail(x-3.5+i,5.5,z,1.01,.44,18.3,i%2?cream:c);
 detail(x+2,5.14,z+9,13,1.84,.49,ink);
 sign(east,title,x+2,5.17,z+9.26,10,1.7);
 for(let j=-6;j<=6;j+=2){
  post(x-2.6,z+j,1.3,ink);
  detail(x-2.6,1.37,z+j,.49,.5,.49,yellow,orb);
 }
 detail(x-2.6,1.1,z,.16,.17,12,orange);
 tile(x+2.2,z,.35,17,yellow,.13);
}
for(let i=0;i<48;i++){
 const a=i*pi/24;
 part(wheel,19*Math.cos(a),19*Math.sin(a),.31,.53,.53,.53,i%2?yellow:red,orb);
}
for(const s of [-1,1])part(wheel,0,0,s*.48,5,5,.9,blue,orb);
for(let j=0;j<5;j++){
 const x=710+j*8;
 detail(x,4.7,293,.21,9.4,.21,ink);
 detail(x,8,319,.14,.17,52,silver);
 for(let i=0;i<8;i++)detail(x,7.82,296+i*6,.59,.78,.59,colors[(i+j)%7],orb);
}
for(let j=0;j<10;j++){
 const x=921+j*25;
 for(const s of [-1,1]){
  detail(x,.17,235+s*14,.45,.37,.45,0x20ddff,orb);
  tile(x,235+s*13.4,24.9,.26,white,.09);
 }
}
for(let i=0;i<14;i++){
 const a=i*pi/7;
 detail(918+Math.sin(a)*6.45,22,286+Math.cos(a)*6.45,.31,6,.31,ink);
}
detail(918,27,286,.42,5,.42,steel);
detail(918,29,286,.76,.76,.76,red,orb);
for(const x of [944,1040]){
 for(const a of [-1,1])for(const b of [-1,1])post(x+a*1.35,22+b*1.35,26,yellow);
 for(let i=0;i<9;i++){
  detail(x,i*3+1.5,22,.24,4,.24,orange).rotation.z=i%2?.73:-.73;
  detail(x,i*3+3,22,3,.18,3,yellow);
 }
 detail(x+6,26,22,32,1.8,1.9,yellow);
 for(let j=0;j<15;j++)detail(x-8+j*2,26,23,.21,2.2,.16,ink).rotation.z=j%2?.8:-.8;
 detail(x-8,25,22,4,3,3,steel);detail(x+3,24,22,3,2.5,3,glass);
 detail(x+18,18,22,.13,15,.13,ink);detail(x+18,10,22,1.31,1.45,.76,orange);
}
for(let i=0;i<16;i++){
 const x=929+10*i;if(Math.abs(x-968)<10)continue;
 detail(x,.84,100,6,1.68,.64,i%2?orange:white);
 for(const s of [-1,1])detail(x+s*2,1.82,100,.46,.54,.46,yellow,orb);
}
for(let i=0;i<6;i++){
 const x=932+i*37;
 for(const a of [-1,1]){
  const u=x+a*9;
  detail(u,1.23,694,.17,2.46,.17,wood);
  detail(u,2.46,694,.57,.67,.57,yellow,orb);
  line(east,new V(u,2.37,694),new V(x,2,694),.045,ink);
  for(let j=1;j<5;j++)detail(x+a*j*1.73,1.97+j*.063,694,.29,.45,.29,colors[(i+j)%7],orb);
 }
 detail(x,3.2,719,7,.35,3.4,colors[i]);
 detail(x+2,1.35,720.57,1.43,2.5,.26,cream);
 detail(x+2,1.8,720.76,.81,.76,.17,glass);
 detail(x,2.94,722.8,7.1,.15,4.7,colors[i]).rotation.x=.1;
 for(const s of [-1,1])post(x+s*3.47,725,2.75,white);
 detail(x,1,728,4,.18,2,wood);
 for(const s of [-1,1])detail(x,.57,728+s*1.54,4,.26,.56,wood);
 for(const s of [-1,1])detail(x+s*1.25,.48,728,.25,.96,2,ink);
}
for(let i=0;i<5;i++){
 const x=611+i*13;
 detail(x,1.55,738,1,1,1,colors[i],new T.TorusGeometry(1.38,.21,6,24));
 post(x-1.6,738,2,wood);post(x+1.6,738,2,wood);
}
for(let j=0;j<9;j++){
 const x=655+j*8;
 detail(x,1.42,766,7.8,.24,.29,wood);
 detail(x,.64,766,7.8,.24,.29,wood);
 post(x-4,766,1.81,wood);
}
for(let j=0;j<86;j++){
 const angle=j*2.4,x=674+45*Math.cos(angle),z=481+31*Math.sin(angle);
 detail(x,.38,z,.14,.74,.14,mint);
 detail(x,.81,z,.79,.64,.78,colors[j%7],orb);
}
for(const [x,z] of [[570,264],[795,682],[1121,825-36],[571,63],[805,301],[574,300],[1173,310],[574,753],[804,742],[905,718],[1154,746],[745,480],[604,492],[1135,474],[916,501],[1124,42]]){
 for(let i=0;i<24;i++){
  const a=2.4*i,r=5+Math.sqrt(i)*6,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r;
  if(!clearForTrees(u,v))continue;
  grove(u,v,i);
  detail(u,.048,v,5,.03,4,0x41784b,cyl);
 }
}
for(const z of [-70,170,395,620,845])for(let x=564;x<1200;x+=56){
 if(access.some(([a,,end])=>end===z&&Math.abs(a-x)<19)||Math.abs(x-860)<17)continue;
 post(x,z+11,6.1,ink);
 detail(x,6,z+9, .25,.23,4,ink);
 detail(x,5.85,z+7.5,.92,.28,2.1,cream);
 detail(x,.55,z+11,.74,1.1,.74,silver);
}

// Ground contact for buildings and props, in one instanced pass.
const pads=new T.InstancedMesh(new T.PlaneGeometry(1,1),shadow,Math.max(512,annexBlocks.length+256));
const pad=new T.Object3D();pad.rotation.x=-pi/2;
let padCount=0;
function contactPatch(x:number,z:number,w:number,d:number){
 pad.position.set(x,.097,z);pad.scale.set(w,d,1);pad.updateMatrix();
 pads.setMatrixAt(padCount++,pad.matrix);
}
for(const [x,z,w,d] of annexBlocks)if(x>480)contactPatch(x,z,w*3.35,d*3.45);
for(let i=0;i<6;i++){
 contactPatch(932+i*37,685,18,10);
 contactPatch(932+i*37,727,9,6);
}
for(const [x,z] of [[709,253],[626,334],[761,336],[918,286],[1010,235],[944,22],[1040,22]])contactPatch(x,z,24,15);
pads.count=padCount;scene.add(pads);

// Merge opaque scenery per neighbourhood, so only nearby geometry is submitted.
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
// Grandstands and a chequered canopy behind the launch chute.
const crowdHead=new T.IcosahedronGeometry(.5,0);
for(const s of [-1,1]){
 const x=s<0?615:778;
 for(let j=0;j<=5;j++){
  const z=j*17-6;
  post(x+s*9,z,17,ink);
  line(east,new V(x+s*9,13,z),new V(x-s*4,15,z),.4,steel);
  detail(x+s*3,15.4,z,17,.4,17,j%2?blue:ink).rotation.z=s*.07;
  detail(x-s*5,14.8,z,.45,1.3,17,j%2?orange:white);
 }
 for(let row=0;row<5;row++)for(let j=0;j<20;j++){
  const u=x+s*row*2,z=j*4.5-6,y=row*2+2.3;
  detail(u,y+.92,z,.68,.73,.68,j%2?0xc27b48:0xffc389,crowdHead);
  detail(u,y+1.23,z,.78,.26,.78,colors[(j+3)%7],crowdHead);
  for(const a of [-1,1])line(east,new V(u,y+.31,z+a*.28),new V(u-.25*s,y+.65+.7*(j%2),z+a*.64),.19,cream);
 }
 const u=677+s*16;
 for(let k=0;k<3;k++){
  const z=88+k*5.7;
  annexBlocks.push([u,z,1.9,1.9,6]);
  for(let j=0;j<3;j++){
   detail(u,1.1+j*1.94,z,3.8,1.92,3.8,ink,cyl);
   detail(u,1.35+j*1.94,z,3.86,.25,3.86,j%2?white:orange,cyl);
  }
  detail(u,8.2,z,.2,6,.2,steel);
  detail(u+s*1.47,10.3,z,3,1.75,.12,k%2?orange:blue);
 }
}
for(const s of [-1,1]){
 const x=677+s*6;
 detail(x,3.15,106.51,1.07,6.31,.74,ink);
 detail(x,6.22,106.51,1.32,.19,1,orange);
 annexBlocks.push([x,106.51,.54,.42,6.3]);
 for(let j=0;j<4;j++)detail(x,1.1+j*1.38,106.98,.84,.84,.41,black,orb);
 for(let j=0;j<6;j++)for(let k=0;k<3;k++)
  detail(677+s*(8.4+j*.65),7.88-k*.65,106,.65,.65,.23,(j+k)%2?white:ink);
}
// Carnival lights, scalloped awnings and a dual rim on the wheel.
for(let i=0;i<12;i++){
 const a=i*pi/6,b=a+pi/6,seat=seats[i];
 for(const d of [-1,1]){
  line(wheel,new V(17*Math.cos(a),17*Math.sin(a),d*.68),new V(17*Math.cos(b),17*Math.sin(b),d*.68),.34,yellow);
  line(wheel,new V(5*Math.cos(a),5*Math.sin(a),0),new V(17*Math.cos(b),17*Math.sin(b),d*.68),.18,pink);
  for(const x of [-1.76,1.76])part(seat,x,.78,d*1.24,.15,3.4,.15,cream);
  part(seat,0,.26,d*1.32,3.6,.15,.13,white);
  part(seat,0,-.8,d*1.51,3.97,.27,.12,cream);
 }
 part(seat,0,2.56,0,4.35,.67,3.29,colors[i%7],orb);
 batch(seat);
}
for(const x of [646,667,694,745]){
 const z= x===745?357:340;
 for(const d of [-1,1]){
  const u=x+d*4.6;
  post(u,z,5,ink);
  detail(u,5,z,.71,.88,.71,cream,orb);
 }
 for(let j=-5;j<=5;j++){
  const y=4.26+j*j*.032,u=x+j*.86;
  detail(u,y,z,.89,.06,.06,ink);
  detail(u,y-.19,z,.32,.5,.32,colors[(j+5)%7],orb);
 }
}
for(const [x,z,c] of [[603,318,pink],[699,231,orange],[735,232,mint],[771,352,red]]){
 detail(x,1,z,4,1.87,2.75,c);
 detail(x,1.98,z,4.54,.18,3.2,cream);
 for(const d of [-1,1])post(x+d*1.79,z,4.2,wood);
 for(let i=0;i<9;i++){
  const u=x-2+i*.5;
  detail(u,4.12,z,.52,.33,4.2,i%2?white:c);
  detail(u,3.86,z+2,.54,.59,.22,i%2?white:c,orb);
  detail(u,2.24,z+.5,.4,.49,.42,colors[i%7],orb);
 }
}
for(const x of [613,636,753,770]){
 for(let i=0;i<5;i++){
  const u=x+.46*(i-2),y=3.76+.8*Math.cos(i*3),z=341+Math.sin(i);
  line(east,new V(x,.3,341),new V(u,y,z),.028,white);
  detail(u,y,z,.92,1.24,.94,colors[i],orb);
 }
}
// Training meadow. The centre lane stays clear for the retrieving dog.
tile(639,743,74,45,0x70b442,.048);
for(let i=0;i<7;i++)tile(639,724+i*6,72,3,0x77ba4c,.055);
for(const s of [-1,1]){
 for(let i=0;i<10;i++){
  const x=640+s*35,z=723+i*4.5;
  post(x,z,1.4,wood);
  for(const y of [.48,1.07])detail(x,y,z,.16,.17,4.52,cream);
  if(i%2===0)grove(x+s*3,z,i);
 }
 for(let i=0;i<6;i++){
  const x=640+s*(6+i*5);
  post(x,765,1.7,wood);
  for(const y of [.45,1.12])detail(x+s*2.5,y,765,5,.22,.21,cream);
 }
 const x=640+s*12;
 detail(x,1.03,748,3.55,2.06,3.52,0xe29d4f);
 detail(x,1.02,749.79,1.57,2.05,.08,ink);
 for(const d of [-1,1])detail(x+d*.99,2.41,748,2.54,.27,4.26,red).rotation.z=-d*.48;
 detail(x,2.21,749.89,1.13,.18,.12,cream);
 for(const d of [-1,1])detail(x+d*.48,2.21,749.91,.37,.45,.18,cream,orb);
 detail(x-2,.21,751,1,.41,1,blue,cyl);
 detail(x-2,.43,751,.92,.05,.92,0x7deaff,cyl);
}
for(let j=0;j<10;j++){
 const z=739+j*.82;
 detail(646,.92,z,1,1,1,j%2?yellow:blue,new T.TorusGeometry(.92,.13,7,18));
}
for(const d of [-1,1]){
 detail(634,.92,744+d*1.72,2.8,.18,3.91,d>0?blue:yellow).rotation.x=.47*d;
 for(let i=0;i<7;i++)detail(634,1.84-i*.24,744+d*(.16+i*.47),2.82,.095,.15,cream);
}
for(let i=0;i<7;i++){
 const x=639+1.4*Math.sin(i),z=759-i*1.16;
 detail(x,.074,z,.66,.022,.49,0xf6e9a1,orb);
 for(let j=-1;j<2;j++)detail(x+j*.27,.074,z-.35+.09*j*j,.22,.026,.26,0xf6e9a1,orb);
}

// Alpine base, log chalet and trail markers
for(const s of [-1,1]){
 detail(970+s*6.2,9.1,463,14,.62,18,0x743c26).rotation.z=-s*.32;
 detail(970+s*6.2,9.6,463,14,.49,18,white).rotation.z=-s*.32;
 for(let i=0;i<5;i++){
  const x=970+s*(2.5+i*2);
  detail(x,8.2,470.66,1.88,4.78-i*1.25,.25,wood);
  detail(x,7.23,471,.17,2.4,.15,cream);
 }
 detail(970+s*7,4.2,472,6.6,.33,3.8,wood);
 for(let i=-4;i<=4;i++)detail(970+s*7+i*.77,4.92,473.7,.15,1.33,.16,wood);
 detail(970+s*7,5.62,473.7,6.86,.18,.22,wood);
}
detail(977,10,461,1.35,5,1.15,0x75392d);
detail(977,12.58,461,1.67,.33,1.52,white);
for(let i=0;i<5;i++){
 const x=994+i*1.2;
 for(const d of [-1,1])detail(x+.19*d,1.47,572,.29,3.1,.15,colors[i]).rotation.z=d*.18;
}
for(const y of [.6,1.86])detail(996.5,y,571.81,7,.21,.27,wood);
for(const x of [994,1050]){
 for(let i=0;i<5;i++){
  const z=579+i*3;
  detail(x,.58,z,.17,1.14,.2,red);
  detail(x,.91,z,.23,.18,2.95,i%2?white:red);
 }
}
for(const z of [450,570]){
 const y=snowHeight(1016,z);
 detail(1013,y+7.86,z,11,1.18,7,red);
 detail(1013,y+8.54,z,11.38,.29,7.34,white);
 for(let i=-3;i<=3;i++)detail(1013+i*1.32,y+7.7,z+3.55,.61,.26,.13,cream);
}
for(let i=0;i<9;i++){
 const x=994+(i%3)*1.24,z=555+Math.floor(i/3)*1.1;
 detail(x,.61,z,1.8,1.15,1.82,white,orb);
}
for(const [y,w] of [[1.52,1.77],[2.65,1.22],[3.57,.96]])detail(995,y,556,w,w,w,white,orb);
detail(995,4.08,556,1.28,.14,1.28,ink,cyl);detail(995,4.41,556,.86,.63,.86,ink,cyl);
detail(995,3.02,556,1.13,.23,1.13,red,cyl);detail(995,3.51,556.57,.21,.41,.21,orange,cone).rotation.x=pi/2;
for(const d of [-1,1]){
 detail(995+d*.18,3.72,556.42,.13,.13,.13,ink,orb);
 line(east,new V(995+d*.44,2.6,556),new V(995+d*1.5,3.31,556),.14,wood);
}
// Camp with canvas ridges, guylines, timber furniture and a fire ring
function canvasTent(g:T.Group,x:number,z:number,c:number){
 const b=(dx:number,y:number,dz:number,w:number,h:number,l:number,col:number)=>part(g,x+dx,y,z+dz,w,h,l,col);
 b(0,.1,0,6.5,.18,6.3,ink);
 for(const d of [-1,1]){
  b(d*1.61,1.65,0,4.59,.18,6.75,c).rotation.z=-d*.78;
  b(d*1.63,1.63,3.27,4.57,.22,.21,cream).rotation.z=-d*.78;
  for(const a of [-1,1]){
   line(g,new V(x,3.29,z+a*2.9),new V(x+d*4.3,.15,z+a*3.59),.046,cream);
   b(d*4.3,.17,a*3.59,.13,.43,.13,orange);
  }
  b(d*.84,.28,.8,1.43,.31,3.84,d===1?orange:blue);
  b(d*.84,.51,-.61,1.29,.21,.79,cream);
 }
 for(let i=0;i<13;i++)b(0,.2+i*.24,-3,6.1-i*.48,.26,.12,c);
 for(const d of [-1,1]){
  for(let j=0;j<4;j++)b(d*1.63,1.69,j*1.78-2.67,4.61,.215,.07,cream).rotation.z=-d*.78;
  for(let j=0;j<8;j++)b(d*.84,.446,1.02+j*.225,1.4,.039,.037,cream);
  b(d*2.39,.61,3.16,1.13,.72,.24,c).rotation.z=-d*.44;
 }
 b(0,3.25,0,.18,.18,6.89,cream);
 b(0,2.53,2.8,.22,.44,.22,steel);b(0,2.18,2.8,.43,.47,.43,yellow);
}
for(let i=0;i<6;i++){
 const x=932+i*37;
 canvasTent(east,x,683,colors[i]);
 annexBlocks.push([x,683,3.1,3.1,3.4]);
 for(const d of [-1,1]){
  detail(x+d*3.24,2.12,720.51,.19,1.63,.19,steel);
  detail(x+d*1.68,1.09,720.53,2.89,.25,.13,colors[i]);
  detail(x+d*1.76,.46,720.72,.47,.47,.12,steel,orb);
  detail(x+d*3.11,.82,720.54,.21,.35,.12,red);
 }
 detail(x-1.11,2,720.58,.11,1,.08,white);
 detail(x,3.41,718.7,1.68,.37,1.55,steel);
 for(let j=0;j<12;j++)detail(x-3.23+j*.59,2.62,725.02,.58,.48,.12,j%2?cream:colors[i]);
}
for(let i=0;i<22;i++){
 const x=911+i*10;
 for(const z of [665,813])if(Math.abs(x-995)>13)grove(x,z+3*Math.sin(i),i);
}
for(const x of [945,986,1023,1063,1119])for(const z of [693,736,777])grove(x,z,Math.floor(x)%8);
const campX=1012,campZ=754;
export const pitchTent=group(1004,750),flames=group(campX,campZ),stick=group(campX,campZ,scene,.94);
canvasTent(pitchTent,0,0,0x008e87);batch(pitchTent);pitchTent.visible=false;
tile(1004,750,7.6,7.2,0xa1895c,.072);
for(const d of [-1,1])for(const k of [-1,1])detail(1004+d*3.7,.2,750+k*3.48,.21,.43,.21,cream);
for(let j=0;j<17;j++){
 const a=j*2*pi/17;
 detail(campX+Math.cos(a)*1.21,.23,campZ+Math.sin(a)*1.21,.6,.51,.51,j%2?0x656772:0x95897b,orb);
}
for(let i=0;i<6;i++){
 const a=i*pi/3;
 detail(campX,.29+i*.042,campZ,.24,.25,2.07,0x643a24).rotation.y=a;
 part(flames,.41*Math.cos(a),.92,.41*Math.sin(a),.57,1.45,.56,i%2?orange:yellow,cone);
}
for(const m of flames.children){
 const mesh=m as T.Mesh;
 mesh.material=new T.MeshBasicMaterial({color:(mesh.material as T.MeshStandardMaterial).color});
}
part(stick,0,0,1.64,.077,.077,3.2,wood);
export const snack=part(stick,0,0,.13,.74,.27,.25,0xe47549,orb);
stick.visible=flames.visible=false;
for(const s of [-1,1]){
 const x=campX+3.55*s;
 detail(x,.52,campZ,1.04,.2,4.1,wood);detail(x+s*.5,1.04,campZ,.14,.67,4.11,wood);
 for(const a of [-1,1])detail(x,.26,campZ+a*1.55,.72,.52,.52,ink);
}
for(let j=0;j<=2;j++){
 const x=999+11*j;
 post(x,743,5,wood);
 for(let i=0;i<11&&j<2;i++){
  const y=4.8-.86*Math.sin(pi*i/11);
  detail(x+i,y,743,1.02,.04,.05,ink);
  detail(x+i,y-.19,743,.23,.36,.23,i%2?cream:yellow,orb);
 }
}
// Construction yard and four visible building stages
export const stages=[group(980,50),group(980,50),group(980,50),group(980,50)];
const [soil,base,frame,roof]=stages;
part(soil,0,.11,0,25,.16,14,0x6a462d);
for(let i=0;i<20;i++)part(soil,i*1.24-11.7,.34,-6.8,1.5,.92,1.74,0x975e30,orb);
part(base,0,.32,0,24,.37,13,0xadb3ba);
for(const d of [-1,1]){
 for(let i=0;i<5;i++){
  part(frame,i*5.7-11.4,3.66,d*6,.43,6.4,.52,ink);
  part(frame,i*5.7-11.4,1.04,d*6,.54,1,.54,yellow);
 }
 part(frame,0,6.56,d*6,23.42,.49,.59,orange);
 part(roof,0,6.96,d*3.28,25,.42,7.2,blue).rotation.x=d*.17;
 part(roof,d*11.5,3.44,0,.31,6.3,12,steel);
}
part(roof,0,3.45,-6,23,6,.24,white);
for(let i=-1;i<=1;i++)part(roof,i*6,3.86,-5.84,4.5,2.55,.19,glass);
// Finish each bay as the roof comes down.
for(let i=0;i<4;i++){
 const x=-8.55+i*5.7;
 part(roof,x,3.44,5.84,5.4,5.9,.25,0x307199);
 for(let j=0;j<12;j++)part(roof,x,.73+j*.45,6.01,5.18,.065,.09,0x1d526c);
 for(let j=-1;j<=1;j++){
  part(roof,x+j*1.58,4.59,6.1,1.39,.82,.16,silver);
  part(roof,x+j*1.58,4.59,6.2,1.23,.66,.08,glass);
 }
 part(roof,x,5.91,6.21,1.96,.14,.44,cream);
 part(roof,x,1.34,6.11,.7,.14,.15,ink);
 for(let j=0;j<8;j++)part(soil,x-1.6+j*.46,.21,0,.24,.055,12,0x573922);
}
for(const side of [-1,1]){
 for(let j=0;j<12;j++){
  part(roof,side*11.72,3.45,j-5.5,.18,6,.12,ink);
  part(roof,side*11.87,4.91,j-5.5,.13,1.56,.86,glass);
 }
 part(roof,side*11.76,1.18,0,.18,.65,12,orange);
 for(let i=0;i<4;i++){
  const x=side*(1.4+i*2.9);
  part(roof,x,7.53,3.3,2.69,.13,4.87,0x173554).rotation.x=.17;
  for(let j=-1;j<=1;j++)part(roof,x,7.62-j*.27,3.3+j*1.56,2.66,.08,.063,silver);
 }
}
part(roof,0,7.65,0,25.3,.24,.5,ink);
sign(roof,"BAUTEAM",0,6.65,6.82,11,1.16);
for(const g of stages){batch(g);g.visible=false}
for(let i=0;i<4;i++){
 const x=938+i*20;
 tile(x,82,9,10,0x535f68,.072);
 for(const s of [-1,1])tile(x+s*4,82,.24,10,yellow,.093);
 for(let k=0;k<4;k++)tile(x-3+k*2,87,1.99,.53,k%2?yellow:ink,.1);
}
for(let i=0;i<7;i++){
 const x=931+i*14;
 detail(x,1,39,2,1.9,2,orange,cone);
 detail(x,1.05,39,1.1,.35,1.1,white,cyl);
 detail(x,.14,39,1.98,.25,1.98,ink);
}
for(let j=0;j<4;j++)for(let i=0;i<6;i++){
 const x=1022+(i%3)*2.22,z=64+Math.floor(i/3)*3;
 detail(x,.41+j*.72,z,2.14,.67,2.9,0xc85832);
 for(const a of [-1,1])detail(x+a*.7,.41+j*.72,z,.12,.7,2.95,cream);
}
for(let i=0;i<6;i++)for(let j=0;j<=i;j++){
 const x=950+j*1.21-i*.61,y=6.01-i*1.08;
 detail(x,y,52,1.22,7,1.22,steel,cyl).rotation.x=pi/2;
 detail(x,y,55.55,.89,.06,.89,ink,cyl).rotation.x=pi/2;
}
for(let i=0;i<8;i++){
 const z=15+i*11;
 for(const x of [918,1091]){
  post(x,z,2.7,ink);
  detail(x,1.3,z,.21,2.3,10.93,i%2?blue:0x23568a);
  detail(x,2.49,z,.33,.15,11,cream);
 }
}
annexBlocks.push([950,52,3.8,3.5,6.6],[1024,65,3.5,3,3.3],[918,54,.15,44,2.6],[1091,54,.15,44,2.6]);

// Site cabins, formwork, rebar, drum mixer and safety crew.
for(let level=0;level<2;level++){
 const y=level*3.8;
 detail(979,y+1.98,30,22,3.7,6,level?0x147493:0x175080);
 for(let j=0;j<44;j++)detail(968.25+j*.5,y+2,33,.08,3.45,.09,0x29679a);
 for(const d of [-1,1]){
  detail(979,y+2+d*1.78,30,22.3,.18,6.3,cream);
  detail(979+d*10.91,y+2,33,.23,3.63,.18,yellow);
 }
 for(const u of [971,975,983,987]){
  detail(u,y+2.18,33.13,3,1.92,.17,white);
  detail(u,y+2.18,33.27,2.7,1.64,.18,glass);
  detail(u,y+2.18,33.4,.09,1.7,.1,white);
  detail(u,y+2.8,33.39,2.6,.18,.04,silver);
 }
 detail(979,y+1.53,33.2,1.71,2.92,.26,yellow);
 detail(979,y+2.08,33.41,1.38,1.2,.16,glass);
 detail(979.58,y+1.31,33.48,.29,.12,.19,ink);
}
annexBlocks.push([979,30,11.2,3.5,7.9],[992.5,30,1.8,3.5,6]);
sign(east,"BAULEITUNG",979,8.35,33.1,12,1.65);
for(let i=0;i<11;i++){
 detail(992.5,.36*i+.25,32.5-i*.5,2.8,.32,.54,steel);
 detail(993.85,.36*i+.79,32.5-i*.5,.1,1.19,.1,yellow);
}
line(east,new V(993.85,1.38,32.6),new V(993.85,5,27.5),.13,yellow);
for(const [x,z] of [[961,58],[1003,52]]){
 annexBlocks.push([x,z,2.2,7.2,9]);
 for(let j=0;j<4;j++){
  const v=z-6+j*4;
  for(const d of [-1,1]){
   const u=x+d*1.85;
   detail(u,4.55,v,.17,9.1,.17,silver);
   if(j<3)for(let k=0;k<3;k++){
    line(east,new V(u,k*2.6+.1,v),new V(u,k*2.6+2.63,v+4),.12,steel);
    line(east,new V(u,k*2.6+2.63,v),new V(u,k*2.6+.1,v+4),.12,steel);
   }
  }
 }
 for(let k=1;k<=3;k++){
  detail(x,k*2.6,z,4.15,.22,12.6,wood);
  detail(x,k*2.6+.21,z+6.26,4.22,.28,.18,yellow);
  for(const d of [-1,1])detail(x+d*1.85,k*2.6+1.14,z,.14,.12,12,orange);
 }
 crew(x,5.32,z+4,orange,true);
 crew(x-.6,7.92,z-2,yellow,true);
}
for(const [x,z] of [[952,70],[1007,72],[945,44]]){
 annexBlocks.push([x,z,2.5,1.8,2]);
 for(let k=0;k<4;k++){
  detail(x,k*.54+.2,z,4.6,.27,2.7,wood);
  for(let a=0;a<6;a++)detail(x+a*.74-1.86,k*.54+.48,z,.7,.27,2.64,k%2?0xb04522:0xd06839);
 }
 for(const d of [-1,1])detail(x+d*1.43,1.13,z,.16,2.27,2.81,cream);
}
for(const [x,z] of [[957,65],[1005,62]]){
 detail(x,.91,z,2.1,.24,1.5,steel);
 for(const d of [-1,1]){
  detail(x+d*.88,.56,z,.36,1.06,1.06,black,orb);
  detail(x+d*.89,1.44,z,.18,1.44,.2,ink);
 }
 detail(x,2,z,1.88,2.2,1.88,orange,cyl).rotation.x=1;
 detail(x,2.62,z+.97,1.72,.24,1.72,ink,cyl).rotation.x=1;
 detail(x,2.74,z+1.13,1.29,.08,1.29,black,cyl).rotation.x=1;
 crew(x+1.94,.1,z,orange,true);
 annexBlocks.push([x+.6,z,1.88,1.5,2.8]);
}
for(const u of [945,991]){
 for(let j=0;j<8;j++){
  const z=71+j*2;
  for(const d of [-1,1])for(let n=0;n<3;n++)tile(u+d*1.31,z+n*.3,.79,.19,0x9e7148,.084).rotation.y=d*.45;
 }
}
for(const [x,z,w,d] of [[979,30,36,13],[961,58,9,24],[1003,52,9,24],[950,52,15,12],[957,65,6,5],[1005,62,7,5],[952,70,8,7],[1007,72,8,7],[945,44,8,7]])contactPatch(x,z,w,d);
// Fixed pieces share the park's spatial batches. Animated details are culled by area.
const gold=0xffbb39, plum=0x5c297c, lagoon=0x147f86, ivory=0xffedcc;
const lowBall=new T.IcosahedronGeometry(.5,0);
const spikeGeo=new T.OctahedronGeometry(.5);
function sparkleStar(x:number,y:number,z:number,r:number,c:number){
 const shape=new T.Shape();
 for(let i=0;i<10;i++){
  const a=i*pi/5,k=i%2?.46:1;
  if(i)shape.lineTo(Math.sin(a)*k,Math.cos(a)*k);else shape.moveTo(0,1);
 }
 shape.closePath();
 detail(x,y,z,r,r,r,c,new T.ExtrudeGeometry(shape,{depth:.15,bevelSegments:1,bevelThickness:.05,bevelSize:.04}));
}
function bulbRow(x:number,y:number,z:number,n:number,space:number,c:number){
 for(let i=0;i<n;i++)detail(x+(i-(n-1)/2)*space,y,z,.22,.22,.19,i%2?ivory:c,lowBall);
}
function planter(x:number,z:number,c:number){
 if(onStreet(x,z,2))return;
 contactPatch(x,z,5,4);
 detail(x,.32,z,3.3,.54,1.77,wood);
 detail(x,.62,z,3.47,.15,1.87,ivory);
 for(let i=0;i<7;i++){
  const u=x+i*.42-1.25;
  detail(u,.89,z,.81,.97,.94,i%2?0x327856:0x5f9542,lowBall);
  detail(u,1.29+.17*Math.sin(i),z+.21,.46,.49,.5,i%2?gold:c,lowBall);
 }
 annexBlocks.push([x,z,1.66,.84,1.12]);
}
function pennants(a:number,b:number,z:number,h:number,c:number){
 for(let i=0;i<14;i++){
  const node=(j:number)=>new V(a+(b-a)*j/14,h-1.26*Math.sin(j*pi/14),z);
  line(east,node(i),node(i+1),.044,ink);
  const p=node(i+.5);
  detail(p.x,p.y-.29,z,.64,.7,.095,i%3===0?ivory:i%3===1?c:gold,cone).rotation.x=pi;
 }
}
// Carnival promenade. Twin ticket towers stay outside the entrance lane.
for(const s of [-1,1]){
 const x=685+s*11.7,z=350;
 annexBlocks.push([x,z,2.52,2.26,13]);
 contactPatch(x,z,11,8);
 detail(x,2.41,z,4.9,4.78,4.45,plum);
 for(const d of [-1,1]){
  detail(x+d*2.15,3.19,z+2.25,.41,6.41,.4,gold);
  detail(x+d*2.15,1,z+2.25,.66,1.95,.68,pink);
 }
 detail(x,2.82,z+2.25,3.84,2.42,.19,glass);
 detail(x,1.65,z+2.45,4.15,.24,.99,ivory);
 detail(x,2.81,z+2.38,.13,2.38,.13,gold);
 for(let j=0;j<10;j++){
  const u=x-2.25+.5*j;
  detail(u,4.27,z+2.63,.51,.21,1.31,j%2?pink:ivory).rotation.x=.23;
  detail(u,3.96,z+3.26,.51,.39,.2,j%2?pink:ivory,orb);
  detail(u,.88,z+2.26,.47,1.26,.14,j%2?red:ivory);
 }
 sign(east,s<0?"TICKETS":"STERNENPARK",x,5.08,z+2.37,4.18,.88);
 detail(x,6.06,z,5.32,2.41,5.32,pink,cyl);
 for(const y of [5.66,7.19])detail(x,y,z,5.74,.34,5.74,gold,cyl);
 for(let j=0;j<12;j++){
  const a=j*pi/6;
  detail(x+2.66*Math.sin(a),6.44,z+2.66*Math.cos(a),.33,.81,.33,ivory,orb);
 }
 for(let j=0;j<4;j++)detail(x,7.24+j*.88,z,6.82-j*1.35,4.24-j*.85,6.82-j*1.35,j%2?plum:blue,cone);
 detail(x,11.12,z,.15,3.6,.15,gold);
 sparkleStar(x,12.58,z,.93,gold);
 planter(x+s*4.93,352,pink);
 pennants(x,x+s*16,350,7.24,pink);
 post(x+s*16,350,7.4,plum);
 for(let i=0;i<4;i++){
  const u=685+s*6.53,v=341-i*12;
  post(u,v,4.62,plum);
  detail(u,4.62,v,.81,1.03,.81,ivory,orb);
  detail(u,5.17,v,1.13,.56,1.13,gold,cone);
  detail(u,.5,v,.66,1,.66,plum,cyl);
 }
}
for(let j=-13;j<=13;j++){
 const u=685+j*.66,h=9+2.62*Math.cos(j*pi/26);
 detail(u,h,350,.71,1.15,.83,plum);
 detail(u,h+.6,350,.72,.16,.91,gold);
 detail(u,h,350.47,.38,.38,.22,j%2?ivory:gold,orb);
}
sparkleStar(685,11.63,350.8,2.37,gold);
sparkleStar(685,11.63,351.27,1.55,ivory);
for(const s of [-1,1]){
 sparkleStar(685+s*5.2,9.97,350.74,1.08,pink);
 for(let i=0;i<14;i++)tile(685+s*5.73,353-i*3,.5,2.9,i%2?gold:plum,.119);
}
for(const [x,z,c] of [[626,334,red],[761,336,blue]]){
 bulbRow(x+2,6.24,z+9.34,25,.5,gold);
 for(const s of [-1,1]){
  const u=x+2+s*5;
  line(east,new V(u,3,z+8),new V(u-s*1.65,5.18,z+8),.19,gold);
  detail(u,6.59,z+8,.24,2.68,.24,c);
  sparkleStar(u,7.49,z+8,.97,gold);
 }
}
for(const d of [-1,1]){
 for(let i=0;i<18;i++){
  const a=i*pi/9;
  part(wheel,4.65*Math.sin(a),4.65*Math.cos(a),d*.9,.61,.61,.34,ivory,lowBall);
 }
 part(wheel,0,0,d*.96,6.4,6.4,.74,plum,orb);
}
batch(wheel);
// Heavy plant yard: portal, suspended gantry, lit inspection booths and hydraulic service bays.
for(const s of [-1,1]){
 const x=968+s*6;
 annexBlocks.push([x,84,.58,.64,9]);
 detail(x,4.29,84,.91,8.52,1.03,steel);
 for(let j=0;j<9;j++)detail(x,j*.81+.53,84.53,.92,.72,.09,j%2?yellow:ink);
 line(east,new V(x,5.36,84),new V(x-s*2.2,7.83,84),.31,orange);
 detail(x,.62,84,1.34,1.19,1.44,orange);
 detail(x,8.77,84,1.18,.34,1.18,ink);
 detail(x,9.16,84,.64,.74,.64,orange,cyl);
 for(const u of [938,958,978,998]){
  const v=u+s*3.35;
  post(v,71.2,4.74,steel);
  detail(v,1,71.2,.39,1.93,.44,yellow);
  detail(v,4.81,71.2,.91,.39,.77,cream);
 }
}
detail(968,7.72,84,12.55,2.05,.86,ink);
sign(east,"BAUHOF",968,7.77,84.48,8.5,1.7);
for(let j=0;j<23;j++)detail(962.5+j*.5,6.54,84,.49,.35,.92,j%2?ink:yellow).rotation.z=.34;
for(let i=0;i<4;i++){
 const x=938+i*20;
 detail(x,4.5,71.2,6.97,1.32,.37,ink);
 sign(east,["01  BAGGER","02  LADEN","04  KRAN","03  KIPPER"][i],x,4.5,71.42,6.47,1.14);
 for(let j=0;j<11;j++)tile(x-3+j*.6,86.24,.33,.79,j%2?ink:yellow,.108).rotation.y=.39;
}
for(const x of [944,1040]){
 annexBlocks.push([x,22,1.57,1.58,27]);
 for(const s of [-1,1]){
  line(east,new V(x,32,22),new V(x+s*9+5,27,22),.1,steel);
  line(east,new V(x+s*1.31,26,22),new V(x,32,22),.27,yellow);
  for(let i=0;i<8;i++){
   const h=i*3;
   line(east,new V(x+s*1.32,h,23.36),new V(x-s*1.32,h+3,23.36),.15,yellow);
  }
 }
 for(let j=0;j<14;j++)detail(x-1,1+j*1.72,23.47,.78,.095,.15,steel);
 detail(x,32.2,22,.58,.57,.58,red,orb);
 detail(x+18,9.1,22,1,1,1,steel,new T.TorusGeometry(.61,.14,7,17,pi*1.6)).rotation.z=1.74;
}
for(const x of [936,1016]){
 annexBlocks.push([x,58,4.8,3,3.81]);
 contactPatch(x,58,14,10);
 detail(x,1.89,58,9.4,3.68,5.91,0x28455a);
 for(let j=0;j<19;j++)detail(x-4.5+j*.5,1.92,61,.19,3.44,.17,0x3e6681);
 for(const d of [-1,1]){
  detail(x+2.32*d,1.94,61.17,4.49,3.42,.23,d===1?orange:red);
  for(const a of [-1,1]){
   const u=x+d*2.32+a*1.35;
   detail(u,1.95,61.35,.13,3.25,.12,silver);
   detail(u,1.48,61.45,.65,.1,.11,ink);
  }
 }
 detail(x,3.76,58,9.67,.23,6.23,steel);
}
for(let i=0;i<18;i++){
 const x=967+i*1.28;
 for(const z of [40,69])tile(x,z,.85,.23,yellow,.093);
}
// Timber camp. Zippers, canvas seams, folded blankets, a shaded cook station and log stacks.
const packed=group(1004,750);
part(packed,0,.47,0,1.08,2.77,1.08,lagoon,cyl).rotation.z=pi/2;
for(const d of [-1,1]){
 part(packed,d*.72,.47,0,1.12,.19,1.12,ink,cyl).rotation.z=pi/2;
 part(packed,d*.51,.98,0,.13,.45,.12,cream);
}
part(packed,0,1.22,0,1.11,.12,.12,ink);
batch(packed);
for(const s of [-1,1]){
 const u=1004+s*4.86;
 post(u,747,5.25,wood);
 detail(u,5.16,747,.76,.65,.76,ivory,orb);
 for(const d of [-1,1]){
  const x=1012+3.55*s;
  detail(x,.91,754+d*1.98,.16,1.2,.16,ink);
  detail(x,.94,754+d*1.98,1.15,.18,.22,wood);
 }
 for(let j=0;j<4;j++)detail(1012+3.55*s,.64,752.5+j,.97,.027,.039,0x552d22);
}
pennants(999.14,1008.86,747,5,lagoon);
for(const s of [-1,1]){
 const u=1016+s*4;
 post(u,745,4.12,wood);
 line(east,new V(u,3,745),new V(u-s*1.4,4.17,745),.14,wood);
 post(u,741,4.12,wood);
}
for(let j=0;j<15;j++)detail(1011.8+j*.6,4.21,743,.61,.22,5.48,j%2?ivory:lagoon).rotation.x=.1;
detail(1016,.68,743,7.99,1.35,2.25,wood);
detail(1016,1.4,743,8.22,.19,2.4,cream);
for(let j=0;j<17;j++)detail(1012.23+j*.47,.69,744.16,.41,1.27,.14,j%2?0xa35e37:0xb37749);
sign(east,"WALDCAMP",1016,3.8,745.82,6.6,1.18,0,"#075858");
annexBlocks.push([1016,743,4.09,1.23,1.56]);
contactPatch(1016,743,13,7);
for(let j=0;j<7;j++){
 const u=1013+j;
 detail(u,1.78,743.55,.46,.68,.46,colors[j],cyl);
 detail(u,2.16,743.55,.36,.12,.36,ivory,cyl);
 detail(u,1.8,743.55,.48,.19,.48,white,cyl);
}
for(const [x,z] of [[998,750],[1018,753],[1009,740]]){
 contactPatch(x,z,4,4);
 for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
  const u=x+(i-(3-j)/2)*.49,h=.32+j*.42;
  detail(u,h,z,.48,2,.48,0x603e2e,cyl).rotation.x=pi/2;
  detail(u,h,z+1,.37,.036,.37,0xf2bc74,cyl).rotation.x=pi/2;
  detail(u,h,z+1.025,.16,.03,.16,0xbe8248,cyl).rotation.x=pi/2;
 }
 annexBlocks.push([x,z,.98,1,1.65]);
}
for(const [x,z,c] of [[1004,755,lagoon],[1012,754,orange]]){
 for(let j=0;j<9;j++)tile(x-1.6+j*.4,z,.398,1.7,j%2?ivory:c,.111);
}
for(let i=0;i<6;i++){
 const x=932+i*37;
 for(const d of [-1,1]){
  detail(x+d*2.85,2.24,720.62,.24,.46,.14,yellow);
  detail(x+d*2.65,.42,725,1.53,.81,1.09,colors[i]);
  detail(x+d*2.65,.91,725,1.56,.19,1.13,ivory);
  detail(x+d*2.65,.6,725.59,.66,.17,.1,silver);
 }
 detail(x+2,1.88,720.77,1.46,2.27,.09,lagoon);
 detail(x+2,2.29,720.87,1.13,.77,.1,glass);
 detail(x+1.57,1.64,720.97,.36,.11,.08,gold);
}
for(const [x,z] of [[1004,750],[1012,754],[1016,745]])contactPatch(x,z,7,5);
const sparks=new T.InstancedMesh(lowBall,new T.MeshBasicMaterial({color:0xffdd72}),36);
scene.add(sparks);
// An open trail between the falls and the mushroom village.
const violet=0x9c5cfa;
const fairyShades=[pink,violet,0x36dbd4,0xff9838];
const waterfallClock={value:0};
const cascade=new T.Mesh(new T.PlaneGeometry(16.6,21.5,26,24),new T.ShaderMaterial({
 uniforms:{clock:waterfallClock},side:T.DoubleSide,transparent:true,depthWrite:false,
 vertexShader:`uniform float clock; varying vec2 st;
 void main(){st=uv;vec3 p=position;p.z+=.24*sin(uv.x*38.+clock)+.11*sin(uv.y*34.+clock*4.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float clock; varying vec2 st;
 void main(){
 float u=st.x+.006*sin(12.*st.y+clock*2.);
 float fall=st.y+clock*.45;
 float ripples=sin(u*133.+sin(fall*8.))+sin(u*46.+sin(fall*6.));
 float foam=(1.-smoothstep(.0,.17,st.y))+.45*smoothstep(.72,1.,sin(fall*37.+ripples*2.))*smoothstep(.2,2.,ripples);
 vec3 water=mix(vec3(.015,.39,.69),vec3(.11,.87,.96),.54+.22*ripples);
 gl_FragColor=vec4(mix(water,vec3(.86,1.,1.),min(1.,foam)),.62+.1*ripples);
 #include <colorspace_fragment>
 }`
}));
cascade.position.set(674,10.76,529);scene.add(cascade);
const faeDust=new T.InstancedMesh(spikeGeo,new T.MeshBasicMaterial(),126);scene.add(faeDust);
for(let j=0;j<126;j++)faeDust.setColorAt(j,lampTint.setHex(j%3===0?0xfff398:j%3===1?0xffb3ea:0xb4ffff));
for(let i=1;i<9;i++){
 const a=i*.68,x=674+36*Math.sin(a),z=480+26*Math.cos(a);
 const c=fairyShades[i%4];
 contactPatch(x,z,11,11);
 detail(x,2.72,z+3.16,2.12,2.12,.38,wood,orb);
 detail(x,1.34,z+3.12,1.65,2.69,.2,plum);
 detail(x,2.57,z+3.27,1.65,1.65,.26,plum,orb);
 detail(x+.49,1.26,z+3.37,.23,.23,.22,gold,orb);
 for(const d of [-1,1]){
  const u=x+d*1.96;
  detail(u,2.9,z+2.42,1.43,1.43,.5,wood,orb);
  detail(u,2.9,z+2.62,1.11,1.11,.42,0xffec94,orb);
  detail(u,2.9,z+2.87,.11,1.04,.09,wood);
  detail(u,2.9,z+2.87,1.02,.12,.09,wood);
  detail(x+d*1.62,1.93,z+2.88,1.42,.42,.62,wood);
  for(let j=-1;j<2;j++)detail(x+d*1.62+j*.44,2.24,z+2.95,.49,.5,.5,j?c:gold,lowBall);
 }
 for(let j=0;j<5;j++)detail(x,.12,z+3.7+j*.83,2.34,.31,1.22,j%2?0xdec4e4:ivory,lowBall);
 for(let j=0;j<12;j++){
  const angle=j*pi/6;
  detail(x+4*Math.cos(angle),4.59,z+4*Math.sin(angle),1.74,1.21,1.82,c,orb);
 }
 detail(x+1.59,7.28,z,.67,2.41,.63,wood);
 detail(x+1.59,8.51,z,1.05,.47,1.1,plum);
}
function crystalBush(x:number,z:number,n:number){
 contactPatch(x,z,4.3,4.3);
 for(let i=0;i<5;i++){
  const a=i*2.4,h=1.27+((i+n)%4)*.69;
  detail(x+Math.cos(a)*.67,h*.39,z+Math.sin(a)*.65,.95,h,1,fairyShades[(i+n)%4],spikeGeo).rotation.z=.34*Math.cos(a);
 }
 annexBlocks.push([x,z,1.11,1.1,2.38]);
}
for(const s of [-1,1]){
 for(let i=0;i<6;i++){
  const x=674+s*(i>=4?14:6.78+i*.49),z=539+i*5.2;
  crystalBush(x,z,i);
  detail(x,1.87,z,.2,3.75,.2,plum);
  detail(x,3.9,z,1.15,1.71,1.15,ivory,spikeGeo);
 }
 for(let i=0;i<12;i++){
  const u=674+s*(10+i*3.94),h=19+5*Math.sin(i*1.7);
  for(let j=0;j<4;j++)detail(u,h*j*.25,533,6.6,8.4,6.9,j%2?0x38596f:0x426073,lowBall).rotation.y=i+j;
  detail(u,h*.75+3,533,7.4,2.91,7,0x329178,lowBall);
  detail(u,h*.75+4.49,533,2,4.4,2,violet,spikeGeo);
 }
}
for(let i=0;i<=24;i++){
 const a=i*pi/24;
 detail(674+9.2*Math.cos(a),.44+11.7*Math.sin(a),548,1.54,1.63,1.52,i%2?plum:violet,lowBall);
 detail(674+9.2*Math.cos(a),.44+11.7*Math.sin(a),548.75,.49,.59,.56,ivory,spikeGeo);
}
sparkleStar(674,12,549,1.85,gold);
for(let i=0;i<32;i++){
 const z=558-i*1.64;
 for(const s of [-1,1])detail(674+s*1.19,.04,z+s*.24,2.79,.19,1.99,i%3?0xb8a8dc:0xfce2af,lowBall);
}
// Crystal spring and flowering courtyard. The centre path stays open to the dragons.
const centreX=674,centreZ=475;
annexBlocks.push([centreX,centreZ,3.55,3.55,8]);
contactPatch(centreX,centreZ,16,16);
for(const [y,w,h,c] of [[.18,8,.35,plum],[.46,7.36,.32,ivory],[.69,6.99,.23,0x24cfda],[1.56,2,2.1,plum],[2.67,4.4,.4,gold],[2.91,4.16,.22,0x7afff4]]){
 detail(674,y,475,w,h,w,c,cyl);
}
for(let j=0;j<20;j++){
 const a=j*pi/10,x=Math.sin(a),z=Math.cos(a);
 detail(674+3.54*x,.75,475+3.54*z,1.19,.43,.69,j%2?plum:violet).rotation.y=a;
 detail(674+3.55*x,1.12,475+3.55*z,.49,.59,.49,gold,lowBall);
 detail(674+2.35*x,1.81,475+2.35*z,.19,2.47,.19,j%2?0x8bfaf7:0x5caee7,cyl).rotation.set(.27*z,0,-.27*x);
}
detail(674,5.34,475,3.12,5.36,3.12,0xff75c3,spikeGeo);
for(const d of [-1,1]){
 for(let i=0;i<5;i++){
  const a=i*.76;
  detail(674+d*(1.3+Math.sin(a)*1.12),4.6+i*.6,475,.7,1.33,.79,i%2?gold:ivory,spikeGeo);
 }
 for(let i=0;i<4;i++){
  const x=674+d*(11+3*Math.sin(i*1.83)),z=459+i*13;
  annexBlocks.push([x,z,.88,.88,6]);
  contactPatch(x,z,11,9);
  detail(x,3.1,z,1.15,6.16,1.15,0x774362,cyl);
  for(let j=0;j<7;j++){
   const a=j*2.39,u=x+2.28*Math.sin(a),v=z+2.28*Math.cos(a),h=6.8+1.24*Math.cos(2*a);
   line(east,new V(x,3.21,z),new V(u,h,v),.47,0x774362);
   detail(u,h,v,5.3,4.14,5.28,[0xff74a6,0xffc7cf,0xcd80ed,0xe89eff][(j+i)%4],lowBall);
   detail(u,h-1.6,v,.055,3.76,.055,cream);
   detail(u,h-3.49,v,.5,.99,.5,0xffee8e,spikeGeo);
  }
  for(let j=0;j<10;j++){
   const a=j*pi/5;
   detail(x+1.45*Math.sin(a),.64,z+1.45*Math.cos(a),1.37,1.52,1.34,0x268581,lowBall);
   detail(x+1.5*Math.sin(a),1.28,z+1.5*Math.cos(a),.69,.67,.67,j%2?pink:gold,lowBall);
  }
 }
 for(let j=0;j<7;j++){
  const z=482+j*3;
  const x=674+d*5.2;
  detail(x,.38,z,1.44,.88,2.97,0x348e78,lowBall);
  for(let i=-1;i<2;i++)detail(x,.84,z+i,.6,.7,.62,fairyShades[(j+i+4)%4],lowBall);
 }
}
for(let j=0;j<27;j++){
 for(let i=-1;i<2;i++)detail(674+i*2.2,.055,480+j*1.28,2.84,.21,1.91,(j+i)%2?0xffdda9:0xe6bede,lowBall);
}
for(let j=0;j<26;j++){
 const z=535+j*1.41;
 for(const d of [-1,1]){
  const x=674+d*(z>558?12.4:4.86);
  if(onStreet(x,z,1))continue;
  detail(x,.43,z,1.22,.95,1.57,0x287a68,lowBall);
  detail(x,.98,z,.59,.67,.63,fairyShades[j%4],lowBall);
 }
}
for(let i=0;i<17;i++)tile(674,553+i*1.04,8.52,1.02,i%2?0xbb804f:0xc29262,.113);

function localMotion(t:number,p:T.Vector3){
 packed.visible=!pitchTent.visible;
 sparks.visible=flames.visible&&Math.hypot(p.x-1012,p.z-754)<55;
 if(sparks.visible){
  for(let i=0;i<36;i++){
   const k=(i*.618+t*.44)%1;
   rig.position.set(1012+.64*Math.sin(i*3+t+k),.87+k*2.62,754+.58*Math.cos(i+k*3));
   rig.scale.setScalar(.12*(1-k));rig.updateMatrix();sparks.setMatrixAt(i,rig.matrix);
  }
  sparks.instanceMatrix.needsUpdate=true;
 }
 waterfallClock.value=currentTime.value=t;
 faeDust.visible=Math.hypot(p.x-674,p.z-518)<125;
 if(faeDust.visible){
  for(let i=0;i<126;i++){
   const a=i*2.41+t*.17,r=5+i%34;
   rig.position.set(674+r*Math.sin(a),3.23+2.3*Math.sin(i+t)+i%5,511+1.55*r*Math.cos(a));
   const k=.15+.095*Math.sin(t*3+i);
   rig.scale.set(k,2*k,k);rig.updateMatrix();faeDust.setMatrixAt(i,rig.matrix);
  }
  faeDust.instanceMatrix.needsUpdate=true;
 }
}

pads.count=padCount;
// Fields beyond the old road edge keep the ground continuous under the flight path.
tile(390,124,2720,2500,0x67954c,-1.34);
for(let i=0;i<10;i++)for(let j=0;j<7;j++){
 const x=525+92*i,z=-153-j*84;
 tile(x,z,89,80,[0xb8b85b,0x75a54d,0x94b662,0xc0a052][(i*5+j*3)%4],-.69);
 for(let k=0;k<6;k++)grove(x-43,z-34+12*k,i+j+k);
}

// Small groups share meshes rather than copying all their vertices for each plant.
const scenery=new Map<string,{geo:T.BufferGeometry,items:[T.Matrix4,T.Color][]}>();
function instance(geo:T.BufferGeometry,matrix:T.Matrix4,color:T.Color){
 const a=matrix.elements;
 const id=geo.uuid+":"+Math.floor(a[12]/135)+":"+Math.floor(a[14]/135);
 if(!scenery.has(id))scenery.set(id,{geo,items:[]});
 scenery.get(id)!.items.push([matrix.clone(),color]);
}
const heath=new T.DodecahedronGeometry(.5),woodland=new T.CylinderGeometry(.37,.5,1,7),hay=new T.CylinderGeometry(.5,.5,1,12).rotateX(pi/2);
const dummy=new T.Object3D();
function landscape(g:T.BufferGeometry,x:number,y:number,z:number,w:number,h:number,l:number,c:number,a=0){
 if(onStreet(x,z,Math.max(w,l)*.57+.7))return;
 dummy.position.set(x,y,z);dummy.scale.set(w,h,l);dummy.rotation.y=a;dummy.updateMatrix();
 instance(g,dummy.matrix,new T.Color(c));
}
for(const [x,z,r] of [[504,68,22],[820,64,26],[902,248,23],[815,294,19],[504,370,19],[1170,104,26],[1173,690,21],[810,712,26],[575,510,21],[1246,240,31],[1249,512,32],[1250,767,37]]){
 landscape(heath,x,-1,z,r*1.83,r*.59,r*1.75,0x679e44);
 for(let j=0;j<18;j++){
   const a=j*2.4,u=x+r*.89*Math.cos(a),v=z+r*.88*Math.sin(a);
   landscape(heath,u,.98,v,4.4,3.8,4.17,j%4?0x38804b:0x797265,j);
   if(j%3===0&&!onStreet(u,v,6)){
     landscape(woodland,u,4,v,.94,9,.94,0x755036);
     for(let k=0;k<4;k++)landscape(heath,u+Math.cos(k*1.57)*1.69,8+k*.54,v+Math.sin(k*1.57)*1.69,5.4,6,5.4,[0x326038,0x5ca047,0x86b443,0x549334][k],k);
   }
 }
}
for(const [x,z] of [[567,106],[904,129],[1170,52],[825,203],[1139,664],[910,776],[570,675],[1246,338],[1238,567]]){
 for(let j=-9;j<=9;j++)landscape(heath,x+j*1.83,.11,z,2.52,1.26,36,j%2?0xd4ad4b:0xf1ce69);
 for(let j=0;j<6;j++){
   const u=x+Math.sin(j*47)*11,v=z+Math.cos(j*2.4)*12;
   landscape(hay,u,1.53,v,3,3,3.44,0xd39844);
   for(const s of [-1,1])landscape(hay,u,1.53,v+s*.96,3.08,3.08,.14,cream);
 }
}
for(const {axis,lo,hi,v} of streets){
 if((v?axis:hi)<485)continue;
 for(let j=lo+9;j<hi-6;j+=17){
   const side=Math.sin(j*12)>0?1:-1;
   const x=v?axis+side*14:j,z=v?j:axis+side*14;
   if(onStreet(x,z,4)||stops.some(([,a,b])=>Math.hypot(a-x,b-z)<42))continue;
   for(let i=0;i<8;i++){
     const a=x+Math.cos(i*2.4)*2,b=z+Math.sin(i*2.4)*2;
     landscape(heath,a,.21,b,1.67,.88,1.59,0x41924e);
     landscape(heath,a,.69,b,.57,.55,.57,[0xffd73e,0xff8166,0xffefe0,0xbe85ee][Math.floor(j+i) & 3]);
   }
 }
}
for(const [x,z] of [[568,36],[825,647],[1233,418]]){
 landscape(woodland,x,3,z,7,6,7,0x936138);
 landscape(woodland,x,6.1,z,10,.4,10,0xdeb680);
 landscape(cone,x,10,z,12,4,12,0xbd5345);
 for(let i=0;i<8;i++)landscape(woodland,x+4*Math.sin(i*pi/4),7.48,z+4*Math.cos(i*pi/4),.37,3,.37,0x614d39);
}

const cells=new Map<string,T.BufferGeometry[]>();
for(const mesh of east.children.slice()){
 if(!(mesh instanceof T.Mesh)||mesh.material.map||mesh===courseMesh||mesh===flumeMesh)continue;
 mesh.updateMatrix();
 if(mesh.geometry===orb||mesh.geometry===cyl||mesh.geometry===cone||mesh.geometry===lowBall){
   instance(mesh.geometry,mesh.matrix,mesh.material.color);east.remove(mesh);continue;
 }
 const geo:T.BufferGeometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
 geo.applyMatrix4(mesh.matrix);geo.deleteAttribute("uv");
 const count=geo.getAttribute("position").count, rgb=new Float32Array(count*3);
 for(let i=0;i<count;i++)mesh.material.color.toArray(rgb,i*3);
 geo.setAttribute("color",new T.BufferAttribute(rgb,3));
 const id=Math.max(mesh.scale.x,mesh.scale.z)>90?"land":Math.floor(mesh.position.x/80)+":"+Math.floor(mesh.position.z/80);
 if(!cells.has(id))cells.set(id,[]);
 cells.get(id)!.push(geo);east.remove(mesh);
}
const baked=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.73});
baked.onBeforeCompile=shader=>{
 shader.vertexShader="varying vec3 parkPos;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nparkPos=position;");
 shader.fragmentShader="varying vec3 parkPos;\n"+shader.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 if(parkPos.y<.14){
   vec2 q=parkPos.xz;
   float grit=fract(52.982*fract(dot(floor(q*13.),vec2(.06711,.005837))));
   float mottling=sin(q.x*.54+cos(q.y*.63))*cos(q.y*.78+sin(q.x*.26));
   if(q.x>605.&&q.x<785.&&q.y> -38.&&q.y<145.){
    float lane=abs(abs(q.x-677.)-1.42+.19*sin(q.y*.22));
    float wear=1.-smoothstep(.21,.62,lane+.18*grit);
    float marks=step(.51,fract(q.y*2.7+lane*1.9));
    grit=fract(52.982*fract(dot(floor(q*51.),vec2(.06711,.005837))));
    float roadNoise=sin(q.x*.86+sin(q.y*.41))*cos(q.y*.93+q.x*.42);
    diffuseColor.rgb*=.83+.18*grit+.18*roadNoise+.14*mottling;
    if(q.y>107.)diffuseColor.rgb*=1.-wear*(.23+marks*.17);
    float shade=1.-smoothstep(6.,14.,abs(abs(q.x-677.)-23.));
    diffuseColor.rgb*=1.-shade*.48*smoothstep(42.,53.,q.y)*(1.-smoothstep(85.,94.,q.y));
   }
   if(q.x>914.&&q.x<1093.&&q.y> -18.&&q.y<106.){
    float stoneNoise=fract(52.982*fract(dot(floor(q*48.),vec2(.06711,.005837))));
    float groove=abs(abs(q.x-968.+.5*sin(q.y*.17))-1.24);
    diffuseColor.rgb*=.82+.16*stoneNoise+.12*mottling-.19*(1.-smoothstep(.2,.52,groove))*step(.35,fract(q.y*3.+groove*.81));
   }
   if(q.x>595.&&q.x<790.&&q.y>295.&&q.y<355.&&parkPos.y>.04&&parkPos.y<.09){
    vec2 paving=fract(q*vec2(1.3,1.85)+vec2(.5*mod(floor(q.y*1.85),2.),0.));
    diffuseColor.rgb*=.73+.27*smoothstep(.012,.051,min(paving.x,paving.y));
   }
   if(q.x>915.&&q.x<1130.&&q.y>665.&&q.y<817.)diffuseColor.rgb*=.9+.08*grit+.1*mottling;
   diffuseColor.rgb*=.96+.12*grit+(parkPos.y<.02?.105:.038)*mottling;
 }
 `);
};
for(const list of cells.values()){
 const m=new T.Mesh(mergeGeometries(list),baked);m.receiveShadow=true;east.add(m);
}
cells.clear();

const sharedScenery=new T.MeshStandardMaterial({roughness:.74,side:T.DoubleSide});
for(const {geo,items} of scenery.values()){
 const m=new T.InstancedMesh(geo,sharedScenery,items.length);
 items.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,c)});
 m.receiveShadow=true;east.add(m);
}
scenery.clear();
