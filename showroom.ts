import {classes,bikes} from "./bikes";
import * as T from "three";
import { fleet, stud, helicopters, hero } from "./models";
import {bigster} from "./bigster";
const suv=bigster();
const shade=fleet[0].root.children.find(m=>m instanceof T.Mesh && m.geometry instanceof T.PlaneGeometry);
if(shade)suv.root.add(shade.clone());
const city=[suv,...fleet.filter((c) => !c.truck)];
export const collections = [
  city,
  fleet.filter((c) => c.truck),
  stud,
  helicopters,
] as const;
export type Choice = (typeof collections)[number][number];
const ui = (id: string) => document.getElementById(id)!;
const panel = ui("showroom"),
  view = ui("turntable"),
  list = ui("list");
export function showroom(
  renderer: T.WebGLRenderer,
  start: (choice: Choice) => void,
) {
  const studio = new T.Scene(),
    lens = new T.PerspectiveCamera(36, 1, 0.1, 80);
  studio.background = new T.Color(0x101c2c);
  const key = new T.DirectionalLight(0xffefd8, 2.4),
    back = new T.DirectionalLight(0xb5eaff, 3);
  key.position.set(4, 8, 5);
  back.position.set(-5, 3, -4);
  studio.add(key, back, new T.HemisphereLight(0xfffaff, 0x899ac0, 2.1));
  const stage = new T.Mesh(
    new T.CylinderGeometry(3.38, 3.55, 0.21, 64),
    new T.MeshStandardMaterial({ color: 0x344961 }),
  );
  stage.position.y = -0.12;
  const ring = new T.Mesh(
    new T.TorusGeometry(3.31, 0.04, 8, 80),
    new T.MeshBasicMaterial(),
  );
  ring.rotation.x = Math.PI / 2;
  studio.add(stage, ring);
  let angle = 1,
    dragging = false,
    prev = 0,
    category = 0;
  const selected = [0,0,0,0,0,0,0];
  const tabs=Array.from(ui("tabs").children),labels=tabs.map(t=>t.textContent);
  const items=()=>category>=4?bikes(category-4):collections[category];
  const current = () => items()[selected[category]];
  function pick(i: number) {
    selected[category] = i;

    const c = current();
    angle = category>=4?1.13:c.root.userData.kobold ? 2.26 : .98;
    ring.material.color.setHex(c.accent);
    stage.scale.set(category>=4?.61:1,1,category>=4?.61:1);
    ring.scale.setScalar(category>=4?.61:1);
    ui("modelName").textContent = c.name;
    ui("detail").textContent =
      "index" in c
        ? [
            "Pferd · Reiten",
            "Einhorn · Zauberflug",
            "Alihorn · Reiten & Fliegen",
            "Pegasus · Reiten & Fliegen",
            "Hubschrauber · 115 km/h",
          ][c.index]
        : category>=4?classes[category-4]+" · "+Math.round(c.max*3.6)+" km/h": c.name==="PRISMA" ? "🦄 Fliegen · ↑ halten" : (c.root.userData.kobold ? "🍀 Goldtransport" : c.root.userData.bigster ? "SUV mit Dachzelt" : c.truck ? "Monstertruck" : "Stadtflitzer") +
          " · " +
          Math.round(c.max * 3.6) +
          " km/h";
    ui("choose").textContent =
      "index" in c
        ? c.index === 4
          ? "Einsteigen  ›"
          : "Losreiten  ›"
        : "Losfahren  ›";
    Array.from(list.children).forEach((el, j) =>
      el.setAttribute("aria-pressed", String(i === j)),
    );
  }
  function show(tab: number) {
    category = tab;
    tabs.forEach((el,i)=>{
      (el as HTMLElement).hidden=tab>=4&&i===3;
      el.textContent=tab>=4?classes[i]||"":labels[i];
    });
    panel.classList.toggle("bikeShop",tab>=4);
    ui("confirm").querySelector("small")!.textContent=tab>=4?"Iron Wolves · Vorplatz":"Abholung am Stellplatz";
    panel.hidden = false;
    document.body.classList.add("selecting");
    Array.from(ui("tabs").children).forEach((el, j) =>
      el.setAttribute("aria-pressed", String(j === (tab>=4?tab-4:tab))),
    );
    list.dataset.tab = String(tab);
    list.replaceChildren();
    items().forEach((item, i) => {
      const btn = document.createElement("button"),
        dot = document.createElement("span");
      const hex = (n: number) => "#" + n.toString(16).padStart(6, "0");
      dot.style.background =
        "linear-gradient(115deg," +
        hex(item.color) +
        " 56%," +
        hex(item.accent) +
        " 57%)";
      if (item.name === "PRISMA") dot.style.background="linear-gradient(120deg,#ff3a8b,#ffdd25,#22edc0,#795aff)";
      btn.append(dot, ({"DRACHENBLITZ":"🐉 ","FEUERDRACHE":"🐲 ","FRANSK HOTDOG":"🌭 ","TACO LOCO":"🌮 "} as Record<string,string>)[item.name]||"", item.name==="PRISMA"?"🌈 PRISMA":item.root.userData.kobold?"🍀 "+item.name:item===suv?"🚙 "+item.name:item.name);
      if ("index" in item) {
        const label = document.createElement("small");
        label.textContent = [
          "Pferd",
          "Einhorn",
          "Alihorn",
          "Pegasus",
          "Hubschrauber",
        ][item.index];
        btn.append(label);
      }
      btn.onclick = () => pick(i);
      list.append(btn);
    });
    pick(selected[tab]);
    list.scrollTop = 0;
  }
  function close() {
    panel.hidden = true;
    document.body.classList.remove("selecting");
    dragging = false;
  }
  Array.from(ui("tabs").children).forEach((el, i) =>
    el.addEventListener("click", () => show(category>=4?4+i:i)),
  );
  ui("cancel").onclick = close;
  ui("choose").onclick = () => {
    close();
    start(current());
  };
  view.onpointerdown = (e) => {
    dragging = true;
    prev = e.clientX;
    view.setPointerCapture(e.pointerId);
  };
  view.onpointermove = (e) => {
    if (dragging) {
      angle += (e.clientX - prev) * 0.015;
      prev = e.clientX;
    }
  };
  view.onlostpointercapture = () => (dragging = false);
  function render(dt: number) {
    const item = current(),
      root = item.root,
      box = view.getBoundingClientRect();
    const parent = root.parent,
      pos = root.position.clone(),
      rotation = root.rotation.clone(),
      visible = hero.visible;
    hero.visible = false;
    studio.add(root);
    root.position.set(0, 0, 0);
    if (!dragging) angle += dt * 0.32;
    root.rotation.set(0, angle, 0);
    const horse = "index" in item;
    const y = category>=4?.86:horse ? 1.54 : root.userData.kobold ? 1.42 : item.truck ? 1.66 : 1;
    lens.aspect = box.width / box.height;
    lens.updateProjectionMatrix();
    const dist =
      category>=4 ? Math.max(4.43,(category===5?7.53:6.48)/lens.aspect) : horse && item.index === 4
        ? Math.max(10, 14 / lens.aspect)
        : Math.max(
            horse ? 7 : item.truck ? 9 : 7.1,
            (horse ? 7.4 : 10.4) / lens.aspect,
          );
    lens.position.set(0, y + 0.26 * dist, dist);
    lens.lookAt(0, y, 0);
    renderer.setViewport(
      box.x,
      innerHeight - box.bottom,
      box.width,
      box.height,
    );
    renderer.render(studio, lens);
    renderer.setViewport(0, 0, innerWidth, innerHeight);
    root.removeFromParent();
    parent?.add(root);
    root.position.copy(pos);
    root.rotation.copy(rotation);
    hero.visible = visible;
  }
  return {
    show,
    close,
    render,
    get open() {
      return !panel.hidden;
    },
  };
}
