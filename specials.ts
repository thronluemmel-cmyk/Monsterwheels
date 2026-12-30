import * as T from "three";
import {part,black,white,steel} from "./world";

const bead=new T.SphereGeometry(.5,16,12);
const taper=new T.ConeGeometry(.5,1,16);
const gold=0xffbc22,silver=0xd4e5f1;
const spectrum=[0xff3889,0xff6532,0xffd938,0x33e991,0x22bffc,0x883ffe];
export function festivalTruck(body:T.Group,prisma:boolean){
  const orb=(x:number,y:number,z:number,w:number,h:number,l:number,c:number)=>
    part(body,x,y,z,w,h,l,c,bead);
  const cord=(points:number[][],r:number,c:number)=>{
    const line=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
    return part(body,0,0,0,1,1,1,c,new T.TubeGeometry(line,14,r,7));
  };
  if(prisma){
    // A sculpted pony mask over the hood and a spiral gold fillet on the horn.
    orb(0,2.18,1.28,1.69,1.54,1.57,0xfff6fb);
    orb(0,1.84,2.04,1.57,.82,1.05,0xff8dc1);
    part(body,0,3.15,1.2,.43,1.13,.43,gold,taper).rotation.x=.18;
    cord(Array.from({length:44},(_,i)=>{
      const u=i/43,r=.222*(1-u);
      return [r*Math.cos(u*20),2.62+u*1.04,1.1+.19*u+r*Math.sin(u*20)];
    }),.031,0xfffbea);
    for(const s of [-1,1]){
      orb(s*.595,2.31,1.76,.39,.5,.32,0x311359);
      orb(s*.61,2.33,1.805,.33,.41,.32,0x42dbff);
      orb(s*.61,2.36,1.86,.238,.32,.26,0x131232);
      orb(s*.61,2.44,1.962,.083,.086,.073,white);
      orb(s*.37,1.9,2.49,.14,.1,.064,0x96306a);
      orb(s*.66,2.85,.94,.39,.86,.27,white).rotation.z=-s*.35;
      orb(s*.66,2.86,1.035,.21,.56,.12,0xff5dab).rotation.z=-s*.35;
      for(let j=0;j<6;j++){
        const y=1.38+j*.095;
        cord([[s*1.067,y,1.65],[s*1.086,y+.04,.45],[s*1.08,y+.47,-.55],[s*1.08,y+.16,-1.62]],.055,spectrum[j]);
      }
      for(const a of [0,Math.PI/2])
        orb(s*1.114,1.94,.26,.05,.44,.105,gold).rotation.x=a;
    }
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.167;
      cord([[x,2.69,1.09],[x*.86,2.94,.28],[x,2.78,-.67],[x+.22,2.55,-1.3],[x-.06,2.28,-2],[x-.3,1.96,-2.62]],.123,spectrum[i]);
    }
  }else{
    // Chrome skull, separate jaw and hooked articulated fingers.
    const ivory=0xffebc3;
    orb(0,1.97,2.32,1.34,1.16,.83,ivory);
    orb(0,1.46,2.47,.94,.52,.52,silver);
    orb(0,1.55,2.67,.85,.31,.16,black);
    part(body,0,1.77,2.739,.19,.24,.08,black,taper);
    for(let j=-2;j<=2;j++){
      part(body,j*.15,1.61,2.75,.121,.155,.07,ivory);
      part(body,j*.15,1.43,2.74,.116,.115,.065,ivory);
    }
    for(const s of [-1,1]){
      orb(s*.289,2.01,2.628,.52,.42,.25,black).rotation.z=s*.32;
      orb(s*.29,2.005,2.745,.29,.12,.064,0xff4b0d).rotation.z=s*.28;
      orb(s*.29,2.008,2.777,.124,.082,.046,gold);
      orb(s*.325,2.225,2.6,.69,.156,.23,ivory).rotation.z=s*.29;
      orb(s*.512,1.779,2.48,.37,.31,.37,ivory);
      orb(s*.91,1.47,2.38,.58,.48,.42,steel);
      for(let j=0;j<3;j++){
        const x=s*(.72+j*.206),y=1.59-.072*j;
        orb(x,y,2.52,.194,.234,.235,silver);
        cord([[x,y,2.51],[x*1.07,y+.03,2.79],[x*1.09,y-.1,2.95]],.076,ivory);
        part(body,x*1.09,y-.23,2.91,.176,.39,.18,silver,taper).rotation.x=Math.PI+.34;
        part(body,s*1.08,2.04,-.83-j*.29,.16,1.02+j*.16,.16,silver,new T.CylinderGeometry(.5,.5,1,12)).rotation.x=-.19;
        orb(s*1.08,2.546+j*.08,-.925-j*.305,.154,.052,.154,black);
      }
      // Layered curved flame decals on each door.
      for(let layer=0;layer<3;layer++){
        const f=new T.Shape();
        f.moveTo(0,0);f.bezierCurveTo(.65,.47,.86,.04,1.6,.67);
        f.quadraticCurveTo(1.35,.27,1.18,.24);
        f.bezierCurveTo(1.96,.21,2.08,.61,3.46,.44);
        f.bezierCurveTo(2.42,.48,2.44,-.13,1.73,.02);
        f.quadraticCurveTo(2.06,-.17,2.52,-.23);
        f.bezierCurveTo(1.62,-.52,.89,-.21,0,0);
        const fire=part(body,s*(1.105+.009*layer),1.69,1.77,1-.21*layer,.84-.23*layer,1,[0xe52519,0xff740a,0xffd039][layer],new T.ShapeGeometry(f));
        fire.rotation.y=Math.PI/2;
        fire.material=fire.material.clone();fire.material.side=T.DoubleSide;
      }
    }
  }
}
