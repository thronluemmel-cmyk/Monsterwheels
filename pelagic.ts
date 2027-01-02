import * as T from "three";
import {kit} from "./coachwork";

const {sin,cos,PI}=Math;
const ivory=0xf2f9ef, ink=0x071832, slate=0x40739c, navy=0x103052;
const sphere=new T.SphereGeometry(.5,12,8);
const clock={value:0};

// Rings along the spine, with a separate pale underside. Fins use the same
// construction rotated so the thin trailing edge meets the leading edge.
function surface(rows:number[][],from:number,to:number){
 const points:number[]=[],triangles:number[]=[];
 for(let i=0;i<rows.length;i++){
  const [x,y,z,h,w]=rows[i];
  for(let j=0;j<=12;j++){
   const a=from+(to-from)*j/12;
   points.push(x,y+h*cos(a),z+w*sin(a));
   const k=i*13+j;
   if(i&&j)triangles.push(k-14,k-1,k,k-14,k,k-13);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(points,3));g.setIndex(triangles);
 g.computeVertexNormals();return g;
}
function animal(ray:boolean){
 const root=new T.Group(),b=kit(),add=b.add;
 const dot=(x:number,y:number,z:number,w:number,h:number,d:number,c:number,rz=0)=>add(x,y,z,w,h,d,c,0,0,rz,sphere);
 function skin(rows:number[][],top:number,bottom:number,turn=0,tilt=0){
  const edge=PI*.56;
  for(const [a,end,c] of [[-edge,edge,top],[edge,2*PI-edge,bottom]]){
   add(0,0,0,1,1,1,c,0,turn,tilt,surface(rows,a,end));
  }
 }
 if(!ray){
  skin([[-3.65,.18,0,.09,.08],[-3.1,.09,0,.22,.16],[-2.58,.04,0,.26,.23],
   [-1.6,0,0,.53,.42],[-.65,0,0,.82,.68],[.5,0,0,.96,.83],[1.54,0,0,.82,.76],
   [2.26,.02,0,.59,.65],[2.98,.11,0,.32,.43],[3.38,.13,0,.025,.02]],slate,ivory);
  // Swept dorsal fin and asymmetric crescent tail.
  skin([[.55,.14,0,.96,.2],[1.06,.22,0,.59,.13],[1.68,.54,0,.26,.063],[2.08,.94,0,.014,.01]],slate,slate,0,PI/2);
  skin([[-1.28,4.19,0,.01,.01],[-.79,3.8,0,.22,.07],[-.12,3.39,0,.42,.13],
   [.42,3.47,0,.44,.14],[1.24,3.96,0,.25,.07],[2.08,4.8,0,.01,.01]],slate,slate,0,PI/2);
  for(const s of [-1,1]){
   skin([[.36,-.19,-.64*s,.15,.86],[1.23,-.33,-.18*s,.13,.61],[2,-.55,.51*s,.08,.29],[2.59,-.76,1.18*s,.01,.01]],slate,ivory,-s*PI/2);
   dot(2.31,.14,s*.588,.37,.36,.19,ink);
   dot(2.36,.2,s*.677,.105,.104,.055,ivory);
   for(let j=0;j<5;j++)dot(1.05+j*.13,-.055,s*(.817-j*.016),.056,.54-j*.029,.065,navy,.19);
   dot(2.54,-.185,s*.46,1.06,.086,.2,ink,.155);
   dot(2.95,.11,s*.409,.108,.059,.046,navy);
   dot(-1.91,-.26,s*.47,.88,.13,.82,slate);
  }
 }else{
  skin([[-2.42,0,0,.045,.04],[-1.53,.04,0,.31,.52],[-.55,.05,0,.52,1.21],
   [.51,.05,0,.54,1.53],[1.36,.03,0,.41,1.45],[1.78,0,0,.19,1.03],[1.81,0,0,.02,.02]],navy,ivory);
  skin([[-6.58,-.34,0,.014,.014],[-5.12,-.23,0,.047,.046],[-3.5,.04,0,.064,.066],[-1.62,0,0,.139,.14]],navy,navy);
  skin([[.11,1.71,0,.53,.13],[.58,1.93,0,.19,.06],[.81,2.2,0,.01,.01]],navy,navy,0,PI/2);
  dot(1.76,-.044,0,.16,.28,1.88,ink);
  for(const s of [-1,1]){
   const wing=[[.71,.07,.08,.39,1.61],[1.45,.05,-.08,.32,1.52],[2.15,0,-.17,.23,1.31],
    [3.25,.04,-.26,.16,.99],[4.36,.15,-.06,.085,.58],[5.41,.4,.35,.01,.01]];
   // Local Z becomes -side * X after rotation.
   skin(wing.map(([x,y,z,h,w])=>[x,y,z*s,h,w]),navy,ivory,-s*PI/2);
   skin([[1.1,.02,s*1.12,.26,.34],[1.75,-.02,s*1.19,.25,.28],[2.27,-.11,s*1.08,.19,.19],[2.71,-.22,s*.82,.06,.085]],navy,ivory);
   dot(1.34,.09,s*1.42,.34,.29,.27,ink);
   dot(1.41,.14,s*1.54,.086,.08,.046,ivory);
   dot(.65,.514,s*.81,1.34,.075,.36,0xc0e1e9,-.15);
   for(let j=0;j<5;j++){
    dot(.84-.29*j,-.39,s*.69,.081,.11,.72,navy);
    dot(.33-.24*j,.31-j*.019,s*(1.68+.21*j),.18,.055,.14,0x78a6bb);
   }
  }
 }
 const mesh=b.make(root);
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55});
 mat.customProgramCacheKey=()=>ray?"manta":"shark";
 mat.onBeforeCompile=shader=>{
  shader.uniforms.swimTime=clock;
  shader.vertexShader="uniform float swimTime;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=swimTime*${ray?"2.24":"4.48"}+modelMatrix[3].x*.046;
   ${ray?`
    float span=abs(position.z);
    float wave=phase-span*.51+position.x*.28;
    transformed.y+=span*span*.079*sin(wave);
    transformed.z*=1.-.086*pow(span/5.41,2.)*sin(wave)*sin(wave);
    transformed.z+=.48*smoothstep(1.9,6.6,-position.x)*sin(phase+position.x*.69);
   `:`
    float tail=smoothstep(.35,5.,-position.x);
    transformed.z+=(.079+1.36*tail)*sin(phase+position.x*.69);
   `}
  `);
 };
 mesh.material=mat;return mesh;
}

export function marineLife(scene:T.Scene){
 const shark=animal(false),manta=animal(true);
 // Paths leave the central coral walls on either side of the entrance.
 const paths=[
  [0,0,4,7,6,-93,3.4,.54,1.14],[1,0,-5,6,5,-89.5,2.1,3.84,.91],
  [0,0,0,43,38,-94,4.1,2.2,.95],[1,0,0,56,51,-100,-2.9,.75,1.08],
  [0,0,0,74,69,-105,-4.5,5.2,1.2],[1,0,0,88,83,-91,3.1,3,1],
  [0,0,0,103,97,-96,4.7,1.4,1.14],[1,0,0,120,112,-99,-3.3,4,1.15],
  [0,0,0,142,137,-92,-4.7,4.7,1.06],[1,0,0,157,153,-97,3.2,2,1.17]
 ];
 const swimmers=paths.map(([ray,,,,,,,,size])=>{
  const m=(ray?manta:shark).clone();m.name=ray?"Mantarochen":"Hai";
  m.scale.setScalar(size);scene.add(m);return m;
 });
 const detour=paths.map(()=>({side:0,offset:0}));
 let seconds=0;
 return (dt:number,q:T.Vector3)=>{
  seconds+=dt;clock.value=seconds;
  paths.forEach(([,cx,cz,rx,rz,y,speed,start],i)=>{
   const m=swimmers[i],a=start+seconds*speed/rx,x=cx+rx*sin(a),z=cz+rz*cos(a);
   m.visible=Math.hypot(q.x-x,q.z-z)<94;
   const turn=detour[i];
   if(!m.visible){turn.side=turn.offset=0;return}
   const beat=seconds*.37+i*1.7;
   const clearance=T.MathUtils.smoothstep(Math.hypot(q.x-x,q.z-z),3,12);
   const level=y+1.65*sin(beat);
   // Keep the chosen side until the vehicle has passed, even if it changes depth.
   if(clearance===1)turn.side=0;
   else if(!turn.side)turn.side=level<q.y?-1:1;
   const avoid=T.MathUtils.clamp(4.2-turn.side*(level-q.y),0,5)*(1-clearance);
   turn.offset=T.MathUtils.damp(turn.offset,turn.side*avoid,5,dt);
   m.position.set(x,Math.min(-83,level+turn.offset),z);
   m.rotation.set(.11*sin(beat),Math.atan2(rz*sin(a)*speed,rx*cos(a)*speed),.16*cos(beat),"YXZ");
  });
 };
}
