import * as T from "three";
import {kit} from "./coachwork";
import {sign,pi} from "./world";

const ink=0x141820, leather=0x302a31, nickel=0xc5cfd7, gold=0xffba39;
const head=new T.SphereGeometry(.5,12,8),pipe=new T.CylinderGeometry(.5,.5,1,12);
const hoop=new T.TorusGeometry(.23,.035,6,18);
function biker(index:number){
 const group=new T.Group(),body=kit(),a=body.add;
 const skin=[0xc88255,0x985e3a,0xf1af82,0xd18d66][index];
 const trim=[0xc3262d,0xffac20,0x39b0b9,0xa46bff][index],hair=[0x4b2a1d,ink,0xe2a752,0x342220][index];
 const denim=[0x2b405c,ink,0x394251,0x253550][index];
 const legs:T.Group[]=[],arms:T.Group[]=[];
 a(0,1.22,0,.73,.92,.48,ink,0,0,0,head);
 a(0,1.14,0,.608,.58,.366,leather);
 a(0,1.22,.184,.23,.55,.02,trim);
 a(0,.889,0,.64,.115,.39,ink);
 a(0,.885,.213,.212,.115,.045,nickel);
 a(0,1.245,-.192,.43,.392,.021,ink);
 for(const side of [-1,1]){
  a(side*.077,1.29,-.211,.1,.18,.02,0xffe6b3,0,0,side*.4);
  a(side*.127,1.21,-.212,.194,.051,.02,gold,0,0,side*.34);
  a(side*.186,1.344,.193,.057,.37,.036,ink,0,0,-side*.27);
  a(side*.138,1.402,.218,.14,.058,.02,nickel);
  for(let n=0;n<4;n++)a(side*.249,1+n*.082,.198,.03,.03,.03,nickel);
  const leg=new T.Group(),l=kit();
  l.add(0,-.38,0,.264,.754,.297,denim);
  l.add(0,-.656,.032,.279,.316,.329,ink);
  l.add(0,-.79,.084,.307,.185,.468,leather);
  l.add(0,-.665,.03,.29,.047,.34,nickel);
  l.make(leg);leg.position.set(side*.167,.9,0);legs.push(leg);group.add(leg);
  const arm=new T.Group(),f=kit();
  f.add(0,-.126,0,.264,.325,.28,ink,0,0,0,head);
  f.add(0,-.393,.017,.19,.503,.21,skin,-.146,0,0,pipe);
  f.add(0,-.393,.02,.205,.056,.22,ink,-.146,0,0,pipe);
  f.add(0,-.64,.077,.22,.232,.24,ink,0,0,0,head);
  f.make(arm);arm.position.set(side*.383,1.49,0);arms.push(arm);group.add(arm);
 }
 a(0,1.576,0,.24,.25,.23,skin);
 a(0,1.81,0,.56,.63,.54,skin,0,0,0,head);
 a(0,1.84,.214,.514,.116,.103,ink,0,0,0,head);
 for(const s of [-1,1])a(s*.12,1.854,.262,.074,.025,.02,nickel,0,0,-.21);
 if(index!==2){
  a(0,1.623,.105,.48,index===0?.45:.31,.338,hair,0,0,0,head);
  a(0,1.717,.269,.148,.029,.028,skin);
 }else{
  a(0,1.727,.25,.1,.029,.029,leather);
  a(0,1.681,-.237,.53,.73,.304,hair,0,0,0,head);
 }
 if(index===1){
  for(let j=0;j<6;j++)a(0,2.14-j*.009,.161-.065*j,.112,.29,.109,trim,.18);
 }else{
  a(0,2.001,-.017,.585,.285,.535,index===3?ink:trim,0,0,0,head);
  a(0,1.956,-.006,.584,.068,.546,trim,0,0,0,pipe);
 }
 body.make(group);group.scale.setScalar([1.13,1.02,1,.97][index]);
 return {group,arms,legs};
}

export const pads=[-57,-45];
export function clubhouse(parent:T.Group){
 const floor=kit(),a=floor.add;
 for(const s of [-1,1]){
  const x=s*6,c=s<0?0x11bada:0xff9826;
  a(x,.079,6,4.4,.036,5.9,ink);
  for(const d of [-1,1]){
   a(x+d*2.08,.108,6,.086,.02,5.76,c);
   for(let j=0;j<8;j++)a(x+d*1.76,.112,3.55+j*.69,.42,.015,.218,c,0,d*.47);
  }
  for(let j=0;j<15;j++)a(x,.111,3.55+j*.35,2.65,.025,.047,0x455464);
  a(x,.12,6,1.22,.04,5,0x647584);
  a(x,2.53,2.02,3.94,.76,.14,ink);
  sign(parent,s<0?"BIKE WASH":"REPAIR",x,2.54,2.11,3.7,.67,0,s<0?"#006386":"#963614");
  for(const d of [-1,1]){
   const u=x+d*1.93;
   a(u,1.42,2.04,.138,2.7,.186,c);
   a(u,.64,2.04,.49,1.16,.54,leather);
   a(u,1.22,2.04,.53,.081,.57,c);
   if(s<0){
    for(let i=0;i<4;i++)a(u,.77,2.32+i*.052,1,1,1,c,0,0,0,hoop);
    a(u,1.69,2.03,.095,.46,.095,nickel,.24);
   }else{
    for(let i=0;i<4;i++)a(u,.26+i*.216,2.321,.38,.032,.04,nickel);
    a(u,1.6,2,.095,.72,.095,nickel,0,0,-d*.29);
    a(u+d*.094,1.94,2,.221,.154,.155,nickel);
   }
  }
 }
 floor.make(parent);
 let last=0;
 const people=Array.from({length:4},(_,i)=>{
  const b=biker(i);parent.add(b.group);return {...b,phase:i*2.5};
 });
 const spray=new T.InstancedMesh(head,new T.MeshBasicMaterial({color:0xb5f3ff,transparent:true,opacity:.83}),72);
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial({color:0xffcb45}),26);
 const dummy=new T.Object3D();
 for(const m of [spray,sparks]){m.visible=false;m.frustumCulled=false;parent.add(m)}
 let start=-10,clean=true;
 function startJob(wash:boolean){start=performance.now()/1000;clean=wash}
 function step(t:number,p:T.Vector3){
  const dt=Math.max(0,Math.min(.1,t-last));last=t;
  people.forEach(({group,legs,arms,phase:a},i)=>{
   const side=i%2?1:-1,inside=i>1;
   const x=side*(inside?5.5+3.46*Math.cos(a):9.69+.66*Math.cos(a));
   const z=inside?-2.25+.94*Math.sin(a):5.91+3.1*Math.sin(a);
   const moving=Math.hypot(p.x+51-x,p.z+2-z)>1.65;
   if(moving)people[i].phase+=dt*[.42,.37,.34,.46][i];
   group.visible=Math.hypot(p.x+51-x,p.z+2-z)>.62;
   group.position.set(x,.081+.027*Math.abs(Math.sin(t*5+i)),z);
   group.rotation.y=moving?Math.atan2(-side*(inside?3.46:.66)*Math.sin(a),(inside?.94:3.1)*Math.cos(a)):Math.atan2(p.x+51-x,p.z+2-z);
   legs.forEach((leg,j)=>{
    leg.rotation.x=moving?.43*Math.sin(t*5+i+j*pi):0;
    arms[j].rotation.x=-leg.rotation.x*.8;
   });
   if(!moving){arms[1].rotation.z=2.39+.34*Math.sin(7*t);arms[1].rotation.x=-.24}
   else arms[1].rotation.z=0;
  });
  const elapsed=t-start;
  spray.visible=elapsed<3.2&&clean&&Math.hypot(p.x+57,p.z-4)<2.4;
  sparks.visible=elapsed<3.2&&!clean&&Math.hypot(p.x+45,p.z-4)<2.4;
  const mesh=clean?spray:sparks;
  if(!mesh.visible)return;
  for(let j=0;j<mesh.count;j++){
   const u=(elapsed*1.87+j*.618)%1,s=j%2?1:-1;
   if(clean){
    dummy.position.set(-6+s*(1.85-u*1.76),1.96-1.42*u*u,2.25+u*(3.92+Math.sin(j*4)*1.32));
    dummy.scale.set(.094,.13,.23);dummy.rotation.x=.44;
   }else{
    dummy.position.set(6+s*(.29+u*.88),.62+u*(1.32+Math.sin(j))-1.51*u*u,6+.97*u*Math.sin(j*8));
    dummy.scale.setScalar(.047*(1-u));
   }
   dummy.updateMatrix();mesh.setMatrixAt(j,dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate=true;
 }
 return {startJob,step};
}
