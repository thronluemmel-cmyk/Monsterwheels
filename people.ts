import * as T from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Kind="man"|"woman"|"kid"|"pram"|"dog"|"army"|"guard";
type Walk={x:number,z:number,y:number,axis:number,length:number,id:number,kind:Kind};
const walks:Walk[]=[];
export function sidewalk(x:number,z:number){
  const n=walks.length;
  const kind=(["woman","man","pram","dog","kid","man","dog","woman","kid","pram","man"] as Kind[])[n%11];
  walks.push({x,z,y:.235,axis:0,length:kind==="pram"?5.7:6.5,id:n,kind});
}
export function residents(scene:T.Scene){
  const add=(x:number,z:number,length:number,axis:number,kind:Kind="army")=>
    walks.push({x:z-275,z:-270-x,y:.055,axis,length,id:walks.length,kind});
  add(-12,-6.8,0,0,"guard");
  for(const x of [-9,9])add(x,-23,10,Math.PI/2);
  for(const x of [-54,-26,4])add(x,-112,10,0);
  add(-68,-69,47,Math.PI/2);
  add(21,-62,21,Math.PI/2);
  add(-30,-46,14,0);
  add(31,-97,11,0);

  // Visible limbs and accessories share three draw calls regardless of the population.
  const pools=[new T.BoxGeometry(),new T.SphereGeometry(.5,8,6),new RoundedBoxGeometry(1,1,1,1,.22)].map((geo,i)=>{
    const mesh=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.72}),[2400,1600,800][i]);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;
    mesh.setColorAt(0,new T.Color());
    scene.add(mesh);
    return mesh;
  });
  const body=new T.Object3D(),piece=new T.Object3D(),matrix=new T.Matrix4(),color=new T.Color();
  const black=0x202534,shoe=0x352a2a,white=0xfff6df,green=0x56643e;
  function draw(x:number,y:number,z:number,w:number,h:number,d:number,c:number,geo=0,rx=0,rz=0){
    piece.position.set(x,y,z);
    piece.scale.set(w,h,d);
    piece.rotation.set(rx,0,rz);
    piece.updateMatrix();
    const mesh=pools[geo],index=mesh.count++;
    mesh.setMatrixAt(index,matrix.multiplyMatrices(body.matrix,piece.matrix));
    mesh.setColorAt(index,color.setHex(c));
  }
  return (time:number,eye:T.Vector3)=>{
    for(const pool of pools)pool.count=0;
    for(const {x,y,z,axis,length,id,kind} of walks){
      if((x-eye.x)**2+(z-eye.z)**2>(length+83)**2)continue;
      const guard=kind==="guard",army=guard||kind==="army",pram=kind==="pram",dog=kind==="dog";
      const child=kind==="kid",long=pram||kind==="woman"||(dog&&id%2===0);
      const phase=(time*(1.12+.09*(id%4))+id*5.73)%(4*length||1);
      const offset=length-Math.abs(phase-2*length);
      const gait=guard?0:Math.sin(time*5.3+id);
      const skin=[0xffbf89,0xb97145,0xf2a26d,0x854b35][id%4];
      const hair=[0x733e27,0x321f20,0xffbd53,0x292635,0xa34b2b][id%5];
      const jacket=army?green:[0xf47636,0x3067c8,0xc43666,0x129d93,0xffc33c,0x864fb6][id%6];
      const trousers=army?0x374733:0x273b57;
      body.position.set(x+Math.sin(axis)*offset,y+(guard?.18:.033*Math.abs(gait)),z+Math.cos(axis)*offset);
      body.rotation.y=guard?.86+.46*Math.sin(time*.83):axis+(phase>2*length?Math.PI:0);
      body.scale.setScalar(child?.69:army?1.06:long?.97:1);
      body.updateMatrix();
      draw(0,1.05,0,.51,.69,.36,jacket,2);
      draw(0,1.55,0,.46,.5,.44,skin,1);
      draw(0,1.73,-.04,.5,.24,.49,army?green:hair,1);
      if(long)draw(0,1.5,-.17,.48,.56,.23,hair,2);
      if(army){
        draw(0,1.71,.19,.44,.05,.27,green);
        draw(0,1.08,.16,.44,.43,.09,0x38442f);
        draw(0,.82,0,.53,.095,.38,black);
        for(let i=0;i<3;i++)draw((i-1)*.142,1,.23,.125,.18,.07,0x77815c);
      }
      if(child)draw(0,1.15,-.22,.44,.51,.24,0xff5833,2);
      draw(0,1.46,.209,.081,.017,.02,shoe);
      for(const s of [-1,1]){
        draw(s*.088,1.56,.207,.043,.063,.029,black,1);
        const swing=guard||pram?-.39:dog&&s===1?-.22:s*gait*.2;
        draw(s*.329,1.1,-swing*.52,.157,.53,.18,jacket,0,swing*2);
        draw(s*.329,.86+Math.abs(swing)*.37,-swing,.16,.18,.16,skin,1);
        draw(.135*s,guard?.74:.43,guard?.29:s*gait*.153,.204,guard?.52:.75,.23,trousers,0,guard?Math.PI/2:-s*gait*.4);
        draw(.135*s,guard?.48:.099,guard?.49:.06+s*gait*.29,.222,guard?.53:.16,.32,shoe);
      }
      if(pram){
        draw(0,1,.43,.73,.056,.06,black);
        draw(0,.67,.95,.72,.44,.85,0x1d8599,2);
        draw(0,.92,1.2,.74,.53,.54,0x3965a5,1);
        draw(0,.89,.86,.27,.25,.27,skin,1);
        for(const s of [-1,1]){
          draw(s*.33,.68,.67,.042,.86,.045,black,0,-.7);
          for(const d of [-1,1])draw(s*.34,.154,.93+d*.35,.105,.32,.32,black,1);
        }
      }
      if(dog){
        const fur=id%2?0xa35d33:0xeab371;
        draw(.43,.664,.49,.027,.79,.026,black,0,-.97,.25);
        draw(.55,.35,.82,.32,.36,.71,fur,1);
        draw(.55,.56,1.15,.37,.38,.38,fur,1);
        draw(.55,.51,1.35,.17,.13,.14,black,1);
        draw(.55,.47,1.04,.36,.073,.29,0xe74032);
        draw(.55,.49,.44,.081,.39,.083,fur,0,-.8,gait*.45);
        for(const s of [-1,1]){
          draw(.55+s*.167,.575,1.13,.098,.28,.16,shoe,1);
          for(const d of [-1,1])draw(.55+s*.1,.164,.82+d*.224,.09,.31,.095,fur,0,gait*d*s*.44);
        }
      }
    }
    for(const mesh of pools){
      mesh.instanceMatrix.needsUpdate=true;
      mesh.instanceColor!.needsUpdate=true;
    }
  };
}
