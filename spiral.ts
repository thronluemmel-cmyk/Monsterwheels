import * as T from "three";
// Arc length around a rounded rectangle. Zero is the east-side wash junction.
const X=12,Z=9,R=8,Q=Math.PI*R/2,H=2*(X+Z+Q);
export const lap=2*H,start=-H-Z,end=2*lap+7,width=4.1;
export const floors=[8.4,14,19.8];
const bound=T.MathUtils.clamp;
export function rise(s:number){
  if(s<0)return 8.4*bound((s-start)/(-start-7),0,1);
  const i=Math.min(1,Math.floor(s/lap));
  return floors[i]+(floors[i+1]-floors[i])*bound((s-i*lap-7)/(lap-14),0,1);
}
export function line(s:number,offset=0){
  let a=T.MathUtils.euclideanModulo(s+Z,lap);
  const side=a<H?1:-1;
  if(side<0)a-=H;
  let x=X,z=Z,angle=0;
  if(a<2*Z)z=a-Z;
  else if(a<2*Z+Q)angle=(a-2*Z)/R;
  else if(a<2*Z+Q+2*X){angle=Math.PI/2;x=X-(a-2*Z-Q)}
  else{x=-X;angle=Math.PI/2+(a-2*Z-Q-2*X)/R}
  const nx=side*Math.cos(angle),nz=side*Math.sin(angle);
  return {x:x*side+nx*(R+offset),z:z*side+nz*(R+offset),nx,nz,y:rise(s)};
}
export function project(x:number,z:number){
  const u=Math.abs(x),v=Math.abs(z),dx=u-X,dz=v-Z;
  const offset=Math.hypot(Math.max(0,dx),Math.max(0,dz))-R;
  const a=dz<=0?v:dx<=0?Z+Q+X-u:Z+R*Math.atan2(dz,dx);
  const s=(z<0?-1:1)*(x>=0?a:H-a);
  return {s,offset};
}
export function rampLevel(x:number,z:number,y:number){
  if(Math.abs(x)>25||Math.abs(z)>22)return;
  const {s,offset}=project(x,z);
  if(Math.abs(offset)>width+.001)return;
  let best:number|undefined,dist=Infinity;
  for(let n=-1;n<=2;n++){
    const u=s+n*lap;
    if(u<start-.001||u>end+.001)continue;
    const d=Math.abs(y-rise(u));
    if(d<dist){dist=d;best=u}
  }
  return best;
}
export function landing(y:number){
  return floors.findIndex(h=>Math.abs(h-y)<.75);
}
export function gate(x:number,z:number){
  return x>=10 && x<=20 && Math.abs(z)<=7;
}
export function level(x:number,z:number,y:number){
  const i=landing(y);
  if(i>=0 && ((Math.abs(x)<=15 && Math.abs(z)<=12)||gate(x,z)))return floors[i];
  const s=rampLevel(x,z,y);
  return s===undefined?undefined:rise(s);
}
export function clearance(x:number,z:number,y:number,h:number){
  const s=rampLevel(x,z,y+h*.5);
  if(s!==undefined && rise(s)>y+.002 && rise(s)<y+h+.43)return false;
  return !(x>=15&&x<16&&Math.abs(z)<=7&&floors.some(f=>f>y+.002&&f<y+h+.43));
}
export function allowed(x:number,z:number,y:number,r:number){
  const i=landing(y);
  if(i>=0){
    if(gate(x,z)&&Math.abs(z)<=7-r && (i<2||Math.abs(z)<=6.4-r))return true;
    if(Math.abs(x)<=15-r&&Math.abs(z)<=12-r){
      if(i<2 && Math.abs(x)>11-r && Math.abs(z)>8.95-r)return false;
      if(i===2)return Math.abs(x)<=11.3-r && Math.abs(z)<=11.9-r || x>8 && Math.abs(z)<=6.4-r;
      if(i===1&&x< -12.8+r)return false;
      for(const side of [-1,1]){
        const xDist=i===1 ? x+8 : Math.abs(x+7.5)-3;
        if(Math.hypot(xDist,z-3.1*side)<r+.25)return false;
      }
      return true;
    }
  }
  const s=rampLevel(x,z,y);
  return s!==undefined && Math.abs(rise(s)-y)<1.32 && Math.abs(project(x,z).offset)<=width-r && s<=end-r;
}
// Follow the nearest tangent only while the driver leaves the wheel centred.
export function assist(p:T.Vector3,yaw:number,speed:number,dt:number){
  const s=rampLevel(p.x,p.z,p.y);
  if(s===undefined||Math.abs(p.y-rise(s))>.6||Math.abs(speed)<.25)return yaw;
  const dir=line(s),along=-Math.sin(yaw)*dir.nz+Math.cos(yaw)*dir.nx;
  if(Math.abs(along)<.66)return yaw;
  const sign=Math.sign(speed*along);
  const aim=line(bound(s+sign*3.4,start,end));
  const target=Math.atan2((aim.x-p.x)*Math.sign(speed),(aim.z-p.z)*Math.sign(speed));
  const delta=target-yaw;
  return yaw+bound(Math.atan2(Math.sin(delta),Math.cos(delta)),-dt*2,dt*2);
}
// Continuous strips use the same height function as the tyres. Break rails at the turnoffs.
export function buildSpiral(parent:T.Object3D){
  const vertices:number[]=[],colors:number[]=[];
  const samples=[start,end,0,lap,2*lap];
  for(let s=start;s<end;s+=.65)samples.push(s);
  for(let n=0;n<3;n++)samples.push(n*lap-7,n*lap+7);
  samples.sort((a,b)=>a-b);
  const c=new T.Color();
  for(let j=1;j<samples.length;j++){
    const a=samples[j-1],b=samples[j],s=(a+b)/2;
    if(b-a<.00001)continue;
    const p=line(a),q=line(b);
    const paint=p.x<0?0xff5a0b:0xb3c2d5;
    function strip(lo:number,hi:number,y:number,v:number,tint:number){
      c.setHex(tint);
      for(const k of [0,1,2,2,1,3]){
        const f=k<2?p:q,r=k%2?hi:lo;
        vertices.push(f.x+f.nx*r,f.y+(k%2?v:y),f.z+f.nz*r);
        colors.push(c.r,c.g,c.b);
      }
    }
    strip(-width,width,0,0,paint);
    strip(-width,width,-.39,-.39,0xb42a14);
    if(Math.floor(s/3)%2===0)strip(-.075,.075,.016,.016,0xffcf34);
    for(const side of [-1,1]){
      const r=width*side,t=r-side*.22;
      const open=side<0 && Math.abs(s-Math.round(s/lap)*lap)<7;
      strip(r,r,-.39,0,0xc93212);
      if(open)continue;
      strip(t,t,0,.81,paint);
      strip(r,r,0,.81,paint);
      strip(r,t,.81,.81,0xffcb28);
      strip(r+side*.013,r+side*.013,.31,.45,Math.floor(s/2)%2?0x125abd:0x073579);
      strip(t,t-side*.13,.017,.017,0x1d4374);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.48}));
  mesh.castShadow=mesh.receiveShadow=true;
  parent.add(mesh);
}
