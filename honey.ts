import * as T from "three";
import {part} from "./world";

// Artwork based on the supplied Guld Korn box. Transparent decals keep the metallic finish.
function decal(bear:boolean){
 const sheet=document.createElement("canvas");
 sheet.width=768;sheet.height=512;
 const c=sheet.getContext("2d")!,gold="#ffb31c",brown="#391915",red="#d50b24";
 function oval(x:number,y:number,w:number,h:number,color:string,a=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,Math.PI*2);c.fill();
 }
 function bee(x:number,y:number){
  c.save();c.translate(x,y);c.rotate(-.25);
  for(const s of [-1,1]) oval(0,-38,12,30,"white",s*.66);
  oval(0,0,55,31,gold);
  for(const i of [-27,-5])oval(i,0,7,26,brown);
  oval(27,-5,5,6,brown);c.restore();
 }
 if(bear){
  for(const s of [-1,1]){
   const x=384+s*205;
   oval(x,111,102,88,gold);oval(x,111,94,80,brown);oval(x,111,55,46,gold);
  }
  oval(384,261,251,238,gold);oval(384,261,241,228,brown);
  for(const s of [-1,1]){
   const x=384+s*80;
   oval(x,255,96,106,gold);oval(x,245,40,32,"white");oval(x+9,252,22,18,brown);
  }
  oval(384,352,157,101,gold);oval(384,301,52,32,brown);
  oval(279,373,23,52,red,-.6);
  c.beginPath();c.moveTo(278,387);c.quadraticCurveTo(383,464,500,362);
  c.strokeStyle=brown;c.lineWidth=13;c.lineCap="round";c.stroke();
  for(const x of [342,361,407,426])oval(x,352+8*Math.sin(x),5,5,brown);
  bee(79,280);bee(689,346);
 }else{
  oval(384,256,345,212,"#fff9e8");
  for(let i=0;i<14;i++){
   const a=i*Math.PI/7;oval(384+276*Math.cos(a),256+161*Math.sin(a),94,88,"#fff9e8");
  }
  c.save();c.translate(384,261);c.rotate(-.075);
  c.lineJoin="round";c.lineWidth=10;c.strokeStyle=c.fillStyle=red;c.textAlign="center";
  c.font="900 211px sans-serif";
  for(const [text,y] of [["Guld",-9],["Korn",167]] as const){
   c.strokeText(text,0,y,520);c.fillText(text,0,y,520);
  }
  c.restore();bee(75,88);bee(685,422);
 }
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshBasicMaterial({map,alphaTest:.35});
}
let logo:T.MeshBasicMaterial,mascot:T.MeshBasicMaterial;
const ball=new T.SphereGeometry(.5,18,12);
export function honey(body:T.Group,h:number,truck:boolean){
 logo??=decal(false);mascot??=decal(true);
 function badge(mat:T.MeshBasicMaterial,x:number,y:number,z:number,w:number,d:number,angle?:number){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),mat);
  m.position.set(x,h+y,z);
  if(angle===undefined)m.rotation.set(-Math.PI/2,Math.PI,0,"YXZ");
  else m.rotation.y=angle;
  body.add(m);
 }
 const roof=truck?1.035:.905,hood=truck?.50:.393;
 badge(logo,0,roof+.01,-.29,1.67,1.33);
 badge(mascot,0,hood,1.53,1.78,1.31);
 for(const s of [-1,1]){
  badge(logo,s*1.056,.1,0,truck?1.03:1.04,truck?.64:.49,s*Math.PI/2);
  for(let i=0;i<4;i++) part(body,s*1.053,h+.34,1.28+i*.19,.038,.15+.18*Math.cos(4*i),.2,0xffb813,ball);
  if(truck){
   part(body,s*.8,h+roof+.19,-.6,.59,.56,.25,0x401913,ball);
   for(const a of [-1,1])part(body,s*.8,h+roof+.19,-.6+a*.087,.4,.36,.1,0xffb813,ball);
  }
 }
 if(truck)part(body,0,h+.64,-1.96,2.38,.13,.42,0xd40927);
 if(truck)for(const s of [-1,1])part(body,s*.77,h+.54,-1.96,.12,.32,.13,0xffb813);
}
