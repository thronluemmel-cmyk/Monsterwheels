import * as T from "three";

export const breeds = [
  "Golden Retriever", "Labrador", "Schäferhund", "Dalmatiner", "Husky",
  "Beagle", "Dackel", "Border Collie", "Bernhardiner", "Pudel", "Corgi"
];
const storageKey="monster-wheels.stableDog";
let selected=0, lapStart=0;
try { selected=Math.max(0,breeds.indexOf(localStorage.getItem(storageKey) || "")); } catch {}
const gold=0xe6a13e, cream=0xffe6aa, white=0xfff8ea, black=0x25212a, tan=0xb56831;
const sphere=new T.SphereGeometry(.5,12,8), pointed=new T.ConeGeometry(.5,1,8);
const coat=new T.MeshStandardMaterial({roughness:.82});
export const dog=new T.Group();
const fur=new T.InstancedMesh(sphere,coat,128),tips=new T.InstancedMesh(pointed,coat,2);
dog.add(fur,tips);
const mask=document.createElement("canvas");
mask.width=mask.height=64;
const ctx=mask.getContext("2d")!,fade=ctx.createRadialGradient(32,32,1,32,32,32);
fade.addColorStop(0,"#22150899");
fade.addColorStop(1,"#22150800");
ctx.fillStyle=fade;
ctx.fillRect(0,0,64,64);
const shadow=new T.Mesh(new T.PlaneGeometry(1.25,2.1),
  new T.MeshBasicMaterial({map:new T.CanvasTexture(mask),transparent:true,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;
dog.add(shadow);
for(const mesh of [fur,tips]){
  mesh.frustumCulled=false;
  mesh.castShadow=true;
  mesh.setColorAt(0,new T.Color());
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
}
const piece=new T.Object3D(),color=new T.Color(),head=new T.Object3D(),tail=new T.Object3D();
const leg=new T.Object3D();
function pose(b:number,phase:number,rest=false){
  const golden=b===0,lab=b===1,shepherd=b===2,spot=b===3,husky=b===4,beagle=b===5,
    dach=b===6,collie=b===7,saint=b===8,poodle=b===9,corgi=b===10;
  const short=dach||corgi,prick=shepherd||husky||corgi||collie;
  const back=[gold,0x382820,0x332d2c,white,0x52667c,tan,0x9a4623,black,0xb35426,0xf5c789,0xe6882b][b];
  const bib=golden?cream:lab||dach||poodle?back:shepherd?0xc2874a:white;
  const ears=golden?0xc77a28:beagle||dach?0x783323:corgi?back:poodle?0xb7774a:lab?0x241d1c:black;
  const face=beagle||shepherd?tan:saint?white:back;
  const high=short?.34:.59, span=dach?.58:corgi?.445:.405,neck=span+.09;
  const gait=rest?0:Math.sin(phase), bounce=rest?0:.032*Math.abs(gait);
  const y=high+bounce;
  dog.scale.setScalar([1.13,1.1,1.15,1.04,1.07,.83,.76,1,1.34,.9,.86][b]);
  fur.count=tips.count=0;
  function shape(x:number,y:number,z:number,w:number,h:number,d:number,c:number,
    parent?:T.Object3D,rx=0,rz=0,mesh:T.InstancedMesh=fur){
    piece.position.set(x,y,z);
    piece.rotation.set(rx,0,rz);
    piece.scale.set(w,h,d);
    piece.updateMatrix();
    if(parent)piece.matrix.premultiply(parent.matrix);
    mesh.setMatrixAt(mesh.count,piece.matrix);
    mesh.setColorAt(mesh.count++,color.setHex(c));
  }
  shape(0,y,0,.49,short?.41:.535,span*2+.48,back);
  shape(0,y-.078,.07,.456,.385,span*2+.29,bib);
  shape(0,y+.031,span,.515,.59,.475,bib);
  if(beagle)shape(0,y+.117,-.056,.504,.383,.797,black);
  if(golden||collie||saint)
    for(let k=-2;k<=2;k++)shape(k*.084,y+.02,span+.18,.155,.51-.045*Math.abs(k),.166,bib,undefined,.31,-k*.13);
  if(spot)for(let k=0;k<15;k++){
    const a=k*2.39,z=.43*Math.sin(k*1.83),r=Math.sqrt(1-(z/.65)**2);
    shape(.232*Math.sin(a)*r,y+.25*Math.cos(a)*r,z,.137,.134,.15,black);
  }
  tail.position.set(0,y+.127,-span-.09);
  tail.rotation.set((corgi?.76:.27)+.13*Math.cos(phase),.51*Math.sin(phase*1.2),0);
  tail.updateMatrix();
  for(let i=0;i<=(corgi?4:12);i++){
    const k=i*.5,r=(golden||collie||husky ? .187 : .125)-k*.009;
    shape(0,(husky ? .016 : .005)*k*k,-k*.095+(husky ? .009*k*k : 0),r,r*1.35,.18,
      k>=5&&(beagle||collie||husky)?white:back,tail,-.43);
  }
  if(poodle)shape(0,.19,-.58,.26,.26,.26,back,tail);
  for(const s of [-1,1])for(const end of [-1,1]){
    const stride=s*end*gait;
    leg.position.set(s*.149,y,end*span);
    leg.rotation.x=stride*.5;
    leg.updateMatrix();
    const length=high-.053;
    shape(0,-length*.315,0,.198,length*.87,.227,end===1?bib:back,leg);
    shape(0,-length*.73,0,.124,length*.59,.135,bib,leg);
    shape(0,-length,.052,.171,.133,.216,bib,leg);
    if(poodle)shape(0,-length*.77,0,.204,.204,.195,back,leg);
  }
  head.position.set(0,y+(short?.312:.383),neck+.055);
  head.rotation.set(.055+.046*Math.sin(phase),.14*Math.sin(phase*.36),rest?.087:.049*Math.cos(phase*.55));
  head.updateMatrix();
  shape(0,-.17,-.082,.395,.5,.396,bib,head,-.42);
  shape(0,-.157,-.063,.45,.115,.45,collie||lab?0x20bbcd:0xdb3435,head);
  shape(0,-.216,.168,.112,.115,.043,0xffbb29,head);
  shape(0,.049,0,.531,.511,.512,face,head);
  if(poodle)shape(0,.25,-.02,.556,.323,.5,back,head);
  if(beagle||collie||corgi||husky)shape(0,.083,.194,.113,.36,.139,white,head);
  for(const s of [-1,1]){
    if(prick){
      shape(s*.179,.325,-.026,.255,corgi?.431:.338,.204,back,head,-.16,-s*.238,tips);
      shape(s*.198,.309,.021,.108,.188,.079,corgi?0xffbe94:0x9b6b5b,head,-.17,-s*.23);
    }else{
      shape(s*.255,.019,-.034,.177,.434,.297,ears,head,.16,-s*.19);
      shape(s*.285,-.091,-.033,.172,.252,.252,ears,head);
    }
    if(husky||saint||shepherd||(spot&&s===1))
      shape(s*.137,.089,.171,.21,.227,.135,husky?white:black,head);
    shape(s*.117,.085,.23,.087,.096,.073,husky?0x198bcc:0x120f16,head);
    shape(s*.114,.106,.262,.025,.026,.014,white,head);
  }
  const muzzle=shepherd||lab?black:golden?cream:bib;
  const nose=dach||shepherd?.46:.383;
  shape(0,-.066,.282,.252,.142,.252,black,head);
  shape(0,-.132,.341,.11,.14,.073,0xf57383,head,-.23);
  shape(0,-.004,.279,.282,.167,2*(nose-.222),muzzle,head);
  shape(0,.031,nose,.148,.098,.109,0x19161b,head);
  for(const mesh of [fur,tips]){
    mesh.instanceMatrix.needsUpdate=true;
    mesh.instanceColor!.needsUpdate=true;
  }
}

// A closed loop around the forecourt, always clear of the horse stalls.
const route=new T.CatmullRomCurve3([[29,4.6],[31,2],[39,.2],[47,.6],[49,4.1],[46,6.6],[36,7],[30.4,6.3]]
  .map(([x,z])=>new T.Vector3(x,.049,z)),true);
const tangent=new T.Vector3(),target=new T.Vector3();
const trail:T.Vector3[]=[];
let state:"yard"|"following"|"returning"="yard";
let prevTime=0, patrol=0, gait=0, cursor=0;
const control=document.getElementById("companion") as HTMLButtonElement;
const paw='<g fill="#fff3cd"><path d="M7 25Q15 11 23 25Q31 37 15 33Q-1 37 7 25"/><ellipse cx="4" cy="18" rx="3.5" ry="5" transform="rotate(-23 4 18)"/><ellipse cx="11" cy="12" rx="3.5" ry="5"/><ellipse cx="20" cy="12" rx="3.5" ry="5"/><ellipse cx="27" cy="18" rx="3.5" ry="5" transform="rotate(23 27 18)"/></g>';
const kid='<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" d="M63 21L57 34M63 23L72 33M54 23L62 15L73 19"/><path d="M60 12L68 14L66 25L56 23Z" fill="#ffb926"/><circle cx="66" cy="7" r="6" fill="#ffd49d"/><path d="M59 8Q57 0 66 0Q72 0 73 5L65 4Z" fill="#9b451f"/>';
const house='<path fill="#ffe4a0" d="M53 16L65 4L77 16V33H53Z"/><path stroke="#ff733c" stroke-width="5" fill="none" d="M50 17L65 3L80 17"/><path fill="#452d24" d="M60 33V24A5 5 0 0 1 70 24V33Z"/>';
function icon(){
  const home=state==="following";
  control.setAttribute("aria-label",home?"Hund zur Hütte schicken":"Hund mitnehmen");
  control.innerHTML='<svg aria-hidden="true" viewBox="0 0 82 38" width="82" height="38">'+paw+
    '<path d="M33 20H46M41 14L47 20L41 26" stroke="#ffe150" fill="none" stroke-linecap="round" stroke-width="4"/>'+(home?house:kid)+'</svg>';
}
export function sendDogHome(){
  if(state==="following"){
    state="returning";
    // Only retrace the part the dog has already run.
    trail.length=cursor;
    icon();
  }
  control.hidden=true;
}
control.onclick=()=>{
  if(state==="following"){sendDogHome();return}
  if(state!=="yard"||control.hidden)return;
  state="following";
  trail.length=cursor=0;
  trail.push(dog.position.clone());
  icon();
};
icon();
pose(selected,0,true);
export function stableDog(scene:T.Scene,t:number,p:T.Vector3,walking=true){
  if(!dog.parent)scene.add(dog);
  const dt=Math.max(0,Math.min(.1,t-prevTime));prevTime=t;
  if(!walking)sendDogHome();
  if(state==="following"&&trail.length>1&&trail[trail.length-1].distanceTo(p)>12)sendDogHome();
  if(state==="following"&&trail[trail.length-1].distanceToSquared(p)>.16)trail.push(p.clone());
  let moved=0;
  if(state==="yard"){
    patrol=Math.max(0,t-lapStart)/23%1;
    route.getPointAt(patrol,dog.position);
    route.getTangentAt(patrol,tangent);
    dog.rotation.y=Math.atan2(tangent.x,tangent.z);
    if(t<lapStart){
      const toward=Math.atan2(p.x-dog.position.x,p.z-dog.position.z)-dog.rotation.y;
      dog.rotation.y+=Math.atan2(Math.sin(toward),Math.cos(toward))*T.MathUtils.smoothstep(lapStart-t,0,.47);
    }else moved=dt*1.95;
  }else{
    const home=state==="returning";
    let budget=dt*(home?7.3:7);
    while(budget>0){
      if(!home&&cursor>=trail.length-6&&p.distanceTo(dog.position)<1.65)break;
      const next=home?trail[trail.length-1]:trail[cursor];
      if(!next){
        if(!home)break;
        // Continue along the familiar forecourt loop to the kennel.
        const step=Math.min(1-patrol,budget/route.getLength());
        patrol+=step;
        route.getPointAt(patrol,target);
        if(patrol>=1-1e-6){
          state="yard";lapStart=t+2;
        }
      }else target.copy(next);
      tangent.subVectors(target,dog.position);
      const d=tangent.length();
      const keep=!home&&cursor===trail.length-1?1.52:0;
      if(d>keep+.001){
        const step=Math.min(d-keep,budget);
        dog.position.addScaledVector(tangent,step/d);
        dog.rotation.y=Math.atan2(tangent.x,tangent.z);
        budget-=step;moved+=step;
      }
      if(!next||keep)break;
      if(dog.position.distanceToSquared(next)<.00001){
        if(home)trail.pop();else cursor++;
      }else break;
    }
  }
  const inYard=p.x>25&&p.x<50&&p.z>=-1.6&&p.z<9;
  control.hidden=!walking || state==="returning" || (state==="yard"&&!inYard);
  dog.visible=p.distanceToSquared(dog.position)<93**2;
  gait+=Math.min(.63,moved*3.4);
  if(dog.visible)pose(selected,gait,moved<.0001);
}
let portraits:HTMLCanvasElement[]=[];
function makePortraits(renderer:T.WebGLRenderer){
  const studio=new T.Scene(),lens=new T.OrthographicCamera(-1.35,1.35,.95,-.95,.1,12);
  studio.background=new T.Color(0xc8eeea);
  const sun=new T.DirectionalLight(0xffefd9,2.1);
  sun.position.set(-2,4,3);
  studio.add(sun,new T.HemisphereLight(0xffffff,0xffc7a2,1.87));
  const owner=dog.parent,shown=dog.visible,pos=dog.position.clone(),yaw=dog.rotation.y;
  const target=new T.WebGLRenderTarget(216,152);
  const old=renderer.getRenderTarget(),pixels=new Uint8Array(216*152*4);
  target.texture.colorSpace=T.SRGBColorSpace;
  try{
    studio.add(dog);
    dog.visible=true;
    shadow.visible=false;
    dog.position.set(0,0,0);
    dog.rotation.y=.78;
    renderer.setRenderTarget(target);
    portraits=breeds.map((_,i)=>{
      pose(i,0,true);
      const h=i===6||i===10?.56:.78;
      lens.position.set(0,h+1.17,5);
      lens.lookAt(0,h,0);
      lens.zoom=1.04/dog.scale.x;
      lens.updateProjectionMatrix();
      renderer.render(studio,lens);
      renderer.readRenderTargetPixels(target,0,0,216,152,pixels);
      const card=document.createElement("canvas");
      card.width=216;card.height=152;
      const ctx=card.getContext("2d")!,data=ctx.createImageData(216,152);
      for(let y=0;y<152;y++)data.data.set(pixels.subarray(y*864,(y+1)*864),(151-y)*864);
      ctx.putImageData(data,0,0);
      return card;
    });
  }finally{
    renderer.setRenderTarget(old);
    target.dispose();
    dog.removeFromParent();
    owner?.add(dog);
    dog.position.copy(pos);
    dog.rotation.y=yaw;
    shadow.visible=true;
    dog.visible=shown;
    pose(selected,0);
  }
}
export function chooseDog(renderer:T.WebGLRenderer,panel:HTMLElement,close:()=>void){
  if(!portraits.length)makePortraits(renderer);
  const grid=document.createElement("div");
  grid.className="breeds";
  panel.append(grid);
  breeds.forEach((name,i)=>{
    const card=document.createElement("button");
    card.setAttribute("aria-pressed",String(i===selected));
    card.append(portraits[i],(i===selected?"✓ ":"")+name);
    card.onclick=()=>{
      selected=i;
      state="yard";trail.length=cursor=0;icon();
      lapStart=performance.now()*.001+1.4;
      try{localStorage.setItem(storageKey,name);}catch{}
      close();
    };
    grid.append(card);
  });
  const back=document.createElement("button");
  back.textContent="Zurück";
  back.className="dogBack";
  back.onclick=close;
  grid.append(back);
}
