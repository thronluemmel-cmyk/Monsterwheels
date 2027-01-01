import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {part,batch,sign,ground,blocked,shore} from "./world";

const grey=0x75797e, trim=0x20232b, rubber=0x141619, silver=0xc6ced4, glass=0x203443;
const round=new RoundedBoxGeometry(1,1,1,2,.14),disc=new T.CylinderGeometry(.5,.5,1,32);
const pi=Math.PI;
export function bigster(){
 const root=new T.Group(),body=new T.Group(),wheels:T.Group[]=[];
 root.add(body);root.rotation.order="YXZ";root.userData.bigster=true;
 const box=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>
  part(body,x,y,z,w,h,d,c,round);
 // Cross sections follow the folded shoulders, inset glass and sloping windscreen.
 function shell(rows:number[][],color:number){
  const vertices:number[]=[];
  const ring=([y,w,rear,nose,k]:number[])=>[
   [-w+k,y,nose],[w-k,y,nose],[w,y,nose-k],[w,y,rear+k],
   [w-k,y,rear],[-w+k,y,rear],[-w,y,rear+k],[-w,y,nose-k]];
  const rings=rows.map(ring);
  for(let n=1;n<rings.length;n++){
   const a=rings[n-1],b=rings[n];
   for(let i=0;i<8;i++){
    const j=(i+1)%8;
    vertices.push(...a[i],...a[j],...b[j],...a[i],...b[j],...b[i]);
   }
  }
  const cap=rings[rings.length-1];
  for(let i=1;i<7;i++)vertices.push(...cap[0],...cap[i],...cap[i+1]);
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));geo.computeVertexNormals();
  body.add(new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:color===glass?.16:.32,metalness:.28})));
 }
 shell([[.29,.94,-2.21,2.24,.17],[.53,1.02,-2.29,2.31,.17],[.71,1.04,-2.32,2.32,.16]],trim);
 shell([[.51,1.02,-2.3,2.32,.18],[1.04,1.065,-2.34,2.34,.19],[1.17,1.02,-2.31,2.3,.16],[1.23,.97,-2.29,2.16,.19]],grey);
 shell([[1.22,.984,-2.28,1.09,.12],[1.79,.854,-2.03,.37,.11]],glass);
 shell([[1.78,.877,-2.09,.42,.14],[1.86,.842,-2.03,.35,.13]],grey);
 const led=0xf5ffff,red=0xff2525;
 box(0,.99,2.34,1.99,.23,.069,rubber);
 box(0,.53,2.314,1.62,.35,.079,rubber);
 for(let i=0;i<4;i++)box(0,.406+i*.079,2.36,1.42,.022,.03,trim);
 box(0,.29,2.27,1.73,.11,.14,0x444953);
 box(0,1.78,-2.096,1.75,.086,.31,trim);
 box(0,1.765,-2.256,.72,.035,.02,red);
 box(0,.395,-2.31,1.53,.125,.11,silver);
 sign(body,"D A C I A",0,1.02,-2.36,.74,.126,pi,"#171920");
 sign(body,"ABENTEUER",0,.72,-2.363,.61,.144,pi,"#1b2431");
 sign(body,"ABENTEUER",0,.756,2.385,.64,.14,0,"#171d25");
 for(const s of [-1,1]){
  box(s*.58,1.23,1.65,.105,.061,1.025,grey).rotation.y=s*.105;
  box(s*.927,1.5,.686,.108,.947,.093,grey).rotation.set(-.886,0,s*.175);
  for(const z of [-1.52,-.559]){
   box(s*.926,1.505,z,.069,.6,.114,trim).rotation.z=s*.222;
  }
  box(s*.923,1.49,-1.96,.104,.63,.235,grey).rotation.set(.23,0,s*.22);
  box(s*1.04,1.314,.69,.32,.068,.082,trim);
  box(s*1.192,1.376,.675,.23,.164,.19,0xc58655);
  box(s*1.194,1.379,.58,.178,.116,.018,silver);
  box(s*1.055,.456,0,.129,.19,1.86,trim);
  box(s*1.075,.382,0,.105,.049,1.75,silver);
  for(const z of [-.61,.835]){
   box(s*1.055,.859,z,.019,.626,.015,trim);
   box(s*1.073,1.078,z-.86,.055,.05,.22,silver);
  }
  box(s*1.065,.822,.79,.055,.48,.166,trim);
  for(let j=0;j<3;j++)box(s*1.101,.765+.064*j,.79,.019,.02,.1,silver);
  // Split daytime running lights and linked centre badge
  for(const a of [-1,1]){
   box(s*.902,.99+a*.049,2.389,.155,.029,.028,led).rotation.z=a*s*.58;
   for(let j=0;j<3;j++)box(s*(.226+.106*j),.99+a*.038,2.382,.086,.017,.024,led);
   box(s*.099,.99+a*.038,2.39,.154,.034,.024,led).rotation.z=a*s*.55;
   box(s*.846,1.066+a*.083,-2.358,.24,.055,.038,red).rotation.z=s*a*.68;
  }
  box(s*.692,.99,2.385,.32,.046,.032,led);
  box(s*.619,1.066,-2.37,.314,.048,.045,red);
  box(s*.847,.649,2.325,.237,.19,.072,trim);
  box(s*.841,.684,2.37,.12,.038,.03,led);
  // Black arch mouldings and machined faces on five split spokes.
  for(const axle of [1.435,-1.435]){
   const w=new T.Group();w.position.set(s*.99,.458,axle);wheels.push(w);root.add(w);
   for(let j=0;j<9;j++){
    const a=pi*(j+.5)/9;
    box(s*1.065,.447+.547*Math.sin(a),axle+.547*Math.cos(a),.134,.115,.216,trim).rotation.x=-a-pi/2;
   }
   function wheelDisc(x:number,d:number,thickness:number,c:number){
    part(w,s*x,0,0,d,thickness,d,c,disc).rotation.z=pi/2;
   }
   wheelDisc(0,.916,.353,rubber);wheelDisc(.181,.635,.019,0x495056);
   wheelDisc(.195,.581,.027,trim);wheelDisc(.234,.142,.051,silver);
   for(let j=0;j<5;j++)for(const a of [-1,1]){
    const t=j*2*pi/5+a*.21;
    part(w,s*.216,.173*Math.cos(t),.173*Math.sin(t),.041,.235,.048,a>0?0x9ca3a9:0x565960,round).rotation.x=t+a*.18;
   }
   for(let j=0;j<24;j++){
    const t=j*pi/12;
    part(w,0,.446*Math.cos(t),.446*Math.sin(t),.33,.034,.083,0x252629).rotation.x=t;
   }
   batch(w);
  }
  box(s*.715,1.908,-.842,.078,.106,2.38,silver);
  for(const z of [-1.57,-.106])box(0,1.979,z,1.66,.08,.105,trim);
  for(const z of [-1.62,-.09])box(s*.779,2.152,z,.041,.272,.076,rubber);
 }
 // Closed soft-shell tent with a cinched perimeter seam.
 box(0,2.066,-.789,1.557,.116,2.376,rubber);
 box(0,2.204,-.789,1.54,.268,2.34,trim);
 box(0,2.324,-.789,1.52,.07,2.303,0x34363b);
 for(const s of [-1,1])sign(body,"TENTBOX",s*.779,2.208,-.868,.65,.142,s*pi/2,"#18191d");
 sign(body,"TENTBOX",0,2.2,.39,.61,.135,0,"#18191d");
 const path=new T.CatmullRomCurve3([[-.8,.29],[-.762,.45],[-.701,.797],[-.61,.851],[.61,.851],[.701,.797],[.762,.45],[.8,.29]].map(([x,y])=>new T.Vector3(x,y,2.464)));
 body.add(new T.Mesh(new T.TubeGeometry(path,42,.059,10,false),new T.MeshStandardMaterial({color:0x141519,roughness:.72})));
 for(const s of [-1,1])box(s*.79,.303,2.343,.12,.111,.32,rubber);
 batch(body);
 return {root,wheels,r:.458,radius:2.22,truck:false,yaw:pi,home:new T.Vector3(6,0,-6),name:"DACIA BIGSTER",max:37,color:grey,accent:0xb67e52};
}

// Search outward from the winning chest. Prefer a level patch visible from the player.
export function parkingPlace(chest:T.Vector3,viewer:T.Vector3,obstacles:{root:T.Object3D;radius:number}[]){
 let best: {pos:T.Vector3,yaw:number,score:number}|undefined;
 const toward=Math.atan2(viewer.x-chest.x,viewer.z-chest.z);
 for(let distance=3.35;distance<=23;distance+=1.2){
  for(let i=0;i<32;i++){
   const a=toward+pi*i/16,x=chest.x+Math.sin(a)*distance,z=chest.z+Math.cos(a)*distance;
   const y=ground(x,z),pos=new T.Vector3(x,y,z);
   if(blocked(x,z,2.38,y,false)||shore(x,z)<2.7||
     obstacles.some(o=>o.root.position.distanceTo(pos)<o.radius+2.55))continue;
   const yaw=Math.atan2(viewer.x-x,viewer.z-z)+2.78;
   let grade=0;
   for(const u of [-1,1])for(const v of [-1.6,1.6]){
    const h=ground(x+u*Math.cos(yaw)+v*Math.sin(yaw),z-u*Math.sin(yaw)+v*Math.cos(yaw));
    grade=Math.max(grade,Math.abs(h-y));
   }
   if(grade>.65)continue;
   const score=distance+grade*6+Math.abs(Math.cos(a-toward))*1.6+Math.abs(y-chest.y)*.65;
   if(!best||score<best.score)best={pos,yaw,score};
  }
  if(best&&best.score<distance+1.2)break;
 }
 return best;
}
