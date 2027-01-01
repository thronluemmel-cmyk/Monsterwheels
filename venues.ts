import * as T from "three";
import {scene, ground, sign,outcrops} from "./world";
import {dirt,formula} from "./courses";
import {race,colors} from "./formula";

const pi=Math.PI,ink=0x192735,steel=0x849ca8,white=0xf5f2e7,yellow=0xffb819,
 red=0xe52e35,orange=0xff591e,blue=0x149fc4,glass=0x26526a,olive=0x536546;
const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,16),
 tire=new T.TorusGeometry(.38,.12,7,18).rotateX(pi/2),
 stone=new T.DodecahedronGeometry(.5),beacon=new T.SphereGeometry(.5,12,8);
const enamel=new T.MeshStandardMaterial({roughness:.48,metalness:.15});
const areas:{root:T.Group,r:number}[]=[];
// Keep instances local, so distant road sections can be culled together.
function zone(x:number,z:number,yaw:number,r:number,parent=scene as T.Object3D){
 const root=new T.Group();
 root.position.set(x,0,z);root.rotation.y=yaw;parent.add(root);
 if(parent===scene)areas.push({root,r});
 const sets=new Map<T.BufferGeometry,Array<[T.Matrix4,number]>>();
 const temp=new T.Object3D();
 function put(x:number,y:number,z:number,w:number,h:number,l:number,c:number,rz=0,rx=0,ry=0,g:T.BufferGeometry=cube){
   temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz,"YXZ");temp.scale.set(w,h,l);
   temp.updateMatrix();
   if(!sets.has(g))sets.set(g,[]);
   sets.get(g)!.push([temp.matrix.clone(),c]);
 }
 function finish(){
   for(const [g,list] of sets){
     const m=new T.InstancedMesh(g,enamel,list.length);
     list.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,new T.Color(c))});
     m.receiveShadow=true;root.add(m);
   }
   sets.clear();
 }
 return {root,put,finish};
}
const base=zone(-275,-270,pi/2,445);
const radar=zone(33,-118,0,0,base.root);
{
 const {put:b}=base;
 for(const s of [-1,1]){
   // Reinforced gate piers with recessed green clearance lights
   b(s*8,3.55,0,1.56,7.1,2.1,ink);
   for(let j=0;j<6;j++)b(s*8,.58+j*.88,0,1.66,.35,2.16,j%2?olive:yellow);
   for(const t of [-1,1]){
     b(s*8,5.72,t*1.1,1.23,1.64,.18,steel);
     b(s*8,5.72,t*1.21,.95,1.37,.13,ink);
     b(s*8,5.73,t*1.31,.64,.64,.23,0x33ff9b,0,0,0,beacon);
     b(s*8,6.51,t*1.31,1.51,.12,.87,ink);
   }
   b(s*8,8.48,0,2.1,.42,2.4,olive);
   for(let j=0;j<4;j++)b(s*(7.75+j*.82),.19,1.6,.8,.36,.52,j%2?white:ink);
 }
 b(0,8.53,0,19,.32,2.46,ink);b(0,8.76,0,19,.13,2.52,yellow);
 for(let i=-5;i<=5;i++)b(i*1.28,6.31,0,.81,.11,.73,0xffefbf);
 // Radar aerial, equipment deck and safety rail
 for(let k=0;k<4;k++){
   const a=k*pi/2;
   for(let i=-3;i<=3;i++)b(33+i*1.8*Math.cos(a)+5.42*Math.sin(a),19,-118-i*1.8*Math.sin(a)+5.42*Math.cos(a),.12,1.21,.12,steel);
   for(const y of [18.91,19.58])b(33+5.42*Math.sin(a),y,-118+5.42*Math.cos(a),11,.11,.11,y===19.58?yellow:steel,0,0,a);
 }
 for(let i=0;i<5;i++)b(33,18.86+i*.48,-118,2.9-i*.39,.51,2.9-i*.39,i%2?white:red,0,0,0,cylinder);
 for(let i=-7;i<=7;i++){
   radar.put(i*.49,21.92,.025*i*i,.44,2.04,.23,i%3?steel:white,0,-.17,-i*.094);
 }
 for(const y of [20.84,22.94])radar.put(0,y,-.16,7.75,.2,.26,ink);
 radar.put(0,22,1.43,.2,.2,3.2,white);
 radar.put(0,22,3,.54,.54,.55,red,0,0,0,beacon);radar.finish();
 for(const x of [-53,-25,3]){
   for(const s of [-1,1]){
     b(x+s*5.45,9.04,-129.3,11.23,.25,.5,ink,-s*.18);
     for(let j=0;j<5;j++){
       b(x+s*(j*2+1),8.83-j*.18,-129.41,.2,1.6-j*.31,.26,steel);
       b(x+s*9.67,5.67,-133-j*4,.26,.23,3.9,yellow);
     }
     b(x+s*9.52,5.8,-142,.39,.5,22,ink);
     // Ribbed cargo cases along the back wall
     for(let j=0;j<3;j++){
       const u=x+s*(6+j*1.48);
       b(u,.89,-151.4,1.42,1.6,2.4,olive);
       for(const t of [-1,1])b(u+t*.46,.89,-151.4,.09,1.65,2.45,steel);
       b(u,1.34,-150.17,.54,.24,.05,yellow);
     }
   }
   b(x,6.02,-142,19,.7,1.24,yellow);
   for(let i=-9;i<=9;i++)b(x+i,6.02,-141.36,.41,.69,.06,ink,.38);
   b(x+6,5.42,-142,1.82,.58,1.68,steel);
 }
 for(const s of [-1,1]){
   for(let j=0;j<16;j++){
     const z=-24-j*10;
     b(72+s*14,.25,z,.68,.38,.68,ink,0,0,0,cylinder);
     b(72+s*14,.56,z,.51,.48,.51,j<3?yellow:0x84efff,0,0,0,beacon);
   }
   for(let i=0;i<6;i++)b(72+s*1.32,.11,-40-i*23,.33,.02,3.72,white,0,0,-s*.79);
 }
 b(33,1.34,-114.43,2.4,2.62,.24,ink);b(33,1.89,-114.27,1.94,.76,.11,glass);
 b(33,2.82,-113.76,3.8,.22,2.4,yellow);
 for(const s of [-1,1]){
   b(33+s*3.47,6.91,-114.43,.31,13.8,.42,olive);
   b(33+s*1.68,1.4,-112.76,.17,2.8,.17,ink);
   for(let j=0;j<4;j++)b(33+s*2.88,.5+j*.84,-114.34,.66,.42,.26,yellow);
 }
 for(let j=0;j<5;j++)b(33,.073,-111+j*.76,2.45,.023,.34,white);
 for(let j=0;j<8;j++)b(33,.078,-100+j*6,.21,.022,3.61,yellow);
 sign(base.root,"TOWER",33,4.62,-114.36,5.74,1.17);
 base.finish();
}
const lights:T.MeshBasicMaterial[]=[];
{
 const {put:b,finish,root}=zone(425,-350,0,290);
 // Glass-fronted race control, team garages and service bays
 for(let i=0;i<10;i++){
   const z=-89+i*10,c=colors[i];
   b(26,6.39,z,9.3,2.77,9.92,ink);
   b(21.3,6.49,z,.23,2.13,9.77,glass);
   b(21.15,5.44,z,.32,.25,9.98,c);
   b(25,7.88,z,12,.37,10,white);
   b(19,7.89,z,.21,.38,10,c);
   b(20.1,7.63,z,.39,.11,9.75,ink);
   for(let k=-2;k<=2;k++){
     b(21.12,6.5,z+k*1.97,.16,2.11,.12,steel);
     b(21.07,7.25,z+k*1.97+.54,.11,.08,.91,0x7bbacc);
   }
   for(const s of [-1,1]){
     b(21.52,2.02,z+s*4.68,.78,4,.34,c);
     b(21.09,1.9,z+s*4.68,.14,3.65,.17,white);
     b(24.1,4.47,z+s*2,5.8,.11,.23,0xfff9d1);
     b(22,.056,z+s*2.38,11,.024,.153,white);
     b(22,.061,z+s*2.78,10.32,.024,.43,c);
     b(28.89,1.28,z+s*2.58,.81,2.55,3.77,c);
     for(let q=0;q<5;q++)b(28.43,.41+q*.336,z+s*2.58,.13,.095,3.21,ink);
     for(let q=0;q<3;q++)b(24.51,.27+q*.441,z+s*3.79,1.42,1.79,1.42,q===1?0x363944:ink,0,0,0,tire);
   }
   b(29.16,2.92,z,.14,1.49,3.74,steel);
   b(29,2.91,z,.16,1.17,3.26,0x194462);
   for(let k=0;k<4;k++)b(28.88,2.55+k*.24,z+.15*k,.09,.11,2.64-.32*k,k%2?white:c);
   b(17,.054,z,1.3,.019,3.35,c);
 }
 for(let i=0;i<8;i++){
   const x=i%2?4:-4,z=-7-i*7;
   b(x,.048,z-2.7,3.86,.017,.19,white);
   for(const s of [-1,1])b(x+s*1.84,.048,z-1.92,.17,.017,1.7,white);
 }
 for(const s of [-1,1]){
   b(12*s,3,0,.91,6,1.19,ink);
   for(let j=0;j<7;j++)b(12*s,.51+j*.78,0,.97,.33,1.22,j%2?white:red);
   b(12*s,4,-.64,.52,3.61,.12,red);
   b(11.9*s,7.32,0,1.06,2.75,1.27,red);
 }
 b(0,8.27,0,25.25,.25,1.32,red);
 b(0,9.31,0,25.25,.19,.41,steel);
 for(let i=-12;i<=12;i++)b(i,8.81,0,.116,1.36,.18,steel,i%2?.78:-.78);
 // Signal repeaters ahead of the grid stay visible from the driver's seat.
 for(const s of [-1,1])b(s*12.77,3.72,17,.32,7.44,.36,steel);
 b(0,7.36,17,25.81,.39,.58,steel);
 b(0,6.54,17,6.66,1.65,.67,ink);
 for(let j=-2;j<=2;j++){
   b(j*1.22,6.54,16.56,1.17,1.17,.23,steel,0,pi/2,0,cylinder);
   const mat=new T.MeshBasicMaterial({color:0x381921});lights.push(mat);
   const lamp=new T.Mesh(beacon,mat);lamp.position.set(j*1.22,6.54,16.4);lamp.scale.set(.98,.98,.44);root.add(lamp);
 }
 finish();
}
// Continuous painted edge lines, gravel runoff and safety fences following the bends.
for(let start=0;start<formula.lap;start+=112){
 const [cx,cz]=formula.route(start+56);
 const {put:b,finish}=zone(cx,cz,0,190);
 for(let i=start;i<Math.min(start+112,formula.lap);i+=4){
   for(const s of [-1,1]){
     const [a,d]=formula.route(i,s*10.08);
     if(a>420&&d< -311&&d> -467)continue;
     const end=Math.min(i+4,formula.lap);
     const [x,z]=formula.route(end,s*10.08);
     const yaw=Math.atan2(x-a,z-d);
     b((a+x)/2-cx,.047,(z+d)/2-cz,.19,.022,Math.hypot(x-a,z-d)+.04,white,0,0,yaw);
     if(a>400&&d< -288&&d> -466)continue;
     const [u,v]=formula.route(i,s*13.19),[p,q]=formula.route(end,s*13.19);
     const ang=Math.atan2(p-u,q-v);
     b(u-cx,1.55,v-cz,.12,2.91,.12,steel);
     for(const y of [1.32,1.97,2.67])b((u+p)/2-cx,y,(v+q)/2-cz,.058,.062,Math.hypot(p-u,q-v)+.034,steel,0,0,ang);
   }
 }
 finish();
}
// Weathered sandstone strata with smaller broken scree at the foot.
for(let start=0;start<outcrops.length;start+=4){
 const [cx,cz]=outcrops[start];
 const {put:b,finish}=zone(cx,cz,0,254);
 for(const [x,z,r,h] of outcrops.slice(start,start+4)){
   const u=x-cx,v=z-cz;
   for(let j=0;j<4;j++){
     const w=r*(2.14-j*.23);
     b(u+.32*j,j*h*.238,v,w,h*.66,w*.94,[0x704739,0xad6244,0xcc8252,0xe29c63][j],.05,.07,x,stone);
   }
   for(let j=0;j<11;j++){
     const a=j*2.4,s=.81+Math.cos(j+x)**2*1.14;
     b(u+Math.cos(a)*r,.27,v+Math.sin(a)*r,s*1.32,s,s, j%2?0xa35d40:0xd19262,.18,.3,a,stone);
   }
 }
 finish();
}
// Gates are located on the existing guardrail line. All distances use the driving spline.
// Alternate trail markers with pockets of loose gravel and dry grass on the banks.
for(let start=0;start<dirt.lap;start+=84){
 const [x,z]=dirt.route(start+42);
 const {put:b,finish}=zone(x,z,0,156);
 for(let d=start;d<Math.min(dirt.lap,start+84);d+=3){
   for(const s of [-1,1]){
     const [a,c,yaw]=dirt.route(d,s*(7.86+.44*Math.sin(d)));
     if(c<56||a>10||dirt.nearest(a,c)<7.26)continue;
     const h=ground(a,c);
     for(let k=0;k<4;k++){
       const w=.17+.27*Math.sin(d+k)**2;
       const u=a+Math.sin(d+k)*.54,v=c+Math.cos(k+d)*.54;
       b(u-x,ground(u,v)+w*.07,v-z,w*1.6,w*.64,w,k%2?0xa96947:0xd49768,.2,.11,k,stone);
     }
     if(d%21===0){
       b(a-x,h+2.35,c-z,.094,4.87,.094,ink);
       for(let j=0;j<5;j++)b(a-x+.105*j*Math.cos(yaw)*s,h+2.94+j*.414,c-z-.105*j*Math.sin(yaw)*s,.98,.44,.087,j===3?white:j%2?ink:orange,-s*.24,0,yaw);
     }else if(d%9===0){
       for(let k=-2;k<=2;k++)b(a-x+k*.18,h+.21,c-z,.082,.66,.097,k%2?0xba923c:0x858636,-k*.32,0,yaw);
     }
   }
 }
 finish();
}
for(const [i,distance] of [15,.172*dirt.lap,.34*dirt.lap,.52*dirt.lap,.68*dirt.lap,.84*dirt.lap].entries()){
 const [x,z,yaw]=dirt.route(distance);
 const {root,put:b,finish}=zone(x,z,yaw,173);
 const y=ground(x,z)+8.7;
 const tint=i%2?orange:yellow;
 for(const s of [-1,1]){
   const [u,v]=dirt.route(distance,s*9.41),baseY=ground(u,v)-.49;
   const length=y-baseY;
   for(const t of [-1,1])b(s*9.41,baseY+length/2,t*.57,.32,length,.31,ink);
   for(let j=0;j<6;j++){
     b(s*9.41,baseY+length*(j+.5)/6,0,.18,Math.hypot(length/6,1.14),.19,tint,0,(j%2?1:-1)*Math.atan2(1.14,length/6));
   }
   b(s*9.41,baseY+1.92,0,1.19,3.8,1.56,ink);
   for(let j=0;j<4;j++)b(s*9.41,baseY+.51+j*.81,0,1.22,.39,1.58,tint);
   b(s*9.41,y+1.72,0,.13,4.1,.13,steel);
   b(s*10.48,y+3.1,0,2.1,1.17,.085,tint);
   b(s*10.47,y+2.94,-.05,2.12,.15,.035,ink);
 }
 b(0,y,0,20.36,1.97,1.46,ink);
 for(const t of [-1,1]){
   b(0,y+t*.99,0,20.49,.18,1.55,tint);
   sign(root,['AIR TIME','MUD RUN','RED ROCK','WILD HILLS','DUST VALLEY','FINAL JUMP'][i],0,y,t*.76,11.86,1.65,t<0?pi:0);
   for(const s of [-1,1])for(let j=0;j<3;j++)for(const d of [-1,1])
     b(s*(6.62+j*1.14),y+d*.34,t*.78,.35,.92,.063,tint,s*d*.69);
 }
 finish();
}
for(let i=0;i<32;i++){
 const dist=(i+.5)*dirt.lap/32;
 const [x,z,a]=dirt.route(dist,i%2?10.4:-10.4);
 if(z<53||dirt.nearest(x,z)<9.7)continue;
 const {put:b,finish}=zone(x,z,a,105);
 for(let j=-2;j<=2;j++){
   const h=ground(x+j*Math.sin(a)*1.23,z+j*Math.cos(a)*1.23);
   for(let k=0;k<3;k++)b(0,h+.12+k*.31,j*1.23,1.24,1.42,1.24,k===1?(i%3?orange:white):ink,0,0,0,tire);
 }
 finish();
}
export function venueFrame(p:T.Vector3,time:number){
 for(const {root,r} of areas)root.visible=(p.x-root.position.x)**2+(p.z-root.position.z)**2<r*r;
 if(base.root.visible)radar.root.rotation.y=time*.83;
 const go=race.phase==="go"&&race.time<.9;
 lights.forEach((m,j)=>m.color.setHex(go?0x37ff63:race.phase==="count"&&race.time>=j*.58?0xff1616:0x321720));
}
