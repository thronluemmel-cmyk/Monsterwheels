import {clubhouse} from "./clubhouse";
import * as T from "three";
import {kit} from "./coachwork";
import {model} from "./bikes";
import {scene,sign,pi} from "./world";
const steel=0x465167,soot=0x1b202b,chrome=0xcad3dc,red=0xc63322,orange=0xff7514,cream=0xffe6a3;
const cyl=new T.CylinderGeometry(.5,.5,1,16),orb=new T.SphereGeometry(.5,12,8);
const club=new T.Group();
club.position.set(-51,0,-2);
scene.add(club);
const {add,make}=kit();
add(0,.021,-2,25,.07,24,0x59606b);
add(0,.067,-7,22,.036,14,0x777e84);
for(let j=-5;j<=5;j++){
 add(j*2,.09,-7,.025,.01,14,steel);
 add(0,.09,j-7,22,.01,.025,steel);
}
for(const s of [-1,1]){
 add(s*10.9,3,-7,.4,6,14,soot);
 for(let i=0;i<34;i++)add(s*10.9,3,-.25-i*.41,.54,5.9,.13,steel);
 for(let i=0;i<3;i++)add(s*(7.8+i*1.1),.065,4,.65,.012,3,cream,0,-s*.55);
}
add(0,3,-14,22,6,.45,0x702d25);
for(let j=0;j<14;j++)for(let i=-9;i<9;i++)
 add(i*1.2+.3+(j%2)*.6,.24+.417*j,-13.75,1.15,.38,.08,[0x9c4939,0x813c32,0xad5941][(18+i+j*5)%3]);
add(0,6.1,-6.8,23,.34,15,soot);
for(let j=0;j<5;j++)add(0,5.76,-.55-j*3.1,22,.34,.19,steel);
for(let i=0;i<4;i++){
 const x=-10.5+i*7;
 add(x,3,0,.63,6,.7,soot);
 add(x,3,.37,.31,5.8,.07,red);
 for(let j=0;j<5;j++)add(x,.36+j*.29,.43,.48,.14,.045,cream,0,0,.27);
}
add(0,6.02,.16,22.72,1.42,.84,soot);
for(const y of [5.36,6.68])add(0,y,.622,22.74,.092,.09,orange);
// Enamel fascia with a winged wolf badge above the three service bays.
const plate=document.createElement("canvas");plate.width=2048;plate.height=196;
const ctx=plate.getContext("2d")!;
ctx.fillStyle="#151922";ctx.fillRect(0,0,2048,196);
ctx.textAlign="center";ctx.font="italic 1000 135px Arial";
ctx.fillStyle="#fff0c8";ctx.fillText("IRON",490,146,550);ctx.fillText("WOLVES",1550,146,670);
for(const s of [-1,1]){
 ctx.save();ctx.translate(1024,0);ctx.scale(s,1);
 for(let j=0;j<3;j++){
  ctx.fillStyle=["#ff6015","#ffab34","#ffe3ae"][j];
  ctx.beginPath();ctx.moveTo(75,41+j*36);ctx.lineTo(267-j*46,41+j*36);ctx.lineTo(209-j*46,69+j*36);ctx.lineTo(86,69+j*36);ctx.fill();
 }
 ctx.fillStyle="#fff2ce";ctx.beginPath();ctx.moveTo(0,52);ctx.lineTo(45,48);ctx.lineTo(92,8);ctx.lineTo(75,86);ctx.lineTo(91,129);ctx.lineTo(55,117);ctx.lineTo(0,188);ctx.fill();
 ctx.fillStyle="#14151c";ctx.beginPath();ctx.moveTo(11,99);ctx.lineTo(62,71);ctx.lineTo(42,103);ctx.lineTo(19,111);ctx.fill();
 ctx.fillRect(0,143,18,14);ctx.restore();
}
const enamel=new T.CanvasTexture(plate);enamel.colorSpace=T.SRGBColorSpace;
const logo=new T.Mesh(new T.PlaneGeometry(18.25,1.54),new T.MeshBasicMaterial({map:enamel}));
logo.position.set(0,6.05,.84);club.add(logo);
sign(club,"BIKES",11.24,4.27,-6,9,1.9,pi/2,"#201e25");
const tire=new T.TorusGeometry(.45,.14,9,24);
for(const s of [-1,1]){
 add(s*9.95,6,.65,1,1,1,chrome,0,0,0,tire);
 for(let j=0;j<4;j++)add(s*9.95,6,.68,.08,1,.08,orange,0,0,j*pi/4);
 for(let j=0;j<10;j++)for(let n=0;n<2;n++)
   add(s*(.29+j*.59),5.14-n*.22,.25,.58,.215,.05,(j+n)%2?cream:soot);
}
const light=new T.MeshBasicMaterial({color:0xfff3cf});
const staff:{root:T.Group,arm:T.Group,legs:T.Group[],x:number}[]=[];
for(let i=0;i<3;i++){
 const x=(i-1)*7;
 for(const z of [-3,-9]){
  const lamp=new T.Mesh(new T.BoxGeometry(4.5,.1,.33),light);
  lamp.position.set(x,5.48,z);club.add(lamp);
 }
 for(let j=0;j<6;j++)add(x,5.12-j*.115,-.13,6.44,.095,.15,steel);
 add(x,.19,-6,4.48,.21,1.76,soot);
 add(x,.94,-6,4.61,.17,1.69,red);
 for(const s of [-1,1]){
  add(x,.57,-6+s*.54,3.83,.14,.16,s>0?orange:steel,0,0,.19*s);
  add(x,.57,-6+s*.54,3.83,.14,.16,chrome,0,0,-.19*s);
 }
 for(let j=-5;j<=5;j++)add(x+j*.39,.94,-5.144,.21,.15,.02,cream,0,0,.35);
 for(const s of [-1,1])add(x+s*2.53,.1,-6,.08,.012,4,0xffbc22);
 add(x,.79,-12.7,5.86,1.46,1.45,red);
 add(x,1.58,-12.7,5.96,.14,1.55,steel);
 add(x,2.88,-13.54,5.64,2.34,.11,soot);
 for(let j=-5;j<=5;j++){
  const u=x+j*.46;
  add(u,3.19,-13.41,.094,.72,.07,chrome,0,0,.26);
  add(u-.112,3.54,-13.4,.24,.21,.08,chrome,0,0,0,cyl);
  add(u,2.35,-13.41,.17,.43,.12,j%2?red:orange);
  for(let n=0;n<3;n++)add(u,.48+n*.36,-11.96,.38,.052,.04,chrome);
 }
 sign(club,["RACING","CHOPPERS","STREET"][i],x,4.68,-13.37,5.38,1.04);
 const root=new T.Group(),arm=new T.Group(),legs:T.Group[]=[],k=kit(),skin=[0xa76648,0xe7a875,0x764633][i];
 k.add(0,1.16,0,.61,.8,.44,soot);
 k.add(0,1.37,-.23,.54,.12,.02,orange);
 k.add(0,1.82,0,.53,.58,.52,skin,0,0,0,orb);
 k.add(0,1.99,0,.57,.23,.55,red,0,0,0,orb);
 k.add(0,1.94,.23,.49,.055,.34,red);
 k.add(0,1.8,.23,.42,.113,.07,soot);
 k.add(-.365,1.24,.074,.15,.55,.18,skin,-.29);
 k.add(0,.87,0,.65,.147,.46,0x56352a);
 k.make(root);
 const tool=kit();
 tool.add(0,-.28,0,.18,.61,.19,skin);
 tool.add(0,-.56,.04,.22,.21,.21,soot);
 tool.add(0,-.66,.08,.075,.47,.093,chrome);
 tool.add(0,-.91,.08,.18,.13,.09,chrome);
 tool.make(arm);arm.position.set(.36,1.5,0);root.add(arm);
 for(const s of [-1,1]){
  const leg=new T.Group(),l=kit();
  l.add(0,-.37,0,.239,.73,.28,0x253859);l.add(0,-.74,.07,.29,.2,.44,soot);l.make(leg);
  leg.position.set(s*.175,.84,0);root.add(leg);legs.push(leg);
 }
 club.add(root);staff.push({root,arm,legs,x});
}
for(const s of [-1,1])for(let i=0;i<4;i++)add(s*9.6,.3+i*.39,-10.7,1.31,1.31,1.3,soot,pi/2,0,0,tire);
const bx=-9.34,bz=.69;
add(bx,.78,bz,1.24,1.46,1.24,0x833927,0,0,0,cyl);
for(const y of [.12,.51,1.11,1.51])add(bx,y,bz,1.32,.081,1.32,soot,0,0,0,cyl);
for(let i=0;i<12;i++){
 const a=i*pi/6;
 add(bx+.62*Math.sin(a),.8,bz+.62*Math.cos(a),.11,.21,.06,orange,0,a);
}
make(club);
const fire=new T.Group();club.add(fire);fire.position.set(bx,1.48,bz);
for(let j=0;j<12;j++){
 const m=new T.Mesh(new T.ConeGeometry(.224,1,7).translate(0,.5,0),new T.MeshBasicMaterial({color:[0xff5311,0xff9816,0xffef6a][j%3]}));
 m.position.set(Math.sin(j*2.4)*.39,0,Math.cos(j*2.4)*.39);fire.add(m);
}
for(let i=0;i<15;i++){
 const spark=new T.Mesh(new T.OctahedronGeometry(.034),new T.MeshBasicMaterial({color:0xffbe38}));
 fire.add(spark);
}
const glow=new T.Mesh(new T.CircleGeometry(1.75,24).rotateX(-pi/2),new T.MeshBasicMaterial({color:orange,transparent:true,opacity:.32,depthWrite:false}));
glow.position.set(bx,.092,bz);club.add(glow);
export const yard=clubhouse(club);
let ready=false;
export function animateClub(t:number,p:T.Vector3){
 club.visible=p.distanceToSquared(club.position)<145**2;
 if(!club.visible)return;
 if(!ready&&p.distanceToSquared(club.position)<88**2){
  for(let i=0;i<3;i++){
   const bike=model([0,7,14][i]).root.clone();
   bike.position.set((i-1)*7,1.04,-6);bike.rotation.y=1.19;club.add(bike);
  }
  ready=true;
 }
 if(p.distanceToSquared(club.position)>65**2)return;
 yard.step(t,p);
 glow.material.opacity=.3+.08*Math.sin(13*t);
 fire.children.forEach((f,j)=>{if(j>=12){
   const u=(t*.63+j*.347)%1;
   f.position.set(.56*Math.cos(j+u),.74+1.55*u,.48*Math.sin(5*j+u));f.scale.setScalar(1-u);return
  }
  f.scale.y=1+.44*Math.sin(j+8*t)+.21*Math.sin(14*t+j*7);f.rotation.z=.24*Math.sin(t*7+j)});
 staff.forEach(({root,arm,legs,x},i)=>{
  const phase=(t+4.8*i)%14,working=phase<6,travel=phase>=6&&phase<9||phase>=11;
  const u=working?0:phase<9?(phase-6)/3:phase<11?1:(14-phase)/3;
  root.position.set(x+2.01-1.6*u,.1,-4.47-6.64*u);
  // Walk around the end of the lift before heading to the tool wall.
  root.position.x+=1.46*Math.min(1,u*5,(1-u)*3);
  root.rotation.y=working?pi+.52:phase<9?pi:phase<11?pi:0;
  root.rotation.x=working?.24+.06*Math.sin(t*6):0;
  arm.rotation.x=travel?.33*Math.cos(t*9):-1.09+.37*Math.sin(t*7+i);
  legs.forEach((leg,j)=>leg.rotation.x=travel?.47*Math.sin(t*9+j*pi):0);
 });
}
