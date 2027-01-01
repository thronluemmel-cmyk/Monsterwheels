import {pads} from "./clubhouse";
import {animateClub,yard} from "./ironworks";
import {rider} from "./bikes";
import {clock as timeGate,buildValley} from "./prehistory";
import {venueFrame} from "./venues";
import {annexBlocks,timeSite} from "./world";
import "./climate";
import * as sea from "./reef";
import {deckHeight} from "./world";
import {WallRide,approachWall} from "./wallride";
import {treasureFrame,tapTreasure,rewardChest} from "./treasure";
import {parkingPlace} from "./bigster";
import {kobold} from "./kobold";
import {fairyFrame,fairyMenu} from "./fairies";
import {treeX,treeZ} from "./world";
import {jet,mode as jetMode,pilot,launch,resetJet,returnJet} from "./eurofighter";
import * as spiral from "./spiral";
import {stableDog,chooseDog,sendDogHome} from "./kennel";
import {deckAt, fitsDeck, type Deck} from "./world";
import {beginSlide, endSlide, sliding, nearMouth, slideStep, slideCamera} from "./adventure";
import {brakeForce,dirtGain,clock,helmets,autoIcon,handIcon} from "./controls";
import { camping } from "./camp";
import { audience } from "./grandstand";
import { roam } from "./nature";
import { play } from "./arcade";
import { engine, patrol, extras, ambulance, armyHeli } from "./models";
import { sirenActive, dispatch, clearCall, stepCall, respond } from "./rescue";
import "./updates";
import { mix, startSound } from "./soundtrack";
import { grip, slide, slip, printTracks } from "./drift";
import { wildlife, spray } from "./wildlife";
import { mudDepth, animateMud } from "./world";
import { boat, moor, sail, waterFrame, dinoFrame } from "./adventure";
import { dock, shore } from "./world";
let boating = false;
function onPier() {
  return dock(hero.position.x, hero.position.z) && hero.position.z >= 557;
}
function nearPier() {
  return Math.hypot(boat.position.x - 140, boat.position.z - 562) < 9;
}
import { traffic, trail } from "./effects";
import { showroom,collections } from "./showroom";
import * as T from "three";
import {
  scene,
  underRoof,
  ground,
  blocked,
  clamp,
  followLight,
  track,
  washEffects,
  pi,
} from "./world";
import { hero, walk, cars, mounts, riderPose } from "./models";
const ui = (id: string) => document.getElementById(id)!;
// Some iPad browsers still recognise native zoom gestures on a game surface.
// Leave single taps, scrollable panels and independent pointer controls intact.
function guardGameZoom() {
  const block = (event: Event) => event.preventDefault();
  const options = {capture:true, passive:false};
  for (const type of ["gesturestart", "gesturechange", "dblclick"])
    document.addEventListener(type, block, options);
  document.addEventListener("touchmove", event => {
    if (event.touches.length > 1) event.preventDefault();
  }, options);
  let start: Touch | undefined;
  let previous: {x:number; y:number; time:number} | undefined;
  document.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : undefined;
    if (!start) previous = undefined;
  }, {capture:true, passive:true});
  document.addEventListener("touchcancel", () => {start = previous = undefined}, true);
  document.addEventListener("touchend", event => {
    const t = event.changedTouches[0];
    if (!start || !t || event.touches.length || t.identifier !== start.identifier ||
        Math.hypot(t.clientX-start.clientX,t.clientY-start.clientY)>10) {
      previous = undefined;
      return;
    }
    start = undefined;
    const target = event.target;
    if (!(target instanceof Element) || target.closest("input,select,textarea,label,a")) {
      previous = undefined;
      return;
    }
    const last = previous;
    previous = {x:t.clientX,y:t.clientY,time:event.timeStamp};
    if (!last || !event.cancelable || event.defaultPrevented ||
        event.timeStamp-last.time>400 || Math.hypot(last.x-t.clientX,last.y-t.clientY)>36) return;
    event.preventDefault();
    // Preventing touchend also suppresses the button's normal click.
    const button = target.closest("button");
    if (button && button.contains(document.elementFromPoint(t.clientX,t.clientY))) button.click();
  }, options);
}
guardGameZoom();
const renderer = new T.WebGLRenderer({ antialias: true }),
  canvas = renderer.domElement;
document.body.append(canvas);
const camera = new T.PerspectiveCamera(62, 1, 0.06, 360);
let quality = 0,graphicsLost=false;
canvas.addEventListener("webglcontextlost",event=>{
 event.preventDefault();graphicsLost=true;
 keys.clear();clearPad();
 ui("loading").hidden=false;
});
canvas.addEventListener("webglcontextrestored",()=>{
 quality=1;graphicsLost=false;resize();last=performance.now();
 ui("loading").hidden=true;
});
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){keys.clear();clearPad();drag=-1}
 last=performance.now();
});
function resize() {
  camera.aspect = innerWidth / innerHeight;
  const high =
    quality === 2 || (quality === 0 && !matchMedia("(pointer:coarse)").matches);
  camera.far=high ? 360 : 260;
  camera.updateProjectionMatrix();
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.enabled = high;
  const budget=high?2900000:quality===1?780000:1250000;
  renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 1.6 : 1,Math.sqrt(budget/Math.max(1,innerWidth*innerHeight))));
  renderer.setSize(innerWidth, innerHeight);
  ui("quality").textContent = "Grafik · " + ["Auto", "Akku", "Hoch"][quality];
}
ui("quality").onclick = () => {
  quality = (quality + 1) % 3;
  resize();
};
// Navigation wraps to a different number of rows on tablets.
const navigation=document.querySelector("nav")!;
new ResizeObserver(()=>{
 const edge=navigation.getBoundingClientRect().bottom;
 if(edge>0)ui("meters").style.top=(edge+8)+"px";
}).observe(navigation);
window.onresize = resize;
resize();
const keys = new Set<string>(),
  pad = ui("pad"),
  stick = pad.firstElementChild as HTMLElement;
let dx = 0,
  dy = 0,
  look = 0,
  pitch = 0.21,
  heading = 0,
  phase = 0,
  speed = 0,
  vy = 0;
type Car = (typeof cars)[number];
let active: Car | undefined;
let mount: (typeof mounts)[number] | undefined;
let flying = false,
  magic = false;
const inJet=()=>mount===jet;
const isHeli = () => mount?.index === 4;
import { life } from "./effects";
import { bump, part, stoneRise, stoneSlide } from "./world";
import { dress, fleet, showGallery } from "./models";
import {
  race,
  grid,
  endRace,
  enter,
  inCircuit,
  lapStep,
  timing,
  colors,
} from "./formula";
import { city } from "./effects";
import { snacks, animateTown } from "./world";
import { motor } from "./soundtrack";
let hunger = 0,
  impactLock = false,
  separated = 0,
  hitNow = false,
  place = "",
  editing = false,
  emergency: T.Vector3 | undefined;
const panel = ui("panel"),
  radioPanel = ui("radio");
const reef = () => active?.name === "REEF";
const afloat = () =>
  reef() &&
  !!active &&
  deckHeight(active.root.position.x,active.root.position.z)===undefined && shore(active.root.position.x, active.root.position.z) < 0;
const current = () => active || mount || (boating ? { root: boat } : undefined);
function impact() {
  hitNow = true;
  if (impactLock) return;
  const obj = current(),
    st = obj && states.get(obj.root);
  if (st) st.damage = Math.min(1, st.damage + 0.05);
  impactLock = true;
}
function closePanel() {
  panel.hidden = true;
  keys.clear();
  clearPad();
  drag = -1;
}
function popup(title: string) {
  radioPanel.hidden = true;
  keys.clear();
  clearPad();
  drag = -1;
  panel.innerHTML = "<h2>" + title + "</h2>";
  panel.hidden = false;
}
function option(label: string, fn: () => void) {
  const b = document.createElement("button");
  b.innerHTML = label;
  b.onclick = fn;
  panel.append(b);
  return b;
}
function travel(x: number, z: number, yaw = 0) {
  closePanel();
  reset();
  hero.position.set(x, ground(x, z) + 0.05, z);
  hero.rotation.y = heading = yaw;
}
function pit() {
  popup("Nordring · Wagen wählen");
  let choice = 0;
  const row = document.createElement("div");
  row.className = "bolids";
  panel.append(row);
  colors.forEach((v, i) => {
    const b = option(
      '<svg width="66" height="32" viewBox="0 0 90 40"><path fill="#09121b" d="M4 3H21V37H4ZM62 5H76V35H62Z"/><path fill="#' +
        v.toString(16).padStart(6, "0") +
        '" d="M1 1H7V14L32 8L52 15L80 17V6H87V34H80V23L52 25L32 32L7 26V39H1Z"/><ellipse cx="40" cy="20" rx="8" ry="5" fill="#192432"/></svg><br>' +
        String(i + 1).padStart(2, "0"),
      () => {
        choice = i;
        row
          .querySelectorAll("button")
          .forEach((c) => c.classList.toggle("picked", c === b));
      },
    );
    row.append(b);
    if (!i) b.className = "picked";
  });
  function begin(v: boolean) {
    closePanel();
    reset();
    active = enter(choice, v);
    hero.visible = false;
    heading = 0;
    pitch = 0.28;
  }
  option(clock, () => begin(false)).setAttribute("aria-label","Zeitrennen · 1 Runde");
  option(helmets, () => begin(true)).setAttribute("aria-label","Gegen 3 Fahrer · 3 Runden");
  option("Zurück", closePanel);
}
function eat() {
  popup("Imbiss · Was möchtest du?");
  for (const food of [
    "🌭 Hotdog",
    "🍔 Hamburger",
    "🍟 Pommes",
    "🍗 Nuggets",
    "🥪 Sandwich",
    "🥗 Salat",
  ])
    option(food, () => {
      hunger = 0;
      closePanel();
    });
  option("Zurück", closePanel);
}
function locationAction() {
  if (race.phase) {
    travel(443, -429, pi / 2);
    return;
  }
  if(place==="🧚 Feenbaum"){
    popup("Wer fliegt mit dir?");
    fairyMenu(panel,closePanel);
    option("Zurück",closePanel);return;
  }
  if(place==="Hund auswählen"){
    popup("Hund für den Reitstall");
    chooseDog(renderer,panel,closePanel);
    panel.scrollTop=0;
    return;
  }
  if (place === "Spielhalle") {
    popup("Neon Arcade");
    ["Bowling", "Basketball", "Turbo Sprint"].forEach((label, i) =>
      option(label, () => play(panel, i, closePanel)),
    );
    option("Zurück", closePanel);
  }
  if (place === "Leitstelle") {
    popup("Einsatzleitstelle");
    for (const car of [engine, patrol])
      option(
        car === engine ? "Feuerwehr · Brand löschen" : "Polizei · Unfallhilfe",
        () => {
          reset();
          active = car;
          hero.visible = false;
          heading = car.yaw;
          pitch = 0.28;
          dispatch(car);
        },
      );
    option("Zurück", closePanel);
  }
  if (place === "Imbiss") eat();
  if (place === "Boxencomputer") pit();
  if (place === "Mode & Haare") {
    editing = true;
    ui("avatar").classList.remove("picker");

    keys.clear();
    clearPad();
    start.hidden = false;
    observer.observe(portrait);
    previewDirty = true;
    ui("submit").textContent = "Übernehmen & zurück";
  }
}
import { atlas } from "./atlas";
import * as park from "./frontier";
import * as trip from "./outings";
import * as fish from "./angling";
const near=(x:number,z:number,r:number)=>{const p=(active?.root||mount?.root||hero).position;return Math.hypot(p.x-x,p.z-z)<r};
function eastMap(){
 popup("Ostpark · Abfahrt beim Nordring");
 option("Stadt",()=>showMap(true));option("Bergsee",()=>showMap(false));option("Schnellreise",destinations);option("Zurück",closePanel);
 const p=(active?.root||mount?.root||hero).position;
 panel.insertAdjacentHTML("beforeend",'<svg class="atlas" viewBox="260 -135 1040 1055"><rect x="260" y="-135" width="1040" height="1055" fill="#204039"/><path d="M260 496H381V706H285M381 620H1200M441 -70H1200V845H540V-70M540 170H1200M540 395H1200M860 -70V845" fill="none" stroke="#77cddd" stroke-width="12"/><g fill="white" font-size="26" text-anchor="middle" stroke="#132432" stroke-width="6" paint-order="stroke">'+
 park.stops.map(([s,x,z],i)=>'<path stroke="#77cddd" stroke-width="10" d="M'+park.access[i][0]+' '+park.access[i][1]+'V'+park.access[i][2]+'"/><circle cx="'+x+'" cy="'+z+'" r="10" fill="orange"/><text x="'+x+'" y="'+(z-(i===5?56:18))+'">'+s+'</text>').join("")+
 '<text x="390" y="-90">← Stadt</text><text x="390" y="750">Fähre · U-Boot</text></g><circle cx="'+p.x+'" cy="'+p.z+'" r="14" fill="#ff4281" stroke="white" stroke-width="5"/></svg>');
 panel.scrollTop=0;
}
function fishingMenu(store:boolean,scroll=0){
 const b=fish.bag;
 popup(store?"See-Shop":"Angelbox");
 const top=document.createElement("div"),grid=document.createElement("div");
 top.className="tackleTop";grid.className="tackleGrid";
 panel.append(top,grid);
 top.append(option("↩ Zurück",closePanel));
 if(store){
  const rod=option(fish.icon("Angel")+(b.rod?"✓ Angel":"＋ Angel mitnehmen"),()=>{
   b.rod=true;fish.save();fishingMenu(true,panel.scrollTop)
  });
  rod.disabled=b.rod;top.append(rod);
  if(b.rod&&b.owned.length)top.append(option("🚤 Zum Boot",()=>{travel(140,558);hero.position.y=.4;change()}));
  else top.insertAdjacentHTML("beforeend",b.rod?"<span>👇 Köder wählen</span>":"<span>🎣 Angel holen</span>");
 }else if(b.rod&&b.owned.length){
  top.append(option("🎣 Auswerfen "+fish.icon(fish.bait[b.choice][0]),()=>{closePanel();first=false;speed=0;fish.cast()}));
 }else top.append(option("🎣 Zum See-Shop",()=>{travel(146,537,pi);fishingMenu(true)}));
 fish.bait.forEach(([name,types],i)=>{
  const has=b.owned.includes(i),selected=has&&i===b.choice;
  if(!store&&!has)return;
  const btn=option('<span class="tacklePic">'+fish.icon(name)+'<b>'+(selected?"✓":has?"🎒":"＋")+'</b></span>'+name+'<small>🐟 '+types.split(",").join(", ")+'</small>',()=>{
   if(!has)b.owned.push(i);
   b.choice=i;fish.save();fishingMenu(store,panel.scrollTop)
  });
  btn.setAttribute("aria-pressed",String(selected));grid.append(btn);
 });
 panel.insertAdjacentHTML("beforeend","<p>"+(store?"🎁 Alles gratis · ＋ Mitnehmen · 🎒 Im Rucksack · ✓ Ausgewählt":"🎣 Sinkt die Pose, tippe auf deine Figur!")+"</p>");
 if(b.fish.length){
  const book=document.createElement("section");
  book.className="catchBook";
  book.textContent="📖 Fangbuch · "+b.fish.length;
  const counts=new Map<string,number>();
  for(const name of b.fish)counts.set(name,(counts.get(name)??0)+1);
  counts.forEach((count,name)=>{
   const entry=document.createElement("span");
   entry.textContent="🐟 "+name+" × "+count;
   book.append(entry);
  });
  panel.append(book);
 }
 panel.scrollTop=scroll;
}
function sprayShop(car:Car){
 popup("Farbwerk · Lack & Aufkleber");
 const root=car.root;
 for(const color of [...park.colors,0xf6f7ff,0x15151a]){
  option('<span style="display:block;border-radius:20px;width:32px;height:32px;background:#'+color.toString(16).padStart(6,"0")+'"></span>',()=>{
   root.traverse(m=>{if(m instanceof T.Mesh&&m.material instanceof T.MeshStandardMaterial){
    const material=m.material;
    if(material.uuid===root.userData.paintId||material.userData.basePaint===root.userData.paintId||material.color.getHex()===car.color){
     if(!material.userData.paintable){m.material=material.clone();m.material.userData.paintable=true}
     m.material.color.setHex(color);
    }else if(material.userData.paintable)material.color.setHex(color);
   }});
   closePanel()
  });
 }
 panel.append(document.createElement("hr"));
 for(const decal of ["⚡","★","♥","☠","🔥","Entfernen"])option(decal,()=>{
  root.getObjectByName("decal")?.removeFromParent();
  if(decal!=="Entfernen"){
   const g=park.group(0,0,root);g.name="decal";
   const c=document.createElement("canvas");c.width=c.height=128;
   const pen=c.getContext("2d")!;pen.textAlign="center";pen.fillStyle="gold";pen.font="bold 100px sans-serif";pen.fillText(decal,64,102);
   const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
   for(const s of [-1,1]){
    const m=new T.Mesh(new T.PlaneGeometry(.61,.61),new T.MeshBasicMaterial({map:tex,transparent:true}));
    m.position.set(s*1.103,car.truck?1.64:.69,0);m.rotation.y=s*pi/2;g.add(m);
   }
  }
  closePanel();
 });
 option("Zurück",closePanel)
}
const tent=park.group();tent.visible=false;
part(tent,0,.65,0,1.52,1.36,2.25,0xc68746);part(tent,0,1.41,0,1.72,.13,2.46,0x253147);
for(const s of [-1,1])part(tent,s*.77,.65,0,.05,.79,1.32,0x264557);
for(const s of [-1,1])part(tent,1.37,-1,s*.38,.065,2.86,.066,0xc3cccc).rotation.z=.39;
for(let i=0;i<8;i++)part(tent,.88+i*.13,.19-i*.32,0,.076,.065,.83,0xdddddd);
let specialText="",specialAction=()=>{},parkTime=0;
const biteCue=document.createElement("div");
biteCue.id="biteCue";biteCue.hidden=true;
biteCue.innerHTML='<svg viewBox="0 0 64 64" width="54" height="54" aria-hidden="true"><path fill="#ffcc37" stroke="#092844" stroke-width="3" d="M5 8Q5 3 12 3H52Q59 3 59 10V39Q59 45 52 45H42L32 60 22 45H12Q5 45 5 38Z"/><path fill="#123d59" d="M13 16L22 22Q34 7 50 25Q35 42 22 28L13 34Z"/><circle cx="40" cy="23" r="3" fill="white"/></svg>';
document.body.append(biteCue);
const cuePoint=new T.Vector3();
const extra=ui("extra");
// Touch events can arrive before the first frame after a teleport or a ride.
extra.onclick=()=>{
 const displayed=specialText;
 activity();
 if(displayed && displayed===specialText)specialAction();
};
function atFerry(p:T.Vector3){
 const shoreSide=p.x<140?-1:1;
 const ramp=(p.x-park.docks[shoreSide===1?1:0])*shoreSide;
 return Math.abs(p.z-706)<4.5 && ramp>=-7 && ramp<=30 && p.y<2;
}
function enterTrackTruck(x:number,z:number){
 const truck=extras.find(c=>c.root.userData.trackStart && c.home.x===x && c.home.z===z);
 if(!truck)return;
 reset();
 active=truck;hero.visible=false;heading=truck.yaw;
 first=false;ui("view").textContent="Ich-Sicht";pitch=.3;
}
function startOuting(id:string){
 closePanel();speed=0;clearPad();first=false;ui("view").textContent="Ich-Sicht";sendDogHome();trip.beginRide(id,active)
}
function outingMenu(title:string,list:string[]){
 popup(title);for(const n of list)option((n==="Riesenrad"?"🎡 ":n==="Achterbahn"?"🎢 ":"🌊 ")+n,()=>startOuting(n));option("Zurück",closePanel)
}
const tentBlock=[1004,750,3.2,3.1,0],hallBlock=[980,50,12.1,6.6,0];
annexBlocks.push(tentBlock,hallBlock);
let pitched=false,roasting=-1;
function campMenu(){
 popup("⛺ Waldcamp");
 option(pitched?"⛺ Abbauen":"⛺ Zelt aufbauen",()=>{
  travel(1005.5,757,pi);pitched=!pitched;
  park.pitchTent.visible=pitched;tentBlock[4]=pitched?3.4:0;
  if(pitched)park.pitchTent.scale.y=.035;
 });
 option(park.flames.visible?"🪣 Feuer löschen":"🔥 Lagerfeuer anzünden",()=>{
  travel(1013.47,757.55,pi);
  park.flames.visible=!park.flames.visible;
  roasting=-1;park.stick.visible=false;
 });
 option("🌭 Wurst grillen",()=>{
  travel(1013.47,757.55,pi);pitch=.35;
  park.flames.visible=park.stick.visible=true;roasting=0;
 });
 option("🚐 Zum Wohnmobil",()=>{
  const van=extras.find(c=>c.root.userData.kind==="rv")!;
  const v=van.root.position;
  travel(v.x+2.7,v.z,-pi/2);
 });
 option("↩ Zurück",closePanel);
}
function grill(){
 if(roasting>=3){
  hunger=0;trip.notify("🌭 Guten Appetit!");
  park.stick.visible=false;roasting=-1;
 }else if(roasting>=0)park.stick.rotation.z+=pi;
}
const tasks=["🚧 Erde ausheben","🪨 Schotter verteilen","🚚 Material abkippen","🏗 Dach aufsetzen"];
const machines=[park.tools[0],park.tools[1],park.tools[3],park.tools[2]];
let stage=0,work=0,viewWork=0;
function boardMachine(i:number){
 const car=machines[i].car;
 reset();active=car;hero.visible=false;heading=car.yaw;first=false;ui("view").textContent="Ich-Sicht";
 pitch=.3;
}
function moveTool(m:typeof machines[number]){
 const k=m.car.root.userData.kind;
 if(k==="crane")m.arm.rotation.y+=pi/4;
 else m.arm.rotation.x=m.arm.rotation.x===0?(k==="dump"?-.85:.55):0;
}
function jobMenu(){
 popup("🚧 Bauhof · "+stage+"/4");
 for(const [i,m] of machines.entries())option((i<stage?"✅ ":i===stage?"▶ ":"")+tasks[i]+"<br><small>"+m.car.name+"</small>",()=>boardMachine(i));
 const m=machines.find(o=>o.car===active);
 if(m)option("🕹 Werkzeug bewegen",()=>{closePanel();moveTool(m)});
 if(stage===4)option("🔄 Neu bauen",()=>{
  closePanel();stage=0;hallBlock[4]=0;park.stages.forEach(g=>g.visible=false);
 });
 option("↩ Zurück",closePanel);
}
function runTask(){
 if(work||stage>=4||active!==machines[stage].car)return;
 const x=972+stage*5.25;
 if([...cars,...extras,...parked,...mounts].some(o=>o!==active&&Math.hypot(o.root.position.x-x,o.root.position.z-62)<o.radius+2.3)){
  trip.notify("🚧 Stellplatz freimachen");return;
 }
 closePanel();speed=vy=heading=look=active.yaw=0;
 first=false;active.root.position.set(x,.04,62);active.root.rotation.set(0,0,0);
 machines[stage].arm.rotation.set(0,0,0);
 work=.001;viewWork=5;
}
function workFrame(dt:number){
 const m=machines[stage];
 work+=dt;
 const u=Math.min(1,work/3.6),lift=Math.sin(u*pi);
 if(stage===3)m.arm.rotation.y=lift*.74;
 else m.arm.rotation.x=stage===2?-lift*.97:Math.sin(u*2*pi)*(stage===0?.19:.25);
 const g=park.stages[stage];
 g.visible=true;g.scale.y=Math.max(.01,T.MathUtils.smoothstep(u,.24,.93));
 if(stage===3){g.scale.y=1;g.position.y=8*(1-T.MathUtils.smoothstep(u,0,.96))}
 if(u===1){
  m.arm.rotation.set(0,0,0);stage++;work=0;
  hallBlock[4]=[0,.21,.53,6.85,7.9][stage];
  trip.notify(stage===4?"🏆 Halle fertig!":"✅ "+stage+"/4 · Weiter mit "+machines[stage].car.name);
 }
}
function holidayFrame(dt:number,t:number){
 if(pitched&&park.pitchTent.scale.y<1)park.pitchTent.scale.y=Math.min(1,park.pitchTent.scale.y+dt*.88);
 if(park.flames.visible)park.flames.children.forEach((f,i)=>{
  f.scale.y=1.09+.38*Math.sin(10*t+i*3)+.29*Math.sin(7*t+i);f.rotation.z=Math.sin(i+t*4)*.26;
 });
 if(roasting>=0){
  if(!near(1012,754,8)){roasting=-1;park.stick.visible=false}
  else{
   roasting=Math.min(3,roasting+dt);
   park.stick.position.y=1.39+.05*Math.sin(t*5);
   park.stick.rotation.y=.35+.17*Math.sin(t*2);
   park.snack.material.color.setHex(roasting>=3?0xab4121:0xef9566);
  }
 }
 if(viewWork>0)viewWork=Math.max(0,viewWork-dt);
}

let valley:ReturnType<typeof buildValley>|undefined;
let prehistoric=false;
function clearTimeInput(){
  keys.clear();clearPad();drag=-1;speed=0;
}
const gateHitBox=new T.Box3(
 new T.Vector3(timeSite.x-8,0,timeSite.z-1),new T.Vector3(timeSite.x+8,12,timeSite.z+1));
function byTimeGate(){
 const p=(active?.root||hero).position;
 return Math.abs(p.x-timeSite.x)<11&&near(timeSite.x,timeSite.z,20);
}
function jumpTime(){
 if(prehistoric||!byTimeGate()||mount||boating||trip.outing||race.phase)return;
 clearTimeInput();
 valley??=buildValley();
 valley.enter(active?.truck?active:fleet[0]);
 prehistoric=true;document.body.classList.add("prehistoric");
}
function returnNow(){
 prehistoric=false;clearTimeInput();document.body.classList.remove("prehistoric");
}
ui("present").onclick=returnNow;
ui("hike").onclick=()=>valley?.toggle();
ui("swapRex").onclick=()=>valley?.swap();
ui("valleyHome").onclick=()=>valley?.home();
function valleyFrame(dt:number){
 if(!valley)return;
 const drive=clamp(dy+key("KeyW")-key("KeyS"),-1,1);
 const steer=clamp(dx+key("KeyD")-key("KeyA"),-1,1);
 while(dt>0){
   const delta=Math.min(dt,1/60);
   valley.step(delta,drive,steer,!!key("Space"));dt-=delta;
 }
 const species=valley.nearby();
 ui("zone").textContent=valley.swimming?"🌊 REX schwimmt":valley.summit?"🌋 Kraterrand":species?"🦕 "+species:"🌋 Urzeit";
 ui("hike").textContent=!valley.walking?"👣 Aussteigen":valley.far?"📍 Zum Truck · "+valley.meters+" m":"🛻 Einsteigen";
 ui("hike").hidden=valley.swimming;ui("swapRex").hidden=valley.walking||valley.swimming;
 ui("swapRex").textContent=valley.rex?"🛻 Monstertruck":"🦖 Dino-Truck";
 ui("valleySpeed").textContent=valley.walking?"👣 Zu Fuß":valley.name+" · "+Math.round(Math.abs(valley.speed)*3.6)+" km/h";
 motor(valley.walking?undefined:"v8",valley.speed,false,false);
 valley.render(renderer);
}

function activity(){
 specialText="";
 const show=(label:string,fn:()=>void)=>{specialText=label;specialAction=fn};
 const vehicle=active,foot=!vehicle&&!mount&&!boating;
 const slow=Math.abs(speed)<1.5;
 const east=park.docks[1];
 if(trip.outing)show(trip.outing==="Tauchen"?"⚓ Zum Hafen":"■ "+trip.outing+" beenden",()=>{trip.endRide();heading=trip.rideYaw;speed=0});
 else if(boating){
  if(fish.tackle.visible)show(fish.result?"🐟 "+fish.result+"! · Weiter ›":fish.bites()?"👆 Figur antippen!":"🎣 Einholen",()=>{
   if(fish.bites())fish.hook();else fish.tackle.visible=false;
  });
  else if(slow)show("🎣 Angeln",()=>fishingMenu(false));
 }else if(!race.phase&&!lift&&!wall&&!flying&&!landed&&!upstairs){
  if((vehicle||foot)&&slow&&Math.abs((vehicle?.root||hero).position.x+51)<11.6&&(vehicle?.root||hero).position.z>=-15&&(vehicle?.root||hero).position.z<=10)
    show(vehicle?.root.userData.bike?"🏍️ Service & Bikes":"🏍️ Bike wählen",()=>{
      clearTimeInput();
      const choose=()=>{closePanel();rider(active,false);menu.show(4)};
      if(!vehicle?.root.userData.bike){choose();return}
      popup("🏍️ Iron Wolves · "+vehicle.name);
      option("🧽 Waschen",()=>bikeService(true));
      option("🔧 Reparieren",()=>bikeService(false));
      option("🏍️ Bike wechseln",choose);
      option("Zurück",closePanel);
    });
  else if((vehicle||foot)&&byTimeGate())show("🦖 Zeitreise",jumpTime);
  else if(foot&&near(146,531,7))show("🎣 See-Shop",()=>fishingMenu(true));
  else if(foot&&near(east+14,716,10)&&hero.position.z>711)show("🤿 U-Boot",()=>startOuting("Tauchen"));
  else if((vehicle||foot)&&slow&&atFerry((vehicle?.root||hero).position))show("⛴ Fähre",()=>startOuting("Fähre"));
  else if(foot&&near(677,126,24))show("🛻 Arena-Truck",()=>enterTrackTruck(667,133));
  else if(foot&&near(796,549,18))show("🌈 Wolken-Truck",()=>enterTrackTruck(789,546));
  else if(foot&&near(626,334,16))show("🎢 Einsteigen",()=>startOuting("Achterbahn"));
  else if(foot&&near(761,336,12))show("🌊 Wildwasser",()=>startOuting("Wildwasser"));
  else if(foot&&near(709,253,26))show("🎡 Riesenrad",()=>startOuting("Riesenrad"));
  else if(vehicle&&slow&&(near(645,75,60)||near(677,126,22)))show("Arena · Farbwerk",()=>{popup("Monsterarena");if(vehicle.truck)option("🔥 Looping & Sprung",()=>startOuting("Arena"));option("🎨 Lackieren",()=>sprayShop(vehicle));option("Zurück",closePanel)});
  else if(vehicle&&slow&&near(796,548,30))show("🌈 Wolkenstraße",()=>startOuting("Wolkenstraße"));
  else if(foot&&near(1015,567,61))show("🚡 Skilift · ⛷ Abfahrt",()=>{
   popup("⛷ Sonnenhang · 7 Tore");
   option("🚡 Mit dem Lift hoch",()=>startOuting("Skilift"));
   option("⛷ Direkt zur Abfahrt",()=>startOuting("Skiabfahrt"));
   option("🛷 Zum Schneemobil",()=>{const v=extras.find(o=>o.root.userData.kind==="snow")!.root.position;travel(v.x+2,v.z,-pi/2)});
   option("↩ Zurück",closePanel);
  });
  else if(foot&&near(1030,450,16))show("⛷ Abfahrt",()=>startOuting("Skiabfahrt"));
  else if(foot&&near(1008,744,109)){
   if(roasting>=0&&near(1012,754,8))show(roasting>=3?"🌭 Essen":"🔥 "+Math.ceil(3-roasting)+" · Wenden",grill);
   else show("⛺ Camping",campMenu);
  }
  else if(foot&&near(978,61,103))show("🚧 Bauhof · "+stage+"/4",jobMenu);
  else if(foot&&near(696,310,103))show("🎡 Freizeitpark",()=>outingMenu("Freizeitpark · Autoscooter direkt einsteigen",["Riesenrad","Achterbahn","Wildwasser"]));
  else if(foot&&near(1000,308,90))show("✈ Rundflug",()=>startOuting("Flug"));
  else if(foot&&(near(674,480,53)||near(674,548,39)))show("🧚 Feenwelt",()=>{
    popup("🧚 Feenwelt");
    option("✨ Feen auswählen",()=>{popup("Wer fliegt mit dir?");fairyMenu(panel,closePanel);option("↩ Zurück",closePanel)});
    option("🍄 Zum Feendorf",()=>travel(674,496,pi));
    option("💧 Zum Wasserfall",()=>travel(674,551,pi));
    option("🐉 Drachen reiten",()=>{
    popup("Drachen reiten");
    for(const d of trip.dragons)option(d.name,()=>{
     closePanel();sendDogHome();mount=d;hero.visible=true;d.root.add(hero);hero.position.set(0,.94,0);hero.rotation.y=0;riderPose(true);heading=d.yaw;speed=look=0;
    });
    option("Zurück",closePanel);
  });
    option("↩ Zurück",closePanel);
  });
  else if(foot&&near(637,750,58))show("🐾 Hunde & Fohlen",()=>{
    popup("Pfotenpark");
    for(const [i,s] of ["🥎 Apportieren","🐕 Rolle","🦴 Welpen füttern","🐴 Fohlen pflegen"].entries())option(s,()=>{
      closePanel();if(i<2){hero.position.set(642,.1,751);heading=pi;park.play(parkTime,i===1)}else{
        const pet=i===2?park.pet:park.pony;
        pet.position.copy(hero.position);pet.position.z-=2.3;heading=pi;pet.rotation.y=0;pet.position.y=.05;
        const snack=part(scene,pet.position.x,.48,pet.position.z+.71,.36,.33,.32,i===2?0xa05e36:0xeb3631,park.orb);
        trip.notify("♥ "+(i===2?"Welpe gefüttert":"Fohlen gepflegt"));setTimeout(()=>snack.removeFromParent(),2400);
      }
    });
    option("Zurück",closePanel);
  });
  else if(vehicle&&vehicle.root.userData.bigster&&slow&&near(1000,750,113))show(tent.visible?"Zelt schließen":"⛺ Dachzelt öffnen",()=>{
    vehicle.root.add(tent);tent.position.set(0,2.3,-.79);tent.visible=!tent.visible;
  });
  else if(vehicle&&park.tools.some(o=>o.car===vehicle)){
   const m=machines.find(o=>o.car===vehicle)!;
   if(work)show("🚧 "+Math.floor(work/3.6*100)+" %",()=>{});
   else if(slow&&near(979,66,100))show(stage===4?"🏆 Bauhof":m===machines[stage]?tasks[stage]:"🚧 "+machines[stage].car.name,()=>{
    if(m===machines[stage])runTask();else jobMenu();
   });
   else show("🕹 "+vehicle.name,()=>moveTool(m));
  }else if(vehicle&&trip.duties.has(vehicle)){
   const msg=trip.dutyText(vehicle);
   show(msg||trip.duties.get(vehicle)!,()=>{if(msg)trip.clearDuty();else{clearCall();trip.startDuty(vehicle)}})
  }
 }
 extra.hidden=!specialText;
 if(extra.textContent!==specialText)extra.textContent=specialText;
}
function adventureView(p:T.Vector3){
 if(trip.outing){
  if(trip.outing==="Tauchen")sea.view(park.sub,camera,trip.rideYaw,performance.now()/1000,first);else trip.rideCamera(camera);
  ui("action").hidden=ui("interact").hidden=ui("visit").hidden=true;
  ui("flight").hidden=trip.outing!=="Tauchen";
  if(trip.outing==="Tauchen"){ui("rise").textContent="↑ Hoch";ui("lower").textContent="↓ Tief";ui("speed").textContent=sea.sonar(p,trip.rideYaw)}
  ui("zone").textContent=trip.outing;
  if(trip.outing==="Skiabfahrt")ui("speed").textContent="🚩 "+trip.hits+"/7 · ↔ Lenken · ↓ Bremsen";
  if(trip.outing==="Skilift")ui("speed").textContent="🚡 "+Math.round(p.y)+" m";
  ui("status").textContent=trip.outing==="Tauchen"?"Tiefe "+Math.round(-80-p.y)+" m":Math.floor(trip.progress*100)+" %";
 }else if(active===fleet[28]){
  ui("flight").hidden=false;
  if(!flying&&!lift)ui("status").textContent=(!landed&&!roof&&(underRoof(p.x,p.z,1)||upstairs||inRamp(p.x,p.z)))?"🌈 Ins Freie fahren":"🌈 ↑ Fliegen halten";
  if(flying){ui("action").hidden=true;ui("status").textContent="🌈 "+Math.round(p.y)+" m"}
 }else if(boating&&fish.tackle.visible){
  const pos=(x:number,y:number,z:number)=>boat.localToWorld(new T.Vector3(x,y,z));
  const u=fish.reveal;
  camera.position.copy(pos(1+.65*u,4.6-2.4*u,-6.8+3.9*u));
  camera.lookAt(pos(1.9-.25*u,1+1.03*u,1-u));ui("action").hidden=true;
 }else if(p.x>480){
  const loc=park.stops.find(([,x,z])=>near(x,z,96));
  ui("zone").textContent=near(674,480,51)?"🧚 Feendorf":loc?loc[0]:"Ostpark";
  if(!active&&!mount&&near(677,126,24))ui("status").textContent="🏁 Zum Start";
  if(active?.truck&&near(677,117,25))ui("status").textContent="Durch das Starttor fahren";
  if(active&&near(684,350,48))ui("status").textContent="Für Fahrgeschäfte aussteigen";
 }
 if(!trip.outing&&!mount&&!boating&&atFerry(p))ui("zone").textContent="Autofähre";
 if(!trip.outing&&!mount&&!boating&&near(park.docks[1]+14,716,10)&&p.z>711)ui("zone").textContent="Tauchbasis";
 if(viewWork>0&&active&&machines.some(o=>o.car===active)){
  camera.position.set(996,10,75);camera.lookAt(980,3.3,54);
  if(work)ui("action").hidden=true;
 }
 if(Math.abs(p.x+51)<12&&p.z>=-16&&p.z<=11)ui("zone").textContent="Iron Wolves";
 activity();trip.notices();
}
function truckFlight(dt:number,car:Car,drive:number,steer:number){
 const p=car.root.position,up=key("Space")-key("KeyF");
 if(!flying){
   if(up<=0||(!landed&&!roof&&(underRoof(p.x,p.z,1)||upstairs||inRamp(p.x,p.z))))return false;
   flying=true;landed=undefined;upstairs=roof=workshop=false;grip();vy=0;
 }
 heading=car.yaw-=steer*dt*1.75;
 speed=T.MathUtils.damp(speed,drive*27,5,dt);
 const x=p.x+Math.sin(heading)*speed*dt,z=p.z+Math.cos(heading)*speed*dt;
 if(!blocked(x,z,car.radius,p.y,true)&&spiral.clearance(x,z,p.y,3.8)) {p.x=x;p.z=z}
 else speed=0;
 const deck=deckAt(p.x,p.z),platform=deck&&p.y>=deck.y-.01?deck:undefined;
 const floor=platform?.y??ground(p.x,p.z);
 const y=clamp(p.y+up*dt*12,floor,100);
 if(y>=p.y||(!blocked(p.x,p.z,car.radius,y,true)&&spiral.clearance(p.x,p.z,y,3.8)))p.y=y;
 if(up<0&&p.y<=floor+.01&&(!platform||fitsDeck(platform,p.x,p.z,2.6))&&
   [...cars,...extras,...parked,...mounts].every(v=>v===car||v.root.position.distanceTo(p)>v.radius+car.radius)){
  flying=false;landed=platform;speed=0;p.y=floor;
 }
 car.root.rotation.set(flying?-up*.11:0,heading,flying?steer*.22:0,"YXZ");trail(dt,flying?p:undefined,heading);return true;
}

function showMap(north: boolean) {
  popup(north ? "Stadt & Nordring" : "Offroad & Bergsee");
  option("Weiter", closePanel);
  option("Ostpark",eastMap);
  option(north ? "Süden" : "Norden", () => showMap(!north));
  option("Schnellreise", destinations);
  const p = (current()?.root || hero).position;
  panel.insertAdjacentHTML(
    "beforeend",
    atlas(p, north) +
      '<div class="guide">' +
      (north
        ? "Von der Garage geradeaus in die Stadt. An der 7. Kreuzung links zur Militärbasis. Zur Boxengasse an der 2. Kreuzung rechts und am Ende links."
        : "Die orange Strecke beginnt hinter der Garage.") +
      "</div>",
  );
  panel.scrollTop = 0;
}
ui("places").onclick = () =>
  showMap((current()?.root || hero).position.z <= 15);
function destinations() {
  popup("Schnellreise");
  for (const [name, x, z, a] of [
    ["🏍️ Motorradwerkstatt",-51,9,pi],
    ["🦖 Zeitmaschine",timeSite.x-2.65,timeSite.z+17,pi],
    ...park.stops.map(([name,x,z])=>[name,x,z,pi] as const),
    ["🍄 Feenwelt · Feendorf",674,496,pi],
    ["🤿 U-Boot",park.docks[1]+14,716,-pi/2],["⛴ Autofähre",park.docks[1]+22,706,-pi/2],
    ["🏁 Boxengasse", 442, -429, pi / 2],
    ["Militärbasis · Haupttor", -255, -270, -pi/2],
    ["Eurofighter · Startbahn", -445, -329, pi],
    ["🧚 Feenbaum · Reitstall",treeX-5,treeZ,pi/2],
    ["🕹 Spielhalle", 83, -166, pi],
    ["Einsatzleitstelle", -33, -206, pi],
    ["WKST", -25, -317, pi],
    ["Gruselhaus", 23, -41, pi],
    ["✦ Mode & Haare", 125, -158, pi],
    ["⛺ Pfadfinderlager", 13, 329, pi],
    ["🐠 Aquarium", 120, 547, pi],
    ["🎣 See-Shop", 146, 537, pi],
    ["🚑 Krankenhaus", -117.55, -121.4, pi/2],
    ["🚒 Feuerwehr", -68, -196, pi],
    ["🚓 Polizei", 75, -476, pi],
    ["Labor", -25, -396, pi],
    ["Garage · Spirale", -20, 17, pi],
    ["Tribüne ansehen", 0, 72, pi],
    ...snacks.map(([x, z], i) => ["Imbiss " + (i + 1), x, z + 6, pi] as const),
  ] as const)
    option(name, () => {
      travel(x, name.includes("Freizeitpark")?374:z, a);
      if (name === "Tribüne ansehen") pitch = -0.27;
      if(name.includes("Zeitmaschine"))pitch=-.074;
      if(name.includes("Motorradwerkstatt"))pitch=.044;
      if(name.includes("Skigebiet")){pitch=.05;hero.rotation.y=heading=2.75}
      if(name.includes("Freizeitpark")||name.includes("Monsterarena")||name.includes("Baustelle")||name.includes("Feen"))pitch=.06;
      if(name.includes("U-Boot")){heading=hero.rotation.y=-1.87;pitch=.36}
    });
  option("Zur Karte", () => showMap(true));
  option("Zurück", closePanel);
}
ui("interact").onclick = locationAction;
function hud(p: T.Vector3) {
  const stopped = Math.abs(speed) < 0.85 && !flying && !boating && !lift;
  place = "";
  if (stopped && !race.phase && !landed) {
    if (!active && !mount && !boating) {
      if (Math.hypot(p.x-26.7,p.z-4.6)<4.8 && p.y<2) place="Hund auswählen";
      if(Math.hypot(p.x-treeX,p.z-treeZ)<5.5 && p.y<2) place="🧚 Feenbaum";
      if (Math.abs(p.x - 83) < 6.9 && Math.abs(p.z + 170) < 8.7)
        place = "Spielhalle";
      if (Math.abs(p.x + 33) < 6.9 && Math.abs(p.z + 210) < 8.7)
        place = "Leitstelle";
    }
    if (snacks.some(([x, z]) => Math.hypot(p.x - x, p.z - z - 4) < 6))
      place = "Imbiss";
    if (Math.hypot(p.x - 125, p.z + 159) < 7 && !mount) place = "Mode & Haare";
    if (Math.hypot(p.x - 448, p.z + 429) < 9 && !active && !mount)
      place = "Boxencomputer";
  }
  const b = ui("interact");
  b.hidden = (!place && !race.phase) || race.phase === "finish";
  b.textContent = race.phase
    ? race.phase === "finish"
      ? "Zur Boxengasse"
      : "Rennen verlassen"
    : "E · " + place;
  const timer=ui("timer"), countdown=ui("countdown");
  const label=race.phase ? timing() : "";
  const starting=race.phase==="count" || (race.phase==="go" && label==="LOS!");
  countdown.hidden=!starting;
  const signal=starting?label:"";
  if(countdown.textContent!==signal){
    countdown.textContent=signal;
    countdown.classList.toggle("go",race.phase==="go");
  }
  timer.hidden=!race.phase || starting;
  timer.textContent=starting?"":label;
  if (race.phase) {
    ui("action").hidden = true;
    ui("zone").textContent = "Nordring";
  } else if (p.x > 230 && p.z < 0)
    ui("zone").textContent =
      p.x > 436 && p.z < -318
        ? "Boxengasse"
        : p.z > -92 || p.x > 436
          ? "Zufahrt Nordring"
          : "Nordring";
  else if (Math.abs(p.x - 120) < 14.2 && Math.abs(p.z - 529) < 15.2)
    ui("zone").textContent = "Aquarium";
  else if (Math.abs(p.x - 146) < 5 && Math.abs(p.z - 529) < 5)
    ui("zone").textContent = "See-Shop";
  else if (Math.abs(p.x) < 16 && Math.abs(p.z) < 13 && !upstairs)
    ui("zone").textContent = "Ultimative Garage";
  if (afloat()) ui("action").hidden = true;
  const n = Math.floor(hunger * 100);
  ui("food").textContent = "Hunger " + n + " %";
  ui("food").style.background =
    "linear-gradient(90deg,#bd5922 " + n + "%,#132331 " + n + "%)";
  if(p.x < -274 && p.x >= -475 && Math.abs(p.z+270)<105) ui("zone").textContent="Militärbasis";
  if (emergency) ui("status").textContent = "Notlandung · zum Tierarzt";
}
const salon=[
  ["Dutt","M9 19Q20 0 39 19ZM16 8a8 7 0 1 0 16 0a8 7 0 1 0-16 0"],
  ["Pferdeschwanz","M7 20Q8 1 26 6Q42 3 44 43L37 39L34 16Z"],
  ["Lockenkopf","M6 22Q0 6 13 9Q13 0 24 5Q38 0 37 10Q51 10 41 23L24 15Z"],
  ["Irokesenschnitt","M10 19L19 12L19 2H29L29 12L38 19Z"],
  ["Seitenzopf","M10 17Q18 0 36 10L45 23L39 29L46 36L40 46L34 35L37 24L28 14Z"],
  ["Seitenscheitel","M6 25Q6 1 33 5L42 18L32 10Q22 25 6 25"],
  ["Doppeldutt","M6 20Q24 1 42 20ZM2 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0M30 9a8 8 0 1 0 16 0a8 8 0 1 0-16 0"],
  ["Bob","M5 36L7 14Q23 -5 41 14L43 36H35V17H13V36Z"],
  ["Wilder Kamm","M8 20L2 7L13 12L12 3L22 11L24 0L29 10L38 3L36 12L46 8L39 20Z"],
  ["Wellen","M3 43Q14 32 6 23Q3 0 24 5Q49 4 41 25Q35 33 45 44L33 41V16H15V43Z"]
];
const boutique=[
  ["Bikerjacke","M16 11V40M32 11V40M24 13V40"],
  ["Tennistunika","M15 10L24 19L33 10M13 38H35"],
  ["Warnweste","M17 11V30M31 11V30M13 32H35"],
  ["Space-Rüstung","M24 16L32 24L24 32L16 24ZM6 14H16M33 14H42"],
  ["Safari-Jacke","M15 20H21V25H15ZM27 20H33V25H27ZM14 10H34"],
  ["Rallyetrikot","M19 11V40M29 11V40M14 34H34"],
  ["Werkzeuggurt","M17 12V24H31V12M15 24H33V35H15Z"],
  ["Sakko","M16 10L24 25L32 10M24 12V19"],
  ["Glockenkleid","M14 28H34L40 42H8Z"],
  ["Fliegerjacke","M14 17L24 23L34 17M16 9H32"]
];
function visualOptions() {
  for (const id of ["hair", "suit"]) {
    const sel = ui(id) as HTMLSelectElement,
      box = document.createElement("div");
    for(const [name] of id==="hair"?salon:boutique)sel.add(new Option(name));
    box.className = "tiles shopChoice";
    sel.parentElement!.after(box);
    Array.from(sel.options).forEach((o, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.title = o.text;
      b.setAttribute("aria-label",o.text);
      const hair = [
        '<path d="M7 22Q7 3 23 5Q39 5 39 22ZM18 21H47V25H18Z"/>',
        '<path d="M8 46V19Q8 2 24 2Q41 2 41 19V46H34V18L17 13V46Z"/>',
        '<path d="M11 19Q11 2 24 3Q37 3 37 19L24 12Z"/><circle cx="7" cy="24" r="7"/><circle cx="41" cy="24" r="7"/><circle cx="7" cy="36" r="5"/><circle cx="41" cy="36" r="5"/>',
        '<path d="M10 19L7 5L18 9L25 1L30 8L39 4L37 19L21 13Z"/>',
      ];
      const art =
        id === "hair"
          ? '<ellipse fill="#ebb187" cx="24" cy="24" rx="13" ry="16"/><path stroke="#30231a" stroke-width="3" d="M18 23v3M30 23v3"/><g fill="#703b21">' +
            (hair[i]??'<path d="'+salon[i-4][1]+'"/>') +
            "</g>"
          : '<path fill="#42a6df" d="M17 7L4 13V32H11L14 22V42H34V22L37 32H44V13L31 7Q24 14 17 7Z"/>' +
            [
              '<path stroke="white" stroke-width="4" d="M19 11V41M28 11V41"/>',
              '<ellipse cx="24" cy="9" rx="11" ry="8" fill="#16406e"/><path fill="#113258" d="M19 26H29L33 35H15Z"/>',
              '<path fill="#122f57" d="M14 9H19V18H29V9H34V44H25V35H23V44H14Z"/>',
            ].concat(boutique.map(([,path])=>'<path stroke="#ffdf80" stroke-width="3.5" fill="none" d="'+path+'"/>'))[i];
      b.innerHTML = '<svg viewBox="0 0 48 48">' + art + "</svg>";
      b.onclick = () => {
        sel.selectedIndex = i;
        customize();
      };
      box.append(b);
    });
  }
}
visualOptions();


const portal = ui("portal"),
  start = ui("start");
let first = false;
const select = (id: string) => (ui(id) as HTMLSelectElement).selectedIndex;
const color = (id: string) =>
  parseInt((ui(id) as HTMLInputElement).value.slice(1), 16);
function customize() {
  dress(
    !!select("figure"),
    color("tone"),
    select("hair"),
    color("paint"),
    select("suit"),
  );
  previewDirty = true;
}
const portrait = ui("portrait") as HTMLCanvasElement;

const studio = new T.Scene(),
  lens = new T.OrthographicCamera();
const keyLight = new T.DirectionalLight(0xfff0da, 2.2),
  rim = new T.DirectionalLight(0x86dfff, 3);
keyLight.position.set(-3, 5, 4);
rim.position.set(3, 3, -3);
studio.add(keyLight, rim, new T.HemisphereLight(0xffffff, 0xacc5e0, 1.65));
studio.background = new T.Color(0x233d55);
const previewStage = new T.Mesh(
  new T.CylinderGeometry(0.74, 0.78, 0.065, 64),
  new T.MeshStandardMaterial({ color: 0x142436 }),
);
previewStage.position.y = -0.04;
const ring = new T.Mesh(
  new T.TorusGeometry(0.73, 0.012, 8, 64),
  new T.MeshBasicMaterial({ color: 0xff7b36 }),
);
ring.rotation.x = pi / 2;
studio.add(previewStage, ring);
let previewDirty = true,
  angle = -0.36,
  dragStart = 0;
function preview() {
  const w = portrait.clientWidth,
    h = portrait.clientHeight;
  if (!w || !h) return;
  previewDirty = false;
  const ratio = Math.min(devicePixelRatio, 2);
  portrait.width = Math.round(w * ratio);
  portrait.height = Math.round(h * ratio);
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  const height = Math.max(2.56, (1.65 * h) / w),
    width = (height * w) / h;
  Object.assign(lens, {
    left: -width / 2,
    right: width / 2,
    top: height / 2,
    bottom: -height / 2,
  });
  lens.position.set(0, 2.18, 7);
  lens.lookAt(0, 1.04, 0);
  lens.updateProjectionMatrix();
  const pos = hero.position.clone(),
    yaw = hero.rotation.y;
  const owner = hero.parent!;
  const shown = hero.visible;
  hero.visible = true;
  studio.add(hero);
  hero.position.set(0, 0.025, 0);
  hero.rotation.y = angle;
  renderer.render(studio, lens);
  portrait.getContext("2d")!.drawImage(canvas, 0, 0, portrait.width, portrait.height);
  owner.add(hero);
  hero.visible = shown;
  hero.position.copy(pos);
  hero.rotation.y = yaw;
}
portrait.onpointerdown = (e) => {
  portrait.setPointerCapture(e.pointerId);
  dragStart = e.clientX;
};
portrait.onpointermove = (e) => {
  if (portrait.hasPointerCapture(e.pointerId)) {
    angle += (e.clientX - dragStart) * 0.015;
    dragStart = e.clientX;
    previewDirty = true;
  }
};
portrait.onkeydown = (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    angle += e.key === "ArrowLeft" ? -0.4 : 0.4;
    previewDirty = true;
  }
};
const observer = new ResizeObserver(() => (previewDirty = true));
observer.observe(portrait);
ui("avatar").oninput = ui("avatar").onchange = customize;
customize();
ui("avatar").onsubmit = (e) => {
  e.preventDefault();
  customize();
  startSound();
  observer.disconnect();
  if(!editing && !prepared) {
    ui("loading").hidden=false;
    loadingFrame=true;
  }
  editing = false;
  start.hidden = true;
  resize();
  last = performance.now();
};
ui("view").onclick = () => {
  first = !first;
  ui("view").textContent = first ? "Verfolger" : "Ich-Sicht";
};
ui("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    document.body.classList.toggle("compact");
    resize();
  }
};
const doors = [
  { name: "Gruselhaus · Kids", x: 23, z: -42, url: "./kids.html" },
  {
    name: "REVIER",
    x: 88,
    z: 119,
    url: "https://thronluemmel-cmyk.github.io/revier-spiel/",
  },
  { name: "WKST · Kollektion", x: -25, z: -319, url: "./shop.html" },
];
let door: (typeof doors)[number] | undefined;
function visit() {
  if (!door || !portal.hidden) return;
  sendDogHome();
  keys.clear();
  clearPad();
  drag = -1;
  speed = 0;
  const f = document.createElement("iframe");
  f.title = door.name;
  f.sandbox.add("allow-scripts", "allow-same-origin", "allow-pointer-lock");
  f.src = door.url;
  portal.hidden = false;
  grip();
  portal.append(f);
  f.focus();
}
ui("visit").onclick = visit;
function back() {
  portal.querySelector("iframe")?.remove();
  portal.hidden = true;
  window.focus();
  keys.clear();
  clearPad();
  last = performance.now();
}
ui("back").onclick = back;
window.addEventListener("message", (e) => {
  if (
    e.source === portal.querySelector("iframe")?.contentWindow &&
    e.data === "mw-return"
  )
    back();
});
// A layer transition is only possible through the foot of the ramp.
const skullTruck=fleet.find(c=>c.name==="KRALLENKÖNIG")!;
let wall:WallRide|undefined;
const roofRoutes=new WeakMap<Car,WallRide>();
let landed:Deck|undefined;
let roof = false, upstairs = false,
  workshop = false,
  washing = false,
  contact = false;
function inRamp(x:number,z:number){
  return spiral.rampLevel(x,z,0)!==undefined;
}
function surface(p:T.Vector3){
  if(landed)return landed.y;
  if(upstairs)return spiral.level(p.x,p.z,p.y) ?? p.y;
  return ground(p.x,p.z);
}
function garageStep(p:T.Vector3,oldZ:number){
  if(!upstairs){
    if(oldZ<9 || p.z>=9 || Math.abs(p.x+20)>spiral.width || p.y>1)return;
    upstairs=true;
  }else if(p.y<.5 && p.z>=9 && Math.abs(p.x+20)<4.2){
    upstairs=workshop=roof=false;
    return;
  }
  const h=surface(p);
  roof=h>=19.79;
  workshop=h>=13.99;
}
function serviceAllowed(p:T.Vector3,x:number,z:number,r:number){
  if(landed)return fitsDeck(landed,x,z,r+.1);
  if(upstairs){
    if(p.y<.5&&Math.abs(x+20)<4.1-r&&z>=9&&p.z<9)return true;
    return spiral.allowed(x,z,p.y,r+.08);
  }
  if(Math.abs(z)<3.3+r&&[52.05,59.95,62.05,69.95].some(a=>Math.abs(a-x)<.65+r))return false;
  if(p.z>=9 && z<=9 && Math.abs(x+20)<=4.02-r)return true;
  return spiral.clearance(x,z,0,r<.6?2.16:mount?3.1:active?.truck?3.55:2.05);
}
const parked = new Set<Car>();
let prize:Car|undefined;
function unlockKobold(chest:T.Vector3,announce=true){
  if(prize)return;
  const viewer=(current()?.root||hero).position;
  const spot=parkingPlace(chest,viewer,[...cars,...extras,...parked,...mounts,{root:hero,radius:.52}]);
  const car=prize=kobold();
  const shadow=fleet[0].root.children.find(m=>m instanceof T.Mesh && m.geometry instanceof T.PlaneGeometry);
  if(shadow)car.root.add(shadow.clone());
  collections[0].splice(1,0,car);
  if(spot){
    car.root.position.copy(spot.pos);
    car.root.rotation.y=car.yaw=spot.yaw;
    parked.add(car);
    scene.add(car.root);
  }
  if(announce){
    const toast=document.createElement("div");
    toast.className="prize";toast.setAttribute("role","status");
    toast.textContent="🍀 Kobold-Pickup freigeschaltet!  ·  Auswahl › Stadt";
    document.body.append(toast);
    setTimeout(()=>toast.remove(),5200);
  }
}
const racks = cars.map((car, i) => {
  const rack = new T.Group();
  scene.add(rack);
  rack.position.set(car.home.x, 4, car.home.z);
  part(rack, 0, -0.16, 0, 4.6, 0.24, 5.4, 0xff6826);
  const display = fleet[[12, 13, 4, 5][i]].root.clone();
  display.position.set(0, 0, 0);
  display.rotation.y = car.yaw;
  rack.add(display);
  for (const s of [-1, 1])
    part(
      scene,
      car.home.x + s * 2.35,
      3.8,
      car.home.z,
      0.16,
      7.6,
      0.25,
      0x354455,
    );
  return rack;
});
let lift: { car: Car; t: number; i: number } | undefined;
function deliver(car: Car) {
  const i = cars.indexOf(car);
  lift = { car, t: 0, i };
  hero.position.set(0, 0.05, 0);
  racks[i].children[1].visible = false;
  car.root.position.y = 4;
}
function animateLift(dt: number) {
  if (!lift) return;
  const { car, i } = lift,
    t = (lift.t += dt),
    rack = racks[i];
  rack.position.y = 4 * clamp(1 - t / 2, 0, 1);
  car.root.position.y = rack.position.y;
  car.root.position.z =
    car.home.z + (car.truck ? 1 : -1) * clamp((t - 2) * 4, 0, 5);
  if (t > 3.25) {
    hero.position.copy(car.root.position);
    hero.position.x -= Math.sign(car.home.x) * 3.1;
    lift = undefined;
    rack.position.y = 4;
    rack.children[1].visible = true;
  }
}
import { patina, particles } from "./weathering";
import { manual, type Condition } from "./service";
const states = new Map<T.Object3D, Condition>();
let stationRoot: T.Object3D | undefined,
  station = "",
  result = "";
function leaveStation() {
  stationRoot = undefined;
  station = result = "";
  washing = false;
}
function bikeService(clean:boolean){
  if(!active?.root.userData.bike)return;
  const x=pads[clean?0:1],z=4;
  if([...cars,...extras,...parked,...mounts].some(c=>c!==active&&Math.hypot(c.root.position.x-x,c.root.position.z-z)<c.radius+active!.radius)){
    popup("Platz belegt");option("Zurück",closePanel);return;
  }
  leaveStation();
  active.root.position.set(x,0,z);active.root.rotation.set(0,0,0,"YXZ");
  heading=active.yaw=look=speed=vy=0;pitch=.21;first=false;ui("view").textContent="Ich-Sicht";
  const st=states.get(active.root);
  if(st)service(active.root,st,clean,false,true);
  else closePanel();
}
function service(root: T.Object3D, st: Condition, clean: boolean, field=false, bike=false) {
  const car = !!active,
    truck = !!active?.truck;
  const key = clean ? "dirt" : "damage",
    title = bike ? (clean?"🧽 Bike-Wäsche":"🔧 Bike-Reparatur") : field ? (clean ? "Waschzelt" : "Reparaturplatz") : car
      ? clean
        ? "Waschhalle"
        : "Werkstatt"
      : clean
        ? "Pflegeplatz"
        : "Tierarztpraxis";
  if (stationRoot === root && station === title) return;
  leaveStation();
  stationRoot = root;
  station = title;
  speed = 0;
  const refresh = () => {
    if (!st[key]) {
      washing = car && clean && !bike;
      if(bike)yard.startJob(clean);
      result =
        "✓ " +
        (clean ? (car ? "Sauber" : "Gepflegt") : car ? "Repariert" : "Gesund");
    }
    indicators();
  };
  popup(
    title +
      " · " +
      Math.floor(st[key] * 100) +
      " % " +
      (clean ? "Schmutz" : car ? "Defekt" : "Krankheit"),
  );
  option(autoIcon+" Automatisch", () => {
    st[key] = 0;
    refresh();
    closePanel();
  });
  option(handIcon(clean,car)+" Selber machen", () => {
    if (!st[key]) {
      refresh();
      closePanel();
      return;
    }
    manual(
      panel,
      renderer,
      root,
      hero,
      st,
      clean,
      car,
      truck,
      refresh,
      closePanel,
    );
  });
  option("Weiter", closePanel);
}
function condition(dt: number) {
  const obj = current();
  if (!obj || inJet()) {
    leaveStation();
    return;
  }
  const p = obj.root.position;
  let st = states.get(obj.root);
  if (!st) {
    st = {
      dirt: 0,
      damage: 0,
      coat:
        boating || isHeli()
          ? () => {}
          : patina(obj.root, hero, active?.truck ? 2.45 : active ? 1.32 : 2.1),
    };
    states.set(obj.root, st);
  }
  const dist = race.phase === "pit" ? 0 : Math.abs(speed) * dt;
  const at = (x: number) => Math.abs(p.x - x) < 2.78 && Math.abs(p.z) < 3.25;
  if(active?.root.userData.bike&&Math.abs(p.z-4)<2.06&&p.y<1){
    const i=pads.findIndex(x=>Math.abs(p.x-x)<1.17);
    if(i>=0){
      if(stationRoot===obj.root&&station.includes("Bike-"))return;
      if(Math.abs(speed)<4&&stationRoot!==obj.root){
        bikeService(i===0);return;
      }
    }
  }
  if(active && Math.abs(p.x+350)<2.6 && p.y<1){
    const wash=Math.abs(p.z+254)<3.15;
    if(wash || Math.abs(p.z+230)<3.15){
      service(obj.root,st,wash,true);
      return;
    }
  }
  const clean = active ? upstairs && !workshop && at(-7.5) : !flying && at(56);
  const fix = active
    ? workshop && !roof && at(-8)
    : boating
      ? nearPier() && Math.abs(speed) < 1
      : isHeli()
        ? !flying && Math.hypot(p.x + 29, p.z + 5) < 6
        : !flying && at(66);
  if ((active || (mount && !isHeli())) && (clean || fix)) {
    service(obj.root, st, clean);
    if (mount && st.damage >= 1) speed = clamp(speed, -3, 6);
    return;
  }
  leaveStation();
  if (!flying || !isHeli()) {
    const mud =
      p.z > 15 &&
      (Math.abs(track(p.x, p.z)) < 8 || (Math.abs(p.x) < 9 && p.z < 55));
    st.dirt = clean
      ? 0
      : Math.min(1, st.dirt + dirtGain(dist, !!mount && mount.index > 0 && !isHeli(), flying, mud, p.z > 15));
    st.damage = fix ? 0 : Math.min(1, st.damage + dist / 25000);
  }
  if (mount && !flying && st.damage >= 1) speed = clamp(speed, -3, 6);
}
function indicators() {
  const obj = current();
  const st = obj ? states.get(obj.root) : undefined;
  ui("meters").hidden = !st;
  washEffects(performance.now() / 1000, !!active && washing, station==="Waschzelt");
  if (!st || !obj) {
    ui("status").textContent = "";
    return;
  }
  st.coat(st.dirt);
  const msg = stationRoot === obj.root ? result : "";
  ui("status").textContent =
    msg ||
    (st.damage >= 1
      ? isHeli()
        ? "Zum Heliport"
        : boating
          ? "Zum Steg"
          : active
            ? "Zur Werkstatt"
            : "Zum Tierarzt"
      : "");

  for (const k of ["dirt", "damage"] as const) {
    const value = Math.floor(st[k] * 100);
    const meter = ui(k) as HTMLMeterElement;
    if (meter.value !== value) {
      meter.value = value;
      ui(k + "Value").textContent = value + " %";
    }
  }
  const label=active || boating || isHeli() ? "🔧 Defekt" : "🩺 Krankheit";
  if(ui("faultLabel").textContent!==label)ui("faultLabel").textContent=label;
}

function awaken() {
  if (mount?.index === 1) magic = true;
}
ui("magic").onclick = awaken;
function reset(returnCars = false) {
  rider(active,false);
  if(work){
   machines[stage].arm.rotation.set(0,0,0);
   park.stages[stage].visible=false;work=0;
  }
  viewWork=0;roasting=-1;park.stick.visible=false;
  trip.endRide();trip.clearDuty();fish.tackle.visible=false;tent.visible=false;
  if(flying&&active===fleet[28]){active.root.position.copy(active.home);active.root.rotation.set(0,0,0);active.yaw=0}
  for(const d of trip.dragons){d.root.position.copy(d.home);d.animate(0,0,false)}
  if(wall && active && !wall.onRoof){
    wall.distance=0; wall.pose(active);
  }
  wall=undefined;
  if(returnCars)roofRoutes.delete(skullTruck);
  sendDogHome();
  landed=undefined;
  endSlide(mount?.root);
  leaveStation();
  clearCall();
  endRace();
  emergency = undefined;
  impactLock = false;
  closePanel();
  grip();
  boating = false;
  moor();
  roof = workshop = false;
  washing = false;
  upstairs = false;
  contact = false;
  lift = undefined;
  racks.forEach((r) => {
    r.position.y = 4;
    r.children[1].visible = true;
  });
  magic = false;
  trail(0);
  mount = undefined;
  flying = false;
  scene.add(hero);
  riderPose(false);
  for (const h of mounts) {
    h.root.position.copy(h.home);
    h.root.rotation.y = h.yaw = h===armyHeli ? pi/2 : 0;
    h.animate(0, 0, false);
  }
  resetJet();
  if (returnCars) {
    for (const car of parked) car.root.removeFromParent();
    parked.clear();
  }
  if (returnCars) for (const car of [...cars, ...extras]) {
    car.root.position.copy(car.home);
    car.yaw = car.root.userData.trackStart ? car.root.userData.trackStart : car.root.userData.army ? pi/2 : car.truck || extras.includes(car) ? 0 : pi;
    car.root.rotation.set(0, car.yaw, 0, "YXZ");
  }
  active = undefined;
  hero.visible = true;
  hero.rotation.y = 0;
  hero.position.set(0, 0.05, -1);
  speed = vy = heading = look = 0;
  pitch = 0.21;
}
ui("reset").onclick = () => reset(!race.phase);
ui("lake").onclick = () => {
  reset();
  hero.position.set(140, 0.4, 558);
  heading = hero.rotation.y = 0;
  pitch = 0.3;
};
ui("stable").onclick = () => {
  reset();
  hero.position.set(38, 0.05, 6.7);
  heading = hero.rotation.y = pi;
  pitch = 0.29;
};
function free(x: number, z: number, r: number, onHoof = false) {
  const p = (active?.root || mount?.root || hero).position;
  const y = landed?.y ?? (upstairs ? p.y : onHoof ? ground(x, z) : p.y);
  return (
    serviceAllowed(p, x, z, r) &&
    (race.phase !== "go" || inCircuit(x, z)) &&
    !blocked(x, z, r, upstairs ? 12 : y, !!active?.truck, onHoof, reef(), !!active?.root.userData.bike&&!onHoof&&r===active.radius) &&
    [...cars, ...extras, ...parked, ...mounts].every(
      (c) =>
        c === active ||
        c === mount ||
        Math.hypot(
          x - c.root.position.x,
          z - c.root.position.z,
          y - c.root.position.y,
        ) >
          r + c.radius,
    )
  );
}
function nearby() {
  return [...cars, ...extras, ...parked].find(
    (c) => hero.position.distanceTo(c.root.position) < c.radius + 1.6,
  );
}
let warning = 0;
function animal() {
  return [...mounts,...trip.dragons].find(
    (h) => hero.position.distanceTo(h.root.position) < h.radius + 1.66,
  );
}
function change() {
  if(work)return;
  if(trip.outing||fish.tackle.visible||(active===fleet[28]&&flying))return;
  if(wall && !wall.onRoof)return;
  if(inJet() && jetMode!=="parked"){returnJet();return;}
  if (sliding() || race.phase || afloat()) return;
  if (boating) {
    if (!nearPier() || Math.abs(speed) > 2) {
      warning = performance.now() + 1400;
      return;
    }
    moor();
    boating = false;
    riderPose(false);
    hero.position.set(140, 0.4, 562);
    heading = hero.rotation.y = pi;
    speed = look = warning = 0;
    return;
  }
  if (!active && !mount && onPier() && nearPier()) {
    sendDogHome();
    boating = true;
    heading = boat.rotation.y;
    speed = look = warning = 0;
    riderPose(true);
    hero.position.copy(boat.position);
    hero.position.y += 0.21;
    hero.rotation.y = heading;
    return;
  }
  if (lift) return;
  if (mount) {
    if (flying || Math.abs(speed) > 1) {
      warning = performance.now() + 1500;
      return;
    }
    const p = mount.root.position;
    for (let i = 0; i < 16; i++) {
      const a = heading + pi / 2 + (i * pi) / 8,
        x = p.x + (mount.radius + 0.83) * Math.sin(a),
        z = p.z + (mount.radius + 0.83) * Math.cos(a);
      if (!free(x, z, 0.43) || Math.abs(surface(new T.Vector3(x,p.y,z)) - p.y) > 1) continue;
      mount.animate(0, 0, false);
      scene.add(hero);
      hero.visible = true;
      riderPose(false);
      hero.position.set(x, surface(new T.Vector3(x, p.y, z)) + 0.05, z);
      hero.rotation.y = heading;
      magic = false;
      trail(0);
      mount = undefined;
      look = speed = warning = 0;
      return;
    }
    warning = performance.now() + 1500;
    return;
  }
  if (!active && (mount = animal())) {
    if (landed && mount.index === 1) magic = true;
    sendDogHome();
    if(inJet())launch();
    hero.visible = !isHeli()&&!inJet();
    mount.root.add(hero);
    hero.position.set(0, 0.94, 0);
    hero.rotation.y = 0;
    riderPose(true);
    heading = mount.yaw;
    speed = look = warning = 0;
    pitch = 0.27;
    return;
  }
  if (!active) {
    active = nearby();
    if (!active) return;
    sendDogHome();
    const seat = active.root.position;
    wall=roofRoutes.get(active);
    landed=wall?.deck;
    if(active===fleet[28]){const deck=deckAt(seat.x,seat.z);if(deck&&Math.abs(deck.y-seat.y)<.2)landed=deck}
    upstairs=!landed && seat.y>.001 && Math.abs((spiral.level(seat.x,seat.z,seat.y)??-2)-seat.y)<.2;
    roof=upstairs&&seat.y>=19.79;
    workshop=upstairs&&seat.y>=13.99;
    hero.visible = false;
    heading = active.yaw;
    look = 0;
    speed = vy = 0;
  } else {
    if (
      Math.abs(speed) > 1 ||
      active.root.position.y > surface(active.root.position) + 0.1
    ) {
      warning = performance.now() + 1400;
      return;
    }
    const p = active.root.position;
    for (let i = 0; i < 16; i++) {
      const a = active.yaw + pi / 2 + (i * pi) / 8,
        x = p.x + Math.sin(a) * (active.radius + 0.94),
        z = p.z + Math.cos(a) * (active.radius + 0.94);
      if (
        !free(x, z, 0.41) ||
        Math.abs(surface(new T.Vector3(x, p.y, z)) - p.y) > 1.25
      )
        continue;
      hero.position.set(x, surface(new T.Vector3(x, p.y, z)) + 0.05, z);
      hero.visible = true;
      grip();
      wall=undefined;
      rider(active,false);
      active = undefined;
      heading += look;
      look = 0;
      warning = 0;
      return;
    }
    warning = performance.now() + 1400;
  }
}
const menu = showroom(renderer, (choice) => {
  if(!("index" in choice)&&choice.root.userData.bike){
    const space=[0,3,-3,9,-9].flatMap(dx=>[5,9,1].map(z=>new T.Vector3(-51+dx,0,z))).find(p=>
      !blocked(p.x,p.z,choice.radius)&&[...cars,...extras,...parked,...mounts].every(v=>
        v===choice||v.root.userData.bike||v.root.position.distanceTo(p)>v.radius+choice.radius+.1));
    if(!space){popup("Ausfahrt belegt");option("Zurück",closePanel);return}
    reset();
    for(const b of parked)if(b.root.userData.bike){b.root.removeFromParent();parked.delete(b)}
    parked.add(choice);scene.add(choice.root);choice.root.position.copy(space);
    choice.root.rotation.set(0,0,0,"YXZ");choice.yaw=0;active=choice;
    hero.visible=false;first=false;ui("view").textContent="Ich-Sicht";warning=0;sendDogHome();rider(choice,true);return;
  }
  reset();
  warning = 0;
  if ("index" in choice) {
    const i = choice.index;
    mounts[i].root.removeFromParent();
    mounts[i] = choice;
    scene.add(choice.root);
  } else {
    const i = cars.includes(choice)
      ? cars.indexOf(choice)
      : choice.truck
        ? 0
        : 2;
    roofRoutes.delete(choice);
    const previous=cars[i];
    if(previous!==choice && previous.root.position.distanceTo(previous.home)>5.5)
      parked.add(previous);
    else previous.root.removeFromParent();
    parked.delete(choice);
    cars[i] = choice;
    scene.add(choice.root);
  }
  reset();
  if (!("index" in choice)) {
    choice.root.position.copy(choice.home);
    choice.yaw = choice.truck ? 0 : pi;
    choice.root.rotation.set(0,choice.yaw,0,"YXZ");
    deliver(choice);
    return;
  }
  hero.position.copy(choice.home);
  hero.position.z += choice.radius + 0.96;
  change();
});
function openSelection() {
  if(work||trip.outing||fish.tackle.visible)return;
  if(inJet()&&jetMode!=="parked")return;
  if (race.phase) return;
  if (lift) return;
  keys.clear();
  clearPad();
  drag = -1;
  const car = active || nearby();
  menu.show(
    isHeli()
      ? 3
      : mount ||
          (Math.abs(hero.position.x - 38) < 15 &&
            Math.abs(hero.position.z + 3) < 12 &&
            !active)
        ? 2
        : car
          ? Number(car.truck)
          : hero.position.z > 0
            ? 1
            : 0,
  );
}
ui("browse").onclick = openSelection;
ui("action").onclick = change;
window.onkeydown = (e) => {
  if(prehistoric){
    if(e.code==="Escape")returnNow();
    else if(e.code==="KeyE"&&!e.repeat)valley?.toggle();
    else if(e.code==="KeyM"&&!e.repeat)valley?.swap();
    else if(e.code==="KeyR")valley?.home();
    else keys.add(e.code);
    e.preventDefault();return;
  }
  if(e.code==="KeyE"&&!e.repeat&&panel.hidden&&!menu.open&&specialAction===jumpTime&&!extra.hidden){jumpTime();return}
  if (!start.hidden || !portal.hidden || lift) return;
  if (!panel.hidden) {
    if (e.code === "Escape") closePanel();
    return;
  }
  if(!menu.open&&!e.repeat){
    if(e.code==="KeyE"&&!extra.hidden&&!trip.outing&&!mount&&!nearby()&&!active&&/^(🏍|🚧|⛺|🚡|⛷|🌭|🔥|🧚)/.test(specialText)){specialAction();return;}
    if(e.code==="KeyE"&&!trip.outing&&!extra.hidden&&(active||!nearby())&&/^(🏍|🤿|⛴|🛻|🌈 Wolken-Truck)/.test(specialText)){specialAction();return}
    if(e.code==="Escape"&&trip.outing){trip.endRide();heading=trip.rideYaw;speed=0;return;}
    if(e.code==="KeyE"&&!active&&!mount&&!boating&&!trip.outing&&
       (near(626,334,16)||near(761,336,12)||near(709,253,26))){
      startOuting(near(626,334,16)?"Achterbahn":near(761,336,12)?"Wildwasser":"Riesenrad");return;
    }
  }
  if (!menu.open && e.code === "KeyE" && !e.repeat && (place || race.phase)) {
    locationAction();
    return;
  }
  if (!menu.open && e.code === "KeyC" && !e.repeat) ui("view").click();
  if (!menu.open && e.code === "KeyE" && door && !e.repeat) {
    visit();
    return;
  }
  if (menu.open) {
    if (e.code === "Escape") menu.close();
    return;
  }
  if (e.code === "KeyM") {
    openSelection();
    return;
  }
  if (e.code === "Space") e.preventDefault();
  if (!e.repeat && e.code === "KeyE") change();
  if (e.code === "KeyG") awaken();
  if (e.code === "KeyR") reset(!race.phase);
  keys.add(e.code);
};
window.onkeyup = (e) => keys.delete(e.code);
let tapX = 0,
  tapY = 0;
canvas.onpointerup = (e) => {
  if(prehistoric)return;
  if (drag !== e.pointerId || Math.hypot(e.clientX - tapX, e.clientY - tapY) > 8) return;
  if (!start.hidden || menu.open || !panel.hidden || !portal.hidden || lift) return;
  if(!extra.hidden&&specialAction===jumpTime){
    const hit=new T.Raycaster();
    hit.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera);
    if(hit.ray.intersectsBox(gateHitBox)){jumpTime();return}
  }
  if(fish.tackle.visible){
    const q=hero.position.clone();q.y+=1;q.project(camera);
    if(Math.hypot((q.x+1)*innerWidth/2-e.clientX,(1-q.y)*innerHeight/2-e.clientY)<Math.max(46,innerHeight*.16))fish.hook();
    return;
  }
  if(trip.outing)return;
  if (tapTreasure(camera,e.clientX,e.clientY,unlockKobold) || !door) return;
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  const center = new T.Vector3(door.x, 3, door.z + (door.x === 88 ? 6 : -7));
  if (
    ray.ray.intersectsBox(
      new T.Box3().setFromCenterAndSize(
        center,
        new T.Vector3(door.x < 0 ? 28 : 16, 9, 13),
      ),
    )
  )
    visit();
};
let drag = -1,
  px = 0,
  py = 0,
  padId = -1;
canvas.onpointerdown = (e) => {
  tapX = e.clientX;
  tapY = e.clientY;
  drag = e.pointerId;
  canvas.setPointerCapture(drag);
  px = e.clientX;
  py = e.clientY;
};
canvas.onpointermove = (e) => {
  if (drag !== e.pointerId) return;
  const delta = (e.clientX - px) * 0.006;
  if(prehistoric){valley?.drag(delta,(e.clientY-py)*.004);px=e.clientX;py=e.clientY;return}
  if (active || mount || boating) look -= delta;
  else heading -= delta;
  pitch = clamp(pitch + (e.clientY - py) * 0.004, -0.31, 0.55);
  px = e.clientX;
  py = e.clientY;
};
canvas.onlostpointercapture = () => (drag = -1);
function joystick(e: PointerEvent) {
  if (e.pointerId !== padId) return;
  const b = pad.getBoundingClientRect(),
    x = e.clientX - b.left - b.width / 2,
    y = e.clientY - b.top - b.height / 2,
    n = Math.max(38, Math.hypot(x, y));
  dx = x / n;
  dy = -y / n;
  stick.style.transform = "translate(" + dx * 38 + "px," + -dy * 38 + "px)";
}
pad.onpointerdown = (e) => {
  if(padId!==-1 && padId!==e.pointerId)return;
  padId = e.pointerId;
  pad.setPointerCapture(padId);
  joystick(e);
};
pad.onpointermove = joystick;
function clearPad() {
  padId = -1;
  dx = dy = 0;
  stick.style.transform = "";
}
pad.onlostpointercapture = pad.onpointercancel = pad.onpointerup = e=>{
 if(e.pointerId===padId)clearPad();
};
for (const [id, key] of [
  ["rise", "Space"],
  ["lower", "KeyF"],
]) {
  const el = ui(id);
  const held=new Set<number>();
  el.onpointerdown = (e) => {
    held.add(e.pointerId);
    el.setPointerCapture(e.pointerId);
    keys.add(key);
  };
  el.onlostpointercapture = el.onpointercancel = el.onpointerup = e=>{
    held.delete(e.pointerId);
    if(!held.size)keys.delete(key);
  };
  window.addEventListener("blur",()=>held.clear());
}
window.onblur = () => {
  keys.clear();
  clearPad();
  drag = -1;
};
const key = (k: string) => Number(keys.has(k));
// A grounded animal needs clearance at hoof level even on banked terrain.
// Keep the larger interaction radius for mounting and dismounting.
const hoofRadius = 1.12;
function recoverFooting(p: T.Vector3, direction: number) {
  if (free(p.x, p.z, hoofRadius, true)) return;
  // Only repair an existing overlap. Do not jump a fence to bypass a valid stop.
  for (let ring = 1; ring <= 18; ring++) {
    for (let i = 0; i < 32; i++) {
      const angle = direction + ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * pi) / 16;
      const dx = 0.18 * Math.sin(angle),
        dz = 0.18 * Math.cos(angle);
      const x = p.x + ring * dx,
        z = p.z + ring * dz;
      if (!free(x, z, hoofRadius, true)) continue;
      let clear = true;
      for (let step = 1; step < ring; step++) {
        const a = p.x + step * dx,
          b = p.z + step * dz;
        if (blocked(a, b, 0.12, ground(a, b), true)) {
          clear = false;
          break;
        }
      }
      if (clear) {
        p.set(x, ground(x, z), z);
        return;
      }
    }
  }
}
function ride(dt: number, steer: number, drive: number) {
  if (!mount) return;
  const p = mount.root.position;
  if(isHeli() && flying && nearMouth(p)){
    // Stay on the asphalt beyond the tail and avoid occupied parking spots.
    const exit=[[2,-26],[-4,-25],[-11,-24],[-17,-25],[0,-30],[6,-30],[-5,-32]]
      .map(([x,z])=>new T.Vector3(x,ground(x,z),z))
      .find(q=>!blocked(q.x,q.z,mount!.radius,q.y) &&
        [...cars,...extras,...parked,...mounts].every(v=>v===mount ||
          v.root.position.distanceTo(q)>mount!.radius+v.radius));
    if(exit){
      beginSlide(p,exit);
      keys.clear(); clearPad(); drag=-1;
      speed=vy=look=warning=0;
      return;
    }
  }
  const sick = !isHeli() && (states.get(mount.root)?.damage ?? 0) >= 1;
  let climb = key("Space") - key("KeyF");
  if (sick) {
    // A sick animal must return to street level, even if it sickens while on a roof.
    if (landed) {
      landed = undefined;
      flying = true;
    }
    climb = 0;
    if (flying) {
      if (!emergency) {
        for (let r = 0; r <= 210 && !emergency; r += 2)
          for (let k = 0; k < 48; k++) {
            const a = (k * pi) / 24,
              x = p.x + r * Math.sin(a),
              z = p.z + r * Math.cos(a);
            if (
              !deckAt(x, z) &&
              !underRoof(x, z, 2) &&
              !inRamp(x, z) &&
              !dock(x, z) &&
              free(x, z, 1.65, true)
            ) {
              emergency = new T.Vector3(x, ground(x, z), z);
              break;
            }
          }
      }
      drive = steer = speed = 0;
      if (emergency) {
        const x = emergency.x - p.x,
          z = emergency.z - p.z,
          d = Math.hypot(x, z);
        if (d > 0.15) {
          const step = Math.min(d, dt * 10),
            u = p.x + (x * step) / d,
            v = p.z + (z * step) / d;
          if (
            blocked(u, v, mount.radius, p.y) ||
            (underRoof(u, v, 1.5) && p.y < 39) ||
            p.y < ground(u, v) + 1
          ) {
            p.y += dt * 8;
          } else {
            p.x = u;
            p.z = v;
            mount.yaw = Math.atan2(x, z);
          }
        } else climb = -0.55;
      }
    }
  } else emergency = undefined;
  if ((mount.canFly || magic) && climb > 0 && !flying) {
    if (!landed && ((upstairs && !roof) || inRamp(p.x,p.z))) {
      speed = 0;
      warning = performance.now() + 900;
      mount.animate(dt, 0, false);
      return;
    }
    if (!landed && !roof && underRoof(p.x, p.z, 0.65)) {
      warning = performance.now() + 1200;
    } else {
      landed=undefined;
      flying = true;
      upstairs = workshop = roof = false;
    }
  }
  heading =
    mount.root.rotation.y =
    mount.yaw -=
      steer * dt * (flying ? 1.65 : 2.26);
  if (drag < 0) look *= Math.exp(-4 * dt);
  const max =
    sick && !flying ? 6 : isHeli() ? (flying ? 32 : 0) : flying ? 23 : 11;
  if (isHeli() && !flying) drive = 0;
  speed = T.MathUtils.damp(speed, drive < 0 ? drive * 4 : drive * max, 6, dt);
  const x = p.x + Math.sin(heading) * speed * dt,
    z = p.z + Math.cos(heading) * speed * dt;
  function clear(a: number, b: number, y: number) {
    return (
      spiral.clearance(a,b,y,3.45) &&
      !blocked(a, b, mount!.radius, y) &&
      (!underRoof(a, b, isHeli() ? 3.72 : 0.65) ||
        y >= (Math.abs(a) < 19 && Math.abs(b)<16 ? 19.8 : 9.5)) &&
      (y > ground(a, b) + 3.5 ||
        free(a, b, mount!.radius))
    );
  }
  if (!flying && !isHeli()) {
    if (drive * speed < 0) {
      speed = 0;
      return;
    }
    if (!upstairs && !landed) recoverFooting(p, heading + (speed < 0 ? pi : 0));
    const beforeX = p.x,
      beforeZ = p.z;
    moveAlongEdges(
      p,
      Math.sin(heading) * speed * dt,
      Math.cos(heading) * speed * dt,
      hoofRadius,
      true,
    );
    if(!landed)garageStep(p,beforeZ);
    if (Math.hypot(p.x - beforeX, p.z - beforeZ) < 0.00001) speed = 0;
  } else if (flying ? clear(x, z, p.y) : free(x, z, mount.radius)) {
    p.x = x;
    p.z = z;
  } else {
    if (Math.abs(speed) > 2) impact();
    else hitNow = true;
    speed = 0;
  }
  // All flying mounts use the same roof plane. Keep the rotor clearance for helicopters.
  const deck = flying ? deckAt(p.x, p.z) : undefined;
  const overDeck=deck && p.y>=deck.y-.001;
  const floor=overDeck ? deck.y : flying ? ground(p.x,p.z) : surface(p);
  if (flying) {
    let y = clamp(p.y + climb * 10 * dt, floor, 100);
    if(deck && overDeck && y<=deck.y+.001 && climb<=0){
      const clearance = isHeli() ? (deck.garage ? 3.2 : 3.35) : mount.radius + .25;
      const safe = !sick && fitsDeck(deck,p.x,p.z,clearance) &&
        [...cars,...extras,...parked,...mounts].every(v=>v===mount ||
          v.root.position.distanceTo(p)>mount!.radius+v.radius);
      if(safe){
        landed=deck;
        p.y=deck.y;
        flying=upstairs=workshop=roof=false;
        speed=vy=warning=0;
        clearPad();
        mount.animate(dt,0,false);
        return;
      }
      warning=performance.now()+900;
      y=Math.max(deck.y+.22,p.y);
    }
    if (y >= p.y || clear(p.x, p.z, y)) p.y = y;
    else if (climb < 0) {
      warning = performance.now() + 900;
      if (blocked(p.x, p.z, mount.radius, y)) impact();
    }
    if (
      p.y <= floor + 0.001 &&
      climb <= 0 &&
      !overDeck && !underRoof(p.x, p.z, 0.65) &&
      free(p.x,p.z,mount.radius,!isHeli())
    ) {
      flying = upstairs = false;
      emergency = undefined;
    }
  }
  if (!flying) p.y = floor;
  mount.animate(dt, Math.abs(speed) / Math.max(1, max), flying);
  trail(dt, magic && flying ? p : undefined, heading);
}
// Sweep towards the nearest clear tangent. A glancing impact retains
// forward motion. A square impact permits steering away even at rest.
function moveAlongEdges(
  p: T.Vector3,
  x: number,
  z: number,
  r: number,
  onHoof = false,
) {
  if (!x && !z) return;
  if (free(p.x + x, p.z + z, r, onHoof)) {
    p.x += x;
    p.z += z;
    if (!onHoof) contact = false;
    return;
  }
  if(active?.root.userData.bike&&!onHoof){
    const slide=stoneSlide(p.x,p.z,x,z,(a,b)=>free(a,b,r));
    if(slide){
      p.x=slide.x;p.z=slide.z;
      if(!contact)speed*=.81;
      contact=true;return;
    }
  }
  const length = Math.hypot(x, z);
  let bx = 0,
    bz = 0,
    best = 0;
  function tryStep(a: number, b: number) {
    const progress = x * a + z * b;
    if (progress > best && free(p.x + a, p.z + b, r, onHoof)) {
      best = progress;
      bx = a;
      bz = b;
    }
  }
  tryStep(x, 0);
  tryStep(0, z);
  for (let i = 1; (active || onHoof) && i <= 5; i++) {
    const angle = (i * pi) / 12,
      c = Math.cos(angle),
      sn = Math.sin(angle);
    if (c * c * length * length <= best) break;
    for (const side of [-1, 1])
      tryStep((x * c - z * sn * side) * c, (x * sn * side + z * c) * c);
  }
  const fraction = Math.sqrt(best) / length;
  if (fraction > 0.035) {
    p.x += bx;
    p.z += bz;
  }
  if ((active || (onHoof && !landed)) && fraction < 0.65) {
    if (Math.abs(speed) > 2.2) impact();
    else hitNow = true;
  }
  if (active) {
    if (fraction <= 0.035) speed = 0;
    else if (!contact) speed *= Math.max(0.35, fraction);
    if (fraction > 0.035) {
      const target = Math.atan2(bx * Math.sign(speed), bz * Math.sign(speed));
      const turn = Math.atan2(
        Math.sin(target - heading),
        Math.cos(target - heading),
      );
      active.yaw += clamp(turn, -0.012, 0.012);
    }
  }
  if (!onHoof) contact = true;
}
function update(dt: number) {
  if(work){workFrame(dt);return}
  if(trip.outing){
    trip.moveRide(dt,clamp(dx+key("KeyD")-key("KeyA"),-1,1),clamp(dy+key("KeyW")-key("KeyS"),-1,1),key("Space")-key("KeyF"));
    heading=trip.rideYaw;if(active)active.yaw=heading;speed=active&&trip.outing?trip.roadSpeed:0;return;
  }
  trip.tickDuty(dt,active,speed);
  if(sliding() && mount && isHeli()){
    const done=slideStep(dt,mount.root);
    mount.animate(dt,0,!done);
    heading=mount.yaw=mount.root.rotation.y;
    if(done){
      flying=upstairs=workshop=roof=false;
      speed=vy=look=0;
      pitch=.27;
      keys.clear(); clearPad();
    }
    return;
  }
  if (lift) {
    animateLift(dt);
    return;
  }
  separated = hitNow ? 0 : separated + dt;
  if (separated > 0.18) impactLock = false;
  hitNow = false;
  const rider = (mount?.root || active?.root || hero).position;
  if (city(dt, rider, !!active && !upstairs && !wall, free, sirenActive(active) ? heading : undefined)) {
    if (Math.abs(speed) > 2) impact();
    else hitNow = true;
    speed *= 0.965;
  }
  stepCall(dt, active, speed);
  if (race.phase && race.phase !== "go") {
    grid(dt);
    if (race.phase === "finish" && race.elapsed >= (race.laps === 1 ? 3 : 5)) {
      travel(446.9, -334, 0);
      return;
    }
    heading = race.car.yaw;
    speed = 0;
    return;
  }
  traffic(dt, (mount?.root || active?.root || hero).position, !!active && !wall, free);
  condition(dt);
  if (!panel.hidden) return;
  const steer = clamp(dx + key("KeyD") - key("KeyA"), -1, 1);
  const drive = clamp(dy + key("KeyW") - key("KeyS"), -1, 1);
  const muddy =
    rider.z > 15 &&
    (Math.abs(track(rider.x, rider.z)) < 8 ||
      (Math.abs(rider.x) < 9 && rider.z < 55));
  const distance =
    active || mount || boating
      ? Math.abs(speed)
      : Math.min(1, Math.hypot(steer, drive)) * 5.7;
  const hungerDistance = 4 * (muddy ? 520 : rider.z > 15 ? 960 : 3800);
  hunger = Math.min(1, hunger + (distance * dt) / hungerDistance);

  if (boating) {
    if(fish.tackle.visible){fish.fishFrame(dt);speed=0;return}
    if (drag < 0) look *= Math.exp(-4 * dt);
    heading -= steer * dt * 1.72;
    speed = T.MathUtils.damp(
      speed,
      key("Space") ? 0 : drive * (drive < 0 ? 6 : 20),
      key("Space") ? 7 : 2.4,
      dt,
    );
    if (!sail(heading, speed, dt)) {
      if (Math.abs(speed) > 2) impact();
      else hitNow = true;
      speed = 0;
    }
    hero.position.copy(boat.position);
    hero.position.y += 0.21;
    hero.rotation.y = heading;
    return;
  }
  if(inJet()){
    speed=pilot(dt,steer,drive,key("Space")-key("KeyF"));
    heading=jet.yaw;
    flying=jet.root.position.y>.1;
    if(drag<0)look*=Math.exp(-dt*4);
    return;
  }
  if (mount) {
    ride(dt, steer, drive);
    return;
  }
  const p = (active?.root || hero).position;
  if(active===fleet[28]&&truckFlight(dt,active,drive,steer))return;
  if(tent.visible&&drive)tent.visible=false;
  if(active===skullTruck && !upstairs && !race.phase){
    if(!wall && !landed && drive>.1 && speed>=0){
      wall=approachWall(active,t=>[...cars,...extras,...parked,...mounts].some(c=>
        c!==active && c.root.position.distanceTo(t)<2.36+c.radius));
      if(wall){
        wall.velocity=Math.min(10,speed);
        grip();contact=false;look=vy=0;
        for(const w of active.wheels){w.position.y=active.r;w.userData.bump=0}
      }
    }
    if(wall){
      wall.step(active,dt,drive,!!key("Space"));
      heading=active.yaw;speed=wall.velocity;
      landed=wall.onRoof?wall.deck:undefined;
      if(wall.onRoof)roofRoutes.set(active,wall);
      else roofRoutes.delete(active);
      if(!wall.distance){wall=undefined;contact=false}
      return;
    }
  }
  let x = 0,
    z = 0;
  if (active) {
    const onRoad =
      p.y <=
      surface(p) +
        0.08 +
        (active.truck || active.root.userData.bike
          ? Math.max(...active.wheels.map((w) => w.userData.bump || 0))
          : 0);
    if (onRoad) {
      const wear = states.get(active.root)?.damage ?? 0;
      const factor = 1 - 0.5 * wear * wear;
      const max =
        Math.min(
          upstairs ? 9 : Infinity,
          active.max * (p.z > 15 && p.x<480 && !active.truck ? 0.61 : 1),
        ) * factor;
      const brake = brakeForce(speed, drive, !!key("Space"));
      if (brake)
        speed = Math.sign(speed) * Math.max(0, Math.abs(speed) - brake * dt);
      else speed += drive * dt * (active.truck ? 10 : 13);
      speed = clamp(speed, -9 * factor, max);
      speed *= Math.exp(-mudDepth(p.x, p.z) * dt * 1.5);
      active.yaw -=
        steer *
        dt *
        (contact && Math.abs(speed) < 2
          ? (drive || Math.sign(speed) || 1) * 0.65
          : clamp(speed / 4, -1, 1)) *
        (2.2 - Math.abs(speed) * 0.025);
    }
    if(upstairs && Math.abs(steer)<.16){
      if(roof && p.x>13 && p.z>=-4.4 && p.z<6 && speed>0 && Math.cos(active.yaw)>-.28){
        // The last turn feeds into the exhibition instead of a dead end.
        const turn=Math.atan2(10-p.x,-p.z)-active.yaw;
        active.yaw+=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-2.14*dt,2.14*dt);
      }else active.yaw=spiral.assist(p,active.yaw,speed,dt);
    }
    heading = active.yaw;
    if (drag < 0) look *= Math.exp(-4 * dt);
    const asphalt =
      onRoad &&
      !upstairs &&
      !active.truck &&
      p.z < -15 &&
      p.x < 230 &&
      !inRamp(p.x, p.z);
    const icy=p.x>1067&&p.x<1153&&p.z>493&&p.z<569;
    const motion = heading + slide(dt, steer, speed, asphalt||icy)+(icy?steer*speed*.022:0);
    x = Math.sin(motion) * speed * dt;
    z = Math.cos(motion) * speed * dt;
    for (const w of active.wheels) w.rotation.x += (speed * dt) / active.r;
  } else {
    const moving = Math.min(1, Math.hypot(steer, drive)),
      dist = (dt * 5.7) / Math.max(1, Math.hypot(steer, drive));
    x = (drive * Math.sin(heading) - steer * Math.cos(heading)) * dist;
    z = (drive * Math.cos(heading) + steer * Math.sin(heading)) * dist;
    if (moving > 0.01) hero.rotation.y = Math.atan2(x, z);
    phase += dt * 11 * moving;
    walk(phase, moving);
  }
  const r = active?.radius ?? 0.39;
  const oldZ = p.z;
  moveAlongEdges(p, x, z, r);
  if(active&&!flying&&!race.phase&&trip.enterTrack(active,speed)){
    first=false;look=vy=0;grip();return;
  }
  if (race.phase === "go") {
    lapStep(dt);
    if (String(race.phase) === "finish") speed = 0;
  }
  if (afloat() && active) {
    const wet = T.MathUtils.smoothstep(-shore(p.x, p.z), 0, 4);
    p.y = wet * (-1.14 + 0.09 * Math.sin(performance.now() * 0.003));
    vy = 0;
    speed = clamp(speed, -7, 16);
    active.root.rotation.set(
      0.035 * wet * Math.sin(performance.now() * 0.002),
      heading,
      0.05 * wet * Math.cos(performance.now() * 0.003),
      "YXZ",
    );
    return;
  }
  if (active) {
    if (contact || p.z >= -15 || p.x >= 230) grip();
    else printTracks(p, heading, active.wheels);
  }
  if(landed){p.y=landed.y+(active?0:.05);return;}
  const boarding=deckHeight(p.x,p.z);
  if(boarding!==undefined&&!upstairs&&p.y<2){
    p.y=boarding+(active?0:.05);vy=0;
    if(active)active.root.rotation.set(0,heading,0,"YXZ");
    return;
  }
  const wasAbove=upstairs;
  garageStep(p,oldZ);
  let floor = surface(p);
  if (!active) {
    // Feet stay at the surface of mud, while tyres can sink into it.
    const mud = mudDepth(p.x,p.z);
    p.y = dock(p.x, p.z) ? 0.4 : floor + 0.05 + mud;
    return;
  }
  const heights = active.wheels.map((w) => {
    const { x, z } = w.position;
    const h = active!.root.userData.bike
      ? stoneRise(p.x+z*Math.sin(heading),p.z+z*Math.cos(heading))
      : active!.truck
      ? bump(
          p.x + x * Math.cos(heading) + z * Math.sin(heading),
          p.z - x * Math.sin(heading) + z * Math.cos(heading),
        )
      : 0;
    w.userData.bump = h;
    return h;
  });
  const bike=!!active.root.userData.bike;
  const avg = heights.reduce((a, b) => a + b) / heights.length;
  const pitchOffset=bike?Math.atan2(heights[0]-heights[1],active.wheels[1].position.z-active.wheels[0].position.z)
    : Math.atan2(heights[0] + heights[2] - heights[1] - heights[3], 6.16);
  floor += avg;
  const prev = p.y;
  vy -= 22 * dt;
  p.y += vy * dt;
  if (upstairs || wasAbove) {
    p.y = floor;
    vy = 0;
  } else if (p.y <= floor) {
    p.y = floor;
    vy = avg > 0 ? 0 : clamp((floor - prev) / dt, 0, 10);
  }
  const sin = Math.sin(heading),
    cos = Math.cos(heading);
  const sample=(x:number,z:number)=>upstairs ? spiral.level(x,z,p.y)??floor : ground(x,z);
  const slope=(a:number,b:number)=>Math.atan2(sample(p.x+a,p.z+b)-sample(p.x-a,p.z-b),2);
  const rot = active.root.rotation;
  rot.y = heading;
  rot.x = T.MathUtils.damp(
    rot.x,
    p.y > floor + 0.05
      ? -Math.atan2(vy, Math.abs(speed) + 1)
      : -slope(sin, cos) +
          pitchOffset,
    10,
    dt,
  );
  rot.z = T.MathUtils.damp(
    rot.z,
    slope(cos, -sin) + (active.root.userData.bike ? steer*clamp(speed/24,-.24,.49):0) +
      (bike?0:Math.atan2(heights[2] + heights[3] - heights[0] - heights[1], 5.6)),
    10,
    dt,
  );
  active.wheels.forEach((w, i) => {
    const residual =
      heights[i] -
      avg +
      w.position.z * Math.sin(rot.x) -
      w.position.x * Math.sin(rot.z);
    w.position.y = T.MathUtils.damp(
      w.position.y,
      active!.r + (avg ? clamp(residual, -0.42, 0.52) : 0),
      35,
      dt,
    );
  });
}
let lastSky=performance.now()/1000;
function draw() {
  if(trip.outing==="Tauchen"){
    document.querySelector("footer")!.textContent="WASD · Fahren und lenken   /   Leertaste · Hoch   /   F · Tief   /   C · Cockpit";
    ui("meters").hidden=true;
    adventureView(park.sub.position);
    renderer.render(sea.ocean,camera);
    return;
  }
  indicators();
  const p = (mount?.root || active?.root || hero).position,
    angle = heading + look + (!first && active && machines.some(m=>m.car===active) ? .48 : 0);
  animateClub(performance.now()/1000,p);rider(active,!first);
  const rescueView = !!active && machines.some(m=>m.car===active) || active === engine || active === ambulance || active === patrol || !!active?.root.userData.army;
  const target = p.clone();
  target.y += rescueView
    ? 2.45
    : boating
      ? 1.35
      : mount
        ? 1.85
        : active
          ? (active.root.userData.bigster || active.root.userData.kobold) ? 1.53 : active.truck
            ? 1.55
            : 1
          : 1.23;
  const far = inJet()?22:rescueView
    ? 10
    : boating
      ? 8.3
      : upstairs
        ? 7.2
        : isHeli()
          ? 11
          : mount
            ? 7
            : active
              ? active.root.userData.bike ? 5.85 : 8.6
              : 4.7;
  const dir = new T.Vector3(
    -Math.sin(angle),
    (rescueView ? Math.max(0.56, Math.tan(pitch)) : Math.tan(pitch)) +
      (upstairs && inRamp(p.x,p.z) ? .08 : 0),
    -Math.cos(angle),
  );
  camera.position.copy(target).addScaledVector(dir, 0.25);
  for (let i = 0.3; i <= far + 0.01; i += 0.2) {
    const q = target.clone().addScaledVector(dir, i);
    if (
      (upstairs && !roof && Math.abs(q.x)<15 && Math.abs(q.z)<12 &&
        q.y>(workshop?19.23:13.45)) ||
      !spiral.clearance(q.x,q.z,q.y-.28,.48) ||
      blocked(q.x, q.z, 0.18, q.y, false, false, reef()) ||
      (flying &&
        underRoof(q.x, q.z) &&
        q.y < (Math.abs(q.x) < 19 ? 21 : 9.5)) ||
      q.y < ground(q.x, q.z) + 0.25
    )
      break;
    camera.position.copy(q);
  }
  if (rescueView && !first) {
    const space = camera.position.distanceTo(target);
    if (space < 6) camera.position.y += 6 - space;
  }
  if(inJet()){
    camera.position.set(p.x-22*Math.sin(angle),p.y+5+Math.tan(pitch)*12,p.z-22*Math.cos(angle));
    target.y+=1.3;
  }
  if(!first&&active?.root.userData.bike&&stationRoot===active.root&&station.includes("Bike-")&&Math.abs(speed)<.5){
    camera.position.set(p.x+(p.x<-51?4.4:-4.4),2.18,p.z+2.42);
    target.y=1.04;
  }
  camera.lookAt(target);
  if (lift) {
    camera.position.set(0, 3.8, 0);
    camera.lookAt(lift.car.root.position.clone().add(new T.Vector3(0, 1.3, 0)));
  }
  if (first && !lift) {
    camera.position.copy(p);
    camera.position.y += active?.root.userData.bike ? 2 : active
      ? (active.root.userData.bigster || active.root.userData.kobold) ? 1.53 : active.truck
        ? 2.45
        : 1.32
      : mount
        ? inJet()?3.2:isHeli()
          ? 1.85
          : 2.68
        : 1.81;
    camera.rotation.set(
      0.16 - pitch - (inJet()?jet.root.rotation.x:(active?.root.rotation.x || 0)),
      angle + pi,
      0,
      "YXZ",
    );
  }
  door =
    landed || flying || lift
      ? undefined
      : doors.find((d) => Math.hypot(p.x - d.x, p.z - d.z) < 9);
  ui("visit").hidden = !door;
  ui("visit").textContent = door ? "E · " + door.name : "";
  followLight(p);
  const time = performance.now() * 0.001;
  const skyDt=clamp(time-lastSky,0,.1);lastSky=time;parkTime=time;
  park.parkFrame(time,p,skyDt,camera.position);holidayFrame(skyDt,time);
  showGallery(p);
  animateTown(time, p);
  treasureFrame(time,p);
  fairyFrame(time,p,heading,inJet()?8:isHeli()?4:active||boating?3:mount?2:1.35,
    inJet()?4:isHeli()?3.6:active?.truck||mount?2.8:active||boating?1.95:1.65);
  stableDog(scene,time,p,!active&&!boating&&!mount&&!flying&&!lift&&!landed&&!upstairs&&!race.phase);
  waterFrame(
    time,
    boating ? speed : 0,
    afloat() ? p : undefined,
    heading,
    speed,
  );
  animateMud(time);
  timeGate.update(time,p);
  venueFrame(p,time);
  wildlife(time, p);
  camping(time, p);
  audience(time, p);
  spray(time, active, speed);
  dinoFrame(time, p);
  ui("zone").textContent =
    p.z > 526 && shore(p.x, p.z) < 55
      ? boating
        ? "Bergsee"
        : dock(p.x, p.z)
          ? "Bootssteg"
          : "Strand"
      : p.x > 230 && p.z <= 15
        ? "Stadtpark"
        : p.x > 230 && p.z > 15 && p.z < 460
          ? "Bergpass"
          : upstairs && inRamp(p.x,p.z) ? (spiral.landing(p.y)<0?"Spiralrampe":
            ["Waschstraße","Service","Auto-Show"][spiral.landing(p.y)]+(Math.cos(heading)>0?" →":" ←"))
          : roof ? "3. OG · Autoausstellung" : workshop
            ? "2. OG · Werkstatt"
            : upstairs ? "1. OG · Waschstraße"
              : Math.abs(p.z) < 6 && p.x > 51 && p.x < 71
                ? p.x < 61
                  ? "Pflegeplatz"
                  : "Tierarztpraxis"
                : Math.abs(p.x - 25) < 18 && Math.abs(p.z + 50) < 17
                  ? "Gruselhaus Albersdorf"
                  : p.x > 53 && p.z > 78
                    ? "Hüttenwald"
                    : p.x > 58 && p.x < 86 && p.z > 14 && p.z < 71
                      ? "Koppeln"
                      : p.x > 24 && p.x < 52 && p.z > 14 && p.z < 48
                        ? "Reitplatz"
                        : Math.abs(p.x + 29) < 9 && Math.abs(p.z + 5) < 9
                          ? "Heliport"
                          : Math.abs(p.x - 38) < 15 && Math.abs(p.z + 3) < 12
                            ? "Reitstall"
                            : Math.abs(p.z) < 13 && Math.abs(p.x) < 16
                              ? "Ultimative Garage"
                              : p.z > 15
                                ? "Offroad"
                                : "City";
  ui("speed").textContent = active
    ? active.name + "  ·  " + Math.round(Math.abs(speed) * 3.6) + " km/h"
    : "";
  const next = nearby(),
    action = ui("action");
  action.hidden = !active && !next;
  action.textContent = active
    ? performance.now() < warning
      ? "Anhalten und Platz suchen"
      : active.root.userData.bike?"🏍 Absteigen":"Aussteigen"
    : next?.root.userData.bike?"🏍 Aufsteigen · "+next.name:"Einsteigen · " + (next?.name ?? "");

  const horse = mount || (!active && animal());
  if (horse) {
    action.hidden = false;
    action.textContent = mount
      ? flying
        ? "Flug · " + Math.round(p.y - ground(p.x, p.z)) + " m"
        : isHeli()
          ? "Aussteigen"
          : "Absteigen"
      : (horse.index >= 4 ? "Einsteigen · " : "Aufsteigen · ") + horse.name;
    if (mount && performance.now() < warning)
      action.textContent = flying
        ? "Freie Landefläche suchen"
        : !landed && !roof && underRoof(p.x, p.z, 0.65)
          ? "Erst ins Freie reiten"
          : "Anhalten und Platz suchen";
  }
  if (mount)
    ui("speed").textContent =
      mount.name + " · " + Math.round(Math.abs(speed) * 3.6) + " km/h";
  ui("magic").hidden = mount?.index !== 1 || magic;
  ui("flight").hidden = !mount?.canFly && !magic;
  document.querySelector("footer")!.textContent = mount
    ? (isHeli()
        ? "WASD · Fliegen   /   E · Aussteigen"
        : "WASD · Reiten   /   E · Absteigen") +
      (mount.canFly || magic
        ? "   /   Leertaste · Steigen   /   F · Sinken & landen"
        : mount.index === 1
          ? "   /   G · Zauber erwecken"
          : "")
    : "WASD · Bewegen   /   Maus ziehen · Umsehen   /   E · Ein- & Aufsteigen   /   Leertaste · Handbremse";
  if (boating || (!active && !mount && onPier())) {
    action.hidden = boating && !nearPier();
    action.textContent = !boating
      ? "Einsteigen · Motorboot"
      : !nearPier()
        ? "Zum Steg zurück"
        : Math.abs(speed) > 2
          ? "Zum Anlegen bremsen"
          : "Am Steg aussteigen";
    if (boating) {
      const dx = 140 - p.x,
        dz = 562 - p.z;
      const bearing = Math.atan2(dx, dz) - heading;
      const arrow = ["↑", "↖", "←", "↙", "↓", "↘", "→", "↗"][
        ((Math.round((bearing * 4) / pi) % 8) + 8) % 8
      ];
      ui("speed").textContent =
        Math.round(Math.abs(speed) * 3.6) +
        " km/h · " +
        arrow +
        " Steg " +
        Math.round(Math.hypot(dx, dz)) +
        " m";
    }
    document.querySelector("footer")!.textContent =
      "WASD · Boot steuern   /   Leertaste · Bremsen   /   E · Am Steg ein- und aussteigen";
  }
  hud(p);
  const lower=inJet()?"↓ Sinken":"↓ Landen",rise=inJet()?"↑ Steigen":"↑ Fliegen";
  if(ui("lower").textContent!==lower){ui("lower").textContent=lower;ui("rise").textContent=rise;}
  if(inJet()){
    ui("zone").textContent={parked:"Militärbasis",roll:"Startlauf",climb:"Steigflug",cruise:"Eurofighter",
      return:"Rückflug",approach:"Landeanflug",brake:"Ausrollen",taxi:"Zur Parkposition"}[jetMode];
    ui("flight").hidden=jetMode!=="cruise";
    action.hidden=jetMode!=="cruise"&&jetMode!=="parked";
    action.textContent=jetMode==="parked"?"Aussteigen":"✈ Zur Landebahn";
    ui("speed").textContent=Math.round(speed*3.6)+" km/h · "+Math.round(p.y)+" m";
    document.querySelector("footer")!.textContent="A/D · Kurve   /   W/S · Tempo   /   Leertaste/F · Höhe   /   E · Rückflug oder aussteigen";
  }
  if(landed) ui("zone").textContent=landed.garage?"Garagendach":"Hochhausdach";
  if (Math.hypot(p.x - 13, p.z - 316) < 17)
    ui("zone").textContent = "Pfadfinderlager";
  if(Math.hypot(p.x+117,p.z+128)<13)ui("zone").textContent="Krankenhaus";
  if (place === "Spielhalle" || place === "Leitstelle")
    ui("zone").textContent = place;
  const model = mount?.root || active?.root || hero,
    visible = model.visible;
  if(sliding()){
    slideCamera(camera,p);
    ui("zone").textContent="Dino-Rutsche";
    ui("status").textContent="Dino-Rutsche";
    ui("speed").textContent="";
    action.hidden=ui("flight").hidden=ui("interact").hidden=true;
  }
  if(wall){
    wall.camera(camera,p,first);
    ui("zone").textContent=wall.onRoof?(wall.deck.garage?"Garagendach":"Hochhausdach"):"Wandfahrt";
    ui("status").textContent=wall.onRoof?"↓ Rückwärts zur Straße":"↑ Hoch · ↓ Runter";
    ui("interact").hidden=ui("visit").hidden=true;
    action.hidden=!wall.onRoof;
    door=undefined;place="";
  }
  adventureView(p);
  if (first && !lift && !sliding()&&!trip.outing&&!fish.tackle.visible) model.visible = false;
  biteCue.hidden=!fish.bites();
  if(!biteCue.hidden){
    camera.updateMatrixWorld();
    cuePoint.copy(hero.position);cuePoint.y+=2.35;cuePoint.project(camera);
    biteCue.style.left=(cuePoint.x+1)*50+"%";
    biteCue.style.top=(1-cuePoint.y)*50+"%";
  }
  renderer.render(scene, camera);
  model.visible = visible;
}
reset(true);
const wonAt=rewardChest();
if(wonAt)unlockKobold(wonAt,false);
let prepared=false;
let loadingFrame=false;
const nextFrame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
async function prepareStart(){
  await nextFrame(); await nextFrame();
  if(start.hidden || editing)return;
  const view=camera.clone();
  view.position.set(0,2.6,-5.7);
  view.lookAt(0,1.25,0);
  view.updateMatrixWorld();
  // Prepare only materials in the initial view. A scratch scene references
  // meshes without reparenting them or changing gameplay state.
  const origin=hero.position;
  dinoFrame(0,origin);
  animateTown(0,origin);
  wildlife(0,origin);
  camping(0,origin);
  audience(0,origin);
  roam(0,0,origin);
  scene.updateMatrixWorld();
  const frustum=new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse)
  );
  const initial=new T.Scene();
  scene.traverseVisible(obj=>{
    if(obj instanceof T.Mesh && frustum.intersectsObject(obj))initial.children.push(obj);
  });
  await renderer.compileAsync(initial,view,scene);
  await nextFrame();
  if(start.hidden || editing)return;
  // Use the same framebuffer and colour space as play so programs are reusable.
  const viewport=renderer.getViewport(new T.Vector4());
  try{
    renderer.setViewport(0,0,128,80);
    renderer.render(scene,view);
    prepared=true;
  }finally{
    renderer.setViewport(viewport);
  }
}
const presets = [
  ["Ben",0,0,"#633824",0,"#e7352e","driver0"],
  ["Noah",0,3,"#e1a553",1,"#008dae","driver1"],
  ["Finn",0,6,"#342133",2,"#f78a12","driver2"],
  ["Emma",1,2,"#a05a2e",2,"#ff00c8","lina"],
  ["Mia",1,13,"#f4bd63",3,"#00ac81","driver4"],
  ["Zoe",1,10,"#281c28",11,"#f23485","driver5"],
] as const;
function preset(i:number){
  const [,girl,hair,tone,suit,paint]=presets[i];
  (ui("figure") as HTMLSelectElement).selectedIndex=girl;
  (ui("hair") as HTMLSelectElement).selectedIndex=hair;
  (ui("suit") as HTMLSelectElement).selectedIndex=suit;
  (ui("tone") as HTMLInputElement).value=tone;
  (ui("paint") as HTMLInputElement).value=paint;
  customize();
}
presets.forEach(([name,girl,,,,paint,photo],i)=>{
  const button=document.createElement("button"), card=new Image();
  card.alt="";
  card.src="./"+photo+".webp";
  button.type="button";
  button.style.setProperty("--team",paint);
  button.setAttribute("aria-label",name+(girl?" · Mädchen":" · Junge"));
  button.append(card,name);
  ui("drivers").append(button);

  button.onclick=()=>{
    preset(i);
    (ui("avatar") as HTMLFormElement).requestSubmit();
  };
});
prepareStart().catch(()=>{ /* The regular draw path remains available. */ });
let last = performance.now();
function frame(now: number) {
  if(graphicsLost||document.hidden){last=now;requestAnimationFrame(frame);return}
  if(loadingFrame){
    loadingFrame=false;
    last=now;
    requestAnimationFrame(frame);
    return;
  }
  let remaining = Math.min(0.1, (now - last) / 1000);
  last = now;
  if(prehistoric){valleyFrame(remaining);requestAnimationFrame(frame);return}
  if (start.hidden || editing) {
    const paused =
      !start.hidden || menu.open || !portal.hidden || !!lift || !panel.hidden;
    respond(active, paused);
    mix("city", Math.abs(slip), paused);
    motor(
      race.phase
        ? "f1"
        : boating
          ? "marine"
          : active
            ? active.truck && !active.root.userData.bigster
              ? "v8"
              : "auto"
            : inJet() ? "jet" : isHeli()
              ? "rotor"
              : mount && !flying
                ? "pony"
                : undefined,
      speed,
      paused,
      !!mount && !isHeli() && !inJet(),
    );
  }
  if (!panel.hidden) {
    requestAnimationFrame(frame);
    return;
  }
  if (!start.hidden && editing && previewDirty) preview();
  if (!start.hidden || !portal.hidden) {
    requestAnimationFrame(frame);
    return;
  }
  const elapsed = remaining;
  life(remaining);
  roam(now * 0.001, remaining, (current()?.root || hero).position);
  if (menu.open) {
    menu.render(remaining);
    requestAnimationFrame(frame);
    return;
  }
  while (remaining > 0 && panel.hidden) {
    const dt = Math.min(remaining, 1 / 120);
    update(dt);
    remaining -= dt;
  }
  const subject = active || (!isHeli() && !inJet() ? mount : undefined);
  particles(
    elapsed,
    subject?.root,
    speed,
    subject ? (states.get(subject.root)?.damage ?? 0) : 0,
    !!active,
    !!active?.truck,
    flying || upstairs || !!wall || afloat(),
  );
  draw();
  if(!ui("loading").hidden) ui("loading").hidden=true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
