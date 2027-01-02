import * as T from "three";
import {scene,ground,part,batch} from "./world";

import {treeX,treeZ} from "./world";
const y=ground(treeX,treeZ);
const grove=new T.Group();
grove.position.set(treeX,y,treeZ);grove.rotation.y=-Math.PI/2;scene.add(grove);
const ball=new T.SphereGeometry(.5,12,9);
function bud(x:number,y:number,z:number,w:number,h:number,d:number,c:number){
 return part(grove,x,y,z,w,h,d,c,ball);
}
const bark=0x874631,gold=0xffc448;
bud(0,.01,0,5,.25,4.7,0x71cd83);
bud(0,1.56,0,2.1,4.4,1.92,bark);
for(const s of [-1,1]){
 bud(.79*s,2.5,0,.62,2.67,.67,bark).rotation.z=-s*.85;
 bud(.84*s,1.57,.48,.52,.57,.52,gold);
 bud(.85*s,1.57,.52,.47,.49,.5,0xfff4a1);
 bud(.84*s,1.89,.48,.81,.32,.82,0xfa497c);
}
for(const [w,h,z,c] of [[1.24,2.75,.79,0xffbe55],[1.09,2.6,.86,0x56345c],[.96,2.49,.91,0x24869e]]){
 bud(0,.3,z,w,h,.29,c);
}
bud(.29,.64,1.05,.13,.13,.13,gold);
bud(0,1.16,1.02,.36,.36,.1,0xffea88);
for(let i=0;i<8;i++){
 const a=i*Math.PI/4;
 bud(Math.sin(a)*1.19,3.54+.26*Math.cos(a*3),Math.cos(a)*1.16,2.37,1.85,2.29,[0xff75b9,0xc685ff,0xff9ec2,0xee83de][i%4]);
}
bud(0,4.47,0,3.26,2.07,3.16,0xffafd7);
for(let i=0;i<64;i++){
 const a=i*2.4,r=i<42?2.16:1.75;
 const x=Math.sin(a)*r,z=Math.cos(a)*r;
 if(i<42){
  bud(x,3.55+.47*Math.sin(i*9),z,.23,.23,.23,i%2?0xffec96:0xfff6fb);
 }else if(z<1.38){
  bud(x,.22,z,.23,.41,.26,0x318e65);
  bud(x,.405,z,.24,.21,.24,i%2?0xff56ad:0xffe576);
 }
}
for(let i=0;i<5;i++)bud(.14*Math.sin(i*2),.083,1.35+i*.41,.75,.16,.51,0xffdca8);
batch(grove);
const names=["Rosa","Luna","Sunny","Minze","Iris","Ruby","Perla","Sky","Flora","Mira"];
const colors=["#ff3994","#9865ff","#ffbd09","#1bdbb3","#3574ff","#ff394f","#f4edff","#4fd6ff","#8fe933","#ff7935"];
const key="monster-wheels.fairy";
const all=names.length;
const chosen=new Set<number>();
let last=0;
try{
 const saved=localStorage.getItem(key)||"";
 const list=saved.split(",");
 names.forEach((name,i)=>{if(saved==="*"||list.includes(name))chosen.add(i)});
}catch{}
function star(c:CanvasRenderingContext2D,x:number,y:number,r:number){
 c.beginPath();c.moveTo(x,y-r);
 for(let j=0;j<4;j++){
  const a=j*Math.PI/2;
  c.quadraticCurveTo(x+.13*r*(Math.sin(a)+Math.cos(a)),y+.13*r*(Math.sin(a)-Math.cos(a)),x+r*Math.cos(a),y+r*Math.sin(a));
 }
 c.fillStyle="#fffde1";c.fill();
}
function wings(color:string,i:number){
 const sheet=document.createElement("canvas");sheet.width=sheet.height=256;
 const c=sheet.getContext("2d")!;
 const halo=c.createRadialGradient(128,130,19,128,130,128);
 halo.addColorStop(0,color+"ef");halo.addColorStop(.63,color+"70");halo.addColorStop(1,color+"00");
 c.fillStyle=halo;c.fillRect(0,0,256,256);
 for(const side of [-1,1]){
  c.save();c.translate(128,133);c.scale(side,1);
  c.rotate((i%3-1)*.056);
  const pearl=c.createLinearGradient(36,51,93,-84);
  pearl.addColorStop(0,color);pearl.addColorStop(.34,"#c6fffbea");pearl.addColorStop(.65,color+"de");pearl.addColorStop(1,"#fffafc");
  c.fillStyle=pearl;c.strokeStyle="#fffcea";c.lineWidth=3.3;
  c.beginPath();c.moveTo(12,5);c.bezierCurveTo(35,-68,74,-68,115,-107);
  c.bezierCurveTo(127,-61,112,-11,75,-6);
  c.bezierCurveTo(102,-7,122,17,110,41);
  c.bezierCurveTo(97,74,43,59,12,5);c.fill();c.stroke();
  c.lineWidth=2;c.strokeStyle="#fffefaac";
  for(const [x,y] of [[114,-99],[116,-59],[102,-29],[79,-6],[109,19],[91,54]]){
   c.beginPath();c.moveTo(14,7);c.quadraticCurveTo(77,y*.34,x,y);c.stroke();
  }
  for(const [x,y,r] of [[94,-58,11],[76,-25,5],[89,24,10],[65,31,4]])star(c,x,y,r);
  c.restore();
 }
 return sheet;
}
function portrait(color:string,i:number){
 const pic=document.createElement("canvas");pic.width=pic.height=256;
 const c=pic.getContext("2d")!;
 const hair=["#663249","#ffe192","#7c342d","#3d233c","#c785ff"][i%5];
 const skin=["#ffcca2","#bd734d","#ffdfbb","#985c43"][i%4];
 function dot(x:number,y:number,w:number,h:number,fill:string,a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=fill;c.fill();
 }
 for(const s of [-1,1]){
  dot(128+s*12,198,8,31,skin,-s*.2);
  dot(128+s*18,223,10,7,color);
  dot(128+s*34,140,8,28,skin,s*1.1);
 }
 dot(128,148,21,32,color);
 for(let j=-2;j<=2;j++)dot(128+j*14,169,13,28,j%2?color:"#fff8ee",-j*.34);
 dot(128,152,21,4,"#ffe982");
 star(c,128,151,9);
 for(let j=-2;j<=2;j++)star(c,128+j*14,174-j%2*4,4);
 dot(128,85,56,56,hair);
 if(i%2)dot(128,33,24,23,hair);
 else for(const s of [-1,1])dot(128+s*47,65,21,23,hair);
 const shade=c.createRadialGradient(112,81,12,128,94,47);
 shade.addColorStop(0,skin);shade.addColorStop(.75,skin);shade.addColorStop(1,"#b66050");
 c.beginPath();c.ellipse(128,93,46,42,0,0,Math.PI*2);c.fillStyle=shade;c.fill();
 for(const s of [-1,1]){
  dot(128+s*19,95,6,9,"#301c35");dot(130+s*19,92,2.5,3,"white");
  dot(128+s*30,106,7,4,"#f57289");
  dot(128+s*23,56,31,14,hair,s*.47);
 }
 c.beginPath();c.arc(128,105,10,.34,2.8);c.lineWidth=3;c.strokeStyle="#862a47";c.stroke();
 for(let j=0;j<5;j++)dot(159+10*Math.sin(j*1.257),49+10*Math.cos(j*1.257),7,7,color);
 dot(159,49,6,6,"#fff39b");
 star(c,159,49,10);star(c,112,40,5);
 c.strokeStyle="#ffe7a4";c.lineWidth=3;c.beginPath();c.moveTo(181,129);c.lineTo(198,98);c.stroke();
 star(c,198,98,15);
 return pic;
}
function layer(pic:HTMLCanvasElement,order:number){
 const map=new T.CanvasTexture(pic);map.colorSpace=T.SRGBColorSpace;
 const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,fog:false}));
 sprite.visible=false;sprite.renderOrder=order;scene.add(sprite);return sprite;
}
const fairies=colors.map((color,i)=>{
 const wing=wings(color,i),face=portrait(color,i),pic=document.createElement("canvas");
 pic.width=pic.height=256;
 const c=pic.getContext("2d")!;c.drawImage(wing,0,0);c.drawImage(face,0,0);
 return {sprite:layer(face,3),wing:layer(wing,2),pic,offset:new T.Vector3(),tint:new T.Color(color).lerp(new T.Color(0xfff2af),.38)};
});
// One shared, bounded particle buffer for the entire party.
const count=9,slots=count*all;
const positions=new T.BufferAttribute(new Float32Array(slots*3),3);
const tints=new T.BufferAttribute(new Float32Array(slots*4),4);
const geo=new T.BufferGeometry();
geo.setAttribute("position",positions);geo.setAttribute("color",tints);
const fleck=document.createElement("canvas");fleck.width=fleck.height=64;
const ctx=fleck.getContext("2d")!,glow=ctx.createRadialGradient(32,32,1,32,32,32);
glow.addColorStop(0,"#fff");glow.addColorStop(.38,"#ffface72");glow.addColorStop(1,"#fff0");
ctx.fillStyle=glow;ctx.fillRect(0,0,64,64);star(ctx,32,32,31);
const dust=new T.Points(geo,new T.PointsMaterial({map:new T.CanvasTexture(fleck),vertexColors:true,transparent:true,depthWrite:false,size:.165}));
dust.frustumCulled=false;dust.visible=false;dust.renderOrder=1;scene.add(dust);
export function fairyMenu(panel:HTMLElement,close:()=>void){
 const grid=document.createElement("div");grid.className="fairyGrid";
 const draft=new Set(chosen);
 const buttons=fairies.map(({pic},i)=>{
  const b=document.createElement("button");
  b.style.setProperty("--fairy",colors[i]);
  b.append(pic,names[i]);
  b.onclick=()=>{if(draft.has(i))draft.delete(i);else draft.add(i);refresh()};
  grid.append(b);return b;
 });
 const group=document.createElement("button"),done=document.createElement("button");
 group.className="fairyAll";done.className="takeFairies";
 const strip=document.createElement("canvas");strip.width=704;strip.height=108;
 const ctx=strip.getContext("2d")!;
 fairies.forEach(({pic},i)=>ctx.drawImage(pic,i*66,0,108,108));
 group.append(strip,"Alle 10");
 function refresh(){
  buttons.forEach((b,i)=>{
   b.setAttribute("aria-pressed",String(draft.has(i)));
   b.lastChild!.textContent=(draft.has(i)?"✓ ":"")+names[i];
  });
  group.setAttribute("aria-pressed",String(draft.size===all));
  group.lastChild!.textContent=draft.size===all?"✕ Alle abwählen":"Alle 10";
  done.textContent=draft.size?"✅ "+draft.size+(draft.size===1?" Fee":" Feen")+" mitnehmen":"🌳 Alle am Baum lassen";
 }
 group.onclick=()=>{if(draft.size===all)draft.clear();else names.forEach((_,i)=>draft.add(i));refresh()};
 done.onclick=()=>{
  chosen.clear();draft.forEach(i=>chosen.add(i));last=0;
  try{localStorage.setItem(key,chosen.size===all?"*":names.filter((_,i)=>chosen.has(i)).join(","))}catch{}
  close();
 };
 refresh();panel.append(group,grid,done);panel.scrollTop=0;
}
const aim=new T.Vector3(),previous=new T.Vector3();
export function fairyFrame(t:number,p:T.Vector3,heading:number,reach:number,height:number){
 const near=Math.hypot(p.x-treeX,p.z-treeZ)<95, flock=chosen.size>1;
 grove.visible=near;
 const dt=t-last,reset=!last||dt>.35||dt<0||previous.distanceToSquared(p)>100;
 const sn=Math.sin(heading),cs=Math.cos(heading);
 let n=0;
 fairies.forEach(({sprite,wing,offset,tint},i)=>{
  const follows=chosen.has(i);
  wing.visible=sprite.visible=near||follows;
  if(!sprite.visible)return;
  const phase=t*2.7+i*2.4;
  if(follows){
   // Each fairy speeds up, lingers at the sides and sometimes cuts across the orbit.
   const beat=t*(.72+(i%4)*.079)+i*2.399;
   const a=(i%3===1?-1:1)*(beat+.61*Math.sin(beat*1.72+i)+.24*Math.sin(phase*.54));
   const span=reach*(flock?.86+(i%5)*.136:1.04);
   const side=span*Math.sin(a)*(1+.13*Math.cos(phase*.76));
   const trail=reach*(.16+.84*Math.cos(a)+.21*Math.sin(.82*beat+i));
   const crossing=1-Math.min(1,Math.abs(side)/(.73*reach));
   const lift=reach*((flock?.05+(i%3)*.214:.09)+.15*Math.sin(phase*.69)+.39*crossing);
   aim.set(side*cs-trail*sn,height+lift,-trail*cs-side*sn);
   // Filter the orbit relative to the rider so fast vehicles cannot outrun their companions.
   if(reset)offset.copy(aim);
   else offset.lerp(aim,1-Math.exp(-dt*8));
   sprite.position.copy(p).add(offset);
   for(let j=0;j<count;j++){
    const age=(t*1.56+j/count+i*.381)%1,k=i*29+j*5;
    const spread=reach*(.057+.16*age);
    positions.setXYZ(n,sprite.position.x+spread*Math.sin(k)-cs*span*Math.cos(a)*age*.46*(i%3===1?-1:1),
      sprite.position.y+spread*Math.cos(k)-reach*.39*age,
      sprite.position.z+spread*Math.cos(k*3)+sn*span*Math.cos(a)*age*.46*(i%3===1?-1:1));
    tints.setXYZW(n++,tint.r,tint.g,tint.b,Math.sin(age*Math.PI)*(.67+.33*Math.sin(t*8+k)));
   }
  }else{
   const a=t*.49+i*Math.PI/5,r=2.65+.32*Math.sin(phase*.47);
   sprite.position.set(treeX+r*Math.sin(a),y+2.63+.94*Math.sin(i*4.3+t*.81)+.21*Math.sin(phase),treeZ+r*Math.cos(a));
  }
  const size=.87*(!follows?.88:flock?Math.max(.59,.325*reach):Math.max(.94,.31*reach));
  sprite.scale.set(size,size,1);
  wing.position.copy(sprite.position);
  wing.scale.set(size*(.84+.16*Math.sin(15*t+i)),size,1);
  wing.material.rotation=sprite.material.rotation=.135*Math.sin(phase);
 });
 dust.visible=n>0;
 if(n){
  dust.material.size=.13*Math.max(1,reach*.52);
  geo.setDrawRange(0,n);positions.needsUpdate=tints.needsUpdate=true;
 }
 previous.copy(p);last=t;
}
