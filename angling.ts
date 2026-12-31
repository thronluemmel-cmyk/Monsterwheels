import * as T from "three";
import {boat} from "./adventure";
import {part,white,orange,black} from "./world";
import {group,line,V,orb} from "./frontier";
export const bait=[
 "Tauwurm|Aal,Schleie,Barsch","Made|Rotauge,Brasse","Mais|Karpfen,Brasse","Brot|Rotfeder,Karpfen","Teig|Forelle,Schleie",
 "Käse|Barbe,Döbel","Boilie|Karpfen,Graskarpfen","Pellet|Wels,Karpfen","Kartoffel|Karpfen,Schleie","Hanf|Rotauge,Barbe",
 "Bienenmade|Forelle,Saibling","Köderfisch|Hecht,Zander","Garnele|Aal,Barsch","Mistwurm|Schleie,Aal","Heuschrecke|Döbel,Forelle",
 "Spinner|Barsch,Forelle","Blinker|Hecht,Seeforelle","Gummifisch|Zander,Barsch","Wobbler|Hecht,Rapfen","Popper|Rapfen,Barsch",
 "Jerkbait|Hecht","Kunstfliege|Äsche,Forelle","Nymphe|Saibling,Äsche","Twister|Barsch,Zander","Gummifrosch|Hecht,Wels"
].map(v=>v.split("|"));
const key="mw.angler.1";
export let bag={rod:false,owned:[] as number[],choice:0,fish:[] as string[]};
try{
 const saved=JSON.parse(localStorage.getItem(key)||"{}");
 bag.rod=saved.rod===true;
 if(Array.isArray(saved.owned))bag.owned=Array.from(new Set<number>(saved.owned.filter((n:unknown)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<bait.length)));
 bag.choice=bag.owned.includes(saved.choice)?saved.choice:bag.owned[0]??0;
 if(Array.isArray(saved.fish))bag.fish=saved.fish.filter((name:unknown)=>typeof name==="string"&&name.length>0);
}catch{}
export function save(){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}

export const tackle=group(0,0,boat);tackle.visible=false;
const start=new V(.4,1.08,0),tip=new V(2.15,3.04,1.3);
line(tackle,start,tip,.074,black);line(tackle,start,start.clone().lerp(tip,.29),.105,orange);
const thread=line(tackle,tip,new V(4.5,0,2.1),.018,white);
const float=group(4.5,2.1,tackle);
part(float,0,.2,0,.29,.45,.29,orange,orb);part(float,0,.44,0,.09,.58,.09,white);
part(float,0,.72,0,.13,.21,.13,0xff293a);
// The ripple stays on the surface as the float dives.
const ripple=new T.Mesh(new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,side:T.DoubleSide}));
ripple.rotation.x=-Math.PI/2;
tackle.add(ripple);
const lineEnd=new V(),direction=new V(),vertical=new V(0,1,0);
const catchModel=group(1.48,.06,tackle,2);
const tail=group(0,0,catchModel);
const profiles:Record<string,[number,number,number,number,number]>={
 // Body depth, back, flank, fins, tail fork
 Aal:[.105,0x243b35,0x93965e,0x857851,.05],
 Schleie:[.31,0x203e33,0x92a24c,0x645433,.25],
 Barsch:[.32,0x24432e,0xb7c94a,0xff5726,.53],
 Rotauge:[.28,0x295a67,0xc0d4c7,0xf14c29,.62],
 Brasse:[.42,0x544e38,0xc4ad6f,0x676056,.72],
 Karpfen:[.365,0x493d23,0xe4aa43,0xb76321,.48],
 Rotfeder:[.315,0x395438,0xf1cd66,0xe53a26,.62],
 Forelle:[.235,0x294942,0xd29689,0xb87743,.3],
 Barbe:[.206,0x4a5536,0xcab16c,0xe27834,.58],
 Döbel:[.265,0x22433f,0xafbd9c,0xe86d28,.53],
 Graskarpfen:[.25,0x405941,0xadb879,0x84784c,.57],
 Wels:[.22,0x172b32,0x718078,0x8c5338,.13],
 Saibling:[.222,0x13414b,0x669688,0xe75231,.41],
 Hecht:[.17,0x223e2e,0x799944,0xd49429,.45],
 Zander:[.218,0x2d4944,0xa7b27c,0xb19d60,.46],
 Seeforelle:[.244,0x154358,0x9fc3c9,0x677c88,.35],
 Rapfen:[.23,0x20485a,0xabc8d2,0x7d939a,.7],
 Äsche:[.232,0x263953,0x959daa,0x9d4656,.51]
};
const skin=document.createElement("canvas");skin.width=512;skin.height=192;
const paint=skin.getContext("2d")!,map=new T.CanvasTexture(skin);
map.colorSpace=T.SRGBColorSpace;
const enamel=new T.MeshStandardMaterial({map,roughness:.36,metalness:.1,side:T.DoubleSide});
const finPaint=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.46});
const body=new T.Mesh(new T.BufferGeometry(),enamel);
const blades=new T.Mesh(new T.BufferGeometry(),finPaint);
const fan=new T.Mesh(new T.BufferGeometry(),finPaint);
catchModel.add(body,blades);tail.add(fan);
const eyes=[-1,1].map(s=>{
 const eye=group(0,0,catchModel);
 part(eye,0,0,0,.146,.146,.084,0x152334,orb);
 part(eye,0,0,s*.02,.116,.116,.078,0xffbe30,orb);
 part(eye,.008,0,s*.042,.078,.078,.054,black,orb);
 part(eye,.024,.021,s*.066,.023,.023,.015,white,orb);
 return eye;
});
const whiskers=group(0,0,catchModel);
for(const s of [-1,1]){
 const a=new V(.93,-.045,.04*s),b=new V(.82,-.1,.24*s);
 line(whiskers,a,b,.018,black);line(whiskers,b,new V(.58,-.23,.36*s),.012,black);
}
const css=(v:number)=>"#"+v.toString(16).padStart(6,"0");
let shown="",caughtAt=0;
function sculpt(name:string){
 if(name===shown)return;shown=name;
 const [h,back,flank,fin,fork]=profiles[name];
 const eel=name==="Aal",pike=name==="Hecht",cat=name==="Wels",perch=name==="Barsch"||name==="Zander";
 const trout=["Forelle","Saibling","Seeforelle"].includes(name);
 const gradient=paint.createLinearGradient(0,0,0,192);
 gradient.addColorStop(0,css(back));gradient.addColorStop(.52,css(flank));gradient.addColorStop(.93,name==="Saibling"?"#ff9855":"#fff2cd");
 paint.fillStyle=gradient;paint.fillRect(0,0,512,192);
 if(!eel&&!cat){
  paint.strokeStyle="rgba(31,35,22,.29)";paint.lineWidth=1.6;
  for(let j=0;j<13;j++)for(let i=0;i<24;i++){
   paint.beginPath();paint.arc(i*17+j%2*8,9+j*14,9,1.9,4.38);paint.stroke();
  }
 }
 if(perch)for(let k=0;k<7;k++){
  const x=58+k*51;
  paint.fillStyle="rgba(8,32,31,.65)";paint.beginPath();paint.moveTo(x,0);paint.lineTo(x+30,0);
  paint.lineTo(x+2,125-k%3*17);paint.closePath();paint.fill();
 }
 if(trout||pike||cat)for(let i=0;i<79;i++){
  const x=18+(i*157)%383,y=7+i*83%119;
  paint.fillStyle=pike||cat||name==="Saibling"?"#fbe484":"#172434";
  paint.beginPath();paint.ellipse(x,y,pike?7:3+i%3,3+i%2,0,0,Math.PI*2);paint.fill();
  if(name==="Forelle"&&i%3===0){paint.strokeStyle="#ffe7aa";paint.stroke();paint.fillStyle="#e53821";paint.fill()}
 }
 paint.strokeStyle="#ffffff55";paint.lineWidth=2;paint.beginPath();paint.moveTo(0,105);paint.lineTo(412,92);paint.stroke();
 paint.strokeStyle="#302b27aa";paint.lineWidth=4;paint.beginPath();
 paint.moveTo(423,40);paint.bezierCurveTo(383,86,395,149,433,165);paint.stroke();
 paint.beginPath();paint.moveTo(511,109);paint.lineTo(pike?440:466,126);paint.stroke();
 map.needsUpdate=true;
 const points:number[]=[],uv:number[]=[],index:number[]=[];
 const rings=[[0,.22],[.1,.31],[.26,.66],[.49,1],[.68,.98],[.79,.83],[.88,.67],[.96,.4],[1,.025]];
 const width=cat?.21:eel?.086:Math.min(.185,h*.68);
 rings.forEach(([u,f],j)=>{
  const radius=eel?.2+.8*Math.sin(Math.PI*u*.76):pike&&u>.81?.36:f;
  for(let k=0;k<24;k++){
   const a=k*Math.PI/12,cos=Math.cos(a);
   points.push(-.76+1.72*u,h*radius*cos+(pike&&u>.81?-.035:0),width*Math.sin(a)*radius);
   uv.push(u,(1+cos)*.5);
   if(j){const b=j*24+k,c=j*24+(k+1)%24;index.push(b-24,b,c,c,c-24,b-24)}
  }
 });
 body.geometry.dispose();
 body.geometry=new T.BufferGeometry().setAttribute("position",new T.Float32BufferAttribute(points,3)).setAttribute("uv",new T.Float32BufferAttribute(uv,2)).setIndex(index);
 body.geometry.computeVertexNormals();
 eyes.forEach((eye,i)=>{eye.position.set(pike?.614:.703,h*.25,(i?1:-1)*width*(pike?.74:.67));eye.scale.setScalar(eel?.55:pike?.8:1)});
 whiskers.visible=cat||name==="Barbe"||name==="Karpfen";
 whiskers.scale.z=cat?1:.56;
 finPaint.color.setHex(fin);
 const verts:number[]=[],tailVerts:number[]=[];
 function triangle(a:number[],b:number[],c:number[]){verts.push(...a,...b,...c)}
 const ridge=perch?10:7,base=pike?-.57:eel?-.72:-.27;
 const spanX=pike?.34:eel?1.06:perch?.69:.53;
 const ridgePoint=(u:number)=>{
  const tip=name==="Äsche"?2.45:perch?1.93:eel?1.09:1.55;
  const edge=eel?.32+.72*u:1;
  return [base+spanX*u-.04,h*edge*(.68+(tip-.68)*Math.sin(Math.PI*u)**.65),0];
 };
 for(let j=0;j<ridge;j++){
  const x=base+j*spanX/ridge;
  const a=[x,h*.23,0],b=[x+spanX/ridge,h*.23,0],c=ridgePoint(j/ridge),d=ridgePoint((j+1)/ridge);
  triangle(a,b,c);triangle(b,c,d);
  if(perch)triangle(a,c,[c[0]-.048,c[1]+.085,0]);
 }
 for(const s of [-1,1]){
  triangle([.36,0,s*width],[.45,-h*.23,s*width*.79],[.05,-h*1.14,s*width*1.82]);
  triangle([-.09,-h*.75,0],[.12,-h*.8,0],[-.18,-h*1.55,s*.07]);
 }
 const span=eel?.066:Math.min(.345,h*1.25);
 for(let i=0;i<20;i++){
  const point=(k:number)=>[-.37+(eel?.26*Math.abs(k/10-1):0)+.24*fork*(1-Math.abs(k/10-1)),span*(k/10-1),0];
  tailVerts.push(.12,0,0,...point(i),...point(i+1));
 }
 for(const [mesh,v] of [[blades,verts],[fan,tailVerts]] as const){
  mesh.geometry.dispose();mesh.geometry=new T.BufferGeometry().setAttribute("position",new T.Float32BufferAttribute(v,3));mesh.geometry.computeVertexNormals();
 }
 tail.position.x=-.76;
}
export let reveal=0;
let elapsed=0,bite=0;
export let result="";
export function cast(){
 result="";reveal=0;elapsed=0;bite=3+Math.random()*4;tackle.visible=true;catchModel.visible=false;
}
export function fishFrame(dt:number){
 if(!tackle.visible)return;
 elapsed+=dt;
 if(elapsed>bite+3.1){bite=elapsed+2+Math.random()*3}
 const u=Math.min(1,elapsed/.58),hooked=!!result;
 float.visible=!hooked;
 const age=elapsed-caughtAt;
 reveal=hooked?T.MathUtils.smoothstep(age,0,.95):0;
 if(hooked){
  const u=T.MathUtils.smoothstep(age,0,.72);
  catchModel.position.set(4.5-2.85*u,.2+1.83*u+.36*Math.sin(u*Math.PI)+.055*Math.sin(age*3),2.1-2.1*u);
  catchModel.rotation.set(.05*Math.cos(age*4),.15*Math.sin(age*3),.19+.066*Math.sin(age*4),"YXZ");
  tail.rotation.y=.51*Math.sin(age*9);
 }
 float.position.set(2.15+u*2.35,3.04*(1-u)+Math.sin(Math.PI*u)*.8+(elapsed>=bite?-1:.05*Math.sin(6*elapsed)),1.3+.8*u);
 ripple.visible=!hooked&&u===1;
 if(ripple.visible){
  const diving=elapsed>=bite;
  const phase=diving?((elapsed-bite)*1.6)%1:elapsed%1;
  ripple.position.set(float.position.x,.07,float.position.z);
  ripple.scale.setScalar(.23+phase*(diving?.84:.33));
  ripple.material.opacity=(1-phase)*(diving?1:.6);
 }
 const end=hooked?lineEnd.set(.94,-.01,0).applyQuaternion(catchModel.quaternion).add(catchModel.position):float.position;
 thread.position.lerpVectors(tip,end,.5);
 thread.scale.y=tip.distanceTo(end);
 thread.quaternion.setFromUnitVectors(vertical,direction.copy(end).sub(tip).normalize());

}
export function bites(){return tackle.visible&&!result&&elapsed>=bite}
export function hook(){
 if(!bites())return;
 const types=bait[bag.choice][1].split(",");
 result=types[Math.floor(Math.random()*types.length)];
 sculpt(result);caughtAt=elapsed;bag.fish.push(result);save();catchModel.visible=true;fishFrame(0);
}
// Local vector illustrations keyed by name, shared by shop and tackle box.
const ink="#163549",gold="#ffc331",cream="#fff3c2",pink="#ef746a",lime="#92d541",aqua="#48cdda";
const path=(d:string,c="none",stroke=ink,w=2.3)=>'<path d="'+d+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const oval=(x:number,y:number,r:number,h:number,c:string,w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'" stroke-width="'+w+'"/>';
const eye=(x:number,y:number)=>oval(x,y,4.6,4.6,"white")+oval(x-1,y,2,2,ink,0);
const repeat=(n:number,f:(i:number)=>string)=>Array.from({length:n},(_,i)=>f(i)).join("");
const worm=(d:string,c:string,w:number)=>path(d,"none",ink,w+4)+path(d,"none",c,w);
const grub=(c:string,head:string)=>repeat(6,i=>oval(15+i*8,35-14*Math.sin(i*.65),7,8+i*.27,c))+oval(59,40,6,6,head);
const hookArt=path("M28 34v13q0 12-9 2l-1-5 5 3m5 1q8 11 10-2l-4 2");
const fishTail=path("M49 29 66 18 62 32 66 45 49 36Z",gold);
const fishBody=(c:string)=>fishTail+path("M6 32Q24 11 54 30L54 35Q25 51 6 32Z",c)+path("M22 23q6 8 0 16M30 22l10-8 6 10",c)+eye(16,30);
const seed=(x:number,y:number)=>oval(x,y,7,9,"#a4a857")+path("M"+(x-1)+" "+(y-6)+"q-5 5 0 11","none",cream,1.8);
const art:Record<string,string>={
 Angel:worm("M9 51 Q27 9 57 8","#ff9033",3)+worm("M9 51 17 36","#9e6038",6)+oval(25,41,7,7,aqua)+path("M25 42l6 6h4M57 9v35q0 12-8 2l1-4")+oval(57,32,5,8,"white")+path("M52 32a5 8 0 0 1 10 0Z",pink),
 Tauwurm:worm("M8 41 C13 9 38 7 32 30 S52 60 63 21","#ee8b7b",9)+path("M14 19l7 6M28 32l8 3M43 40l3 9","none","#a84341"),
 Made:grub(cream,"#995537"),
 Mais:repeat(6,i=>'<rect x="'+(12+i%3*16)+'" y="'+(12+Math.floor(i/3)*17)+'" width="17" height="19" rx="6" fill="'+(i%2?gold:"#ffe868")+'"/>'),
 Brot:path("M16 48V31C-5 12 27 3 39 13C59 5 73 24 57 31V48Z","#d78033")+path("M22 44V29C9 21 21 13 36 20Q61 11 51 29V44Z",cream),
 Teig:oval(36,36,26,14,"#d49853")+path("M11 33Q17 16 28 20Q43 1 55 21Q73 35 48 39Q27 46 11 33Z","#ffe2a0")+path("M25 28q8-11 20-6","none","white",4),
 Käse:path("M9 29 42 10 63 23V46L9 50Z","#ffac22")+path("M9 29 42 10 63 23Z","#ffeb75")+oval(23,39,5,5,"#cb710f",0)+oval(48,33,4,4,"#cb710f",0)+oval(38,20,5,2,"#f0a000",0),
 Boilie:repeat(3,i=>oval(35+(i===1?-14:i===2?14:0),i===0?21:39,13,13,["#fd4c75",gold,"#ff7741"][i])+oval(31+(i===1?-14:i===2?14:0),i===0?16:34,4,3,"#fff4c9",0)),
 Pellet:repeat(3,i=>'<g transform="translate('+(16+i*20)+' '+(i===1?10:21)+') rotate('+(i-1)*15+')">'+path("M-8 4h16v20q-8 7-16 0Z","#965232")+oval(0,4,8,4,"#dba067")+'</g>'),
 Kartoffel:oval(35,31,26,19,"#d9a14e")+path("M17 28q4-9 12-9","none","#ffe493",5)+path("M31 33h2m10-11h1m1 16h2m-26 0h1","none","#854718",4),
 Hanf:seed(23,21)+seed(40,18)+seed(54,34)+seed(34,40)+seed(16,41),
 Bienenmade:grub("#ffcb53","#633a26")+path("M24 18v12m15-14v11m11-3-4 10","none","#925122",3),
 Köderfisch:fishBody("#96def0"),
 Garnele:path("M9 24Q35-2 55 20Q74 49 36 47L26 54 21 39 35 42Q53 28 23 30Z","#ff8d71")+path("M31 13l-6 15m17-13-7 14m16-9-9 11m14 2-12 3M20 31 12 42m16-12-8 12")+eye(19,22),
 Mistwurm:worm("M10 19Q35 6 33 30Q29 56 50 42Q62 30 49 23Q40 20 43 12","#da443e",8)+path("M21 12v8m8 10h8m7 11 4 7","none","#ffb456",3),
 Heuschrecke:path("M21 34 8 12m15 15 3-17M33 35 22 49m22-12 14 12h8")+path("M17 33q12-19 47 4Q29 48 17 33",lime)+worm("M33 36 47 16 57 46",lime,4)+oval(17,29,9,10,lime)+eye(14,26),
 Spinner:hookArt+path("M28 36V8l27 10")+oval(28,27,6,11,pink)+oval(50,27,10,16,gold)+path("M47 18q-6 9 0 16","none",cream,3),
 Blinker:hookArt+path("M26 40Q10 19 52 6Q69 33 26 40Z","#abcada")+path("M21 26 54 13 55 22 22 34Z","#f63f4d")+oval(48,13,2,2,ink),
 Gummifisch:fishBody(lime)+path("M42 25q8-7 11-13l-1 6")+path("M60 18v28","none","#ff6f20",7),
 Wobbler:hookArt+path("M17 33 6 48 24 40Z",aqua)+fishBody(gold)+path("M31 23v9m8-8v8m8-5v5","none",ink,3),
 Popper:hookArt+path("M10 13Q24 20 59 29L59 36Q30 42 10 41Z",pink)+oval(11,27,6,14,cream)+eye(25,26)+path("M58 31l9-10m-9 11h10m-10 2 9 8"),
 Jerkbait:hookArt+path("M5 33Q27 4 65 28L57 34Q25 44 5 33Z","#46b5ee")+path("M26 21l5 8m5-9 4 8m6-6 5 6")+eye(17,28),
 Kunstfliege:hookArt+path("M14 30Q10-6 37 24Q58-9 50 30Z","white")+oval(32,32,19,6,pink)+path("M49 32 65 18m-16 14 18-2m-18 2 14 10M23 27l4 10m5-10 4 10")+oval(13,32,5,5,ink),
 Nymphe:hookArt+path("M16 22 10 11m12 13 2-16m11 18 8-14m2 19 16-10m-14 9 17 10M31 30l11 12")+repeat(5,i=>oval(20+i*7,23+i*2,6,8-i,"#8a6931"))+oval(14,21,8,8,gold),
 Twister:path("M7 17H41Q67 11 64 34Q59 62 28 44Q56 43 47 31H7Z","#ff913b")+path("M17 18v12m7-12v12m7-12v12m7-12v12")+eye(10,24),
 Gummifrosch:path("M23 35 9 27 15 44 6 51m43-16 14-8-6 17 9 7","none",ink,6)+oval(36,30,19,18,lime)+oval(36,38,12,8,cream,0)+eye(24,16)+eye(48,16)+path("M26 26q10 8 20 0")
};
export function icon(name:string){
 return '<svg aria-hidden="true" viewBox="0 0 72 60" fill="none" stroke="'+ink+'" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+art[name]+'</svg>';
}
