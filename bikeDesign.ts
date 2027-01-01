import * as T from "three";
import {kit} from "./coachwork";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const pi=Math.PI,dark=0x111821,steel=0x606d79,ice=0xe6fcff,chrome=0xcad4de,amber=0xffac20,ruby=0xff251b;
const ball=new T.SphereGeometry(.5,16,10),round=new RoundedBoxGeometry(1,1,1,2,.19);
const tube=new T.CylinderGeometry(.5,.5,1,16),rim=new T.TorusGeometry(.252,.018,5,30);
type Add=ReturnType<typeof kit>["add"];
type Point=[number,number,number];
type Profile=[number,number,number,number];
// Each transverse section defines depth, centre height and two radii.
function shell(add:Add,x:number,sections:Profile[],c:number,facets=12){
 const pts:number[]=[],tri:number[]=[];
 for(const [z,y,w,h] of sections){
  for(let i=0;i<facets;i++){
   const a=i*2*pi/facets,n=pts.length/3,m=i===facets-1?n-i:n+1;
   pts.push(x+w*Math.cos(a),y+h*Math.sin(a),z);
   if(n>=facets)tri.push(n-facets,m-facets,n,n,m-facets,m);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute("position",new T.Float32BufferAttribute(pts,3));g.setIndex(tri);g.computeVertexNormals();
 add(0,0,0,1,1,1,c,0,0,0,g);
}
function pipe(add:Add,color:number,r:number,...points:Point[]){
 const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
 add(0,0,0,1,1,1,color,0,0,0,new T.TubeGeometry(path,points.length*3,r,7,false));
}
export function brakes(a:Add,id:number,z:number,accent:number){
 for(const s of [-1,1]){
  const tone=id===5?0xc27d52:id===8?ice:accent;
  a(s*.088,0,0,1,1,1,tone,0,pi/2,0,rim);
  for(let n=0;n<10;n++){
   const t=n*pi/5;
   a(s*.146,.134*Math.sin(t),.134*Math.cos(t),.012,.025,.025,dark,t);
  }
  if(id===8||id===5)a(s*.073,0,0,1.19,1.19,1.19,id===8?ice:amber,0,pi/2,0,rim);
  if((id===4||id===14||id===9)&&z<0){
   a(s*.107,0,0,.49,.034,.49,dark,0,0,pi/2,tube);
   for(let j=0;j<3;j++)a(s*.128,0,0,.02,.067,.46,tone,j*pi/3);
  }
 }
}
function numberBoard(parent:T.Group,n:string,c:number){
 const cv=document.createElement("canvas");cv.width=192;cv.height=132;
 const g=cv.getContext("2d")!;g.fillStyle="#"+c.toString(16).padStart(6,"0");g.fillRect(0,0,192,132);
 g.strokeStyle="#131722";g.lineWidth=13;g.font="italic 1000 126px Arial";g.textAlign="center";
 g.strokeText(n,94,112);g.fillStyle="white";g.fillText(n,94,112);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshBasicMaterial({map}),geo=new T.PlaneGeometry(.356,.235);
 for(const s of [-1,1]){
  const m=new T.Mesh(geo,mat);m.position.set(s*.428,.856,.194);m.rotation.y=s*pi/2;parent.add(m);
 }
}
export function body(parent:T.Group,a:Add,id:number,c:number,b:number,nose:number,bar:number){
 const k=id%5,race=id<5,chop=id>=5&&id<10;
 const lens=(x:number,y:number,z:number,r:number)=>{
  a(x,y,z,r,.19,r,chrome,pi/2,0,0,tube);
  a(x,y,z+.1,r*.84,.055,r*.84,ice,pi/2,0,0,tube);
 };
 const fin=(x:number,y:number,z:number,w:number,h:number,l:number,color:number,tilt=0)=>
  a(x,y,z,w,h,l,color,tilt,0,0,round);
 const reach=[1.29,1.44,1.18,1.54,1.36,1.14,1.08,1.34,1.61,1.51,1.07,1.36,1.2,1.12,1.43][id];
 const lift=[1.35,1.47,1.32,1.22,1.55,1.13,1.07,1.23,1.17,1.1,1.51,1.32,1.42,1.6,1.43][id];
 shell(a,0,[[-reach,lift,.008,.01],[-reach+.086,lift,.196,.073],[-.86,lift-.06,.271,.134],[-.52,chop?.86:1.04,.214,.087],[-.29,.96,.04,.021]],c);
 fin(0,lift,-reach+.017,.335,.068,.07,ruby);
 for(const s of [-1,1]){
  const y=chop?.91:1.074;
  pipe(a,dark,.034,[s*.18,y,-.44],[s*.17,lift-.11,-.848],[s*.135,lift-.047,-reach+.09]);
  a(s*.22,lift-.036,-reach+.084,.077,.045,.112,amber,0,0,0,ball);
 }

 const tank=chop?.318:race?.4:.37;
 shell(a,0,[[-.27,1.086,.034,.025],[-.1,1.112,tank*.76,.154],[.24,1.091,tank,.277],[.49,1.097,tank*.85,.23],[.663,1.06,.08,.04]],c,chop?16:9);
 a(0,1.365,.22,.141,.029,.141,chrome,0,0,0,tube);
 for(const s of [-1,1]){
  a(s*.183,.48,nose-.132,.1,.187,.124,race?ruby:amber,.19,0,0,round);
  const x=s*.367;
  const tip=id===2||id===4||id===13?-.77:id===6?-1.03:-reach-.15;
  const y=id===7||id===11?1.05:race?.78:.54;
  pipe(a,chop?chrome:steel,.058,[s*.16,.73,.291],[s*.27,.42,.394],[x,.304,.06],[x,.34,-.42],[x,y,tip]);
  if(chop||s>0||id===11){
   const tilt=Math.atan2(y-.34,-tip-.42),len=Math.hypot(y-.34,tip+.42)*.59;
   const ex=(h:number,r:number,tone:number)=>a(x,y-h*Math.sin(tilt),tip+h*Math.cos(tilt),r,.044,r,tone,pi/2+tilt,0,0,tube);
   a(x,y-len*.5*Math.sin(tilt),tip+len*.5*Math.cos(tilt),.173,len,.173,chop?chrome:dark,pi/2+tilt,0,0,tube);
   ex(.014,.19,chrome);ex(-.011,.133,dark);ex(len*.82,.181,chop?steel:b);
  }
  for(let n=0;n<6;n++)a(s*.329,.59+.128*Math.cos(n*pi/3),.128*Math.sin(n*pi/3),.039,.02,.039,dark,0,0,pi/2,tube);
  if(chop){
   pipe(a,chrome,.03,[s*.14,1.21,.648],[s*.24,1.29,.65],[s*.32,bar,.53],[s*.47,bar,.48]);
   a(s*.256,1.12,.242,.11,.13,.245,b,.19,0,0,ball);
  }
 }
 if(race){
  const front=[1.264,1.38,1.17,1.46,1.31][k],high=[1.53,1.64,1.43,1.75,1.57][k];
  shell(a,0,[[-.54,.48,.06,.025],[-.3,.57,.327,.228],[.13,.77,.431,.462],[.46,.858,.377,.46],[.704,1.12,.284,.19],[.87,1.23,.1,.06]],c);
  shell(a,0,[[.5,1.274,.13,.042],[.75,1.28,.422,.254],[front-.23,1.264,.395,.19],[front,1.206,.21,.054],[front+.03,1.19,.018,.012]],c);
  shell(a,0,[[.56,high,.016,.02],[.7,high-.061,.27,.11],[front-.27,1.42,.321,.115],[front-.09,1.28,.085,.043]],0x18324a);
  numberBoard(parent,["07","46","99","21","88"][k],b);
  for(const s of [-1,1]){
   fin(s*.418,.856,.19,.018,.238,.37,b);
   pipe(a,b,.039,[s*.22,.43,-.41],[s*.349,.465,-.11],[s*.403,.66,.29],[s*.389,1.072,.53],[s*.332,1.228,.86]);
   for(let n=0;n<3;n++)fin(s*.394,1.034,.11+n*.089,.045,.112,.032,dark,.52);
   if(id===0||id===3) lens(s*.171,1.263,front-.087,id===3?.24:.171);
   else a(s*.194,1.279,front-.037,.307,.065,.09,ice,0,s*.276,s*(k===2?.55:.18),round);
   if(id===1||id===4)for(let j=0;j<(id===4?3:1);j++)a(s*.457,1.03+.086*j,.908,.427-j*.048,.045,.255,j%2?dark:b,0,s*.22,s*.167);
   if(id===2)fin(s*.253,1.398,-1.02,.08,.28,.291,b,.54);
   if(id===3)fin(s*.34,.579,.149,.12,.17,.81,ice,.184);
   if(id===4)fin(s*.225,1.53,-1.11,.05,.22,.127,dark);
  }
  if(id===4)fin(0,1.662,-1.145,.89,.073,.245,b);
  if(id===0)fin(0,1.39,-1.04,.19,.062,.36,ice,.15);
 }else if(chop){
  lens(0,1.277,nose-.372,k===1?.28:.382);
  if(k===0||k===2){
   for(const s of [-1,1])pipe(a,chrome,.033,[s*.19,.973,-.84],[s*.193,1.35,-1.13],[s*.058,k===2?1.87:1.56,-1.34]);
   fin(0,k===2?1.58:1.36,-1.21,.355,.281,.124,leather,-.32);
  }
  if(k===1){
   fin(0,1.044,-.888,.499,.16,.53,leather,.07);
   fin(0,1.464,nose-.392,.438,.113,.342,dark,.127);
  }
  for(const s of [-1,1]){
   if(k===2)for(let j=0;j<3;j++)pipe(a,b,.02,[s*.25,1.23,.26],[s*.315,1.13,.174+j*.09],[s*.22,1.085,-.05+j*.053]);
   if(k===3||k===4){
    fin(s*.394,.802,-1.056,.34,.572,.945,k===3?leather:c,.02);
    fin(s*.395,1.039,-1.056,.357,.141,.937,k===3?0x703d24:chrome);
    for(const z of [-1.34,-.81])fin(s*.57,.881,z,.032,.277,.073,k===3?amber:dark);
    lens(s*.289,1.237,nose-.45,.156);
   }
   if(k===0||k===4)pipe(a,chrome,.04,[s*.207,.39,.45],[s*.526,.388,.411],[s*.534,.904,.397],[s*.22,.969,.437]);
  }
  if(k===3)fin(0,1.68,nose-.58,.85,.677,.076,0x537a89,.255);
  if(k===4){
   fin(0,1.445,nose-.531,1.05,.378,.42,c,.22);
   fin(0,1.69,nose-.583,.818,.291,.082,dark,.35);
   fin(0,1.276,-1.376,.787,.376,.497,c);fin(0,1.431,-1.38,.805,.059,.522,chrome);
  }
 }else{
  const face=[1.08,1.17,1.04,1.122,1.19][k];
  if(k===1)lens(0,1.21,face-.12,.441);
  else if(k===3){for(const s of [-1,1])lens(s*.174,1.217,face-.114,.319)}
  else{
   fin(0,1.21,face-.13,.55,.44,.227,dark,-.23);
   for(const s of [-1,1]){
    a(s*.145,1.262,face,.304,.092,.073,b,0,0,s*(k===2?0:.483),round);
    if(k===0)fin(s*.176,1.077,face,.067,.269,.077,ice,-.32);
   }
   if(k===2)for(let j=0;j<3;j++)fin(0,1.19-j*.054,face,.42-j*.073,.026,.072,b);
   if(k===4)fin(0,1.45,.861,.416,.464,.08,0x332045,.51);
  }
  for(const s of [-1,1]){
   const x=s*.34;
   pipe(a,b,.042,[x,.687,-.531],[x,.984,-.256],[x,.593,.152],[x,1.107,.388]);
   pipe(a,b,.035,[x,.971,-.237],[x,.88,.283],[x,.673,-.503]);
   if(k===0||k===3)fin(s*.385,1.079,.46,.165,.22,.592,c,.74);
   if(k===1)for(let j=0;j<3;j++)pipe(a,chrome,.028,[s*(.12+j*.077),.73,.27],[s*(.12+j*.067),.46,.536],[s*.21,.245,.224]);
   if(k===2)fin(s*.33,.63,.286,.121,.608,.372,steel,.17);
   if(k===4)for(let j=0;j<3;j++)a(s*(.29+j*.065),1.27-j*.11,.351,.122,.115,.718,c,.41,s*.36,0,round);
  }
  if(k===3)for(let j=0;j<4;j++)fin(0,1.417+j*.052,-.802-j*.113,.451-j*.052,.09,.078,j%2?dark:c,.347);
 }
}
const leather=0x3e2d27;
