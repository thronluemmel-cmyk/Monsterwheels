import * as T from "three";
import {kit} from "./coachwork";
const ball=new T.SphereGeometry(.5,16,10), spike=new T.ConeGeometry(.5,1,9);
const pi=Math.PI, cream=0xffe6a1,red=0xe51e30,dark=0x251931;
export function holidayBody(root:T.Group,id:number,color:number,accent:number,h:number){
 const {add:b,make}=kit();
 if(id<34){
   const heavy=id===33;
   b(0,h+.64,1.52,1.94,1.43,1.71,color,0,0,0,ball);
   b(0,h+.45,2.14,1.48,.76,1.32,color,0,0,0,ball);
   b(0,h+.19,2.39,1.42,.19,.85,dark,0,0,0,ball);
   b(0,h+.08,2.36,1.41,.19,.88,accent,0,0,0,ball);
   for(const s of [-1,1]){
     b(s*.62,h+.95,1.89,.51,.51,.5,0xffd21a,0,0,0,ball);
     b(s*.69,h+.95,2.037,.29,.41,.27,dark,0,0,0,ball);
     b(s*.69,h+1.23,1.87,.71,.2,.44,color,0,0,s*.27,ball);
     b(s*.32,h+.62,2.681,.24,.14,.12,dark,0,0,0,ball);
     b(s*.64,h+1.48,1.24,.39,1.42,.45,cream,-.79,0,-s*.35,spike);
     for(let j=0;j<3;j++)b(s*(.12+j*.18),h+.21,2.76-j*.06,.135,.28,.14,cream,pi,0,0,spike);
     for(let j=0;j<6;j++)b(s*1.058,h+.27,.46-j*.27,.19,.49,.42,j%2?accent:color,-.52,0,0,ball);
     // Three swept membrane panels and their bony leading edges.
     const v=new T.BufferGeometry();
     v.setAttribute("position",new T.Float32BufferAttribute([0,0,0,.49,.86,-.41,1.13,1.09,-1.69,.69,.66,-1.38,.54,.42,-1.92,.17,.22,-1.56,0,0,-1.82],3));
     v.setIndex([0,1,3,1,2,3,0,3,4,0,4,5,0,5,6]);v.computeVertexNormals();
     const wing=new T.Mesh(v,new T.MeshStandardMaterial({color:accent,side:T.DoubleSide,roughness:.5}));
     wing.position.set(s*.89,h+.49,.18);wing.scale.set(s*(heavy?1:.81),heavy?1.32:1,1);root.add(wing);
     b(s*1.12,h+(heavy?1.04:.91),-.03,.13,heavy?1.34:1.04,.13,color,-.41,0,-s*.43);
   }
   for(let j=0;j<11;j++){
     const x=.56*Math.sin(j*.52),y=h+.44+.007*j*j,z=-1.52-j*.22,d=1-j*.073;
     b(x,y,z,d,d*.83,d+.3,color,0,0,0,ball);
     b(x,y+d*.46,z,d*.39,d*.86,d*.39,accent,-.56,0,0,spike);
   }
 }else if(id===34){
   // French hotdog with a cut end, mustard and the Danish flag
   const bun=new T.CylinderGeometry(.68,.65,3.54,28).rotateX(pi/2);
   b(0,h+.87,-.25,1,1,1,0xe49438,0,0,0,bun);
   b(0,h+.87,-2.01,1.31,1.25,.78,0xdf842c,0,0,0,ball);
   b(0,h+.87,1.525,1.29,1.28,.071,cream,0,0,0,ball);
   b(0,h+.87,1.789,.82,.82,1.71,0xbc3822,0,0,0,ball);
   for(let k=0;k<6;k++)b(0,h+1.49,-1.72+k*.54,.79,.142,.135,cream,0,.51,0,ball);
   for(let k=0;k<16;k++)b(.18*Math.sin(k*.74),h+1.26-.00155*k*k,1.61+k*.065,.139,.11,.14,0xffc617,0,0,0,ball);
   b(-.53,h+1.98,-.65,.054,1.67,.054,0xf6e3aa);
   b(.064,h+2.42,-.65,1.18,.83,.052,red);
   b(-.088,h+2.42,-.65,.135,.83,.063,0xffffff);
   b(.064,h+2.42,-.65,1.18,.136,.064,0xffffff);
 }else{
   for(const s of [-1,1]){
     b(.669*s,h+1.04,0,.41,2.19,4.52,0xf6ad2a,0,0,-s*.17,ball);
     for(let j=0;j<19;j++)b(s*(.879+.059*Math.cos(j)),h+1.07+.45*Math.sin(j*3.71),1.44*Math.cos(j*2.35),.069,.12,.17,0xbf671c,0,0,0,ball);
   }
   for(let j=0;j<17;j++){
     const z=-1.84+.23*j,y=h+1.94-.16*z*z;
     b(0,y-.36,z,1.04,.84,.58,0x793f24,0,0,0,ball);
     b(.27*Math.cos(j),y,z,.97,.67,.59,j%2?0x59ad27:0x9bd941,j,0,0,ball);
     b(-.36*Math.cos(j),y+.21,z,.39,.39,.36,j%3?red:cream,j,.33,.2);
     b(.28*Math.sin(j),y+.32,z,.55,.114,.13,0xffcf27,j,.6,.36);
   }
 }
 make(root);
}
