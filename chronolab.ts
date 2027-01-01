import * as T from "three";
import {kit} from "./coachwork";
import {sign} from "./world";

const pi=Math.PI,tau=2*pi;
const navy=0x112341,metal=0x446482,brass=0xff9d27,ivory=0xffefb5,ice=0x6efbff;
const drum=new T.CylinderGeometry(.5,.5,1,16),globe=new T.SphereGeometry(.5,16,10);
const glow=new T.MeshBasicMaterial({vertexColors:true});
function illuminate(m:T.Mesh){m.material=glow}
const arc=(r:number,w:number)=>new T.TorusGeometry(r,w,7,72);

// Original landscape on the far side of the tunnel, drawn once per destination.
function horizon(past:boolean){
 const paper=document.createElement("canvas");paper.width=paper.height=512;
 const g=paper.getContext("2d")!,sky=g.createLinearGradient(0,0,0,512);
 sky.addColorStop(0,"#301268");sky.addColorStop(.34,past?"#ff6351":"#396bec");
 sky.addColorStop(.65,past?"#ffc757":"#5ef4fb");sky.addColorStop(1,"#164367");
 g.fillStyle=sky;g.fillRect(0,0,512,512);
 function disk(x:number,y:number,r:number,c:string){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()}
 disk(272,239,124,past?"#ffeb89":"#dcfeff");
 for(let i=0;i<22;i++){
  const x=i*24,y=249+Math.cos(i*13)*37;
  if(past){
   g.fillStyle="#a54e5b";g.beginPath();g.moveTo(x-112,365);g.lineTo(x,y);g.lineTo(x+86,365);g.fill();
  }else{
   const h=i===10?88:y-38;
   g.fillStyle="#142c61";g.fillRect(x,h,24,380-h);
   for(let j=h+10;j<353;j+=14){g.fillStyle=j%3>1?"#ffbc4c":"#6ed3f3";g.fillRect(x+6,j,11,5)}
  }
 }
 if(past){
  const silhouette="#10253b";
  for(const [x,y] of [[90,198],[409,228],[377,258]]){
   g.strokeStyle=silhouette;g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-22,y+72,x-2,367);g.stroke();
   for(let j=-3;j<=3;j++){
    g.fillStyle=silhouette;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+j*21,y-67+j*j*4,x+j*25+12,y+16);g.quadraticCurveTo(x+j*17,y-14,x,y);g.fill();
   }
  }
  g.fillStyle=silhouette;
  g.fill(new Path2D("M78 310 Q138 303 177 261 Q194 238 234 242 Q260 243 267 198 L278 156 Q281 137 298 136 Q317 133 328 146 Q343 159 327 164 L302 163 Q293 196 298 239 Q307 264 280 289 L287 344 H256 L249 300 H236 L238 347 H213 L208 301 L187 345 H158 L179 288 Q133 318 78 310"));
  disk(308,146,3.8,"#ffec6e");
  for(const [x,y] of [[161,185],[207,150],[186,206]]){
   g.fill(new Path2D('M'+x+' '+y+'q-14 -14 -29 -9 q18 -2 29 18 q12 -18 27 -18 q-12 -6 -27 9'));
  }
 }
 g.fillStyle="#10253b";g.beginPath();g.moveTo(0,310);g.quadraticCurveTo(238,354,512,304);g.lineTo(512,512);g.lineTo(0,512);g.fill();
 const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;return map;
}
export function timeMachine(parent:T.Scene,z:number,past:boolean,x=0){
 const root=new T.Group();root.position.set(x,0,z);parent.add(root);
 const hull=kit(),neon=kit(),b=hull.add,n=neon.add;
 const ring=new T.Group();ring.position.y=4.5;root.add(ring);
 const rotor=kit();
 for(const d of [-1,1]){
  b(0,4.5,d*1.41,1,1,1,navy,0,0,0,arc(6.48,.57));
  n(0,4.5,d*1.92,1,1,1,ice,0,0,0,arc(6.44,.095));
  n(0,4.5,d*1.57,1,1,1,0x68a6ff,0,0,0,arc(5.96,.115));
  for(let i=0;i<36;i++){
   const a=tau*i/36,x=Math.sin(a),y=Math.cos(a);
   b(6.92*x,4.5+6.92*y,d*1.41,.98,.59,1.31,i%3?metal:brass,0,0,-a);
   rotor.add(6.17*x,6.17*y,d*2.03,i%3?.082:.25,i%3?.28:.59,.1,i%3?ice:ivory,0,0,-a);
  }
  b(0,10.43,d*2.02,9.78,1.67,.66,navy);
  sign(root,past?"ZEITMASCHINE":"ZURÜCK",0,10.42,d*2.38,9.16,1.41,d<0?pi:0,"#112446");
  for(const s of [-1,1]){
   b(s*4.86,10.43,d*2,.68,1.65,.76,brass,0,0,-s*.27);
   for(let i=0;i<3;i++)n(s*(5.2+.22*i),10.43,d*2.41,.12,1.12-.19*i,.05,ice,0,0,-s*.27);
  }
 }
 for(let i=0;i<28;i++){
  const a=i*tau/28;
  b(6.42*Math.sin(a),4.5+6.42*Math.cos(a),0,1.37,.64,2.77,i%2?metal:navy,0,0,-a);
 }
 for(let i=-2;i<=2;i++)n(0,4.5,i*.58,1,1,1,i%2?0xa78bff:ice,0,0,0,arc(6.03,.057));
 illuminate(rotor.make(ring));
 const coils:T.Group[]=[];
 for(const s of [-1,1]){
  const x=s*7.42;
  b(x,1.14,0,3.1,2.32,5.25,navy);
  b(x,2.29,0,3.16,.33,5.32,brass);
  b(x,5.38,0,2.22,6.31,2.52,metal);
  for(const d of [-1,1]){
   const u=d*1.94;
   b(x,5.07,u,1.42,5.42,1.42,navy,0,0,0,drum);
   n(x,5.03,u,1.47,4.31,1.47,ice,0,0,0,drum);
   for(let j=0;j<8;j++)b(x,2.98+j*.57,u,1.81,.273,1.81,j%2?brass:metal,0,0,0,drum);
   b(x,7.53,u,1.92,.52,1.92,brass,0,0,0,drum);
   n(x,8.01,u,1.11,1.12,1.11,ice,0,0,0,globe);
   for(let j=0;j<4;j++)n(x, .54+j*.38,d*2.64,1.91,.121,.049,0xff963f);
   b(s*5.84,4.97,u, .34,6.14,.47,brass,0,0,s*.23);
   for(let k=0;k<8;k++){
    const a=k*tau/8;
    b(x+.93*Math.cos(a),1.25+.93*Math.sin(a),d*2.665,.17,.17,.14,metal,pi/2,0,0,drum);
   }
   const gear=new T.Group(),parts=kit();
   gear.position.set(s*5.63,8.34,d*2.28);root.add(gear);coils.push(gear);
   parts.add(0,0,0,1,1,1,brass,0,0,0,arc(.994,.153));
   for(let j=0;j<12;j++){
    const a=j*pi/6;
    parts.add(1.17*Math.sin(a),1.17*Math.cos(a),0,.317,.41,.275,brass,0,0,-a);
    if(!(j%2))parts.add(.56*Math.sin(a),.56*Math.cos(a),0,.134,.792,.128,metal,0,0,-a);
   }
   parts.add(0,0,0,.65,.44,.65,brass,pi/2,0,0,drum);
   parts.make(gear);
   n(s*5.63,8.34,d*2.54,.41,.41,.18,ice,0,0,0,globe);
  }
  for(const side of [-1,1]){
   b(s*5.3,.063,side*4.35,.67,.092,8.7,navy);
   n(s*5.3,.119,side*4.35,.15,.022,8.7,ice);
   for(let j=0;j<8;j++)b(s*4.78,.074,side*(j+.55),.63,.045,.36,j%2?brass:navy,0,s*side*.41);
   for(let j=0;j<3;j++)n(s*.81,.095,side*(4.22+j*1.72),1.94,.04,.274,ice,0,-s*side*.55);
  }
 }
 b(0,.045,0,10.28,.028,17.4,0x22334b);
 for(let i=-8;i<=8;i++)b(0,.068,i,9.23,.014,.049,metal);
 hull.make(root);illuminate(neon.make(root));
 const tunnel=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{clockTime:{value:0},picture:{value:horizon(past)},visibility:{value:1}},
  vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
    varying vec2 v;
    uniform sampler2D picture;
    uniform float clockTime,visibility;
    void main(){
      float r=length(v),a=atan(v.y,v.x+.00001),t=clockTime;
      float w=smoothstep(.43,.88,r);
      vec3 view=texture2D(picture,vec2(gl_FrontFacing?v.x:-v.x,v.y)*.65+.5).rgb;
      float curl=sin(5.*a+18.*r-2.7*t+sin(11.*a+5.*r-t));
      float ripple=cos(58.*r+curl*2.-t*4.);
      vec3 mist=mix(vec3(.09,.016,.42),vec3(.006,.55,1.),.5+.5*curl);
      mist+=vec3(.32,.92,1.)*pow(max(0.,ripple),6.)*.78;
      vec3 color=mix(view,mist,w)+vec3(.18,.75,.9)*smoothstep(.88,.996,r);
      gl_FragColor=vec4(color,visibility);
      #include <colorspace_fragment>
    }`
 });
 const windowMesh=new T.Mesh(new T.CircleGeometry(6.09,72),tunnel);
 windowMesh.position.y=4.5;root.add(windowMesh);
 const motes=new T.Group(),dust=kit();root.add(motes);motes.position.y=4.5;
 for(let j=0;j<74;j++){
  const a=j*2.39,r=3.56+2.16*Math.sin(j*39)**2;
  dust.add(r*Math.sin(a),r*Math.cos(a),Math.sin(j)*1.61,.058,.056+.28*(j%3===0?1:0),.059,j%3?ice:ivory,0,0,-a+1.03);
 }
 illuminate(dust.make(motes));
 return {root,update(t:number,pos:T.Vector3){
   root.visible=pos.distanceToSquared(root.position)<170**2;
   if(!root.visible)return;
   ring.rotation.z=t*.39;motes.rotation.z=t*.72;
   coils.forEach((g,i)=>g.rotation.z=(i<2?1:-1)*t*.88);
   tunnel.uniforms.clockTime.value=t;
   const dz=Math.abs(pos.z-z);
   tunnel.uniforms.visibility.value=T.MathUtils.smoothstep(dz,3.8,10);
   windowMesh.visible=dz>3.8;
 }};
}
