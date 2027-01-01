import * as T from "three";
import {kit} from "./coachwork";
import {scene,sign} from "./world";
import {rollingStock} from "./bodywork";

const {sin,cos,hypot,PI:pi}=Math, tau=2*pi;
const ball=new T.SphereGeometry(.5,12,8),cone=new T.ConeGeometry(.5,1,9),
 stone=new T.DodecahedronGeometry(.5),pole=new T.CylinderGeometry(.42,.54,1,9);
const ivory=0xffefb4,ink=0x172734,orange=0xff7623,jade=0x239852;
function gate(parent:T.Scene,z:number,title:string){
 const root=new T.Group();root.position.set(0,4,z);parent.add(root);
 const spin=new T.Group();root.add(spin);
 const luminous=new T.MeshBasicMaterial({color:0x65fff8});
 for(const r of [7.6,7.19,6.85]){
   root.add(new T.Mesh(new T.TorusGeometry(r,r===7.19?.32:.105,8,64),r===7.19?new T.MeshStandardMaterial({color:0x29455c}):luminous));
 }
 const {add,make}=kit();
 for(let i=0;i<36;i++){
   const a=tau*i/36;
   add(7.22*sin(a),7.22*cos(a),0,.29,i%3?.55:1.04,.91,i%3?0x9beefa:0xffad27,0,0,-a);
 }
 for(const s of [-1,1]){
   add(7.07*s,-1.69,0,2.1,4.87,2.48,ink);
   for(let j=0;j<5;j++)add(7.07*s,-3.65+j*.84,0,2.16,.19,2.55,0x24efd8);
   add(7.07*s,1,0,2.36,.63,2.73,orange);
   sign(root,title,0,5.08,.64*s,10.8,1.66,s>0?0:pi,"#143156");
 }
 add(0,5.08,0,11.38,1.98,1.14,ink);
 make(root);
 const dots=new T.Group();
 for(let i=0;i<12;i++){
   const a=i*pi/6;
   const m=new T.Mesh(ball,luminous);m.position.set(6.52*cos(a),6.52*sin(a),0);m.scale.setScalar(.36);dots.add(m);
 }
 spin.add(dots);
 return {root,spin};
}
export const clock=gate(scene,-90,"ZEITMASCHINE");
type Truck={name:string,root:T.Group,wheels:T.Group[]};
function rexTruck(){
 const root=new T.Group(),wheels:T.Group[]=[];
 const {add:b,make}=kit();
 b(0,1.17,0,2.25,.48,4.91,ink);
 b(0,1.76,0,2.34,1,4.73,jade,0,0,0,stone);
 b(0,2.16,-.32,2.05,.95,2.26,0x18394a);
 b(0,2.64,-.33,2.24,.19,2.42,jade);
 b(0,2.06,1.54,2.55,1.14,2.31,jade,0,0,0,ball);
 b(0,1.51,2.07,2.15,.42,1.02,0x601f30);
 b(0,1.32,2.11,2.31,.24,1.13,0xaedc47);
 for(let j=-4;j<=4;j++)b(j*.223,1.63,2.59,.204,.386,.2,ivory,pi,0,0,cone);
 for(let i=0;i<7;i++){
   b(0,2.81,-1.33+i*.32,.36,.63,.36,orange,-.23,0,0,cone);
   b(0,1.81+i*.054,-2.14-i*.31,1.13-i*.148,.97-i*.12,.91,jade,0,0,0,ball);
   b(0,2.28,-2.14-i*.31,.31,.48-i*.04,.29,orange,-.33,0,0,cone);
 }
 for(const s of [-1,1]){
   b(s*.862,2.39,1.77,.67,.59,.79,ivory,0,0,0,ball);
   b(s*.94,2.41,2.03,.29,.45,.34,ink,0,0,0,ball);
   b(s*.849,2.64,1.87,.93,.19,.76,jade,0,0,s*.27);
   b(s*.39,2.12,2.585,.24,.14,.12,ink,0,0,0,ball);
   b(s*.79,1.53,-2.35,.61,.23,.16,0xff3819);
   for(const t of [-1,1]){
     b(0,.88,t*1.52,2.86,.24,.23,ink);
     b(s*.79,1.04,t*1.52,.17,.89,.16,orange,0,0,s*.31);
     const w=new T.Group();w.position.set(s*1.37,.88,t*1.52);wheels.push(w);root.add(w);
     rollingStock(w,s,.88,true,2);
   }
 }
 make(root);
 sign(root,"REX",0,1.42,-2.48,.96,.29,pi);
 return {root,wheels,name:"REX"};
}
const kinds=["Tyrannosaurus","Brachiosaurus","Stegosaurus","Triceratops","Velociraptor","Ankylosaurus","Spinosaurus","Parasaurolophus","Pachycephalosaurus","Diplodocus","Carnotaurus","Styracosaurus"];
const palette=[0xbb5530,0x329d89,0x6ba53e,0x8271bb,0x277598,0x9c6a45,0x568452,0xe89b34,0x328c68,0x587ca4,0xc84828,0x46999e];
function animal(id:number){
 const group=new T.Group(),body=new T.Group(),tail=new T.Group(),legs:T.Group[]=[];
 group.add(body);body.add(tail);tail.position.z=-1.24;
 const c=palette[id],long=id===1||id===9,horns=id===3||id===11,
 two=[0,4,6,8,10].includes(id),hide=0xffcf82;
 const {add:b,make}=kit(),rear=kit();
 b(0,0,0,2.14,1.97,3.98,c,0,0,0,ball);
 b(0,-.34,.16,1.89,1.46,3.64,hide,0,0,0,ball);
 for(let j=0;j<8;j++){
   const w=1.38-j*.158;
   rear.add(0,j*.029,-j*.392,w,w*.89,1.38,c,0,0,0,ball);
   if(id===2&&j>4)for(const s of [-1,1])rear.add(.23*s,.32,-j*.39,.21,.98,.21,ivory,-.6,0,-s*.84,cone);
 }
 if(id===5)rear.add(0,.26,-3.06,1.02,.77,.94,0x544d42,0,0,0,stone);
 rear.make(tail);
 const hy=long?(id===1?4.6:2.47):two?1.26:horns?.43:.13,hz=long?3.13:2.17;
 for(let j=0;j<=10;j++){
   const f=j/10,r=1.25-f*(long?.72:.35);
   b(0,hy*f,1+(hz-1)*f+.19*sin(pi*f),r,r,1.13,c,0,0,0,ball);
 }
 const w=long?.74:two?1.32:1.29;
 b(0,hy,hz,w,w*.89,w*1.22,c,0,0,0,ball);
 b(0,hy-.12,hz+.53,w*.89,.58,1.24,c,0,0,0,ball);
 b(0,hy-.35,hz+.58,w*.8,.17,1.13,0x552f29,0,0,0,ball);
 b(0,hy-.45,hz+.52,w*.82,.24,1.15,hide,0,0,0,ball);
 if(horns){
   b(0,hy+.2,hz-.46,2.35,2.1,.44,c,-.29,0,0,ball);
   for(let j=-4;j<=4;j++){
     const a=j*.37;
     b(sin(a)*1.13,hy+.25+cos(a),hz-.51,.25,id===11?1.38:.49,.25,ivory,-.41,0,-a,cone);
   }
   b(0,hy+.26,hz+.91,.34,.81,.37,ivory,.43,0,0,cone);
 }
 if(id===7)b(0,hy+.62,hz-.56,.34,.38,1.82,orange,.54,0,0,ball);
 if(id===8)b(0,hy+.47,hz,1.05,.63,1.06,ivory,0,0,0,ball);
 for(let j=-4;j<=4;j++){
   const z=j*.41,q=Math.sqrt(1-(z/2)**2);
   if(id===2||id===6)b(0,q*1.22,z,.23,(id===6?2.54:1.43)*q,.68,j%2?orange:0xf9aa38,0,0,0,id===6?ball:stone);
   if(id===5)for(let k=-1;k<=1;k++)b(k*.57,q*(k?.79:1),z,.61,.59,.61,0x645546,0,0,0,stone);
 }
 for(const s of [-1,1]){
   b(s*w*.43,hy+.133,hz+.27,.31,.33,.32,ivory,0,0,0,ball);
   b(s*w*.496,hy+.14,hz+.34,.23,.23,.24,ink,0,0,0,ball);
   b(s*.22,hy+.029,hz+1.01,.107,.116,.14,ink,0,0,0,ball);
   if(horns||id===10)b(s*.42,hy+.64,hz+.41,.31,horns?1.34:.7,.32,ivory,horns?.98:.31,0,-s*.22,cone);
   for(let j=-2;j<=2;j++)b(s*.88,.37,j*.49,.23,.71,.29,palette[(id+3)%12],-.38,0,0,ball);
   if(two){
     b(s*.74,-.45,1.21,.34,.98,.38,c,-.36,0,0,ball);
     b(s*.74,-.74,1.53,.29,.29,.78,hide,0,0,0,ball);
     for(let j=0;j<4;j++)b(s*w*.32,hy-.353,hz+.31+j*.18,.12,.19,.11,ivory,pi,0,0,cone);
   }
   for(const z of two?[-.39]:[-1,1]){
     const leg=new T.Group(),k=kit();leg.position.set(s*.69,0,z);legs.push(leg);group.add(leg);
     k.add(0,-.46,0,.81,1.48,.94,c,0,0,0,ball);
     k.add(0,-1.29,0,.55,1.19,.57,c,0,0,0,pole);
     k.add(0,-1.85,.13,.69,.38,.98,c,0,0,0,ball);
     for(let v=-1;v<=1;v++)k.add(v*.19,-1.91,.46,.17,.19,.38,ivory,0,0,0,ball);
     k.make(leg);
   }
 }
 make(body);
 return {group,body,tail,legs};
}
const lakes=[[-61,36,39,51],[99,-102,57,38],[-128,-148,40,58],[127,149,43,32]];
function shore(x:number,z:number){
 let r=100;
 for(const [a,b,w,d] of lakes)r=Math.min(r,hypot((x-a)/w,(z-b)/d));
 return r;
}
function trail(x:number,z:number){
 return Math.min(Math.abs(x-6*sin(z*.055)*T.MathUtils.smoothstep(Math.abs(z),65,108)),Math.abs(hypot(x,z)-53),Math.abs(hypot(x,z)-201),Math.abs(z+36+5*cos(x*.075)),Math.abs(x-z*.51-26));
}
function height(x:number,z:number){
 const bank=shore(x,z),edge=Math.max(0,hypot(x,z)-231);
 const ridge=Math.max(0,1-hypot(x-51,z-164)/69);
 const hill=3.1+1.6*sin(.047*x)*cos(.049*z)+.61*sin(.093*z+x*.054);
 return hill*Math.min(1,(bank-1)*4)+edge*(.7+.17*sin(x*.085)+.16*cos(z*.11))+ridge*ridge*46;
}
const leaf=new T.BufferGeometry();
leaf.setAttribute("position",new T.Float32BufferAttribute([0,0,0,-.17,.23,.32,0,.32,.38,.17,.23,.32,-.13,.14,.72,0,.22,.75,.13,.14,.72,0,-.11,1],3));
leaf.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3,4,7,5,5,7,6]);leaf.computeVertexNormals();
const shadowTexture=()=>{
 const el=document.createElement("canvas");el.width=el.height=64;
 const c=el.getContext("2d")!,g=c.createRadialGradient(32,32,1,32,32,32);
 g.addColorStop(0,"#101b1aed");g.addColorStop(1,"#112c2000");c.fillStyle=g;c.fillRect(0,0,64,64);
 return new T.CanvasTexture(el);
};
export function buildValley(){
 const land=new T.Scene(),lens=new T.PerspectiveCamera(63,1,.12,520);
 land.background=new T.Color(0x9fe0fa);land.fog=new T.FogExp2(0xc3ebd8,.0058);
 const sun=new T.DirectionalLight(0xffedc2,2.38);sun.position.set(-80,120,63);
 land.add(sun,new T.HemisphereLight(0xe4faff,0xffdbb0,1.66));
 const exit=gate(land,-63,"ZURÜCK");
 exit.root.position.y+=height(0,-63);
 let seed=41;
 const rnd=()=> (seed=seed*16807%2147483647)/2147483647;
 const texture=new Uint8Array(256*256*4);
 let noise=112;
 for(let j=0;j<texture.length;j+=4){
   noise=noise*16807%2147483647;
   const val=192+noise%64;
   texture.set([val,val,val,255],j);
 }
 const grit=new T.DataTexture(texture,256,256);
 grit.wrapS=grit.wrapT=T.RepeatWrapping;grit.repeat.set(6,6);
 grit.magFilter=T.LinearFilter;grit.minFilter=T.LinearMipmapLinearFilter;grit.generateMipmaps=true;grit.needsUpdate=true;
 const groundMat=new T.MeshStandardMaterial({map:grit,vertexColors:true,roughness:.97});
 const leaves=new T.MeshStandardMaterial({side:T.DoubleSide});
 const trees:{x:number,z:number,r:number}[]=[];
 const templates=new Map<T.BufferGeometry,Array<[T.Matrix4,number]>>();
 const tmp=new T.Object3D();
 function item(g:T.BufferGeometry,x:number,y:number,z:number,w:number,h:number,l:number,c:number,a=0,tilt=0){
  tmp.position.set(x,y,z);tmp.scale.set(w,h,l);tmp.rotation.set(tilt,a,0,"YXZ");tmp.updateMatrix();
  if(!templates.has(g))templates.set(g,[]);
  templates.get(g)!.push([tmp.matrix.clone(),c]);
 }
 function bake(){
  for(const [g,list] of templates){
    const m=new T.InstancedMesh(g,leaves,list.length);
    list.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,new T.Color(c))});
    land.add(m);
  }
  templates.clear();
 }
 // Individual terrain tiles and plant clusters are culled together by the camera.
 for(let u=-3;u<3;u++)for(let v=-3;v<3;v++){
   const geo=new T.PlaneGeometry(100,100,50,50).rotateX(-pi/2).translate(100*u+50,0,100*v+50);
   const p=geo.attributes.position,colors=[];
   for(let j=0;j<p.count;j++){
     const x=p.getX(j),z=p.getZ(j),y=height(x,z);
     p.setY(j,y);
     const c=new T.Color(y>11?0x655b4e:y<1.53?0xf2cc83:0x619c3d);
     if(y>1.4&&y<11)c.lerp(new T.Color(0xcd8953),1-T.MathUtils.smoothstep(trail(x,z),3.7,6.8));
     c.multiplyScalar(.79+.23*rnd()+.09*sin(x*.25+z*.15));colors.push(c.r,c.g,c.b);
   }
   geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
   land.add(new T.Mesh(geo,groundMat));
   for(let j=0;j<184;j++){
     const x=100*(u+rnd()),z=100*(v+rnd()),y=height(x,z),r=hypot(x,z);
     if(r>293||y<1.43||trail(x,z)<7.8||hypot(x,z+63)<15||hypot(x-51,z-164)<39)continue;
     const size=rnd();
     if(size>.86||r>249){
       const w=r>249?21+rnd()*32:1.9+rnd()*6;
       item(stone,x,y-.5,z,w,w*(r>249?2.16:.9),w,0x646751,rnd()*tau);
       item(stone,x,y+w*.235,z,w*.88,w*.51,w*.88,0x52732c);
       trees.push({x,z,r:w*.42});
     }else{
       const big=size>.59,tree=size>.35,h=tree?6+13*rnd():0;
       if(tree){
         const w=big?1.83:1;
         item(pole,x,y+h*.45-.3,z,w,h+.7,w,0x604521);
         trees.push({x,z,r:w*.51});
         if(big){
           for(let k=0;k<4;k++){
             const a=k*1.57;
             item(stone,x+cos(a)*2,y+h-.56+rnd(),z+sin(a)*2,8,5.3,8,k%2?0x247044:0x398838,a);
           }
           item(stone,x,y+h+1.9,z,8,4.2,8,0x68a932);
           for(let k=0;k<3;k++)item(pole,x+cos(k*2)*2.8,y+h-4,z+sin(k*2)*2.8,.106,6,.12,0x417035);
         }
       }
       if(tree){
         for(let j=0;j<4;j++)item(pole,x+.54*cos(j*1.57),y+.77,z+.54*sin(j*1.57),.48,2.4,.51,0x56391e,1.57-j*1.57,-.52);
         for(let j=0;j<3;j++)item(leaf,x,y+.31,z,1.38,1.81,1.94,j%2?0x358949:0x629e35,j*2.1,-.38);
       }
       const w=tree?5.8:1+rnd()*2.2;
       for(let k=0;k<8;k++)item(leaf,x,y+h-.14,z,w,w,w,k%2?0x229351:0x80b52e,k*.785+x,k%3*.27-.51);
       if(!tree&&rnd()>.66)for(let k=0;k<3;k++)item(cone,x+.29*cos(k*2.1),y+.72,z+.29*sin(k*2.1),.47,1.37,.46,k?0xff6531:0xffcb22,k*2,.24);
     }
   }
   bake();
 }
 // Ferns and wildflowers along the edges of the sandy trails.
 for(let k=0;k<2600;k++){
   const x=sin(k*495.37)*223,z=cos(k*35.21)*223;
   if(trail(x,z)<4.56||trail(x,z)>9.7||height(x,z)<1.9)continue;
   const y=height(x,z);
   for(let j=0;j<5;j++)item(leaf,x,y-.08,z,1.3,1.6,1.3,j%2?0x7ab435:0x398638,j*1.257,-.56);
   if(k%3===0)item(ball,x,y+.77,z,.66,.65,.68,k%2?0xff5842:0xffdf41);
 }
 bake();
 const water=new T.Mesh(new T.PlaneGeometry(600,600).rotateX(-pi/2),new T.MeshStandardMaterial({color:0x1199ae,roughness:.28}));
 water.position.y=.26;land.add(water);
 for(const [x,z,w,d] of lakes){
   for(let j=0;j<89;j++){
     const a=rnd()*tau,q=rnd()*.97;
     item(stone,x+sin(a)*w*q,.27,z+cos(a)*d*q,1+rnd()*3,.044,.23,0x77dfdf);
   }
 }
 // Basalt ridge and a cascade at the first lagoon.
 const drops:T.Mesh[]=[];
 for(let i=0;i<78;i++){
   const a=sin(i*70),s=i%2?1:-1;
   const x=-86+4*a,z=31+s*(10+12*Math.abs(sin(i*61))),y=1+16*Math.abs(cos(i*36));
   item(stone,x,y,z,6,6+3*a,5,i%3?0x55655c:0x778368,i);
   if(i%4===0)for(let k=0;k<6;k++)item(leaf,x+1,y+2,z,4,4,4,k%2?0x54a839:0x387036,k,-.21);
 }
 for(let i=-5;i<=5;i++){
   const h=21+5*cos(i*.89);
   item(stone,-95,h*.33,31+i*4,18,h*1.53,10,0x495c52);
   item(stone,-94,h*.952,31+i*4,17,5,11,0x478737);
 }
 for(let i=-4;i<=4;i++){
   item(pole,-86,10,31+i*1.4,2.39,24,2.92,i%2?0x9feffa:0x48bfd6,pi/2,-.12);
   item(ball,-83,.37,31+i*1.5,6,1.7,3,0xe5ffff);
 }
 for(let i=0;i<34;i++){
   const m=new T.Mesh(ball,new T.MeshBasicMaterial({color:0xcaffff}));
   m.scale.set(.32,1.96,.49);m.position.set(-83.9,10,25+i%13);
   drops.push(m);land.add(m);
 }
 trees.push({x:-95,z:31,r:20});
 const volcano=new T.Mesh(new T.CylinderGeometry(11,54,49,22,6,true),new T.MeshStandardMaterial({color:0x553735,flatShading:true}));
 volcano.position.set(51,26,164);land.add(volcano);
 for(let j=0;j<14;j++){
   const a=j*tau/14;
   item(stone,51+11*sin(a),50,164+11*cos(a),6,4,6,0x452a29);
   for(let k=0;k<13;k++){
     const r=11+k*2.1;
     item(stone,51+r*sin(a),51-k*2.36,164+r*cos(a),1.37,4.6,1.39,k%2?0xff5214:0xffa117,a,-.72);
   }
 }
 for(let i=0;i<68;i++)item(stone,288*sin(i*2.4),20,288*cos(i*2.4),52,90+rnd()*127,54,0x486658,i);
 bake();
 const plume=Array.from({length:11},()=>{
   const m=new T.Mesh(stone,new T.MeshBasicMaterial({color:0x867976,transparent:true,opacity:.38,depthWrite:false}));
   land.add(m);return m;
 });
 // Index trunks and boulders once for local collision checks.
 const cells=new Map<number,typeof trees>();
 const cell=(n:number)=>Math.floor(n/16);
 for(const tree of trees){
   const b=tree.r+3;
   for(let x=cell(tree.x-b);x<=cell(tree.x+b);x++)for(let z=cell(tree.z-b);z<=cell(tree.z+b);z++){
     const id=x*128+z;
     if(!cells.has(id))cells.set(id,[]);
     cells.get(id)!.push(tree);
   }
 }
 const closeTrees=(x:number,z:number)=>cells.get(cell(x)*128+cell(z));
 const blocked=(x:number,z:number,r=1.94)=>hypot(x,z)>240||shore(x,z)<1.07||hypot(x-51,z-164)<56||closeTrees(x,z)?.some(o=>(x-o.x)**2+(z-o.z)**2<(o.r+r)**2);
 const shadow=new T.MeshBasicMaterial({map:shadowTexture(),transparent:true,opacity:.58,depthWrite:false});
 const disc=new T.PlaneGeometry(1,1).rotateX(-pi/2);
 function shade(w:number,d:number){
   const m=new T.Mesh(disc,shadow);m.scale.set(w,1,d);land.add(m);return m;
 }
 // Share the geometry for each species while keeping each skeleton independent.
 const species=kinds.map((_,i)=>animal(i));
 const beasts=Array.from({length:36},(_,i)=>{
   const id=i%12,scale=[2.19,2.52,1.56,1.71,.89,1.41,1.92,1.58,1.21,2.22,1.72,1.35][id]*(i<12?1:.66+rnd()*.29);
   const group=species[id].group.clone(),body=group.children[0],tail=body.children[0],legs=group.children.slice(1);
   const model={group,body,tail,legs};group.scale.setScalar(scale);land.add(group);
   let x=0,z=0;
   for(let j=0;j<800;j++){
     const a=rnd()*tau,r=40+rnd()*175;
     x=r*cos(a);z=r*sin(a);
     if(j===0&&i===0){x=6;z=-21}
     if(j===0&&i===1){x=-6;z=-6}
     if(j===0&&i===2){x=-6;z=-30}
     if(!blocked(x,z,scale)&&hypot(x,z+46)>16)break;
   }
   model.group.position.set(x,height(x,z)+2*scale,z);
   return {...model,id,scale,shadow:shade(4*scale,8*scale),yaw:i<3?pi+(i%2?-.4:.62):rnd()*tau,turn:0,walk:rnd()*6,x,z};
 });
 const rex=rexTruck(),pos=new T.Vector3(),target=new T.Vector3(),contact=shade(5.1,6.83);
 let normal:Truck,car=rex,yaw=0,speed=0,orbit=0,pitch=.23,t=0;
 function choose(next:Truck){
   car.root.removeFromParent();car=next;land.add(car.root);
 }
 function home(){
   pos.set(0,height(0,-46),-46);speed=yaw=orbit=0;pitch=.23;
 }
 function enter(truck:Truck){
   if(normal)normal.root.removeFromParent();
   const root=truck.root.clone();
   normal={root,name:truck.name,wheels:truck.wheels.map(w=>root.children[truck.root.children.indexOf(w)] as T.Group)};
   root.visible=true;
   choose(normal);home();
 }
 function step(dt:number,drive:number,steer:number,brake:boolean){
   t+=dt;
   speed=T.MathUtils.damp(speed,brake?0:drive*(drive<0?12:29),brake?10:drive?2:1.55,dt);
   yaw-=steer*1.82*dt*(speed<-.6?-1:1);
   const x=pos.x+sin(yaw)*speed*dt,z=pos.z+cos(yaw)*speed*dt;
   if(!blocked(x,z))pos.set(x,height(x,z),z);
   else if(Math.abs(x-pos.x)>.001&&!blocked(x,pos.z)){
     pos.set(x,height(x,pos.z),pos.z);speed*=.92;
   }else if(Math.abs(z-pos.z)>.001&&!blocked(pos.x,z)){
     pos.set(pos.x,height(pos.x,z),z);speed*=.92;
   }else speed=0;
   car.wheels.forEach(w=>w.rotation.x+=dt*speed/.88);
   for(const [i,d] of beasts.entries()){
     const p=d.group.position,dist=hypot(pos.x-p.x,pos.z-p.z);
     d.group.visible=d.shadow.visible=dist<178;
     if(!d.group.visible)continue;
     const back=hypot(p.x-d.x,p.z-d.z)>24;
     const avoid=dist<9;
     const facing=avoid?Math.atan2(p.x-pos.x,p.z-pos.z):back?Math.atan2(d.x-p.x,d.z-p.z):d.yaw;
     const turn=Math.atan2(sin(facing-d.yaw),cos(facing-d.yaw));
     d.yaw+=dt*(d.turn>0?1.87:avoid||back?turn*1.38:.34*sin(.67*t+i));
     d.turn-=dt;
     const pace=(d.id===4?4.7:1.75)*(avoid?1.6:1);
     const nx=p.x+sin(d.yaw)*pace*dt,nz=p.z+cos(d.yaw)*pace*dt;
     if(blocked(nx,nz,d.scale)){if(d.turn<=0)d.turn=1.53}
     else{p.x=nx;p.z=nz;d.walk+=dt*pace*2.7/d.scale}
   }
 }
 function render(renderer:T.WebGLRenderer){
   const sx=sin(yaw),sz=cos(yaw);
   const slope=(a:number,b:number)=>Math.atan2(height(pos.x+a,pos.z+b)-height(pos.x-a,pos.z-b),2*hypot(a,b));
   car.root.position.copy(pos);car.root.position.y+=.08;
   car.root.rotation.set(-slope(sx*1.52,sz*1.52),yaw,slope(sz,-sx),"YXZ");
   contact.position.copy(car.root.position);contact.rotation.copy(car.root.rotation);
   contact.visible=car===rex;
   target.copy(pos);target.y+=1.79;
   const a=yaw+orbit;
   lens.position.set(pos.x-sin(a)*9.4,pos.y+2.32+pitch*9,pos.z-cos(a)*9.4);
   // Shorten the boom when a trunk or cliff blocks the chase camera.
   for(let j=3;j<=10;j++){
     const x=pos.x+(lens.position.x-pos.x)*j/10,z=pos.z+(lens.position.z-pos.z)*j/10;
     if(closeTrees(x,z)?.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+.32)**2)){
       lens.position.lerp(target,1-(j-1)/10);lens.position.y+=1.36;break;
     }
   }
   lens.position.y=Math.max(lens.position.y,1.52+height(lens.position.x,lens.position.z));
   lens.lookAt(target);lens.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix();
   for(const d of beasts){
     if(!d.group.visible)continue;
     const p=d.group.position,base=height(p.x,p.z);
     p.y=base+2*d.scale;
     d.group.rotation.y=d.yaw;d.body.position.y=.056*sin(2*d.walk);
     d.body.rotation.z=.036*sin(d.walk);d.tail.rotation.y=.28*sin(d.walk*.64);
     d.legs.forEach((leg,j)=>leg.rotation.x=.37*sin(d.walk+(j===0||j===3?0:pi)));
     d.shadow.position.set(p.x,base+.145,p.z);d.shadow.rotation.y=d.yaw;
   }
   drops.forEach((m,i)=>{m.position.y=21-(i*7.26+t*15)%21;m.position.x=-82.91-m.position.y*.119});
   plume.forEach((m,i)=>{const u=(i/11+t*.074)%1;m.position.set(51+27*u*u,51+u*52,164);m.scale.setScalar(7+u*21);m.material.opacity=.65*(1-u)});
   exit.spin.rotation.z=t;
   renderer.render(land,lens);
 }
 function nearby(){
   let name="",closest=26;
   for(const {group,id} of beasts){
     const dist=group.position.distanceTo(pos);
     if(dist<closest){closest=dist;name=kinds[id]}
   }
   return name;
 }
 return {enter,step,render,home,nearby,swap:()=>choose(car===rex?normal:rex),
   drag:(dx:number,dy:number)=>{orbit-=dx;pitch=T.MathUtils.clamp(pitch+dy,0,.62)},
   get rex(){return car===rex},get speed(){return speed},get name(){return car.name}};
}
