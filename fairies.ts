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
let chosen=-1,last=0;
try{const saved=localStorage.getItem(key);chosen=saved==="*"?all:names.indexOf(saved||"")}catch{}
function portrait(color:string,i:number){
 const pic=document.createElement("canvas");pic.width=pic.height=256;
 const c=pic.getContext("2d")!;
 const hair=["#663249","#ffe192","#7c342d","#3d233c","#c785ff"][i%5];
 const skin=["#ffcca2","#bd734d","#ffdfbb","#985c43"][i%4];
 function dot(x:number,y:number,w:number,h:number,fill:string,a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fillStyle=fill;c.fill();
 }
 const light=c.createRadialGradient(128,130,38,128,130,127);
 light.addColorStop(0,color+"c0");light.addColorStop(1,color+"00");
 c.fillStyle=light;c.fillRect(0,0,256,256);
 for(const s of [-1,1]){
  for(const [x,y,w,h,a] of [[70,108,26,70,.69],[70,159,23,49,2.11]]){
   dot(128+s*x,y,w,h,"#fffafa",-s*a);
   dot(128+s*x,y,w-4,h-4,color,-s*a);
   dot(128+s*x,y,w-12,h-13,"#fffaffb0",-s*a);
  }
  dot(128+s*12,198,8,31,skin,-s*.2);
  dot(128+s*18,223,10,7,color);
  dot(128+s*34,140,8,28,skin,s*1.1);
 }
 dot(128,148,21,32,color);
 for(let j=-2;j<=2;j++)dot(128+j*14,169,13,28,j%2?color:"#fff8ee",-j*.34);
 dot(128,85,56,56,hair);
 if(i%2)dot(128,33,24,23,hair);
 else for(const s of [-1,1])dot(128+s*47,65,21,23,hair);
 dot(128,93,46,42,skin);
 for(const s of [-1,1]){
  dot(128+s*19,95,6,9,"#301c35");dot(130+s*19,92,2.5,3,"white");
  dot(128+s*30,106,7,4,"#f57289");
  dot(128+s*23,56,31,14,hair,s*.47);
 }
 c.beginPath();c.arc(128,105,10,.34,2.8);c.lineWidth=3;c.strokeStyle="#862a47";c.stroke();
 for(let j=0;j<5;j++)dot(159+10*Math.sin(j*1.257),49+10*Math.cos(j*1.257),7,7,color);
 dot(159,49,6,6,"#fff39b");
 return pic;
}
const fairies=colors.map((color,i)=>{
 const pic=portrait(color,i),map=new T.CanvasTexture(pic);map.colorSpace=T.SRGBColorSpace;
 const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));
 scene.add(sprite);return {sprite,pic};
});
export function fairyMenu(panel:HTMLElement,close:()=>void){
 function select(i:number){
  chosen=i;last=0;
  try{localStorage.setItem(key,i===all?"*":names[i]||"")}catch{}
  close();
 }
 const grid=document.createElement("div");grid.className="fairyGrid";
 fairies.forEach(({pic},i)=>{
  const b=document.createElement("button");
  b.style.setProperty("--fairy",colors[i]);b.setAttribute("aria-pressed",String(chosen===i));
  b.append(pic,(chosen===i?"✓ ":"")+names[i]);b.onclick=()=>select(i);grid.append(b);
 });
 const group=document.createElement("button");
 group.className="fairyAll";group.setAttribute("aria-pressed",String(chosen===all));
 const strip=document.createElement("canvas");strip.width=704;strip.height=108;
 const ctx=strip.getContext("2d")!;
 fairies.forEach(({pic},i)=>ctx.drawImage(pic,i*66,0,108,108));
 group.append(strip,chosen===all?"✓ Alle 10":"Alle 10");
 group.onclick=()=>select(all);
 panel.append(group,grid);
 if(chosen>=0){
  const home=document.createElement("button");home.textContent=chosen===all?"🌳 Alle bleiben am Baum":"🌳 "+names[chosen]+" bleibt am Baum";
  home.onclick=()=>select(-1);panel.append(home);
 }
 panel.scrollTop=0;
}
const aim=new T.Vector3();
export function fairyFrame(t:number,p:T.Vector3,heading:number,reach:number,height:number){
 const near=Math.hypot(p.x-treeX,p.z-treeZ)<95;
 grove.visible=near;
 fairies.forEach(({sprite},i)=>{
  const flock=chosen===all,follows=flock||i===chosen;
  sprite.visible=near||follows;
  if(!sprite.visible)return;
  const phase=t*2.7+i*2.4;
  if(follows){
   const row=i>>1;
   const side=flock?(i%2?1:-1)*reach*(.62+row*.239+.036*Math.cos(phase)):reach*.73;
   const trail=flock?reach*(.68+row*.103):reach;
   const lift=flock?reach*(.12+row*.058+(row%2)*.34+.055*Math.sin(phase)):.17*Math.sin(phase);
   aim.set(p.x-trail*Math.sin(heading)+side*Math.cos(heading),
    p.y+height+lift,p.z-trail*Math.cos(heading)-side*Math.sin(heading));
   if(!last||sprite.position.distanceTo(aim)>reach+6)sprite.position.copy(aim);
   else sprite.position.lerp(aim,1-Math.exp(-18*(t-last)));
  }else{
   const a=t*.49+i*Math.PI/5,r=2.65+.32*Math.sin(phase*.47);
   sprite.position.set(treeX+r*Math.sin(a),y+2.63+.94*Math.sin(i*4.3+t*.81)+.21*Math.sin(phase),treeZ+r*Math.cos(a));
  }
  const size=!follows?.88:flock?Math.max(.59,.325*reach):Math.max(.94,.31*reach);
  sprite.scale.set(size*(.93+.07*Math.sin(13*t+i)),size,1);
  sprite.material.rotation=.12*Math.sin(phase);
 });
 last=t;
}
