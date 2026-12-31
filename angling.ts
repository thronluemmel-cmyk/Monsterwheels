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
export let bag={coins:40,rod:false,owned:[] as number[],choice:0,fish:[] as string[]};
try{Object.assign(bag,JSON.parse(localStorage.getItem(key)||"{}"))}catch{}
export function save(){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}
export function earn(n:number){bag.coins+=n;save()}
export const tackle=group(0,0,boat);tackle.visible=false;
const start=new V(.4,1.08,0),tip=new V(2.15,3.04,1.3);
line(tackle,start,tip,.074,black);line(tackle,start,start.clone().lerp(tip,.29),.105,orange);
const thread=line(tackle,tip,new V(4.5,0,2.1),.018,white);
const float=group(4.5,2.1,tackle);
part(float,0,.2,0,.29,.45,.29,orange,orb);part(float,0,.44,0,.09,.58,.09,white);
part(float,0,.72,0,.13,.21,.13,0xff293a);
const catchModel=group(1,1,tackle,1.5);
part(catchModel,0,0,0,.41,1.05,.34,0x68b4ca,orb);
part(catchModel,0,-.52,0,.49,.35,.15,orange,orb);
part(catchModel,0,.31,-.15,.095,.095,.095,black,orb);
let elapsed=0,bite=0;
export let result="";
export function cast(){
 result="";elapsed=0;bite=3+Math.random()*4;tackle.visible=true;catchModel.visible=false;
}
export function fishFrame(dt:number){
 if(!tackle.visible)return;
 elapsed+=dt;
 if(elapsed>bite+3.1){bite=elapsed+2+Math.random()*3}
 const u=Math.min(1,elapsed/.58),hooked=!!result;
 float.visible=thread.visible=!hooked;
 float.position.set(2.15+u*2.35,3.04*(1-u)+Math.sin(Math.PI*u)*.8+(elapsed>=bite?-1:.05*Math.sin(6*elapsed)),1.3+.8*u);
 thread.position.lerpVectors(tip,float.position,.5);
 thread.scale.y=tip.distanceTo(float.position);
 thread.quaternion.setFromUnitVectors(new V(0,1,0),float.position.clone().sub(tip).normalize());
 catchModel.rotation.z=.35*Math.sin(elapsed*8);
}
export function bites(){return tackle.visible&&!result&&elapsed>=bite}
export function hook(){
 if(!bites())return;
 const types=bait[bag.choice][1].split(",");
 result=types[Math.floor(Math.random()*types.length)];
 bag.fish.push(result);earn(6);catchModel.visible=true;fishFrame(0);
}
