import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js";
const dark=0x101822,chrome=0xc6d8e5,amber=0xffab16,ruby=0xfe1729,ice=0xeaffff;
const box=new T.BoxGeometry(),soft=new RoundedBoxGeometry(1,1,1,1,.15);
const pi=Math.PI;
const finish=new T.MeshStandardMaterial({vertexColors:true,metalness:.37,roughness:.29});
const sizes=new Map<string,T.BufferGeometry>();
function shell(w:number,h:number,l:number){
 const key=[w,h,l].join();
 if(!sizes.has(key))sizes.set(key,new RoundedBoxGeometry(w,h,l,2,Math.min(w,h,l)*.14).scale(1/w,1/h,1/l));
 return sizes.get(key)!;
}
// Bake fixed trim into one coloured mesh, leaving paint, tools and axles independent.
export function kit(){
 const pieces:T.BufferGeometry[]=[];
 function add(x:number,y:number,z:number,w:number,h:number,d:number,c:number,rx=0,ry=0,rz=0,shape:T.BufferGeometry=box){
  const g=shape.index?shape.toNonIndexed():shape.clone();
  g.deleteAttribute('uv');
  g.scale(w,h,d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
  const a=new Float32Array(g.attributes.position.count*3),color=new T.Color(c);
  for(let i=0;i<a.length;i+=3)color.toArray(a,i);
  g.setAttribute('color',new T.BufferAttribute(a,3));pieces.push(g);
 }
 function make(parent:T.Group){
  const m=new T.Mesh(mergeGeometries(pieces),finish);
  m.castShadow=m.receiveShadow=true;parent.add(m);return m;
 }
 return {add,make};
}
const wheelCache=new Map<string,T.Mesh>();
export function rim(wheel:T.Group,side:number,r:number,heavy:boolean){
 const key=r+":"+side;
 const old=wheelCache.get(key);
 if(old){wheel.add(old.clone());return}
 const {add,make}=kit(),x=side*(heavy?.57:.29);
 const ring=new T.TorusGeometry(.61*r,.046*r,6,26);
 add(x,0,0,1,1,1,chrome,0,pi/2,0,ring);
 for(let i=0;i<12;i++){
  const a=i*pi/6,y=Math.sin(a)*r,z=Math.cos(a)*r;
  add(x,.48*y,.48*z,.057*r,.076*r,.078*r,chrome,-a);
  if(i%2===0)add(x,.29*y,.29*z,.046,.09*r,.38*r,0x596271,-a);
  if(heavy)for(const d of [-1,1]){
   add(d*.21,y*.962,z*.962,.49,.127,.10,0x191c20,-a,d*.4);
   add(d*.425,y*.83,z*.83,.067,.135,.18,0x292a30,-a);
  }
 }
 const m=make(wheel);wheelCache.set(key,m);
}
export function racingTrim(body:T.Group,color:number,accent:number){
 const {add,make}=kit();
 const spring=new T.TorusGeometry(.117,.022,5,12);
 const pipe=new T.CylinderGeometry(.086,.086,.16,12).rotateX(pi/2);
 for(const d of [-1,1]){
  for(const z of [-1.54,1.54]){
   for(let j=0;j<7;j++)add(d*.83,.83+j*.076,z,1,1,1,accent,pi/2+.11,0,0,spring);
   add(d*.83,1.07,z,.121,.85,.121,chrome);
  }
  add(d*.58,.97,-1.96,.122,.127,1.49,chrome,0,d*.66);
  add(d*.53,1.28,-2.36,.104,.104,1.38,dark,pi/2,0,d*.64);
  add(d*.91,1.73,-2.31,.25,.24,.135,dark,0,0,0,soft);
  for(let i=0;i<3;i++)add(d*.91,1.65+i*.071,-2.393,.213,.041,.039,ruby);
  for(const z of [-1.215,.826])add(d*.9,2.2,z,.085,.59,.09,color);
  add(d*.951,2.28,-.35,.055,.086,1.98,chrome);
  add(0,2.184,-1.35+d*.033,.064,1.72,.058,amber,0,0,d*1.25);
  add(d*.78,1.15,-2.41,1,1,1,chrome,0,0,0,pipe);
  add(d*.78,1.15,-2.44,.81,.81,1,dark,0,0,0,pipe);
  add(d*.45,1.46,-2.32,.11,.48,.12,accent,0,0,d*.26);
  for(let i=0;i<3;i++)add(d*1.092,1.6,-.54+i*.32,.043,.48,.17,accent,.53);
 }
 add(0,1.095,-2.43,1.92,.133,.16,dark,0,0,0,soft);
 add(0,.91,-1.54,.56,.52,.62,0x364252,0,0,0,soft);
 add(0,1.78,-2.31,1.39,.28,.09,dark);
 for(let i=-6;i<=6;i++)add(i*.1,1.79,-2.365,.04,.205,.038,chrome,0,0,.37);
 add(0,2.56,.54,1.69,.184,.27,dark,0,0,0,soft);
 for(let i=-4;i<=4;i++)add(i*.178,2.57,.685,.139,.11,.06,ice);
 add(0,2.01,-1.321,1.71,.067,.06,color);
 make(body);
}
export function coach(g:T.Group,kind:string,c:number){
 const {add,make}=kit();
 const small=['kart','cart','snow'].includes(kind),long=kind==='bus'||kind==='rv';
 for(const child of g.children)if(child instanceof T.Mesh&&child.geometry.type==='BoxGeometry'){
  const {x,y,z}=child.scale;
  if(Math.min(x,y,z)>.28)child.geometry=shell(x,y,z);
 }
 if(small){
  add(0,1.19,-.59,1.13,.77,.24,dark,.24,0,0,soft);
  add(0,1.29,-.61,.71,.46,.29,c,.24,0,0,soft);
  add(0,1.07,.62,1.31,.52,1.08,c,.26,0,0,soft);
  add(0,1.21,.74,.24,.28,.94,ice,.26);
  add(0,1.41,.2,1.13,.086,.11,chrome);
  if(kind==='kart')add(0,.54,0,1,1,1,amber,pi/2,0,0,new T.TorusGeometry(1.48,.074,6,28));
  if(kind==='snow')add(0,.43,-.68,1.1,.8,1.58,dark,0,0,0,soft);
  if(kind==='cart')for(const s of [-1,1])add(s*.68,1.47,-.44,.07,1.49,.07,chrome);
  if(kind==='cart')add(0,2.24,-.26,1.6,.14,1.79,ice,0,0,0,soft);
  for(const s of [-1,1]){
   add(.48*s,1.01,1.154,.26,.136,.14,ice);
   add(.49*s,1.4,.21,.23,.126,.17,dark);
   if(kind==='snow')add(s*.78,.31,2,.27,.15,.54,dark,-.48);
  }
 }else{
  add(0,2.61,2.46,2.26,.136,.31,dark,-.12,0,0,soft);
  add(0,1.73,2.432,2.16,.093,.13,dark);
  add(0,2.15,2.49,.07,.86,.07,dark);
  add(0,.55,-2.59,2.29,.21,.23,chrome,0,0,0,soft);
  add(0,.91,-2.57,2.24,.39,.2,dark,0,0,0,soft);
  add(0,.92,-2.685,.51,.19,.035,amber);
  for(const s of [-1,1]){
   add(s*.49,1.88,2.526,.69,.041,.04,dark,0,0,-.17);
   add(s*.8,.87,2.535,.52,.27,.14,dark,0,0,0,soft);
   add(s*.74,.89,2.62,.29,.15,.06,ice);
   add(s*.99,.88,2.62,.095,.15,.06,amber);
   add(s*1.126,1.67,long?0:1.41,.06,.12,long?4.94:2.05,dark);
   add(s*1.163,1.35,1.12,.06,.08,.36,chrome);
   add(s*1.18,.53,.01,.32,.11,1.47,chrome);
   for(let j=0;j<3;j++)add(s*(.55+j*.18),.92,-2.684,.148,.194,.058,[ice,ruby,amber][j]);
   for(let j=0;j<6;j++)add(s*(.32+j*.123),.53,-2.715,.086,.207,.04,j%2?dark:amber,0,0,s*.44);
   if(long){
    add(s*.97,2.15,-2.51,.19,1,.17,c);
    add(s*1.119,1.05,0,.074,.21,4.92,kind==='rv'?0x0d8096:amber);
    for(let i=0;i<3;i++)add(s*1.125,1.28,-1.75+i*.63,.067,.44,.47,0x394251);
   }
   if(kind==='trash'){
    for(let i=0;i<4;i++)add(s*1.16,1.98,-2.2+i*.71,.14,1.84,.12,dark,.18);
    add(s*.95,1.94,-2.58,.22,1.78,.21,amber);
   }
   if(kind==='tow'){
    add(s*.97,1.37,-1.05,.26,.17,3.54,amber);
    add(s*1.13,1.55,-.81,.12,1.03,1.77,chrome,-.51);
   }
   if(!long){
    add(s*.9,2.98,1.24,.31,.32,.32,amber,0,0,0,soft);
    add(s*1.07,1.99,.39,.144,1.43,.2,dark);
   }
  }
  if(long){
   add(0,2.91,-.6,1.8,.26,1.81,chrome,0,0,0,soft);
   for(let i=0;i<8;i++)add(0,3.053,-1.21+i*.18,1.5,.04,.09,dark);
   add(0,2.32,-2.55,.091,.69,.077,dark);
   add(0,2.61,-2.56,1.99,.12,.13,dark);
   add(0,1.41,-2.56,1.86,.13,.12,kind==='rv'?0x0d8096:amber);
  }
  if(kind==='dump')for(let i=0;i<8;i++)add(i*.28-.98,1.08,-2.52,.19,.13,.08,i%2?dark:amber);
 }
 make(g);
}
