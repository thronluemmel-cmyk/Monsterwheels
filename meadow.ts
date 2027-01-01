import * as T from "three";

// Build small, individually culled patches. Independent seed keeps the map unchanged.
export function meadow(parent:T.Group,height:(x:number,z:number)=>number,path:(x:number,z:number)=>boolean){
  const patches:T.Mesh[]=[];
  let seed=812;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const surface=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const petals=[0xffca34,0xff8840,0xffedf5,0xb496ff].map(c=>new T.Color(c));
  const root=new T.Color(0x345629),top=new T.Color(0x9aca48);
  for(let u=55;u<226;u+=60)for(let v=80;v<530;v+=60){
    const xyz:number[]=[],rgb:number[]=[];
    for(let i=0;i<78;i++){
      const cx=u+rand()*60,cz=v+rand()*60;
      const flower=petals[Math.floor(rand()*4)];
      const blooms=rand()<.28;
      for(let j=0;j<12;j++){
        const x=cx+rand()*4,z=cz+rand()*3;
        if(Math.abs(z-496)<10||(Math.abs(x-146)<11&&z>485)||(x>105&&x<135&&z>513)||x>227||z>529||path(x,z)||Math.hypot(x-88,z-122)<10)continue;
        const y=height(x,z)-.02,h=.16+rand()*.32;
        for(let k=0;k<3;k++){
          const a=k*2+j,dx=Math.sin(a)*.09,dz=Math.cos(a)*.09;
          xyz.push(x-dx,y,z-dz,x+dx,y,z+dz,x+dz*2,y+h,z-dx*2);
          rgb.push(root.r,root.g,root.b,root.r,root.g,root.b,top.r,top.g,top.b);
        }
        if(blooms&&j%2===0){
          const t=y+h+.04;
          xyz.push(x-.12,t,z,x,t-.16,z,x+.12,t,z,x,t,z+.12,x,t-.16,z,x,t,z-.12);
          for(let k=0;k<6;k++)rgb.push(flower.r,flower.g,flower.b);
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    geo.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const patch=new T.Mesh(geo,surface);
    parent.add(patch);
    patches.push(patch);
  }
  return (eye:T.Vector3)=>{
    for(const patch of patches)
      patch.visible=eye.distanceToSquared(patch.geometry.boundingSphere!.center)<105*105;
  };
}
