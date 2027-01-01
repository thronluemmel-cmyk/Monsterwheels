import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {part,batch,sign} from "./world";

export function kobold(){
 const root=new T.Group(), body=new T.Group(), wheels:T.Group[]=[];
 root.add(body);
 root.userData.kobold=true;
 root.rotation.order="YXZ";
 const pi=Math.PI,green=0x079653,pine=0x054637,lime=0x92ed53,gold=0xffbb20,
       ink=0x151925,glass=0x18394a,chrome=0xc6d8d8;
 const round=new RoundedBoxGeometry(1,1,1,2,.14);
 const disk=new T.CylinderGeometry(.5,.5,1,28);
 const oval=new T.SphereGeometry(.5,16,10);
 const metal=new T.MeshStandardMaterial({color:gold,metalness:.39,roughness:.23,emissive:0x522500});
 function make(x:number,y:number,z:number,w:number,h:number,d:number,c:number,g:T.BufferGeometry=round){
   const mesh=part(body,x,y,z,w,h,d,c,g);
   if(c===gold)mesh.material=metal;
   return mesh;
 }
 // Ladder frame, bonnet, cab and wraparound windows
 make(0,.61,0,1.96,.38,4.76,ink);
 make(0,.93,0,2.14,.55,4.85,green);
 make(0,1.31,1.74,2.12,.42,1.35,green);
 make(0,1.54,1.77,.89,.075,1.04,pine);
 make(0,1.37,.52,2.13,.49,1.61,green);
 make(0,1.84,.49,1.98,.83,1.45,glass);
 make(0,1.87,1.21,1.87,.72,.07,glass).rotation.x=-.26;
 make(0,2.25,.44,2.18,.19,1.64,green);
 make(0,2.16,.47,2.12,.055,1.57,gold);
 for(const s of [-1,1]){
   make(.956*s,1.86,1.21,.11,.73,.11,green).rotation.x=-.26;
   make(.97*s,1.87,-.186,.1,.76,.14,green);
   make(1.11*s,1.7,1.06,.36,.065,.09,ink);
   make(1.25*s,1.78,1.06,.17,.27,.15,green);
   make(1.25*s,1.78,.982,.14,.21,.03,chrome);
   make(1.07*s,.62,0,.33,.13,1.66,ink);
   make(1.204*s,.65,0,.08,.07,1.59,chrome);
   make(1.07*s,1.415,.053,.058,.063,.24,gold);
   make(1.07*s,.89,0,.045,.066,4.59,gold);
   make(.82*s,1.25,2.39,.45,.36,.145,pine);
   make(.82*s,1.25,2.46,.38,.28,.09,0xfff8d1);
   make(.91*s,1.254,-2.414,.23,.39,.092,0xfa3324);
   make(.91*s,1.26,-2.467,.19,.075,.026,0xffcc66);
   for(const z of [-1.52,1.52]){
     make(1.021*s,1.038,z,.5,.241,1.42,pine);
     const wheel=new T.Group();
     wheel.position.set(1.04*s,.49,z);
     wheels.push(wheel);root.add(wheel);
     for(const [x,r,d,c] of [[0,.948,.438,ink],[.216,.717,.038,gold],[.237,.61,.038,pine],[.268,.252,.078,gold]]){
       part(wheel,s*x,0,0,r,d,r,c,disk).rotation.z=pi/2;
     }
     for(let i=0;i<24;i++){
       const a=i*pi/12;
       part(wheel,0,.467*Math.cos(a),.467*Math.sin(a),.43,.052,.082,0x272933).rotation.x=a;
       if(i%4===0)part(wheel,.255*s,.195*Math.cos(a),.195*Math.sin(a),.04,.201,.079,chrome).rotation.x=a;
     }
     batch(wheel);
   }
   make(0,.654,2.416*s,2.24,.21,.211,chrome);
 }
 make(0,1.125,2.419,1.132,.55,.09,ink);
 for(let i=-3;i<=3;i++)make(i*.145,1.12,2.473,.049,.46,.05,chrome);
 // Clover badges on the doors and tailgate
 for(const s of [-1,0,1]){
   for(let i=0;i<4;i++){
     const a=i*pi/2,u=.108*Math.sin(a);
     make(s*1.077,1.213+.108*Math.cos(a),s?.42+u:-2.436,.161,.192,.161,lime,oval);
   }
 }
 sign(body,"LUCKY  7",0,.89,-2.438,.72,.17,pi);
 // Open bed and stepped stack of 48 cast ingots
 make(0,1.196,-1.34,2.1,.09,2.11,ink);
 make(0,1.324,-2.334,2.13,.382,.17,green);
 for(const s of [-1,1]){
   make(s,1.318,-1.316,.15,.39,2.13,green);
   make(s,1.527,-1.316,.17,.065,2.16,gold);
 }
 const bar=new RoundedBoxGeometry(1,1,1,2,.068);
 const pos=bar.attributes.position;
 for(let i=0;i<pos.count;i++){
   const k=1-.18*(pos.getY(i)+.5);
   pos.setXYZ(i,pos.getX(i)*k,pos.getY(i),pos.getZ(i)*k);
 }
 bar.computeVertexNormals();
 for(const [tier,cols,rows] of [[0,3,6],[1,3,5],[2,2,5],[3,1,5]]){
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     const x=(i-(cols-1)/2)*.598,y=1.342+tier*.2,z=-1.263+(j-(rows-1)/2)*.314;
     make(x,y,z,.585,.2,.304,gold,bar);
     make(x,y+.101,z,.167,.009,.094,0xffed91,disk);
   }
 }
 // Tilted top hat with a brass buckle
 const hat=new T.Group();
 body.add(hat);hat.position.set(0,2.363,.44);hat.rotation.z=-.109;
 part(hat,0,0,0,1.43,.103,1.43,pine,disk);
 part(hat,0,.36,0,1,.69,1,green,new T.CylinderGeometry(.56,.444,1,32));
 part(hat,0,.175,0,.987,.201,.987,ink,disk);
 part(hat,0,.175,.487,.314,.248,.055,gold,round);
 part(hat,0,.175,.518,.179,.124,.025,ink);
 batch(body);
 return {root,wheels,r:.49,radius:2.31,truck:false,yaw:pi,home:new T.Vector3(6,0,-6),name:"KOBOLD-PICKUP",max:38,color:green,accent:gold};
}
