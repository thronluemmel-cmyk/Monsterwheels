import * as T from "three";
import {scene,part,sign,batch,pi,steel,glass,orange,white,black,annexBlocks,coast} from "./world";
import {extras,hero,stud,trackTruck} from "./models";
import {dog} from "./kennel";
export const V=T.Vector3;
export const red=0xe83740,blue=0x187ace,yellow=0xffc326,mint=0x20c999,pink=0xf460af,wood=0x945334;
export const colors=[red,orange,yellow,mint,blue,0x9752ec,pink];
export const orb=new T.SphereGeometry(.5,12,8),cyl=new T.CylinderGeometry(.5,.5,1,16),cone=new T.ConeGeometry(.5,1,12);
export function group(x=0,z=0,parent:T.Object3D=scene,y=0){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
export function line(g:T.Object3D,a:T.Vector3,b:T.Vector3,w:number,c:number){
 const p=a.clone().lerp(b,.5),m=part(g,p.x,p.y,p.z,w,a.distanceTo(b),w,c,cyl);
 m.quaternion.setFromUnitVectors(new V(0,1,0),b.clone().sub(a).normalize());return m;
}
export function label(g:T.Group,text:string,x:number,z:number,y=4,w=14){
 for(const s of [-1,1])sign(g,text,x,y,z+s*.08,w,w*.19,s<0?pi:0,"#153052");
 for(const s of [-1,1])part(g,x+s*w*.45,y/2,z,.17,y,.17,steel);
}
export const east=group();
const tile=(x:number,z:number,w:number,d:number,c:number,h=.045)=>part(east,x,h-.025,z,w,.05,d,c);
tile(880,395,800,1010,0x74b861,0);
function street(x:number,z:number,l:number,vertical=false){
 const shape=(u:number,v:number,length:number,width:number,color:number,h:number)=>tile(x+(vertical?v:u),z+(vertical?u:v),vertical?width:length,vertical?length:width,color,h);
 shape(0,0,l,16,0x44566b,.047);
 for(const s of [-1,1])shape(0,s*7.6,l,.18,white,.056);
 for(let i=5;i<l;i+=10)shape(i-l/2,0,4,.21,yellow,.061);
}
export const stops:[string,number,number][]=[
 ["Monsterarena",644,110],["Baustelle",968,110],["Freizeitpark",686,355],["Flughafen",1000,355],
 ["Feenwasserfall",674,571],["Regenbogen",796,549],["Schneepark",977,573],["Hundespielplatz",639,798],["Camping",995,796]
];
for(const z of [-70,170,395,620,845])street(z===-70?818:870,z,z===-70?742:678);
for(const x of [540,860,1200])street(x,388,930,true);
for(const [title,x,z] of stops){
 const end=[170,395,620,845].find(n=>n>z)!;
 street(x,(end+z)/2,end-z);
 label(east,title,x+16,z+5,4.2,15);
 sign(east,title,x+17,3,end-11,14,2.4,0);sign(east,title,x+17,3,end-11.1,14,2.4,pi);
 part(east,x+17,1.5,end-11,.33,3,.33,steel);
}
label(east,"OSTPARK",496,-70,7,21);for(const m of east.children.slice(-4)) {const p=m.position;p.set(496+(p.z+70),p.y,-70-(p.x-496));m.rotation.y+=pi/2}
street(458,620,164);
street(381,666,108,true);
const west=140-coast(-pi/2)-7, right=140+coast(pi/2)+7;
export const docks=[west,right];
street((right+381)/2,706,381-right);street(-75,642,144,true);
street((-75+west)/2,706,west+75);street(190,496,396);
street(381,558,134,true);street(146,508,24,true);street(0,537,87,true);street(-37,577,91);
for(const x of docks){tile(x,706,14,19,wood,.09);label(east,"AUTOFÄHRE",x,696)}
label(east,"TAUCHBASIS",right+14,717);
export function building(x:number,z:number,w:number,d:number,h:number,name:string,c=blue){
 annexBlocks.push([x,z,w/2,d/2,h]);
 part(east,x,h/2,z,w,h,d,white);part(east,x,h,z,w+1,.6,d+1,c);
 part(east,x,h*.49,z+d/2,w*.94,h*.65,.2,glass);
 for(let a=-w*.45;a<w*.48;a+=3)part(east,x+a,h*.49,z+d/2+.1,.13,h*.7,.18,c);
 sign(east,name,x,h*.87,z+d/2+.3,Math.min(w*.9,21),2.1,0);
}
function grove(x:number,z:number,k:number){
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
for(let k=0;k<12;k++)for(const a of [-1,1]){
 const z=482+k*7,x=1030+Math.sin(k*.7)*13+a*6;
 part(east,x,1.25,z,.15,2.5,.15,steel);part(east,x+a,2,z,2,.81,.1,k%2?red:blue);
}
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
for(const x of [615,778])for(let i=0;i<5;i++){
 part(east,x+(x<650?-1:1)*i*2,i+1,37,2,2,92,i%2?blue:orange);
 for(let j=0;j<20;j++)part(east,x+(x<650?-1:1)*i*2,i+2.3,j*4.5-6,.9,1.5,.95,colors[(i+j)%7],orb);
}
export const rides:Record<string,T.CatmullRomCurve3>={};
function route(id:string,points:number[][],width:number,col:number,rainbow=false){
 const path=rides[id]=new T.CatmullRomCurve3(points.map(([x,y,z])=>new V(x,y,z)));
 const pts=path.getSpacedPoints(165);
 let side=new V(1,0,0);
 const edges:T.Vector3[][]=[];
 for(let i=0;i<pts.length;i++){
  const t=path.getTangentAt(i/165);
  side.addScaledVector(t,-t.dot(side)).normalize();
  const edge=[pts[i].clone().addScaledVector(side,-width/2),pts[i].clone().addScaledVector(side,width/2)];
  edges.push(edge);
  if(i){
   const prev=edges[i-1];
   const geo=new T.BufferGeometry().setFromPoints([prev[0],prev[1],edge[1],prev[0],edge[1],edge[0]]);
   geo.computeVertexNormals();
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:rainbow?colors[Math.floor(i/4)%7]:col,side:T.DoubleSide}));
   if(!rainbow&&id==="Arena"&&pts[i].y>4&&pts[i].z>61)continue;
   east.add(m);
   for(const a of [0,1])line(east,prev[a],edge[a],.2,white);
   if(i%6===0&&pts[i].y>3&&id!=="Arena")line(east,pts[i],new V(pts[i].x,0,pts[i].z),.53,steel);
  }
 }
}
const loop=[[677,.12,102],[677,.12,90],[677,4,81],[677,6,73],[677,4,65],[677,.12,56]];
for(let k=0;k<=20;k++){const a=k*pi/10;loop.push([677+k*.35,.14+12*(1-Math.cos(a)),29-12*Math.sin(a)])}
loop.push([684,.12,6],[702,.12,-13],[745,.12,12],[749,.12,68],[714,.12,99]);
route("Arena",loop,7,orange);
for(let i=0;i<5;i++){
 const z=67+i*3,x=677+Math.sin(i);
 part(east,x,.6,z,5,.82,2.1,colors[i]).rotation.z=.15*Math.cos(i);
 part(east,x,.98,z,2.8,.67,1.94,glass).rotation.z=.12;
 part(east,x,1.38,z,2.8,.16,2,colors[i]).rotation.z=.12;
 for(const a of [-1,1])for(const b of [-1,1])part(east,x+a*1.65,.45,z+b,1,1,.46,black,orb);
}
for(let i=0;i<14;i++)for(let j=-1;j<2;j++)
 part(east,705+107*Math.cos(i*2.15)+j*9,30+7*Math.sin(i)+5*(1-Math.abs(j)),489+52*Math.sin(i*2.15),25,13,16,white,orb);
route("Skiabfahrt",[[1030,37,450],[1033,28,473],[1021,19,497],[1038,12,522],[1022,4,548],[1031,.12,572],[1028,.1,585]],10,0xc0eaff);
label(east,"SKI",1017,575);
for(const z of [74,69])for(let i=0;i<22;i++){
 const a=i*pi/11;part(east,677+4*Math.cos(a),7+4*Math.sin(a),z,.9,1.26,.65,i%2?orange:yellow,cone);
}
route("Wolkenstraße",[[796,.1,540],[796,9,493],[782,28,443],[712,44,448],[670,61,493],[629,51,534],[595,31,495],[594,15,453],[624,.1,425]],8,white,true);
route("Achterbahn",[[626,.12,334],[626,26,275],[640,5,243],[668,20,230],[696,13,247],[672,6,279],[643,3,331]],3,red);
route("Wildwasser",[[761,.15,336],[761,15,297],[747,18,246],[782,5,217],[807,16,256],[800,1,314],[780,.14,335]],4,0x38caff);
tile(723,319,50,53,0x63358b);
for(let k=0;k<12;k++)for(const x of [698,748])part(east,x,.6,294+k*4,1,1.2,4,k%2?pink:yellow);
const wheel=group(688,253,scene,22),seats:T.Group[]=[];
for(let i=0;i<12;i++){
 const a=i*pi/6,x=19*Math.cos(a),y=19*Math.sin(a);
 line(wheel,new V(),new V(x,y,0),.35,white);
 line(wheel,new V(x,y,0),new V(19*Math.cos(a+pi/6),19*Math.sin(a+pi/6),0),.74,orange);
 const seat=group(x,0,wheel,y);seats.push(seat);
 part(seat,0,-1,0,4,1.6,3,colors[i%7]);part(seat,0,1.38,0,4,.22,3,yellow);
 for(const s of [-1,1])part(seat,1.81*s,.2,0,.14,2.45,.14,white);
}
for(const s of [-1,1])line(east,new V(688,22,0+253),new V(688+s*10,0,257),1.2,blue);
for(let i=0;i<4;i++)building(600+i*38,206,16,9,5,["POPCORN","EIS","TICKETS","ZUCKERWATTE"][i],colors[i]);
const curtain=group(674,529);
for(let i=0;i<21;i++){
 const x=674+(i-10)*5,h=24+6*Math.cos(i);
 if(Math.abs(x-674)>9)part(east,x,h*.31,529,13,h,15,0x587574,orb);
 else part(east,x,23,529,15,8,14,0x527675,orb);
}
for(let i=0;i<22;i++){
 const m=part(curtain,i*.8-8.4,10,0,1,22,1,i%2?0x8cfaff:0x50c5ec,cyl);
 m.material=new T.MeshStandardMaterial({color:i%2?0x8decff:0x4ab4fd,transparent:true,opacity:.56});
 part(east,665+i*.85,.6,530+Math.sin(i),2,1.7,2,white,orb);
}
for(let i=0;i<9;i++){
 const a=i*.68,x=674+36*Math.sin(a),z=480+26*Math.cos(a);
 if(i===0)continue;
 part(east,x,2.6,z,6,5.2,6,0xffe6ad,cyl);
 part(east,x,5.48,z,10,5.3,10,colors[i%7],orb);
 part(east,x,1.5,z+3,2,3,.18,wood);
 for(const s of [-1,1])part(east,x+s*1.9,3,z+2.34,1,1,.42,yellow,orb);
 for(let j=0;j<6;j++)part(east,x+3.8*Math.sin(j),7.04,z+3.8*Math.cos(j),1,.59,1,white,orb);
}
for(let i=0;i<6;i++){
 const x=932+i*37;
 part(east,x,2,683,13,4,6,colors[i],cone).scale.y=6;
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
label(east,"PFOTENPARK",639,757);
export type Car=typeof extras[number];
const roundWheel=new T.CylinderGeometry(.5,.5,1,16).rotateZ(pi/2);
function special(name:string,x:number,z:number,c:number,kind:string){
 const root=group(x,z),g=group(0,0,root),arm=group(0,0,root,1),wheels:T.Group[]=[];
 const small=["snow","kart","cart"].includes(kind),l=small?2.5:5,w=small?1.52:2.23,r=small?.28:.49;
 const b=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>part(g,x,y,z,w,h,d,c);
 b(0,r,0,w,.35,l,steel);b(0,r+.34,0,w,.46,l,c);
 for(const side of [-1,1]){
  for(const z of [-1,1]){
   const wh=group(side*w*.46,z*l*.31,root,r);wheels.push(wh);
   part(wh,0,0,0,r*2,.4,r*2,black,roundWheel);part(wh,.21*side,0,0,r,.04,r,white,roundWheel);
  }
  b(side*w*.36,r+.4,l*.5,.34,.18,.09,white);
  b(side*w*.36,r+.4,-l*.5,.34,.18,.09,red);
 }
 if(small){
  b(0,1,-.28,1,.65,.78,glass);
  if(kind==="kart")part(g,0,.51,0,3,.44,3,black,cyl);
  if(kind==="snow")for(const a of [-1,1])b(a*.78,.13,.86,.27,.15,2.2,black).rotation.x=-.1;
  if(kind==="cart")for(let i=0;i<3;i++)b(.44*i-.44,1,-.8,.4,.6,.62,colors[i]);
 }else{
  const long=kind==="bus"||kind==="rv",cab=long?0:1.41;
  b(0,1.51,cab,2.19,1,long?5:1.91,c);
  b(0,2.16,cab,2.21,1,long?5:1.89,glass);
  b(0,2.73,cab,2.31,.2,long?5.1:2.06,white);
  for(const a of [-1,1]){
   b(a*1.22,2.1,2.19,.24,.31,.22,black);
   for(let j=0;j<(long?5:2);j++)b(a*1.11,2.14,2.37-j*1.08,.12,1,.115,c);
   if(long)sign(g,name,1.14*a,1.34,0,3.8,.51,a*pi/2);
  }
  sign(g,name,0,1.37,2.55,1.97,.39);
  if(kind==="trash"){b(0,1.86,-1.03,2.29,1.93,2.92,mint);b(0,1.72,-2.53,1.88,.94,.18,black)}
  if(kind==="tow"){b(0,1.17,-1,2.39,.19,3.75,steel);b(0,1.8,.21,2.23,1.6,.19,yellow)}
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
   part(arm,0,-.35,-length,kind==="load"?2.9:1.35,.64,1.28,black);
  }
 }
 batch(g);
 const car={root,wheels,home:root.position.clone(),r,truck:false,max:kind==="snow"?34:kind==="kart"?13:26,radius:small?1.24:2.2,color:c,accent:white,name,yaw:0};
 root.userData.kind=kind;extras.push(car);return {car,arm};
}
for(const [i,x,z] of [[0,650,106],[2,789,546]]){
 const v=trackTruck(i);v.home.set(x,0,z);v.root.position.copy(v.home);
 extras.push({...v,max:33,color:orange,accent:white});
}
export const tools=[special("Bagger",938,82,yellow,"dig"),special("Radlader",958,82,orange,"load"),special("Mobilkran",978,82,red,"crane"),special("Kipper",998,82,yellow,"dump")];
export const tow=special("Abschlepper",588,83,yellow,"tow").car,bus=special("Linie 7",939,329,blue,"bus").car,trash=special("Müllabfuhr",919,85,mint,"trash").car;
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
export const sub=group(right-13,715);
part(sub,0,0,0,6.9,2.66,2.66,yellow,orb);part(sub,0,1.4,0,1.3,1.6,.92,orange);
for(const s of [-1,1])for(let i=-1;i<2;i++)part(sub,i*1.25,0,s*1.19,.76,.76,.32,blue,orb);
part(sub,0,2.4,0,.21,1,.24,steel);part(sub,.23,2.9,0,.68,.26,.25,steel);
export const abyss=group(0,0,scene,-100);abyss.visible=false;
part(abyss,0,-1,0,255,2,255,0x297e84);
for(let j=0;j<220;j++){
 const x=Math.sin(38*j)*109,z=Math.cos(15*j)*109;
 for(let i=0;i<3;i++)part(abyss,x+i*.6,1,z,.66,2+j%3,.64,colors[j%7],cone).rotation.z=(i-1)*.41;
}
for(const [x,z] of [[0,17],[40,-40],[-50,33]]){
 part(abyss,x,2,z,19,6,7,wood,orb);
 part(abyss,x,6,z,.43,11,.43,wood);part(abyss,x,9,z,7,5,.2,0xdfd7b5).rotation.z=.3;
 for(let k=-3;k<=3;k++)part(abyss,x+k*2,3,z-3,.9,.9,.9,black,orb);
}
batch(abyss);
const fish=Array.from({length:42},(_,i)=>{
 const f=group(0,0,abyss,2+i%13);
 part(f,0,0,0,2,.86,.61,colors[i%7],orb);part(f,-1,0,0,.89,.86,.34,colors[i%7],cone).rotation.z=pi/2;return f;
});
export const cart=group();cart.visible=false;
part(cart,0,.55,0,2,.96,3,orange);part(cart,0,1,0,1.61,.71,2.1,glass);
export const pet=dog.clone(),pony=stud[0].root.clone(),playDog=dog.clone();
scene.add(pet,pony,playDog);pet.scale.setScalar(.54);pony.scale.setScalar(.56);
pet.position.set(613,.07,758);pony.position.set(619,.08,758);playDog.position.set(640,.08,747);
const ball=part(scene,638,.31,748,.55,.55,.55,red,orb);
let throwAt=-20,trick=false;
export function play(t:number,roll:boolean){throwAt=t;trick=roll}
const sprites=Array.from({length:16},(_,i)=>{
 const f=group(0,0);
 part(f,0,0,0,.64,.98,.63,colors[i%7],orb);part(f,0,.62,0,.72,.72,.72,0xffcb88,orb);
 for(const a of [-1,1])part(f,a*.48,.18,0,.64,.98,.2,white,orb).rotation.z=-a*.7;
 return f;
});
export function wheelSeat(index:number){return seats[index].getWorldPosition(new V())}
export let wheelTime=0;
export function parkFrame(t:number,p:T.Vector3,dt:number){
 wheelTime=(wheelTime+dt)%20;
 wheel.rotation.z=wheelTime*pi/10;
 for(const seat of seats)seat.rotation.z=-wheel.rotation.z;
 curtain.children.forEach((v,i)=>v.position.y=10+Math.sin(7*t+i));
 sprites.forEach((g,i)=>{g.visible=Math.abs(p.x-674)<150&&Math.abs(p.z-480)<150;g.position.set(674+25*Math.sin(i*3+t*.4),3+Math.sin(t*2+i),480+19*Math.cos(i*3+t*.4))});
 if(abyss.visible)fish.forEach((f,i)=>{f.position.x=52*Math.sin(i*5+t*.23);f.position.z=48*Math.cos(t*.23+i*5);f.rotation.y=t*.23+i*5+pi/2});
 if(!pet.children[0].userData.ready){
   for(const puppy of [pet,playDog])puppy.children.forEach((m,i)=>{
     if(m instanceof T.InstancedMesh){
      const src=dog.children[i] as T.InstancedMesh;
      if(src.instanceColor){m.count=src.count;m.instanceMatrix.copy(src.instanceMatrix);m.instanceColor=src.instanceColor.clone() as T.InstancedBufferAttribute;m.instanceMatrix.needsUpdate=true;m.userData.ready=true}
     }
   });
 }
 const u=Math.min(1,(t-throwAt)/4);
 playDog.position.set(640,.08+(trick?1.3*Math.sin(pi*u):.08*Math.sin(20*u)),747-(trick?0:14*Math.sin(pi*u)));
 playDog.rotation.set(0,u<.5?pi:0,trick?pi*2*u:0);
 ball.position.z=trick?748:u<.27?747-14*u/.27:u<.5?733:playDog.position.z+.62;
 ball.position.y=trick?.3:u<.27?.32+4*Math.sin(pi*u/.27):u<.5?.3:.74;
}
batch(wheel);
// Merge opaque scenery per neighbourhood, so only nearby geometry is submitted.
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
const cells=new Map<string,T.BufferGeometry[]>();
for(const mesh of east.children.slice()){
 if(!(mesh instanceof T.Mesh)||mesh.material.map)continue;
 mesh.updateMatrix();
 const geo:T.BufferGeometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
 geo.applyMatrix4(mesh.matrix);geo.deleteAttribute("uv");
 const count=geo.getAttribute("position").count, rgb=new Float32Array(count*3);
 for(let i=0;i<count;i++)mesh.material.color.toArray(rgb,i*3);
 geo.setAttribute("color",new T.BufferAttribute(rgb,3));
 const id=Math.max(mesh.scale.x,mesh.scale.z)>90?"land":Math.floor(mesh.position.x/80)+":"+Math.floor(mesh.position.z/80);
 if(!cells.has(id))cells.set(id,[]);
 cells.get(id)!.push(geo);east.remove(mesh);
}
const baked=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide});
for(const list of cells.values()){
 const m=new T.Mesh(mergeGeometries(list),baked);m.receiveShadow=true;east.add(m);
}
cells.clear();
