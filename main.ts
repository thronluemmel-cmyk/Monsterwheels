import { mix, startSound } from "./soundtrack";
import { grip, slide, slip, printTracks } from "./drift";
import { wildlife, spray } from "./wildlife";
import { mudDepth, animateMud } from "./world";
import { boat, moor, sail, waterFrame, dragonFrame } from "./adventure";
import { dock, shore } from "./world";
let boating = false;
function onPier() {
  return dock(hero.position.x, hero.position.z) && hero.position.z >= 557;
}
function nearPier() {
  return Math.hypot(boat.position.x - 140, boat.position.z - 562) < 9;
}
import { traffic, trail } from "./effects";
import { showroom } from "./showroom";
import * as T from "three";
import {
  scene,
  underRoof,
  ground,
  blocked,
  clamp,
  followLight,
  track,
  outer,
  washEffects,
  pi,
} from "./world";
import { hero, walk, cars, mounts, riderPose } from "./models";
const ui = (id: string) => document.getElementById(id)!;
const renderer = new T.WebGLRenderer({ antialias: true }),
  canvas = renderer.domElement;
document.body.append(canvas);
const camera = new T.PerspectiveCamera(62, 1, 0.06, 360);
let quality = 0;
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  const high =
    quality === 2 || (quality === 0 && !matchMedia("(pointer:coarse)").matches);
  renderer.shadowMap.enabled = high;
  renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 1.6 : 1));
  renderer.setSize(innerWidth, innerHeight);
  ui("quality").textContent = "Grafik · " + ["Auto", "Akku", "Hoch"][quality];
}
ui("quality").onclick = () => {
  quality = (quality + 1) % 3;
  resize();
};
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
const isHeli = () => mount?.index === 4;
import { life } from "./effects";
import { bump, part } from "./world";
import { dress, fleet } from "./models";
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
const context = portrait.getContext("2d")!;
const studio = new T.Scene(),
  lens = new T.OrthographicCamera();
const keyLight = new T.DirectionalLight(0xfff0da, 2.2),
  rim = new T.DirectionalLight(0x86dfff, 3);
keyLight.position.set(-3, 5, 4);
rim.position.set(3, 3, -3);
studio.add(keyLight, rim, new T.HemisphereLight(0xffffff, 0xacc5e0, 1.65));
studio.background = new T.Color(0x233d55);
const stage = new T.Mesh(
  new T.CylinderGeometry(0.74, 0.78, 0.065, 64),
  new T.MeshStandardMaterial({ color: 0x142436 }),
);
stage.position.y = -0.04;
const ring = new T.Mesh(
  new T.TorusGeometry(0.73, 0.012, 8, 64),
  new T.MeshBasicMaterial({ color: 0xff7b36 }),
);
ring.rotation.x = pi / 2;
studio.add(stage, ring);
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
  studio.add(hero);
  hero.position.set(0, 0.025, 0);
  hero.rotation.y = angle;
  renderer.render(studio, lens);
  context.drawImage(canvas, 0, 0, portrait.width, portrait.height);
  scene.add(hero);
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
  { name: "WKST · Kollektion", x: -25, z: -39, url: "./shop.html" },
];
let door: (typeof doors)[number] | undefined;
function visit() {
  if (!door || !portal.hidden) return;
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
let upstairs = false,
  workshop = false,
  washing = false,
  contact = false;
function rampHeight(z: number) {
  return clamp((z + 36) * 0.35, 0, 8.4);
}
function inRamp(x: number, z: number) {
  return x >= -11 && x <= -4 && z >= -36 && z < -12;
}
function surface(p: T.Vector3) {
  if (!upstairs) return ground(p.x, p.z);
  if (workshop) return 14;
  if (p.x >= 4 && p.x <= 12 && Math.abs(p.z) <= 4.5)
    return 8.4 + ((4.5 - p.z) * 5.6) / 9;
  return rampHeight(p.z);
}
function serviceAllowed(p: T.Vector3, x: number, z: number, r: number) {
  const margin = r + 0.13;
  const inLane = Math.abs(x + 7.5) <= 3.5 - margin;
  if (upstairs) {
    if (workshop && z < -12 + margin) return false;
    if (z < -12) return inLane;
    // The upper landing is on the north side, the lower one on the south.
    const lane = Math.abs(x - 8) <= 4 - margin;
    if (Math.abs(x - 8) < 4 + margin && Math.abs(z) < 4.5 + margin) {
      if (lane) {
        if (workshop && p.z > 4.5 && z < 4.5 + margin) return false;

        if (!workshop && z < -4.5 + margin && p.z < -4.5) return false;
      } else if (
        Math.hypot(
          Math.max(0, Math.abs(x - 8) - 4),
          Math.max(0, Math.abs(z) - 4.5),
        ) < margin
      )
        return false;
    }
    if (workshop && x < -12.8 + r) return false;
    for (const sign of [-1, 1]) {
      const cx = (workshop ? -5 : -7.5) + 3.1 * sign;
      if (Math.hypot(x - cx, Math.abs(z) - (workshop ? 0 : 3)) < r + 0.25)
        return false;
    }
    if (Math.abs(x) > 15 - margin || z > 12 - margin) return false;
    if (z < -12 + margin && !inLane) {
      const gap = Math.max(0, 3.5 - Math.abs(x + 7.5));
      return Math.hypot(gap, z + 12) >= margin;
    }
    return true;
  }
  if (
    Math.abs(z) < 3.3 + r &&
    [52.05, 59.95, 62.05, 69.95].some((a) => Math.abs(a - x) < 0.65 + r)
  )
    return false;
  if (z < -36 || z >= -12 || Math.abs(x + 7.5) > 3.5 + r) return true;
  if (p.z < -36 && inLane && !mount) return true;
  const headroom = r < 0.6 ? 2.16 : mount ? 3.1 : active?.truck ? 3.55 : 2.05;
  return rampHeight(z - r) >= headroom + 0.36;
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
const states = new Map<
  T.Object3D,
  { dirt: number; damage: number; mud: T.Group }
>();
function condition(dt: number) {
  const obj = active || mount;
  if (!obj || isHeli()) {
    ui("status").textContent = "";
    return;
  }
  const p = obj.root.position;
  let st = states.get(obj.root);
  if (!st) {
    const mud = new T.Group();
    obj.root.add(mud);
    for (let i = 0; i < 30; i++)
      part(
        mud,
        (i % 2 ? 1 : -1) * (active ? 1.06 : 0.44),
        0.5 +
          Math.random() * 0.38 +
          (active?.truck ? 1 : mount?.index !== undefined ? 0.44 : 0),
        (Math.random() - 0.5) * (active ? 3.9 : 1.45),
        0.09,
        0.11,
        0.21,
        0x735036,
      );
    st = { dirt: 0, damage: 0, mud };
    states.set(obj.root, st);
  }
  const dist = Math.abs(speed) * dt;
  const at = (x: number) => Math.abs(p.x - x) < 2.78 && Math.abs(p.z) < 3.25;
  const clean = active ? upstairs && !workshop && at(-7.5) : !flying && at(56);
  const fix = active ? workshop && at(-5) : !flying && at(66);
  washing = !!active && clean;
  if (!flying) {
    const mud =
      p.z > 15 &&
      (Math.abs(track(p.x, p.z)) < 8 ||
        Math.abs(outer(p.x, p.z)) < 8 ||
        (Math.abs(p.x) < 9 && p.z < 55));
    st.dirt = clean
      ? 0
      : Math.min(1, st.dirt + dist / (mud ? 520 : p.z > 15 ? 960 : 3800));
    st.damage = fix ? 0 : Math.min(1, st.damage + dist / 25000);
  }
  if (mount && st.damage >= 1) speed = clamp(speed, -3, 6);
}
function indicators() {
  const obj = active || mount;
  const st = obj && !isHeli() ? states.get(obj.root) : undefined;
  ui("meters").hidden = !st;
  washEffects(performance.now() / 1000, !!active && washing);
  if (!st || !obj) {
    ui("status").textContent = "";
    return;
  }
  const p = obj.root.position,
    at = (x: number) => Math.abs(p.x - x) < 2.78 && Math.abs(p.z) < 3.25;
  const msg = active
    ? washing
      ? "✓ Sauber"
      : workshop && at(-5)
        ? "✓ Repariert"
        : ""
    : flying
      ? ""
      : at(56)
        ? "✓ Gepflegt"
        : at(66)
          ? "✓ Gesund"
          : "";
  ui("status").textContent =
    msg || (st.damage >= 1 ? (active ? "Zur Werkstatt" : "Zum Tierarzt") : "");
  st.mud.children.forEach((v, i) => (v.visible = i < Math.floor(st.dirt * 30)));
  for (const k of ["dirt", "damage"] as const) {
    const value = Math.floor(st[k] * 100);
    const meter = ui(k) as HTMLMeterElement;
    if (meter.value !== value) {
      meter.value = value;
      ui(k + "Value").textContent = value + " %";
    }
  }
  ui("faultLabel").textContent = active ? "Defekt" : "Krankheit";
}

function awaken() {
  if (mount?.index === 1) magic = true;
}
ui("magic").onclick = awaken;
function reset() {
  grip();
  boating = false;
  moor();
  workshop = false;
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
    h.root.rotation.y = h.yaw = 0;
    h.animate(0, 0, false);
  }
  for (const car of cars) {
    car.root.position.copy(car.home);
    car.yaw = car.truck ? 0 : pi;
    car.root.rotation.set(0, car.yaw, 0, "YXZ");
  }
  active = undefined;
  hero.visible = true;
  hero.rotation.y = 0;
  hero.position.set(0, 0.05, -1);
  speed = vy = heading = look = 0;
  pitch = 0.21;
}
ui("reset").onclick = reset;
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
reset();
function free(x: number, z: number, r: number) {
  const p = (active?.root || mount?.root || hero).position;
  return (
    serviceAllowed(p, x, z, r) &&
    !blocked(x, z, r, upstairs ? 12 : p.y, !!active?.truck) &&
    [...cars, ...mounts].every(
      (c) =>
        c === active ||
        c === mount ||
        Math.hypot(
          x - c.root.position.x,
          z - c.root.position.z,
          p.y - c.root.position.y,
        ) >
          r + c.radius,
    )
  );
}
function nearby() {
  return cars.find(
    (c) => hero.position.distanceTo(c.root.position) < c.radius + 1.6,
  );
}
let warning = 0;
function animal() {
  return mounts.find(
    (h) => hero.position.distanceTo(h.root.position) < h.radius + 1.66,
  );
}
function change() {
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
      if (!free(x, z, 0.43) || Math.abs(ground(x, z) - p.y) > 1) continue;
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
    hero.visible = !isHeli();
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
    const seat = active.root.position;
    workshop =
      seat.y >= 13.99 && Math.abs(seat.x) < 15 && Math.abs(seat.z) <= 12;
    upstairs =
      seat.y > 0 &&
      ((inRamp(seat.x, seat.z) &&
        Math.abs(seat.y - rampHeight(seat.z)) < 0.2) ||
        (seat.y >= 8.39 && Math.abs(seat.x) <= 15 && Math.abs(seat.z) <= 12));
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
    cars[i].root.removeFromParent();
    cars[i] = choice;
    scene.add(choice.root);
  }
  reset();
  if (!("index" in choice)) {
    deliver(choice);
    return;
  }
  hero.position.copy(choice.home);
  hero.position.z += choice.radius + 0.96;
  change();
});
function openSelection() {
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
  if (!start.hidden || !portal.hidden || lift) return;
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
  if (e.code === "KeyR") reset();
  keys.add(e.code);
};
window.onkeyup = (e) => keys.delete(e.code);
let tapX = 0,
  tapY = 0;
canvas.onpointerup = (e) => {
  if (!door || Math.hypot(e.clientX - tapX, e.clientY - tapY) > 8) return;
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
pad.onlostpointercapture = clearPad;
for (const [id, key] of [
  ["gas", "KeyW"],
  ["rise", "Space"],
  ["lower", "KeyF"],
  ["brake", "KeyS"],
]) {
  const el = ui(id);
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    keys.add(key);
  };
  el.onlostpointercapture = () => keys.delete(key);
}
window.onblur = () => {
  keys.clear();
  clearPad();
  drag = -1;
};
const key = (k: string) => Number(keys.has(k));
function ride(dt: number, steer: number, drive: number) {
  if (!mount) return;
  const p = mount.root.position;
  const climb = key("Space") - key("KeyF");
  if ((mount.canFly || magic) && climb > 0 && !flying) {
    if (underRoof(p.x, p.z, 0.65)) {
      warning = performance.now() + 1200;
    } else flying = true;
  }
  heading =
    mount.root.rotation.y =
    mount.yaw -=
      steer * dt * (flying ? 1.65 : 2.26);
  if (drag < 0) look *= Math.exp(-4 * dt);
  const max = isHeli() ? (flying ? 32 : 0) : flying ? 23 : 11;
  if (isHeli() && !flying) drive = 0;
  speed = T.MathUtils.damp(speed, drive < 0 ? drive * 4 : drive * max, 6, dt);
  const x = p.x + Math.sin(heading) * speed * dt,
    z = p.z + Math.cos(heading) * speed * dt;
  function clear(a: number, b: number, y: number) {
    return (
      !blocked(a, b, mount!.radius, y) &&
      (!underRoof(a, b, isHeli() ? 3.72 : 0.65) ||
        y > (Math.abs(a) < 19 ? 21 : 9.5)) &&
      (y > ground(a, b) + 3.5 || free(a, b, mount!.radius))
    );
  }
  if (flying ? clear(x, z, p.y) : free(x, z, mount.radius)) {
    p.x = x;
    p.z = z;
  } else speed = 0;
  const floor = ground(p.x, p.z);
  if (flying) {
    const y = clamp(p.y + climb * 10 * dt, floor, 100);
    if (y >= p.y || clear(p.x, p.z, y)) p.y = y;
    else warning = performance.now() + 900;
    if (
      p.y <= floor + 0.001 &&
      climb <= 0 &&
      free(p.x, p.z, mount.radius) &&
      !underRoof(p.x, p.z, 0.65)
    )
      flying = false;
  }
  if (!flying) p.y = floor;
  mount.animate(dt, Math.abs(speed) / Math.max(1, max), flying);
  trail(dt, magic && flying ? p : undefined, heading);
}
// Sweep towards the nearest clear tangent. A glancing impact retains
// forward motion. A square impact permits steering away even at rest.
function moveAlongEdges(p: T.Vector3, x: number, z: number, r: number) {
  if (!x && !z) return;
  if (free(p.x + x, p.z + z, r)) {
    p.x += x;
    p.z += z;
    contact = false;
    return;
  }
  const length = Math.hypot(x, z);
  let bx = 0,
    bz = 0,
    best = 0;
  function tryStep(a: number, b: number) {
    const progress = x * a + z * b;
    if (progress > best && free(p.x + a, p.z + b, r)) {
      best = progress;
      bx = a;
      bz = b;
    }
  }
  tryStep(x, 0);
  tryStep(0, z);
  for (let i = 1; active && i <= 5; i++) {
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
  if (active) {
    if (
      !contact &&
      Math.abs(speed) > 18 &&
      fraction < 0.45 &&
      Math.random() < 0.14
    ) {
      const state = states.get(active.root);
      if (state) state.damage = Math.min(1, state.damage + 0.009);
    }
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
  contact = true;
}
function update(dt: number) {
  if (lift) {
    animateLift(dt);
    return;
  }
  traffic(dt, (mount?.root || active?.root || hero).position, !!active, free);
  condition(dt);
  const steer = clamp(dx + key("KeyD") - key("KeyA"), -1, 1);
  const drive = clamp((active ? 0 : dy) + key("KeyW") - key("KeyS"), -1, 1);
  if (boating) {
    if (drag < 0) look *= Math.exp(-4 * dt);
    heading -= steer * dt * 1.72;
    speed = T.MathUtils.damp(
      speed,
      key("Space") ? 0 : drive * (drive < 0 ? 6 : 20),
      key("Space") ? 7 : 2.4,
      dt,
    );
    if (!sail(heading, speed, dt)) speed = 0;
    hero.position.copy(boat.position);
    hero.position.y += 0.21;
    hero.rotation.y = heading;
    return;
  }
  if (mount) {
    ride(dt, steer, drive);
    return;
  }
  const p = (active?.root || hero).position;
  let x = 0,
    z = 0;
  if (active) {
    const onRoad =
      p.y <=
      surface(p) +
        0.08 +
        (active.truck
          ? Math.max(...active.wheels.map((w) => w.userData.bump || 0))
          : 0);
    if (onRoad) {
      const wear = states.get(active.root)?.damage ?? 0;
      const factor = 1 - 0.5 * wear * wear;
      const max =
        Math.min(
          upstairs ? 9 : Infinity,
          active.max * (p.z > 15 && !active.truck ? 0.61 : 1),
        ) * factor;
      const brake = key("Space")
        ? 24
        : drive * speed < 0
          ? 17
          : drive === 0
            ? 5
            : 0;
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
    heading = active.yaw;
    if (drag < 0) look *= Math.exp(-4 * dt);
    const asphalt =
      onRoad &&
      !upstairs &&
      !active.truck &&
      p.z < -15 &&
      p.x < 230 &&
      !inRamp(p.x, p.z);
    const motion = heading + slide(dt, steer, speed, asphalt);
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
  if (active) {
    if (contact || p.z >= -15 || p.x >= 230) grip();
    else printTracks(p, heading, active.wheels);
  }
  if (oldZ < -36 && inRamp(p.x, p.z)) upstairs = true;
  if (p.z < -36) upstairs = false;
  if (upstairs && p.x >= 4 && p.x <= 12) {
    if (!workshop && oldZ >= -4.5 && p.z < -4.5) workshop = true;
    else if (workshop && oldZ < -4.5 && p.z >= -4.5) workshop = false;
  }
  let floor = surface(p);
  if (!active) {
    p.y = dock(p.x, p.z) ? 0.4 : floor + 0.05;
    return;
  }
  const heights = active.wheels.map((w) => {
    const { x, z } = w.position;
    const h = active!.truck
      ? bump(
          p.x + x * Math.cos(heading) + z * Math.sin(heading),
          p.z - x * Math.sin(heading) + z * Math.cos(heading),
        )
      : 0;
    w.userData.bump = h;
    return h;
  });
  const avg = heights.reduce((a, b) => a + b) / 4;
  floor += avg;
  const prev = p.y;
  vy -= 22 * dt;
  p.y += vy * dt;
  if (upstairs || (oldZ >= -36 && p.z < -36 && Math.abs(p.x + 7.5) < 3.5)) {
    p.y = floor;
    vy = 0;
  } else if (p.y <= floor) {
    p.y = floor;
    vy = avg > 0 ? 0 : clamp((floor - prev) / dt, 0, 10);
  }
  const sin = Math.sin(heading),
    cos = Math.cos(heading);
  const slope = (a: number, b: number) =>
    Math.atan2(ground(p.x + a, p.z + b) - ground(p.x - a, p.z - b), 2);
  const internal =
    upstairs && !workshop && Math.abs(p.x - 8) <= 4 && Math.abs(p.z) <= 4.5;
  const incline = internal
    ? Math.atan(5.6 / 9)
    : upstairs && inRamp(p.x, p.z)
      ? -0.337
      : 0;
  const rot = active.root.rotation;
  rot.y = heading;
  rot.x = T.MathUtils.damp(
    rot.x,
    p.y > floor + 0.05
      ? -Math.atan2(vy, Math.abs(speed) + 1)
      : -slope(sin, cos) +
          Math.atan2(heights[0] + heights[2] - heights[1] - heights[3], 6.16) +
          cos * incline,
    10,
    dt,
  );
  rot.z = T.MathUtils.damp(
    rot.z,
    slope(cos, -sin) +
      sin * incline +
      Math.atan2(heights[2] + heights[3] - heights[0] - heights[1], 5.6),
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
function draw() {
  indicators();
  const p = (mount?.root || active?.root || hero).position,
    angle = heading + look;
  const target = p.clone();
  target.y += boating
    ? 1.35
    : mount
      ? 1.85
      : active
        ? active.truck
          ? 1.55
          : 1
        : 1.23;
  const far = boating
    ? 8.3
    : upstairs
      ? 7.2
      : isHeli()
        ? 11
        : mount
          ? 7
          : active
            ? 8.6
            : 4.7;
  const dir = new T.Vector3(
    -Math.sin(angle),
    Math.tan(pitch) +
      (upstairs && !workshop && Math.abs(p.x - 8) < 4 && Math.abs(p.z) < 5
        ? Math.max(0, Math.cos(angle) * 0.55)
        : 0),
    -Math.cos(angle),
  );
  camera.position.copy(target).addScaledVector(dir, 0.25);
  for (let i = 0.3; i <= far + 0.01; i += 0.2) {
    const q = target.clone().addScaledVector(dir, i);
    if (
      (upstairs &&
        (q.y > 19.12 ||
          (!workshop &&
            q.y > 13.45 &&
            !(Math.abs(q.x - 8) < 4 && Math.abs(q.z) < 4.5) &&
            p.y < 11) ||
          (Math.abs(q.x - 8) < 4 &&
            Math.abs(q.z) < 4.5 &&
            q.y < 8.6 + ((4.5 - q.z) * 5.6) / 9))) ||
      (!upstairs &&
        inRamp(q.x, q.z) &&
        Math.abs(q.y - rampHeight(q.z) + 0.16) < 0.36) ||
      blocked(q.x, q.z, 0.18, q.y) ||
      (flying &&
        underRoof(q.x, q.z) &&
        q.y < (Math.abs(q.x) < 19 ? 21 : 9.5)) ||
      q.y < ground(q.x, q.z) + 0.25
    )
      break;
    camera.position.copy(q);
  }
  camera.lookAt(target);
  if (lift) {
    camera.position.set(0, 3.8, 0);
    camera.lookAt(lift.car.root.position.clone().add(new T.Vector3(0, 1.3, 0)));
  }
  if (first && !lift) {
    camera.position.copy(p);
    camera.position.y += active
      ? active.truck
        ? 2.45
        : 1.32
      : mount
        ? isHeli()
          ? 1.85
          : 2.68
        : 1.81;
    camera.rotation.set(
      0.16 - pitch - (active?.root.rotation.x || 0),
      angle + pi,
      0,
      "YXZ",
    );
  }
  door =
    flying || lift
      ? undefined
      : doors.find((d) => Math.hypot(p.x - d.x, p.z - d.z) < 9);
  ui("visit").hidden = !door;
  ui("visit").textContent = door ? "E · " + door.name : "";
  followLight(p);
  const time = performance.now() * 0.001;
  waterFrame(time, boating ? speed : 0);
  animateMud(time);
  wildlife(time, p);
  spray(time, active, speed);
  dragonFrame(time, p);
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
          : workshop
            ? "2. OG · Werkstatt"
            : upstairs
              ? Math.abs(p.x - 8) < 4 && Math.abs(p.z) <= 4.5
                ? "Rampe · Service"
                : "1. OG · Waschhalle"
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
                              ? "Monster-Garage"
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
      : "Aussteigen"
    : "Einsteigen · " + (next?.name ?? "");
  ui("pedals").style.display = active ? "flex" : "none";
  const horse = mount || (!active && animal());
  if (horse) {
    action.hidden = false;
    action.textContent = mount
      ? flying
        ? "Flug · " + Math.round(p.y - ground(p.x, p.z)) + " m"
        : isHeli()
          ? "Aussteigen"
          : "Absteigen"
      : (horse.index === 4 ? "Einsteigen · " : "Aufsteigen · ") + horse.name;
    if (mount && performance.now() < warning)
      action.textContent = flying
        ? "Freie Landefläche suchen"
        : underRoof(p.x, p.z, 0.65)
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
  const model = mount?.root || active?.root || hero,
    visible = model.visible;
  if (first && !lift) model.visible = false;
  renderer.render(scene, camera);
  model.visible = visible;
}
let last = performance.now();
function frame(now: number) {
  let remaining = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (start.hidden) {
    const p = (active?.root || mount?.root || hero).position;
    const song =
      mount && !isHeli()
        ? "ride"
        : p.z < 15
          ? "city"
          : p.x < 12 && p.z < 575
            ? "metal"
            : "ride";
    mix(song, Math.abs(slip), menu.open || !portal.hidden || !!lift);
  }
  if (!start.hidden && previewDirty) preview();
  if (!start.hidden || !portal.hidden) {
    requestAnimationFrame(frame);
    return;
  }
  life(remaining);
  if (menu.open) {
    menu.render(remaining);
    requestAnimationFrame(frame);
    return;
  }
  while (remaining > 0) {
    const dt = Math.min(remaining, 1 / 120);
    update(dt);
    remaining -= dt;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
