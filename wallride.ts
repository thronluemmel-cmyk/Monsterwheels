import * as T from "three";
import {deckAt,fitsDeck,garageDeck,wallX,wallZ,type Deck} from "./world";
import {brakeForce} from "./controls";

const {clamp,smoothstep}=T.MathUtils;
const pi=Math.PI;
type Truck={root:T.Group;yaw:number;wheels:T.Group[];r:number};
export class WallRide {
  distance=0;
  velocity=0;
  readonly yaw:number;
  readonly end:number;
  readonly crest:number;
  readonly target:T.Vector3;
  readonly entry:T.Vector3;
  get onRoof(){return this.distance===this.end}
  constructor(readonly deck:Deck,readonly nx:number,readonly nz:number,
    readonly gap:number,readonly x:number,readonly z:number,p:T.Vector3,readonly initialYaw:number){
    this.entry=p.clone();
    this.yaw=Math.atan2(-nx,-nz);
    this.crest=deck.garage?24.8:deck.y;
    this.end=this.crest+gap+ (deck.garage?16:3.35);
    const inward=deck.garage?wallZ-6.9:3.25;
    this.target=new T.Vector3(x-inward*nx,deck.y,z-inward*nz);
  }
  pose(car:Truck){
    const s=this.distance, H=this.crest, p=car.root.position;
    const turn=Math.atan2(Math.sin(this.initialYaw-this.yaw),Math.cos(this.initialYaw-this.yaw));
    const align=smoothstep(s,0,this.gap);
    car.yaw=this.yaw+turn*(1-align);
    const climb=s-this.gap;
    let pitch=pi/2;
    // Roll onto the facade, keeping the rear tyres above the pavement.
    if(climb<0){
      const theta=align*pi/2;
      p.set(this.x+this.nx*.38,2.52,this.z+this.nz*.38);
      p.lerpVectors(this.entry,p,Math.sin(theta));
      p.y=2.52*(1-Math.cos(theta))+.65*Math.sin(2*theta);
      pitch=theta;
    }else if(climb<H-4.9){
      p.set(this.x+this.nx*.38,2.52+climb,this.z+this.nz*.38);
    }else{
      const k=climb-H+4.9;
      const t=clamp(k/4.9,0,1),theta=pi*t/2;
      const rollout=this.deck.garage?16:3.35;
      const u=clamp((k-4.9)/rollout,0,1);
      const over=this.deck.garage?1.35:.56;
      const edge=.38-1.08*(1-Math.cos(theta));
      p.set(this.x+this.nx*edge,H-2.38+(2.38+over)*Math.sin(theta),this.z+this.nz*edge);
      pitch=pi/2-theta;
      if(u>0){
        p.lerp(this.target,u);
        p.y=H+over+(this.deck.y-H-over)*smoothstep(u,0,1);
        pitch=(this.deck.garage? .55:.17)*Math.sin(pi*u);
      }
    }
    car.root.rotation.set(-pitch,car.yaw,0,"YXZ");
  }
  step(car:Truck,dt:number,drive:number,hand:boolean){
    const brake=brakeForce(this.velocity,drive,hand);
    const v=brake?Math.sign(this.velocity)*Math.max(0,Math.abs(this.velocity)-Math.max(18,brake)*dt):
      clamp(this.velocity+drive*18*dt,-10,12);
    const before=this.distance;
    this.distance=clamp(before+v*dt,0,this.end);
    this.velocity=this.onRoof||this.distance===0?0:v;
    for(const w of car.wheels)w.rotation.x+=(this.distance-before)/car.r;
    this.pose(car);
  }
  camera(camera:T.PerspectiveCamera,p:T.Vector3,first:boolean){
    const lift=smoothstep(this.distance,0,this.gap);
    const top=smoothstep(this.distance,this.gap+this.crest-5,this.end);
    const target=p.clone();target.y+=1.55-lift*(1-top)*.98;
    const side=lift*(1-top)*4.5;
    camera.position.set(p.x+this.nx*9.3+this.nz*side,p.y+3.6+top*3.1,p.z+this.nz*9.3-this.nx*side);
    if(first){
      const up=clamp((p.y-this.entry.y)/2.5,0,1)*(1-smoothstep(this.distance,this.gap+this.crest-4,this.gap+this.crest));
      camera.position.set(p.x+this.nx*2.7*up,p.y+2.48*(1-up),p.z+this.nz*2.7*up);
      target.copy(camera.position);target.y+=up*6;
      target.x-=this.nx*(1.001-up)*6;target.z-=this.nz*(1.001-up)*6;
    }
    camera.lookAt(target);
  }
}

export function approachWall(car:Truck,occupied:(target:T.Vector3)=>boolean){
  const p=car.root.position;
  if(p.y>.6)return;
  const sx=Math.sin(car.yaw),sz=Math.cos(car.yaw);
  if(Math.max(Math.abs(sx),Math.abs(sz))<.76)return;
  const nx=Math.abs(sx)>Math.abs(sz)?-Math.sign(sx):0,nz=nx?0:-Math.sign(sz);
  const garage=nz!==0&&Math.abs(p.x-wallX)<3.15&&Math.abs(p.z-nz*wallZ)<3.5;
  const deck=garage?garageDeck:deckAt(p.x-nx*6.6,p.z-nz*6.6);
  if(!deck||deck.garage!==garage)return;
  const gap=garage?p.z*nz-wallZ:(p.x-deck.x)*nx+(p.z-deck.z)*nz-(nx?deck.w:deck.d);
  if(gap<2.1||gap>(garage?3.15:5.45))return;
  const x=garage?wallX:nx?p.x-nx*gap:clamp(p.x,deck.x-deck.w+2.8,deck.x+deck.w-2.8);
  const z=garage?nz*wallZ:nz?p.z-nz*gap:clamp(p.z,deck.z-deck.d+2.8,deck.z+deck.d-2.8);
  const path=new WallRide(deck,nx,nz,gap,x,z,p,car.yaw);
  if(!fitsDeck(deck,path.target.x,path.target.z,2.46)||occupied(path.target))return;
  return path;
}
