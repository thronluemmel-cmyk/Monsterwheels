import * as T from "three";
import { engine, patrol, ambulance } from "./models";
import { part, scene, sign } from "./world";
import { horn } from "./soundtrack";
const ui = (id: string) => document.getElementById(id)!;
const controls = document.createElement("div");
controls.id = "response";
controls.innerHTML =
  '<div id="dispatch"></div><button id="beacon">Blaulicht</button><button id="horn">Martinshorn</button><button id="help"></button>';
ui("roadHud").append(controls);
controls.hidden = true;
const incident = new T.Group(),
  wreck = new T.Group(),
  fire = new T.Group(),
  jet = new T.Group();
scene.add(incident, jet);
incident.add(wreck, fire);
part(wreck, 0, 0.7, 0, 4, 1.1, 2, 0xf2b123);
part(wreck, 0.36, 1.52, 0, 2.1, 0.8, 1.78, 0x354363);
part(wreck, -1.62, 1.56, 0, 1.14, 0.12, 2, 0xff8e12).rotation.z = 0.88;
for (const i of [-1, 1])
  for (const j of [-1, 1])
    part(
      wreck,
      i * 1.35,
      0.46,
      j * 0.98,
      0.75,
      0.75,
      0.3,
      0x121826,
      new T.CylinderGeometry(0.5, 0.5, 1, 14).rotateX(Math.PI / 2),
    );
for (let i = 0; i < 5; i++) {
  part(
    wreck,
    i * 1.8 - 3.6,
    0.6,
    2,
    0.75,
    1.2,
    0.75,
    0xff6533,
    new T.ConeGeometry(0.5, 1, 10),
  );
  part(wreck, i * 1.8 - 3.6, 0.52, 2, 0.47, 0.21, 0.47, 0xffffff);
}
for (let i = 0; i < 17; i++) {
  const f = part(
    fire,
    Math.sin(i * 8) * 3,
    0,
    Math.cos(i * 23) * 1.5,
    1.7,
    1,
    1.7,
    0xff8f18,
    new T.ConeGeometry(0.65, 1, 7),
  );
  (f as T.Mesh).material = new T.MeshBasicMaterial({
    color: [0xff6026, 0xffae14, 0xffdd38][i % 3],
  });
}
for (let i = 0; i < 40; i++)
  part(
    jet,
    0,
    0,
    0,
    0.38,
    0.38,
    0.38,
    i % 3 ? 0x39ccff : 0xafffff,
    new T.IcosahedronGeometry(0.5),
  );
const mark = new T.Group();
incident.add(mark);
part(
  mark,
  0,
  8,
  0,
  2,
  3,
  2,
  0xffbd36,
  new T.ConeGeometry(0.5, 1, 8).rotateZ(Math.PI),
);
for (let i = 0; i < 4; i++)
  sign(
    mark,
    "EINSATZ",
    Math.sin((i * Math.PI) / 2) * 1.6,
    10,
    Math.cos((i * Math.PI) / 2) * 1.6,
    5.6,
    1,
    (i * Math.PI) / 2,
  );
let vehicle: typeof engine | undefined,
  lights = false,
  sound = false,
  helping = false,
  progress = 0,
  done = false;
const destination = incident.position;
export function rescuePin() {
  return incident.visible ? [destination.x, destination.z] : undefined;
}
export function clearCall() {
  incident.visible = jet.visible = false;
  controls.hidden = true;
  vehicle = undefined;
  lights = sound = helping = done = false;
  progress = 0;
  horn(false);
  for (const car of [engine, patrol, ambulance]) flash(car, false);
}
function flash(car: typeof patrol, on: boolean) {
  for (const name of ["left", "right"]) {
    const lamp = car.root.getObjectByName(name) as T.Mesh<
      T.BufferGeometry,
      T.MeshBasicMaterial
    >;
    lamp.material.color.setHex(
      on && performance.now() % 440 < 220 === (name === "left")
        ? 0x62faff
        : 0x1939bc,
    );
    lamp.scale.y = on ? 0.46 : 0.3;
  }
}
clearCall();
export function dispatch(car: typeof engine) {
  clearCall();
  vehicle = car;
  lights = true;
  incident.visible = true;
  const [x, z] = [
    [-125, -150],
    [75, -270],
    [-175, -350],
    [125, -430],
    [25, -110],
    [175, -550],
  ][Math.floor(Math.random() * 6)];
  destination.set(x, 0, z - 5);
  fire.visible = car === engine;
  wreck.visible = !fire.visible;
}
ui("beacon").onclick = () => (lights = !lights);
ui("horn").onclick = () => (sound = !sound);
ui("help").onclick = () => {
  if (!done) helping = true;
};
export function respond(car: typeof patrol | undefined, paused: boolean) {
  const driving = car === engine || car === patrol || car === ambulance;
  controls.hidden = !driving || paused;
  horn(driving && sound && !paused);
  for (const v of [engine, patrol, ambulance]) flash(v, v === car && lights);
  ui("beacon").classList.toggle("on", lights);
  ui("horn").classList.toggle("on", sound);
  if (!driving) {
    lights = sound = false;
    helping = false;
    jet.visible = false;
  }
}
export function stepCall(
  dt: number,
  car: typeof patrol | undefined,
  speed: number,
) {
  if(car===ambulance){
    ui("help").hidden=true;
    ui("dispatch").textContent="Rettungsdienst · 112";
    return;
  }
  if (!vehicle && car !== engine && car !== patrol) return;
  const t = performance.now() / 1000;
  jet.visible = false;
  const status = ui("dispatch"),
    button = ui("help");
  button.hidden = true;
  status.textContent = done
    ? "Einsatz geschafft!"
    : vehicle
      ? "Anderes Einsatzfahrzeug benötigt"
      : "Freie Fahrt · Aufträge in der Leitstelle";
  if (!vehicle || done) return;
  mark.position.y = Math.sin(t * 3) * 0.65;
  fire.children.forEach((f, i) => {
    f.scale.y = (4 + 2 * Math.sin(i + t * 6)) * (1 - progress);
    f.position.y = f.scale.y / 2;
  });
  if (car !== vehicle) return;
  const p = car.root.position,
    dx = destination.x - p.x,
    dz = destination.z - p.z,
    dist = Math.hypot(dx, dz);
  const arrow = ["↑", "↖", "←", "↙", "↓", "↘", "→", "↗"][
    T.MathUtils.euclideanModulo(
      Math.round(((Math.atan2(dx, dz) - car.yaw) * 4) / Math.PI),
      8,
    )
  ];
  const task = fire.visible ? "Brand" : "Unfall";
  status.textContent =
    task +
    " · " +
    arrow +
    " " +
    Math.round(dist) +
    " m" +
    (dist < 19 ? " · Anhalten" : "");
  if (dist >= 19 || Math.abs(speed) > 1) {
    helping = false;
    return;
  }
  button.hidden = false;
  button.textContent = helping
    ? Math.floor(progress * 100) + " %"
    : fire.visible
      ? "Wasser marsch!"
      : "Unfallhilfe";
  if (!helping) return;
  status.textContent = fire.visible
    ? "Lösche Brand …"
    : "Sichere Unfallstelle …";
  progress = Math.min(1, progress + dt / 3);
  if (fire.visible) {
    jet.visible = true;
    jet.children.forEach((v, i) => {
      const u = (t * 1.72 + i / 40) % 1;
      v.position.set(
        p.x + dx * u,
        2.9 + u * 7 - u * u * 9,
        p.z + dz * u + u * 0.36 * Math.sin(16 * t + i),
      );
    });
  }
  if (progress >= 1) {
    done = true;
    incident.visible = jet.visible = false;
    button.hidden = true;
    lights = sound = false;
    status.textContent = "Einsatz geschafft!";
  }
}

export function sirenActive(car:typeof patrol|undefined) {
  return sound && (car===engine || car===patrol || car===ambulance);
}
