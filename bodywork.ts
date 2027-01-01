import * as T from "three";
import {kit} from "./coachwork";
const pi=Math.PI,dark=0x101621,metal=0xaac2d6,ice=0xf3ffff;
const cache=new Map<string,T.Mesh>();
// Radial profiles give the tyres rounded shoulders and recessed rims.
export function rollingStock(wheel:T.Group,side:number,r:number,heavy:boolean,style:number){
 const key=[heavy,style].join();
 let mesh=cache.get(key);
 if(!mesh){
   const {add,make}=kit(),w=heavy?.43:.194;
   const shape=new T.LatheGeometry([[.58,-1],[.84,-1],[.946,-.89],[.97,-.72],[.97,.72],[.946,.89],[.84,1],[.58,1],[.58,-1]]
     .map(([a,b])=>new T.Vector2(a*r,b*w)),32);
   add(0,0,0,1,1,1,0x151820,0,0,pi/2,shape);
   const cylinder=new T.CylinderGeometry(.5,.5,1,24);
   function disc(x:number,d:number,b:number,c:number){add(x,0,0,d*r,b,d*r,c,0,0,pi/2,cylinder)}
   disc(0,1.22,w*1.82,dark);disc(w*.91,1.03,.026,0x687382);
   disc(w*.95,.68,.03,0x293345);
   disc(w+.036,.34,.078,dark);disc(w+.076,.21,.022,metal);
   for(const a of [.59,.79])add(w,0,0,1,1,1,a<.7?metal:0x30333e,0,pi/2,0,new T.TorusGeometry(a*r,.026*r,5,32));
   const count=[5,7,6][style];
   for(let i=0;i<count;i++){
     const a=i*2*pi/count;
     for(const j of style===2?[-1,1]:[1]){
       add(w+.022,r*.348*Math.cos(a),r*.348*Math.sin(a),.048,.48*r,(style===0?.146:.083)*r,metal, a+j*.18,0,0);
     }
   }
   for(let i=0;i<24;i++){
     const a=i*pi/12,y=Math.cos(a)*r,z=Math.sin(a)*r;
     add(w+.022,y*.526,z*.526,.03,.046*r,.045*r,i%2?dark:metal,a);
     if(heavy){
       for(const s of [-1,1]) add(s*.204,y*.956,z*.956,.49,.088,.123,0x282c33,a,s*.46);
       add(w,y*.875,z*.875,.069,.11,.136,0x272b35,a);
     }else add(0,y*.965,z*.965,.327,.023,.059,0x232530,a,.32);
   }
   mesh=make(wheel);cache.set(key,mesh);
 }else{mesh=mesh.clone();wheel.add(mesh)}
 mesh.rotation.set(0,side<0?pi:0,0);
}

// Cross sections from tail to nose. Paired creases keep the shoulder sharp.
type Section=[number,number,number,number]; // z, half width, sill and crown
const shells=new Map<string,T.BufferGeometry>();
function loft(rows:Section[],roof=false){
 const key=JSON.stringify([rows,roof]);
 const old=shells.get(key);
 if(old)return old;
 const coords:number[]=[],faces:number[]=[];
 const profile=roof?[[.94,0],[1,.08],[.985,.32],[.89,.83],[.84,.93],[.72,.99],[0,1]]:
   [[.85,0],[.96,.08],[1,.67],[1,.76],[.969,.88],[.86,.965],[.64,1],[.5,.963],[0,.95]];
 const outline=[...profile,...profile.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
 const n=outline.length;
 rows.forEach(([z,w,b,t],i)=>{
   outline.forEach(([x,y],j)=>{
     coords.push(w*x,b+(t-b)*y,z);
     const a=i*n+j,c=i*n+(j+1)%n;
     if(i)faces.push(a-n,c-n,a,a,c-n,c);
   });
 });
 const end=(rows.length-1)*n;
 for(let j=1;j<n-1;j++)faces.push(0,j+1,j,end,end+j,end+j+1);
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(coords,3));
 g.setIndex(faces);g.computeVertexNormals();shells.set(key,g);
 return g;
}
const glazing=new T.MeshStandardMaterial({color:0x224467,roughness:.14,metalness:.28});
glazing.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 ray=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
 outgoingLight+=vec3(.26,.55,.83)*(.35*smoothstep(-.15,.85,ray.y)+.42*(1.-smoothstep(.0,.06,abs(ray.y-.28))));
 #include <opaque_fragment>`);
};
export function chassis(body:T.Group,lacquer:T.MeshStandardMaterial,h:number,accent:number,id:number,truck:boolean){
 const {add,make}=kit();
 const fast=[2,4,5,9,10,24,27].includes(id),long=[8,17,22,26].includes(id);
 const top=truck?.48:fast?.323:.39;
 const arch=truck?1.54:1.39;
 const low=truck?-.275:-.248;
 const rows:Section[]=[];
 for(const z of [-2.29,-2.23,-2.04,-1.85,-1.65,-1.4,-1.21,-.99,-.82,-.63,0,.63,.82,.99,1.21,1.4,1.65,1.85,2.04,2.23,2.29]){
   const f=Math.max(0,1-((Math.abs(z)-arch)/.84)**2);
   const taper=Math.max(0,Math.abs(z)-2.03);
   const nose=Math.max(z-.93,0)*(fast?.119:truck?.02:.059);
   const width=1.023+f*(truck?.147:.117)-taper*(fast?.7:.46);
   const inset=Math.abs(z)-arch;
   const sill=!truck&&Math.abs(inset)<.46?.41+Math.sqrt(.46**2-inset**2):h+low;
   rows.push([z,width,sill,Math.max(sill+.07,h+top+f*.092-nose-.25*taper)]);
 }
 function panel(rows:Section[],mat:T.Material,roof=false){
   const m=new T.Mesh(loft(rows,roof),mat);m.castShadow=m.receiveShadow=true;body.add(m);
 }
 panel(rows,lacquer);
 if(!truck)add(0,.448,0,1.355,.317,4.39,dark);
 // Windscreen rake, pillars and colour-matched roof. Leave the two open/bubble cockpits intact.
 if(id!==7&&id!==11&&id<34){
   const rear=long?-1.73:id===6?-1.51:fast?-1.62:-1.32;
   const front=id===6?.19:truck?1.03:fast?1.29:1.09;
   const back=rear+(fast?.85:long?.22:.35),lead=front-(truck?.36:fast?1.18:.68);
   const base=h+top-.107,crown=h+(truck?1.005:id===6?1.175:fast?.815:id===8?.98:.89);
   const w=id===4?.65:fast?.845:.947;
   panel([[rear,w*.93,base,base+.073],[back,w,base,crown-.042],[(back+lead)/2,w,base,crown],[lead,w,base,crown-.036],[front,w*.925,base,base+.083]],glazing,true);
   const cap=crown+.045;
   panel([[back-.081,w*.782,crown-.086,crown-.01],[back,w*.86,crown-.076,cap],[(back+lead)/2,w*.864,crown-.052,cap+.034],[lead,w*.855,crown-.079,cap],[lead+.071,w*.78,crown-.085,crown-.014]],lacquer,true);
   for(const s of [-1,1]){
     for(const [a,b] of [[rear,back],[front,lead]]){
       const dy=crown-base-.081;
       add(w*.909*s,base+.054+dy/2,(a+b)/2,.083,Math.hypot(dy,b-a)+.04,.082,dark,Math.atan2(b-a,dy),0,s*.105);
     }
     if(!fast)add(s*w*.94,(base+crown)/2,back+.26,.069,crown-base,.099,dark,0,0,s*.21);
   }
 }
 const disc=new T.CylinderGeometry(.5,.5,1,16).rotateX(pi/2);
 // Front fascia, splitter, side skirts, rear diffuser and light clusters.
 const beam=h+(truck?.142:fast?.019:.078);
 add(0,h-.207,2.273,2.012,.094,.24,dark);
 add(0,h-.245,2.315,1.994,.028,.186,accent);
 add(0,beam-.052,2.288,1.115,truck?.39:.204,.078,dark);
 for(let i=-5;i<=5;i++)add(i*.091,beam-.051,2.337,.022,truck?.303:.14,.024,truck?metal:0x455462,0,0,truck?0:.32);
 add(0,h+.062,-2.297,1.902,.265,.068,dark);
 add(0,h-.195,-2.27,1.91,.132,.197,dark);
 for(let i=-3;i<=3;i++)add(i*.156,h-.228,-2.297,.036,.124,.298,0x354153);
 for(const s of [-1,1]){
   const y=h+(truck?.641:.476);
   add(s*1.005,y-.056,.675,.296,.051,.056,dark,0,0,s*.31);
   add(s*1.146,y,.675,.225,.134,.161,metal);
   add(s*1.146,y,.588,.201,.105,.019,0x35546a);
   add(s*.751,beam,2.286,.447,truck?.247:.141,.078,dark,0,0,s*.123);
   for(let j=0;j<3;j++){
     add(s*(.611+j*.14),beam+.018*j,2.337,.102,truck?.131:.066,.019,ice,0,0,s*.23);
     add(s*(.519+j*.146),h+.063,-2.344,.109,.123,.039,0xff152e,0,0,-s*.25);
   }
   add(s*.695,h+.158,-2.342,.483,.032,.041,0xff6441);
   for(const [z,d,c] of [[-2.37,.199,metal],[-2.384,.147,dark]])add(s*.722,h-.179,z,d,d,.156,c,0,0,0,disc);
   add(s*1.016,h-.157,0,.163,.158,1.79,dark);
   add(s*1.097,h-.174,0,.04,.059,1.748,accent);
   add(s*1.041,h+.045,-.38,.075,.297,.573,dark,.31);
   for(let j=0;j<3;j++)add(s*1.084,h+.047,-.599+.156*j,.051,.29,.042,accent,.31);
   add(s*1.033,h+.137,.342,.038,.053,.971,accent,-.121);
   // Follow the bonnet surface instead of floating above the sloping nose.
   for(let i=11;i<rows.length-1;i++){
     const [a,,,u]=rows[i],[b,,,v]=rows[i+1];
     add(s*.243,(u+v)*.475+(rows[i][2]+rows[i+1][2])*.025+.01,(a+b)/2,fast?.109:.194,.018,Math.hypot(v-u,b-a)+.008,accent,-Math.atan2((v-u)*.95,b-a));
   }
   for(const t of [-1,1]){
     const radius=truck?.955:.467;
     const depth=truck?.224:.149;
     const x=truck?1.145:1.116;
     const steps=16;
     for(let j=0;j<steps;j++){
       const a=(j+.5)*pi/steps;
       const cy=(truck?.88:.41)+Math.sin(a)*radius,cz=t*arch+Math.cos(a)*radius;
       add(s*x,cy,cz,depth,.065,radius*.206,dark,pi/2-a);
       add(s*(x+depth*.5),cy,cz,.018,.026,radius*.205,accent,pi/2-a);
     }
   }
   if(!truck){
     const wing=h+(id===2?.98:fast?.693:.779);
     add(s*.733,(wing+h+.33)/2,-1.876,.064,wing-h-.29,.127,dark,-.212);
     add(s*1.114,wing,-1.93,.058,.191,.469,dark,-.121);
   }else{
     add(s*.78,h-.52,1.54,.21,.9,.21,accent,0,0,s*.35);
     add(s*.78,h-.52,-1.54,.21,.9,.21,accent,0,0,s*.35);
     add(s*.994,.822,0,.121,.113,2.91,metal);
     add(0,.88,s*arch,2.85,.221,.221,0x4b5565);
   }
 }
 if(!truck)add(0,h+(id===2?.98:fast?.693:.779),-1.93,2.241,.075,.373,accent,-.121);
 make(body);
}
