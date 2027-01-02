import {timeMachine} from "./chronolab";
import {valleyWalker} from "./models";
import * as T from "three";
import {kit} from "./coachwork";
import {scene,sign,timeSite} from "./world";
import {rollingStock} from "./bodywork";

const {sin,cos,hypot,PI:pi}=Math, tau=2*pi;
const ball=new T.SphereGeometry(.5,12,8),cone=new T.ConeGeometry(.5,1,9),
 stone=new T.DodecahedronGeometry(.5),pole=new T.CylinderGeometry(.42,.54,1,9);
const ivory=0xffefb4,ink=0x172734,orange=0xff7623,jade=0x239852;
export const clock=timeMachine(scene,timeSite.z,true,timeSite.x);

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
// Sweep an elliptical cross section along the spine. Each row gives z, elevation,
// half-width and half-height. Pigmentation follows the animal as it moves.
const scales=new T.MeshStandardMaterial({vertexColors:true,roughness:.71,metalness:.015});
scales.onBeforeCompile=shader=>{
 shader.vertexShader="varying vec3 skinPos;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nskinPos=position;");
 shader.fragmentShader="varying vec3 skinPos;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 uvSkin=vec2(skinPos.z+.58*skinPos.x,skinPos.y-.71*skinPos.x)*12.;
 float fadeSkin=1.-smoothstep(.24,.76,length(fwidth(uvSkin)));
 uvSkin.x+=.5*mod(floor(uvSkin.y),2.);
 float cellSkin=length(fract(uvSkin)-.5);
 diffuseColor.rgb*=1.+fadeSkin*(.105-.23*smoothstep(.22,.58,cellSkin));`);
};
function smooth(t:number,a:number,b:number,c:number,d:number){
 return b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*b-3*c+d-a)));
}
function spine(parent:T.Group,rows:number[][],id:number,color:number,striped=true){
 const vertices:number[]=[],indices:number[]=[],tints:number[]=[];
 const n=28,base=new T.Color(color),belly=new T.Color(0xffda92);
 for(let j=0;j<=4*(rows.length-1);j++){
   const k=Math.min(rows.length-2,Math.floor(j/4)),t=j/4-k;
   const [z,y,w,h]=rows[k].map((v,i)=>smooth(t,rows[Math.max(k-1,0)][i],v,rows[k+1][i],rows[Math.min(k+2,rows.length-1)][i]));
   const prev=rows[Math.max(0,k-1)],next=rows[k+1],angle=Math.atan2(next[1]-prev[1],next[0]-prev[0]);
   for(let l=0;l<n;l++){
     const a=tau*l/n,u=sin(a),v=cos(a);
     vertices.push(v*w,y+u*h*cos(angle),z-u*h*sin(angle));
     const stripe=sin(z*(id%3+7)+u*2.7+id);
     const spot=striped?T.MathUtils.smoothstep(stripe+.52*u,.48,1.1):0;
     const c=base.clone().multiplyScalar((1-.57*spot)*(1+.17*u));
     if(striped)c.lerp(belly,.78*(1-T.MathUtils.smoothstep(u,-.76,-.26)));
     tints.push(c.r,c.g,c.b);
     const i=j*n+l,q=j*n+(l+1)%n;
     if(j)indices.push(i-n,q-n,i,i,q-n,q);
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
 g.setAttribute("color",new T.Float32BufferAttribute(tints,3));g.setIndex(indices);g.computeVertexNormals();
 parent.add(new T.Mesh(g,scales));
}
function animal(id:number){
 const group=new T.Group(),body=new T.Group(),tail=new T.Group(),head=new T.Group(),jaw=new T.Group();
 group.add(body);body.add(tail,head);head.add(jaw);tail.position.z=-1.24;
 const c=palette[id],long=id===1||id===9,horns=id===3||id===11,
 two=[0,4,6,8,10].includes(id),hunter=[0,4,6,10].includes(id),hide=0xffcf82;
 const {add:b,make}=kit(),rear=kit(),face=kit(),lower=kit();
 const m=face.add,slim=id===4||id===9,bulk=id===5||horns?1.19:slim?.75:1;
 const hy=long?(id===1?4.6:2.47):two?1.28:horns?.43:.13,hz=long?3.53:2.29;
 const neck=long?.34:two?.51:.46;
 spine(body,[[-1.85,.06,.02,.02],[-1.48,.04,.68,.64],[-.81,.06,1.07*bulk,1.07],[0,.02,1.09*bulk,1.03],[.82,.05,.91*bulk,.89],[1.27,hy*.24,.67,.67],[(1.27+hz)*.5,hy*.62,neck+.05,neck+.09],[hz-.17,hy,neck,neck],[hz+.18,hy,.02,.02]],id,c);
 const end=id===9?5.82:3.37;
 spine(tail,[[-end,.34,.018,.018],[-end*.76,.37,.17,.16],[-1.61,.19,.32,.29],[-.65,.05,.55,.49],[0,.02,.77,.71],[.36,0,.49,.5]],id,c);
 if(id===2)for(let j=0;j<2;j++)for(const s of [-1,1])rear.add(.29*s,.59,-2.61+j*.48,.24,1.08,.24,ivory,-.6,0,-s*.84,cone);
 if(id===5){
   rear.add(0,.27,-3.04,1.33,.81,1.18,0x645040,0,0,0,stone);
   for(const s of [-1,1])rear.add(.71*s,.31,-3.04,.38,.76,.38,ivory,0,0,-s*1.52,cone);
 }
 if(id===2||id===5)rear.make(tail).material=scales;
 head.position.set(0,hy,hz);
 const w=long?.77:slim?.91:hunter?1.43:1.26;
 const length=id===6?1.65:hunter?1.23:long?.85:1.04;
 const snout=length*.82;
 spine(head,[[-.62,0,.04,.04],[-.37,.035,.43*w,.46],[.025,.049,.50*w,.57],[.36,.017,.427*w,.399],[snout,-.045,.35*w,.297],[length,-.08,.27*w,.24],[length+.09,-.09,.025,.02]],id,c,false);
 jaw.position.set(0,-.309,.067);
 lower.add(0,-.022,length*.45,w*.72,.19,length*1.1,0x5c2535,0,0,0,ball);
 lower.add(0,-.133,length*.45,w*.73,.24,length*1.079,hide,0,0,0,ball);
 lower.add(0,.033,length*.49,w*.48,.108,length*.86,0xe47276,0,0,0,ball);
 if(horns){
   m(0,.32,-.44,2.52,2.36,.46,c,-.29,0,0,ball);
   for(let j=-5;j<=5;j++){
     const a=j*.304;
     m(sin(a)*1.21,.31+cos(a)*1.12,-.57,.26,id===11?1.38:.49,.25,ivory,-.41,0,-a,cone);
     m(sin(a)*.95,.31+cos(a)*.94,-.43,.31,.32,.15,j%2?orange:hide,0,0,0,ball);
   }
   m(0,.384,.87,.34,id===11?1.33:.81,.37,ivory,.43,0,0,cone);
 }
 if(id===7){
   m(0,.65,-.55,.37,.43,1.96,orange,.54,0,0,ball);
   m(0,.74,-.56,.31,.31,1.97,hide,.54,0,0,ball);
 }
 if(id===8)m(0,.474,0,1.08,.81,1.12,ivory,0,0,0,ball);
 for(let j=-5;j<=5;j++){
   const z=j*.32,q=Math.sqrt(1-(z/2)**2);
   if(id===2||id===6){
     const sail=id===6;
     b(sail?0:j%2?.13:-.13,q*1.37,z,.19,(sail?2.36:1.31)*q,.64,j%2?0xd34520:0xff9d27,-.19,0,0,sail?ball:stone);
   }else if(id===5){
     for(let k=-1;k<=1;k++)b(k*.64,q*(k?.79:1),z,.68,.59,.63,0x645546,0,0,0,stone);
   }else if(Math.abs(j)<5)b(0,q*1.073,z,.19,.26+.085*cos(j),.25,c,-.49,0,0,cone);
 }
 for(const s of [-1,1]){
   const eye=s*w*.465;
   m(eye,.152,.19,.272,.358,.373,0x41281b,0,0,0,ball);
   m(eye+s*.036,.163,.227,.259,.297,.326,0xffcb43,0,0,0,ball);
   m(eye+s*.101,.165,.271,.171,.245,.199,0x121a20,0,0,0,ball);
   m(eye+s*.164,.228,.319,.07,.07,.07,0xffffff,0,0,0,ball);
   m(eye,.356,.16,.29,.145,.51,c,hunter?.26:-.12,0,0,ball);
   m(s*.24*w,.047,length,.125,.095,.105,ink,0,0,0,ball);
   if(horns||id===10)m(s*.42,.65,.41,.31,horns?1.34:.7,.32,ivory,horns?.98:.31,0,-s*.22,cone);
   for(let j=-2;j<=2;j++){
     const x=s*bulk*(1.058-.046*j*j);
     b(x,.124,j*.39,.091,.143,.198,hide,-.31,0,0,ball);
   }
   if(two){
     b(s*.67,-.39,1.21,.35,.95,.42,c,-.43,0,0,ball);
     b(s*.68,-.68,1.58,.29,.31,.76,c,0,0,0,ball);
     for(const t of [-1,1])b(s*.68+t*.083,-.72,1.96,.085,.261,.087,ivory,2,0,0,cone);
   }
   if(hunter)for(let j=0;j<6;j++){
     const z=length*(.32+j*.119);
     m(s*w*(.36-.012*j),-.306,z,.097,.171+(j%2)*.048,.107,ivory,pi,0,0,cone);
     lower.add(s*w*(.308-.008*j),.045,z-.055,.088,.153,.089,ivory,0,0,0,cone);
   }
   for(const z of two?[-.47]:[-1,1]){
     const leg=new T.Group(),k=kit();
     leg.position.set(s*.663*bulk,0,z);group.add(leg);
     k.add(0,-.404,.11,.86,1.52,1.04,c,-.23,0,0,ball);
     k.add(0,-.954,.189,.58,.59,.71,c,0,0,0,ball);
     k.add(0,-1.278,.036,.51,.97,.55,c,.43,0,0,pole);
     k.add(0,-1.636,-.127,.425,.63,.45,c,-.32,0,0,ball);
     k.add(0,-1.851,.117,.69,.38,.98,c,0,0,0,ball);
     for(let v=-1;v<=1;v++){
       k.add(v*.212,-1.883,.37,.232,.235,.48,hide,0,0,0,ball);
       k.add(v*.212,-1.91,.612,.17,.289,.147,ivory,1.61,0,0,cone);
     }
     k.make(leg).material=scales;
   }
 }
 make(body).material=scales;
 face.make(head).material=scales;lower.make(jaw).material=scales;
 return {group,body,tail,head,jaw};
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
const radius=(x:number,z:number)=>hypot(x-34,z-159);
const bend=(r:number)=>.19*sin(pi*T.MathUtils.clamp((55-r)/34,0,1))**2;
function pass(x:number,z:number){
 const r=radius(x,z),a=bend(r);
 return hypot(x-34-r*sin(a),z-159+r*cos(a));
}
function height(x:number,z:number){
 const bank=shore(x,z),edge=Math.max(0,hypot(x,z)-231);
 const r=radius(x,z);
 const hill=3.1+1.6*sin(.047*x)*cos(.049*z)+.61*sin(.093*z+x*.054);
 const base=hill*Math.min(1,(bank-1)*4)+edge*(.7+.17*sin(x*.085)+.16*cos(z*.11));
 // Level the return platform, with a smooth transition to the jungle floor.
 if(Math.abs(x)<15&&Math.abs(z+63)<15){
   const blend=T.MathUtils.smoothstep(Math.max(Math.abs(x),Math.abs(z+63)),10,15);
   return T.MathUtils.lerp(3.1+.61*sin(-63*.093),base,blend);
 }
 if(r>=56)return base;
 if(r<=21)return 39-12*(1-T.MathUtils.smoothstep(r,8,12));
 const f=(56-r)/35;
 const ridge=sin(f*pi)*T.MathUtils.smoothstep(pass(x,z),3,9);
 return base+(39-base)*f+ridge*(1.9*sin(.4*x)+1.2*cos(z*.51));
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
 const exit=timeMachine(land,-63,false);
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
 // Clear foliage between the chase camera and REX during a climb.
 const focusDepth={value:0};
 leaves.onBeforeCompile=shader=>{
   shader.uniforms.focusDepth=focusDepth;
   shader.fragmentShader="uniform float focusDepth;\n"+shader.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
     if(focusDepth>0. && vViewPosition.z<focusDepth+.36){
       vec2 q=vViewPosition.xy/max(.1,vViewPosition.z);
       float edge=length(q*vec2(2.4,1.9));
       float noise=fract(dot(floor(gl_FragCoord.xy),vec2(.75488,.56984)));
       if(noise>smoothstep(.74,1.16,edge))discard;
     }`);
 };
 const trees:{x:number,z:number,r:number,h?:number}[]=[];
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
     if(radius(x,z)<55)c.setHex(radius(x,z)<12?0x542c26:radius(x,z)<21?0x6a4940:pass(x,z)<5?0xd89853:0x75463b);
     else if(y>1.4&&y<11)c.lerp(new T.Color(0xcd8953),1-T.MathUtils.smoothstep(trail(x,z),3.7,6.8));
     c.multiplyScalar(.79+.23*rnd()+.09*sin(x*.25+z*.15));colors.push(c.r,c.g,c.b);
   }
   geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
   land.add(new T.Mesh(geo,groundMat));
   for(let j=0;j<184;j++){
     const x=100*(u+rnd()),z=100*(v+rnd()),y=height(x,z),r=hypot(x,z);
     if(r>293||y<1.43||trail(x,z)<7.8||hypot(x,z+63)<15||radius(x,z)<60||(Math.abs(x-34)<10&&z>66&&z<105))continue;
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
         trees.push({x,z,r:w*.51,h});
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
   if(radius(x,z)<56||trail(x,z)<4.56||trail(x,z)>9.7||height(x,z)<1.9)continue;
   const y=height(x,z);
   for(let j=0;j<5;j++)item(leaf,x,y-.08,z,1.3,1.6,1.3,j%2?0x7ab435:0x398638,j*1.257,-.56);
   if(k%3===0)item(ball,x,y+.77,z,.66,.65,.68,k%2?0xff5842:0xffdf41);
 }
 bake();
 const water=new T.Mesh(new T.PlaneGeometry(600,600).rotateX(-pi/2),new T.MeshStandardMaterial({color:0x1199ae,roughness:.28}));
 water.position.y=.26;land.add(water);
 // Bake soft canopy shadows in world space, including on low graphics settings.
 const sheet=document.createElement("canvas");sheet.width=sheet.height=1024;
 const pen=sheet.getContext("2d")!;
 pen.fillStyle="white";pen.fillRect(0,0,1024,1024);
 pen.scale(1024/600,1024/600);pen.translate(300,300);
 for(const {x,z,r} of trees){
   const radius=r<1?5.4:r*1.72;
   const shade=pen.createRadialGradient(x+1,z-1,0,x+1,z-1,radius);
   shade.addColorStop(0,"#000a");shade.addColorStop(.52,"#0005");shade.addColorStop(1,"#0000");
   pen.fillStyle=shade;pen.fillRect(x+1-radius,z-1-radius,2*radius,2*radius);
 }
 const shadeMap=new T.CanvasTexture(sheet);shadeMap.flipY=false;
 groundMat.onBeforeCompile=shader=>{
   shader.uniforms.canopy={value:shadeMap};
   shader.vertexShader="varying vec2 terrainUV;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nterrainUV=position.xz/600.+.5;");
   shader.fragmentShader="uniform sampler2D canopy; varying vec2 terrainUV;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float sunPatch=texture2D(canopy,terrainUV).r;
   diffuseColor.rgb*=mix(vec3(.29,.41,.58),vec3(1.),sunPatch);`);
 };
 const flow={value:0};
 water.material.onBeforeCompile=shader=>{
   shader.uniforms.currentTime=flow;
   shader.vertexShader="varying vec2 pond;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npond=position.xz;");
   shader.fragmentShader="uniform float currentTime; varying vec2 pond;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float wave=sin(pond.y*2.7+sin(pond.x*.72+currentTime)+currentTime*1.8);
   float peak=wave+sin(pond.y*3.1+pond.x*.27+currentTime*.92);
   diffuseColor.rgb=mix(vec3(.014,.19,.32),vec3(.03,.54,.51),.52+.22*wave+.2*sin(pond.x*.25+pond.y*.19));
   diffuseColor.rgb+=vec3(.46,.69,.74)*smoothstep(1.76,1.98,peak);`);
 };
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
 // The driveable mesh and the tyre sampler use the same height field.
 const lava=new T.Mesh(new T.CircleGeometry(11.14,64).rotateX(-pi/2),new T.MeshBasicMaterial({color:0xff7813}));
 lava.position.set(34,35.8,159);
 lava.material.onBeforeCompile=shader=>{
   shader.uniforms.seconds=flow;
   shader.fragmentShader="uniform float seconds;\n"+shader.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec2 v=vMapUv*13.; float f=sin(v.x*2.+seconds+sin(v.y*1.52))+cos(v.y*1.83+sin(v.x+seconds*.7));
     diffuseColor.rgb=mix(vec3(.33,.018,.002),vec3(1.,.11,.005),smoothstep(.06,.68,abs(f)))+vec3(1.,.83,.07)*(1.-smoothstep(.02,.24,abs(f)));
   `.replace("vMapUv","magmaUv"));
   shader.vertexShader="varying vec2 magmaUv;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nmagmaUv=uv;");
   shader.fragmentShader="varying vec2 magmaUv;\n"+shader.fragmentShader;
 };
 land.add(lava);
 for(let j=0;j<125;j++){
   const a=j*2.39,r=24+29*sin(j*.81)**2,x=34+r*sin(a),z=159-r*cos(a);
   if(pass(x,z)<12||shore(x,z)<1.13)continue;
   const w=2+2.7*sin(j)**2;
   item(stone,x,height(x,z),z,w,w*1.24,w,j%2?0x4a3540:0x72473a,a);
   trees.push({x,z,r:w*.44});
 }
 for(let r=23;r<56;r+=3){
   const a=bend(r);
   for(const s of [-1,1]){
     const x=34+r*sin(a+s*6/r),z=159-r*cos(a+s*6/r),y=height(x,z);
     item(pole,x,y+.5,z,.28,2.4,.28,ink);
     item(ball,x,y+1.74,z,.56,.58,.56,orange);
   }
 }
 for(let j=0;j<34;j++){
   const a=j*tau/34;
   item(stone,34+12.3*sin(a),38.76,159+12.3*cos(a),2.52,1.58,2.1,j%3?0x391f28:0xd54d12,a);
 }
 const foam=new T.Group();
 for(const s of [-1,1])for(let i=0;i<8;i++){
   const m=new T.Mesh(ball,new T.MeshBasicMaterial({color:0xd0ffff,transparent:true,opacity:.77}));
   m.position.set(s*(1.12+i*.19),0,-i*.71);m.scale.set(.32,.08,.72);m.rotation.y=-s*.29;
   foam.add(m);
 }
 land.add(foam);
 for(let i=0;i<68;i++)item(stone,288*sin(i*2.4),20,288*cos(i*2.4),52,90+rnd()*127,54,0x486658,i);
 bake();
 const plume=Array.from({length:11},()=>{
   const m=new T.Mesh(stone,new T.MeshBasicMaterial({color:0x867976,transparent:true,opacity:.38,depthWrite:false}));
   land.add(m);return m;
 });
 // Fixed ribbons follow the same terrain as the tyres. Advance the molten front in the shader.
 const eruptionTime=()=>(t+68)%80;
 const pulse={value:0},heat={value:0};
 const molten=new T.ShaderMaterial({
   uniforms:{age:pulse,heat},side:T.DoubleSide,transparent:true,
   vertexShader:`varying vec2 v;
   void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 v;uniform float age,heat;
   void main(){
     float wave=sin(v.y*75.-age*4.+3.*sin(v.x*7.+v.y*19.));
     float edge=abs(v.x*2.-1.)+.085*wave;
     if(v.y>age*.098+.014*wave || edge>.98)discard;
     float glow=(1.-smoothstep(.12,.98,edge))*(.77+.23*wave);
     vec3 c=mix(vec3(.39,.025,.006),vec3(1.,.26,.012),smoothstep(.01,.45,glow));
     gl_FragColor=vec4(mix(c,vec3(1.,.91,.25),smoothstep(.55,1.,glow)),heat);
     #include <colorspace_fragment>
   }`
 });
 const rivers=groupLava();
 function groupLava(){
   const g=new T.Group();
   for(let j=0;j<7;j++){
     const shape=new T.PlaneGeometry(1,1,6,92),verts=shape.attributes.position;
     for(let i=0;i<verts.count;i++){
       const u=shape.attributes.uv.getX(i),v=shape.attributes.uv.getY(i);
       const r=10.4+v*(41+4*sin(j*12)),a=j*tau/7+.105*sin(v*8+j)+.046*sin(v*19)+
         (u-.5)*(3.6+1.6*sin(v*26+j))/r;
       const x=34+r*sin(a),z=159-r*cos(a);
       verts.setXYZ(i,x,Math.max(35.81*(1-T.MathUtils.smoothstep(r,12,16)),height(x,z))+.29,z);
     }
     g.add(new T.Mesh(shape,molten));
   }
   land.add(g);return g;
 }
 const sparks=new T.InstancedMesh(stone,new T.MeshBasicMaterial(),108);
 sparks.frustumCulled=false;land.add(sparks);
 const fleck=new T.Object3D();
 for(let i=0;i<sparks.count;i++)sparks.setColorAt(i,new T.Color([0xff3605,0xff9500,0xffef75][i%3]));
 function erupt(){
   const age=eruptionTime();
   pulse.value=age;heat.value=1-T.MathUtils.smoothstep(age,16,22);
   const blast=T.MathUtils.smoothstep(age,0,1.6)*(1-T.MathUtils.smoothstep(age,10,16));
   rivers.visible=age<22;sparks.visible=blast>0;
   lava.position.y=35.8+3.46*blast;
   if(sparks.visible){
     for(let i=0;i<sparks.count;i++){
       const f=(age*(.34+.16*sin(i*8)**2)+i*.618)%1,angle=i*2.4;
       const r=(3+f*(7+12*sin(i*13)**2))*blast;
       fleck.position.set(34+sin(angle)*r,39+blast*4*f*(1-f)*(10+26*cos(i*4)**2),159+cos(angle)*r);
       fleck.scale.setScalar(blast*(.45+1.71*sin(i)**2));
       fleck.rotation.set(age*3,i,angle+age);fleck.updateMatrix();sparks.setMatrixAt(i,fleck.matrix);
     }
     sparks.instanceMatrix.needsUpdate=true;
   }
   plume.forEach((m,i)=>{
     const u=(i/11+t*.074)%1;
     m.position.set(34+31*u*u+blast*sin(i*4)*6,39+u*(53+blast*27),159+blast*cos(i)*5);
     m.scale.setScalar((6+u*21)*(1+blast*.64));
     m.material.color.setRGB(.24-.18*blast,.19-.14*blast,.18-.13*blast);
     m.material.opacity=(.54+blast*.38)*(1-u);
   });
 }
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
 const blocked=(x:number,z:number,r=1.94,travel=false,swim=false)=>hypot(x,z)>240||(Math.abs(Math.abs(x)-7.42)<1.56+r&&Math.abs(z+63)<2.65+r)||(!swim&&shore(x,z)<1.07)||radius(x,z)<(travel?12.55+r:57)||closeTrees(x,z)?.some(o=>(x-o.x)**2+(z-o.z)**2<(o.r+r)**2);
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
   const head=body.children[1],jaw=head.children[0];
   const model={group,body,tail,legs,head,jaw};group.scale.setScalar(scale);land.add(group);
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
 const car=rexTruck(),pos=new T.Vector3(),target=new T.Vector3(),contact=shade(5.1,6.83);
 land.add(car.root);
 let yaw=0,speed=0,orbit=0,pitch=.23,t=0;
 let walker:ReturnType<typeof valleyWalker>,walking=false,stride=0,truckYaw=0;
 const parked=new T.Vector3();
 const distance=()=>hypot(pos.x-parked.x,pos.z-parked.z);
 // Swept by short simulation steps. Discs follow the hips, chest, head and tail.
 function overlaps(d:typeof beasts[number],x:number,z:number,r:number){
   const p=d.group.position,dx=x-p.x,dz=z-p.z;
   if(dx*dx+dz*dz>(r+7.5*d.scale)**2)return false;
   const v=dx*sin(d.yaw)+dz*cos(d.yaw),u=dx*cos(d.yaw)-dz*sin(d.yaw);
   const disk=(a:number,b:number,w:number)=>(u-a*d.scale)**2+(v-b*d.scale)**2<(r+w*d.scale)**2;
   if(disk(0,-.78,1.11)||disk(0,.64,1.07)||disk(0,1.53,.71))return true;
   if(d.id!==1&&d.id!==9&&disk(.57*sin(d.head.rotation.y),2.53,d.id===3||d.id===11?1.12:.72))return true;
   const len=d.id===9?5.8:3.36;
   for(let q=.55;q<len;q+=.69)if(disk(-sin(d.tail.rotation.y)*q,-1.24-cos(d.tail.rotation.y)*q,.68-.41*q/len))return true;
   return false;
 }
 function runsInto(x:number,z:number,r:number){
   return beasts.some(d=>overlaps(d,x,z,r)&&(!overlaps(d,pos.x,pos.z,r)||
     hypot(x-d.group.position.x,z-d.group.position.z)<=hypot(pos.x-d.group.position.x,pos.z-d.group.position.z)));
 }
 const afloat=()=>!walking&&height(pos.x,pos.z)<.26;
 const floor=(x:number,z:number)=>!walking?Math.max(-1.06,height(x,z)):height(x,z);
 function clearSide(x:number,z:number){
   return !blocked(x,z,.43,true)&&!beasts.some(d=>overlaps(d,x,z,.52));
 }
 function stepOutside(){
   const base=walking?parked:pos,heading=walking?truckYaw:yaw;
   for(const r of [3.27,3.98,4.62,5.25])for(const offset of [0,8,1,7,-1,9,2,6,-2,10,3,5,-3,11,4,12]){
     const a=heading+offset*pi/8,x=base.x+r*cos(a),z=base.z-r*sin(a);
     if(!clearSide(x,z))continue;
     if(!walking){parked.copy(pos);truckYaw=yaw}
     walking=true;speed=stride=orbit=0;yaw=heading;pitch=.12;
     pos.set(x,height(x,z),z);
     return;
   }
 }
 function toggle(){
   if(climbing)return;
   if(!walking&&shore(pos.x,pos.z)<1.07)return;
   if(!walking||distance()>5.5){stepOutside();return}
   walking=false;pos.copy(parked);yaw=truckYaw;speed=orbit=0;pitch=.23;
 }
 function canMove(x:number,z:number){
   if(!walking)return !blocked(x,z,1.94,true,true)&&!runsInto(x,z,2.22);
   const dx=x-parked.x,dz=z-parked.z;
   const byTruck=Math.abs(dx*cos(truckYaw)-dz*sin(truckYaw))<2.22&&
     Math.abs(dx*sin(truckYaw)+dz*cos(truckYaw))<2.91;
   return !byTruck&&!blocked(x,z,.43,true)&&!runsInto(x,z,.46);
 }
 let climbing: {base:T.Vector3, angle:number, gap:number, top:number, lift:number, down:boolean}|undefined;
 function trunk(){
   if(walking||shore(pos.x,pos.z)<1.07)return;
   let best,nearest=2.85;
   for(const o of closeTrees(pos.x,pos.z)||[]){
     if(!o.h)continue;
     const gap=hypot(o.x-pos.x,o.z-pos.z)-o.r;
     if(gap<nearest){nearest=gap;best=o}
   }
   return best;
 }
 function climb(){
   if(climbing){climbing.down=true;return}
   const tree=trunk();
   if(!tree?.h)return;
   const angle=Math.atan2(tree.x-pos.x,tree.z-pos.z);
   climbing={base:pos.clone(),angle,gap:hypot(tree.x-pos.x,tree.z-pos.z)-tree.r,
     top:Math.max(3,tree.h-3.5),lift:0,down:false};
   speed=orbit=0;yaw=angle;
 }
 function home(){
   climbing=undefined;walking=false;pos.set(0,height(0,-46),-46);speed=yaw=orbit=0;pitch=.23;
 }
 function enter(){
   if(walker)walker.root.removeFromParent();
   walker=valleyWalker();walker.root.visible=false;land.add(walker.root);
   home();
 }
 function step(dt:number,drive:number,steer:number,brake:boolean){
   t+=dt;
   if(climbing){
     const c=climbing;
     if(drive<-.25)c.down=true;
     const before=c.lift;
     c.lift=T.MathUtils.clamp(before+(c.down?-5:5)*dt,0,c.top);
     speed=(c.lift-before)/dt;
     const reach=(c.gap-.14)*T.MathUtils.smoothstep(c.lift,0,2.7);
     pos.copy(c.base);pos.y+=c.lift;pos.x+=sin(yaw)*reach;pos.z+=cos(yaw)*reach;
     if(c.down&&c.lift===0){climbing=undefined;speed=orbit=0}
   }else{
   const wet=afloat(),mountain=radius(pos.x,pos.z)<57;
   const grade=(floor(pos.x+sin(yaw),pos.z+cos(yaw))-floor(pos.x-sin(yaw),pos.z-cos(yaw)))*.5;
   const pace=walking?6:wet?12:mountain?(pass(pos.x,pos.z)<6?16:10):drive<0?12:29;
   speed=T.MathUtils.damp(speed,brake?0:drive*pace/(1+Math.max(0,drive*grade)*.84),walking?13:brake?10:wet?1.52:mountain?4:drive?2:1.55,dt);
   yaw-=steer*(walking?2.45:1.82)*dt*(!walking&&speed<-.6?-1:1);
   const x=pos.x+sin(yaw)*speed*dt,z=pos.z+cos(yaw)*speed*dt;
   if(canMove(x,z))pos.set(x,floor(x,z),z);
   else if(Math.abs(x-pos.x)>.001&&canMove(x,pos.z)){
     pos.set(x,floor(x,pos.z),pos.z);speed*=.92;
   }else if(Math.abs(z-pos.z)>.001&&canMove(pos.x,z)){
     pos.set(pos.x,floor(pos.x,z),z);speed*=.92;
   }else speed=0;
   }
   if(walking)stride+=speed*dt*1.89;else car.wheels.forEach(w=>w.rotation.x+=dt*speed/.88);
   for(const [i,d] of beasts.entries()){
     const p=d.group.position,dist=hypot(pos.x-p.x,pos.z-p.z);
     d.group.visible=d.shadow.visible=dist<178;
     if(!d.group.visible)continue;
     const back=hypot(p.x-d.x,p.z-d.z)>24;
     const avoid=dist<(walking?d.scale*1.42+1.5:4.7);
     const oldYaw=d.yaw;
     const facing=avoid?Math.atan2(p.x-pos.x,p.z-pos.z):back?Math.atan2(d.x-p.x,d.z-p.z):d.yaw;
     const turn=Math.atan2(sin(facing-d.yaw),cos(facing-d.yaw));
     d.yaw+=dt*(d.turn>0?1.87:avoid||back?turn*1.38:.34*sin(.67*t+i));
     d.turn-=dt;
     const pace=(d.id===4?4.7:1.75)*(avoid?1.6:1);
     const nx=p.x+sin(d.yaw)*pace*dt,nz=p.z+cos(d.yaw)*pace*dt;
     const hits=()=>overlaps(d,pos.x,pos.z,walking?.46:2.22)||(walking&&overlaps(d,parked.x,parked.z,2.22));
     const px=p.x,pz=p.z;
     p.x=nx;p.z=nz;
     if(blocked(nx,nz,d.scale)||hits()){
       p.x=px;p.z=pz;
       if(hits())d.yaw=oldYaw;
       if(d.turn<=0)d.turn=1.53;
     }else d.walk+=dt*pace*2.7/d.scale;
   }
 }
 function render(renderer:T.WebGLRenderer){
   walker.root.visible=walking;
   if(walking){
     walker.root.position.copy(pos);walker.root.position.y+=.08;walker.root.rotation.set(0,yaw,0);
     walker.animate(stride,Math.min(1,Math.abs(speed)/4.5));
   }
   const cp=walking?parked:pos,cy=walking?truckYaw:yaw;
   const sx=sin(cy),sz=cos(cy);
   const slope=(a:number,b:number)=>Math.atan2(floor(cp.x+a,cp.z+b)-floor(cp.x-a,cp.z-b),2*hypot(a,b));
   car.root.position.copy(cp);car.root.position.y+=.08;
   car.root.rotation.set(-slope(sx*1.52,sz*1.52),cy,slope(sz,-sx),"YXZ");
   if(climbing){
     const f=T.MathUtils.smoothstep(climbing.lift,0,2.7);
     car.root.rotation.x=T.MathUtils.lerp(car.root.rotation.x,-pi/2,f);
     car.root.rotation.z*=1-f;
   }
   contact.position.copy(car.root.position);contact.rotation.copy(car.root.rotation);
   contact.visible=!climbing&&!afloat();
   foam.visible=afloat()&&Math.abs(speed)>1;
   if(afloat()){
     car.root.position.y+=.072*sin(t*3.1);car.root.rotation.z+=.04*sin(t*2);
     foam.position.set(pos.x,.33,pos.z);foam.rotation.y=yaw+(speed<0?pi:0);
     foam.scale.z=.91+.09*sin(t*5);
   }
   target.copy(pos);target.y+=walking?1.43:1.79;
   const a=yaw+orbit+(climbing?1.04*T.MathUtils.smoothstep(climbing.lift,0,2.7):0),arm=walking?4.65:9.4;
   lens.position.set(pos.x-sin(a)*arm,pos.y+(walking?1.89:2.32)+pitch*arm,pos.z-cos(a)*arm);
   if(climbing){
     target.y=pos.y+.6;
     lens.position.y=pos.y+.35+Math.max(0,pitch-.2)*arm;
   }
   // Shorten the boom when a trunk or cliff blocks the chase camera.
   for(let j=3;j<=10;j++){
     const x=pos.x+(lens.position.x-pos.x)*j/10,z=pos.z+(lens.position.z-pos.z)*j/10;
     if((walking&&hypot(x-parked.x,z-parked.z)<2.14)||closeTrees(x,z)?.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+.32)**2)){
       lens.position.lerp(target,1-(j-1)/10);lens.position.y+=1.36;break;
     }
   }
   lens.position.y=Math.max(lens.position.y,1.52+height(lens.position.x,lens.position.z));
   // Aim above the horizon without lowering the camera into the ground.
   if(pitch<0&&!climbing)target.y+=-pitch*arm*1.55;
   const rise=height(pos.x+sin(a)*6,pos.z+cos(a)*6)-pos.y;
   if(radius(pos.x,pos.z)<66&&rise>0)target.y+=Math.min(4.5,rise*.82);
   if(radius(pos.x,pos.z)<22){
     const u=T.MathUtils.smoothstep(22-radius(pos.x,pos.z),0,5);
     lens.position.y+=u*10.4;
     target.y-=u*3.1;
   }
   focusDepth.value=climbing?lens.position.distanceTo(target):0;
   lens.lookAt(target);lens.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix();
   for(const d of beasts){
     if(!d.group.visible)continue;
     const p=d.group.position,base=height(p.x,p.z);
     p.y=base+2*d.scale;
     d.group.rotation.y=d.yaw;d.body.position.y=.056*sin(2*d.walk);
     d.body.rotation.z=.036*sin(d.walk);d.tail.rotation.y=.28*sin(d.walk*.64);
     const glance=t*.89+d.x*.1,near=pos.distanceToSquared(p)<240;
     d.head.rotation.y=near?T.MathUtils.clamp(Math.atan2(sin(Math.atan2(pos.x-p.x,pos.z-p.z)-d.yaw),cos(Math.atan2(pos.x-p.x,pos.z-p.z)-d.yaw)),-.52,.52):.22*sin(glance);
     d.head.rotation.x=(near?.18:.043)+.085*cos(d.walk)+.069*sin(glance);
     d.jaw.rotation.x=.035+(.5+.5*sin(glance*2.7))**5*([0,4,6,10].includes(d.id)?.264:.084);
     d.legs.forEach((leg,j)=>{
       const phase=d.walk+(j===0||j===3?0:pi);
       leg.rotation.x=.32*sin(phase);
       const x=p.x+(leg.position.x*cos(d.yaw)+leg.position.z*sin(d.yaw))*d.scale;
       const z=p.z+(leg.position.z*cos(d.yaw)-leg.position.x*sin(d.yaw))*d.scale;
       const bank=T.MathUtils.clamp((height(x,z)-base)/d.scale,-.27,.27);
       leg.position.y=bank+.118*Math.max(0,cos(phase))-2*(1-cos(leg.rotation.x));
     });
     d.shadow.position.set(p.x,base+.145,p.z);d.shadow.rotation.y=d.yaw;
   }
   drops.forEach((m,i)=>{m.position.y=21-(i*7.26+t*15)%21;m.position.x=-82.91-m.position.y*.119});
   erupt();
   flow.value=t;exit.update(t,pos);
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
 return {enter,step,render,home,nearby,toggle,get swimming(){return !walking&&shore(pos.x,pos.z)<1.07},get summit(){return radius(pos.x,pos.z)<22},climb,get canClimb(){return !!climbing||!!trunk()},get climbing(){return !!climbing},get erupting(){return eruptionTime()<18},get walking(){return walking},get far(){return walking&&distance()>5.5},get meters(){return Math.round(distance())},
   drag:(dx:number,dy:number)=>{if(walking)yaw-=dx;else orbit-=dx;pitch=T.MathUtils.clamp(pitch+dy,walking?-.78:-.39,.62)},
   get speed(){return speed},get name(){return car.name}};
}
