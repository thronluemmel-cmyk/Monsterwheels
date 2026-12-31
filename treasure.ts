import * as T from "three";
import {scene,ground,blocked,part,batch} from "./world";

const word="ABENTEUER", key="monster-wheels.treasure.abenteuer.v1";
const locations=[
 [30,12],[-406,-292],[437,-422],[84,130],[-142,41],
 [350,239],[22,324],[159,548],[-36,-390]
];
const display=document.getElementById("treasure")!;
let found=0;
try{
 const saved=Number(localStorage.getItem(key));
 if(Number.isInteger(saved)&&saved>=0&&saved<1<<word.length)found=saved;
}catch{}
function showWord(latest=-1){
 display.replaceChildren(...Array.from(word,(letter,i)=>{
  const tile=document.createElement("span");
  if(found & (1<<i))tile.textContent=letter;
  if(i===latest)tile.className="newLetter";
  return tile;
 }));
 display.setAttribute("aria-label","Schatzsuche "+Array.from(word,(c,i)=>found&(1<<i)?c:"frei").join(" "));
}
showWord();
const gold=0xffbf32,dark=0x422038,wood=0xb9481b;
const base=new T.Group(),top=new T.Group();
part(base,0,.27,0,1.24,.53,.8,dark);
for(const side of [-1,1]){
 for(let i=0;i<3;i++)part(base,0,.14+i*.14,side*.408,1.21,.118,.027,i%2?0xe36620:wood);
 part(base,side*.626,.27,0,.035,.43,.75,wood);
 for(const x of [-.47,.47]){
  part(base,x,.3,side*.44,.114,.5,.054,gold);
  for(const h of [.16,.41])part(base,x,h,side*.476,.046,.046,.025,dark);
 }
 part(base,0,.47,side*.47,.255,.27,.07,gold);
 part(base,0,.476,side*.513,.065,.114,.02,dark);
}
for(const h of [.055,.533])part(base,0,h,0,1.34,.081,.92,gold);
const arc=new T.CylinderGeometry(.44,.44,1,16,1,false,0,Math.PI).rotateZ(Math.PI/2);
part(top,0,0,.44,1.28,.84,1,wood,arc);
for(const x of [-.596,-.42,.42,.596])part(top,x,0,.44,.091,.9,1.05,gold,arc);
part(top,0,.018,.44,1.34,.065,.94,dark);
batch(base);batch(top);
function glyph(text:string){
 const c=document.createElement("canvas");c.width=c.height=128;
 const pen=c.getContext("2d")!;
 pen.font="900 99px sans-serif";pen.textAlign="center";pen.textBaseline="middle";
 pen.lineJoin="round";pen.lineWidth=10;pen.strokeStyle="#742b12";pen.fillStyle="#ffdf53";
 pen.strokeText(text,64,70);pen.fillText(text,64,70);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 return new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}));
}
const star=glyph("✦");
const treasures=locations.map(([x,z],i)=>{
 const root=base.clone(),lid=top.clone(),spark=star.clone();
 root.position.set(x,ground(x,z)+.04,z);
 lid.position.set(0,.57,-.44);
 root.add(lid,spark);scene.add(root);
 const opened=!!(found&(1<<i));
 if(opened)lid.rotation.x=-1.95;
 return {root,lid,spark,opened,when:-1};
});
export function treasureFrame(t:number,p:T.Vector3){
 for(const [i,item] of treasures.entries()){
  const {root,lid,spark,opened,when}=item;
  root.visible=p.distanceToSquared(root.position)<85*85;
  if(!root.visible)continue;
  if(opened){
   const age=t-when;
   lid.rotation.x=-1.95*(1-Math.pow(1-Math.min(1,age*2.7),3));
   spark.visible=when>=0&&age<2.1;
   spark.position.set(0,.62+Math.min(1,age*1.6)+.25*age,0);
   spark.scale.setScalar(Math.min(1.05,age*4));
  }else{
   spark.position.set(.32,1.23+.085*Math.sin(3*t+i),.04);
   spark.scale.setScalar(.39+.14*Math.sin(5*t+i));
   spark.visible=true;
  }
 }
}
// A little extra hit area for fingers. Only check line of sight on taps.
const center=new T.Vector3(),screen=new T.Vector3(),sample=new T.Vector3();
export function tapTreasure(camera:T.PerspectiveCamera,x:number,y:number,win:(p:T.Vector3)=>void){
 for(const [i,item] of treasures.entries()){
  if(item.opened||!item.root.visible)continue;
  center.copy(item.root.position);center.y+=.53;
  const d=camera.position.distanceTo(center);
  screen.copy(center).project(camera);
  if(screen.z< -1||screen.z>1||d>85)continue;
  const radius=Math.max(24,.81*innerHeight*camera.projectionMatrix.elements[5]/(2*d));
  if(Math.hypot((1+screen.x)*innerWidth/2-x,(1-screen.y)*innerHeight/2-y)>radius)continue;
  let hidden=false;
  for(let step=.45;step<d-.45;step+=.4){
   sample.lerpVectors(camera.position,center,step/d);
   if(sample.y<ground(sample.x,sample.z)||blocked(sample.x,sample.z,.025,sample.y,true,false,true)){
    hidden=true;break;
   }
  }
  if(hidden)continue;
  item.opened=true;
  item.when=performance.now()/1000;
  item.spark.material=glyph(word[i]).material;
  found|=1<<i;
  try{localStorage.setItem(key,String(found))}catch{}
  showWord(i);
  if(found===(1<<word.length)-1){
   try{localStorage.setItem(finishKey,String(i))}catch{}
   win(item.root.position);
  }
  return true;
 }
 return false;
}

const finishKey=key+".last";
export function rewardChest(){
 if(found!==(1<<word.length)-1)return;
 let index=0;
 try{index=Number(localStorage.getItem(finishKey))}catch{}
 return (treasures[index]??treasures[0]).root.position;
}
