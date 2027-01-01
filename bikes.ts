import {body,brakes} from "./bikeDesign";
import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {kit} from "./coachwork";
import type {cars} from "./models";
type Bike=typeof cars[number];
export const classes=["🏁 Rennmotorräder","🔥 Chopper","⚡ Streetfighter"];
const paint:[string,number,number,number][]=[
 ["Redline 07",0xe81921,0xffeee0,49],["Blitz 46",0x164df1,0xffe627,48],["Viper 99",0x73ed13,0x151f29,51],["Icebird 21",0xe9f9ff,0x08b5ff,47],["Solar 88",0xff6611,0x251f61,50],
 ["Copper King",0xb54a19,0xffce68,36],["Black Raven",0x202431,0xe7f0ff,39],["Purple Rain",0x8422bc,0xff9adc,38],["Route 66",0x9d1122,0xffeed3,37],["Blue Steel",0x137ba5,0x78edff,40],
 ["Neon Fang",0x232433,0xbaff08,45],["Inferno",0x372627,0xff450b,46],["Cyber Fox",0x25355b,0x02ffed,44],["Hornet",0xffba04,0x26263b,43],["Phantom",0x432479,0xff3d96,47]
];
const pi=Math.PI,black=0x141923,seat=0x332832,silver=0xc6d4dc,iron=0x465368,gold=0xf5a534;
const rounded=new RoundedBoxGeometry(1,1,1,2,.19);
const ball=new T.SphereGeometry(.5,12,8),cyl=new T.CylinderGeometry(.5,.5,1,14),ring=new T.TorusGeometry(.36,.1,8,28);
const riders=new Map<Bike,T.Group>();
export function rider(b:Bike|undefined,visible:boolean){
 if(!b)return;
 const r=riders.get(b);if(r)r.visible=visible;
}
const cache=new Map<number,Bike>();
export function model(id:number){
 if(!cache.has(id))cache.set(id,makeBike(id));
 return cache.get(id)!;
}
const catalog:Bike[][]=[[],[],[]];
export function bikes(i:number){
 const group=catalog[i];
 if(!group.length)for(let k=0;k<5;k++)group.push(model(i*5+k));
 return group;
}
function makeBike(id:number):Bike{
 const [name,color,accent,max]=paint[id],kind=Math.floor(id/5),k=id%5;
 const chop=kind===1,race=kind===0,root=new T.Group(),wheels:T.Group[]=[];
 root.userData.bike=true;
 const nose=[1.06,1.12,.98,1.16,1.02,1.44,1.11,1.65,1.34,1.37,1,1.114,1.06,.977,1.134][id];
 const back=[-1,-1.11,-.95,-1.14,-1.04,-1.09,-.98,-1.17,-1.19,-1.15,-.94,-1.042,-1.06,-.97,-1.1][id];
 const bar=chop?[1.5,1.27,1.86,1.48,1.54][k]:race?1.25:1.44;
 const saddle=chop?.83:1.04;
 const {add,make}=kit();
 for(const z of [back,nose]){
  const wheel=new T.Group(),w=kit(),wide=z<0?(id===6||id===14?2.16:1.65):id===7?.86:1.12;
  w.add(0,0,0,1,1,wide,0x14151a,0,pi/2,0,ring);
  w.add(0,0,0,.61,.16,.61,iron,0,0,pi/2,cyl);
  for(const s of [-1,1]){
   w.add(s*.082,0,0,.52,.025,.52,black,0,0,pi/2,cyl);
   w.add(s*.13,0,0,.33,.027,.33,silver,0,0,pi/2,cyl);
   w.add(s*.16,0,0,.13,.06,.13,gold,0,0,pi/2,cyl);
   const spokes=[4,6,3,7,5,14,4,16,12,8,3,5,4,6,4][id];
   for(let j=0;j<spokes;j++)w.add(s*.11,0,0,.025,chop?.018:.04,.56,chop?silver:accent,j*pi/spokes);
  }
  brakes(w.add,id,z,accent);w.make(wheel);wheel.position.set(0,.46,z);root.add(wheel);wheels.push(wheel);
  for(let i=-4;i<=4;i++){
   const a=i*.235;add(0,.46+.517*Math.cos(a),z+.517*Math.sin(a),z<0?.39:.28,.055,.14,color,a);
  }
 }
 for(const s of [-1,1]){
  const x=s*.214;
  add(x,.51,back/2,.095,.105,-back+.09,iron,-.08);
  add(x,.52,-.65,.093,.09,.58,black,-.17);
  for(let n=0;n<6;n++)add(s*.173,.61+n*.057,-.61+n*.041,.12,.028,.12,gold,.52,0,0,cyl);
  const tilt=Math.atan2(nose-.53,bar-.46);
  add(x,(.46+bar)/2,(nose+.53)/2,.083,Math.hypot(nose-.53,bar-.46),.083,chop?silver:gold,-tilt,0,0,cyl);
  add(x,.61,nose-.15*Math.tan(tilt),.115,.39,.115,black,-tilt,0,0,cyl);
  add(x,.75,0,.09,.1,1.43,accent,-.46);
  add(x,.81,-.37,.08,.08,.95,accent,.54);
  add(x,.59,0,.5,.13,.5,iron,0,0,pi/2,cyl);
  add(s*.29,.59,0,.34,.06,.34,silver,0,0,pi/2,cyl);
  for(const q of [-1,1])for(let j=0;j<5;j++)
   add(s*.15,.68+j*.058,q*(.13+j*.033),.27,.042,.25,j%2?iron:silver,q*.47);
  add(s*.34,.39,-.06,.22,.07,.11,black);
  add(s*.44,bar,.48,.28,.085,.1,black);
  add(s*.55,bar+.09,.55,.033,.25,.033,silver,.45);
  add(s*.56,bar+.21,.61,.21,.128,.09,iron,0,0,0,ball);
 }
 add(0,bar,.5,.91,.06,.065,silver);
 add(0,saddle,-.39,.58,.21,.84,seat,.13,0,0,ball);
 body(root,add,id,color,accent,nose,bar);
 make(root);
 const pilot=new T.Group(),p=kit(),lean=race?.65:chop?.11:.35;
 const neck=-.38+.72*Math.sin(lean),high=saddle+.72*Math.cos(lean);
 p.add(0,(high+saddle)/2,(neck-.38)/2,.54,.86,.37,black,lean,0,0,ball);
 p.add(0,high-.17,neck-.23,.39,.14,.079,accent,lean);
 p.add(0,high+.223,neck+.05,.54,.55,.55,color,lean,0,0,ball);
 p.add(0,high+.25,neck+.15,.558,.237,.45,0x112237,0,0,0,ball);
 p.add(0,high+.228,neck+.047,.1,.567,.562,accent,lean,0,0,ball);
 for(const s of [-1,1]){
  const link=(x:number,y:number,z:number,Y:number,Z:number,w:number,c:number)=>
    p.add(x,(y+Y)/2,(z+Z)/2,w,Math.hypot(Y-y,Z-z)+.095,w,c,Math.atan2(Z-z,Y-y),0,0,cyl);
  link(s*.283,saddle+.1,-.38,.83,.09,.214,black);
  link(s*.328,.83,.09,.46,-.13,.159,iron);
  p.add(s*.35,.46,-.05,.17,.16,.33,black);
  link(s*.31,high-.09,neck,bar-.13,.12,.17,color);
  link(s*.374,bar-.13,.12,bar,.48,.135,black);
  p.add(s*.412,bar,.48,.15,.15,.17,black,0,0,0,ball);
 }
 pilot.userData.pilot=true;p.make(pilot);pilot.visible=false;root.add(pilot);
 const bike={root,wheels,r:.46,radius:chop?1.62:1.41,truck:false,home:new T.Vector3(-51,0,5),color,accent,name,max,yaw:0};
 riders.set(bike,pilot);return bike;
}
