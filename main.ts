import * as T from "three";
import { scene, ground, blocked, clamp, followLight, pi } from "./world";
import { hero, walk, cars } from "./models";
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
function reset() {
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
reset();
function free(x: number, z: number, r: number) {
  return (
    !blocked(x, z, r) &&
    cars.every(
      (c) =>
        c === active ||
        Math.hypot(x - c.root.position.x, z - c.root.position.z) > r + c.radius,
    )
  );
}
function nearby() {
  return cars.find(
    (c) => hero.position.distanceTo(c.root.position) < c.radius + 1.6,
  );
}
let warning = 0;
function change() {
  if (!active) {
    active = nearby();
    if (!active) return;
    hero.visible = false;
    heading = active.yaw;
    look = 0;
    speed = vy = 0;
  } else {
    if (
      Math.abs(speed) > 1 ||
      active.root.position.y >
        ground(active.root.position.x, active.root.position.z) + 0.1
    ) {
      warning = performance.now() + 1400;
      return;
    }
    const p = active.root.position;
    for (let i = 0; i < 16; i++) {
      const a = active.yaw + pi / 2 + (i * pi) / 8,
        x = p.x + Math.sin(a) * (active.radius + 0.94),
        z = p.z + Math.cos(a) * (active.radius + 0.94);
      if (!free(x, z, 0.41) || Math.abs(ground(x, z) - p.y) > 1.25) continue;
      hero.position.set(x, ground(x, z) + 0.05, z);
      hero.visible = true;
      active = undefined;
      heading += look;
      look = 0;
      warning = 0;
      return;
    }
    warning = performance.now() + 1400;
  }
}
ui("action").onclick = change;
window.onkeydown = (e) => {
  if (e.code === "Space") e.preventDefault();
  if (!e.repeat && e.code === "KeyE") change();
  if (e.code === "KeyR") reset();
  keys.add(e.code);
};
window.onkeyup = (e) => keys.delete(e.code);
let drag = -1,
  px = 0,
  py = 0,
  padId = -1;
canvas.onpointerdown = (e) => {
  drag = e.pointerId;
  canvas.setPointerCapture(drag);
  px = e.clientX;
  py = e.clientY;
};
canvas.onpointermove = (e) => {
  if (drag !== e.pointerId) return;
  const delta = (e.clientX - px) * 0.006;
  if (active) look -= delta;
  else heading -= delta;
  pitch = clamp(pitch + (e.clientY - py) * 0.004, -0.05, 0.55);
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
function update(dt: number) {
  const steer = clamp(dx + key("KeyD") - key("KeyA"), -1, 1);
  const drive = clamp((active ? 0 : dy) + key("KeyW") - key("KeyS"), -1, 1);
  const p = (active?.root || hero).position;
  let x = 0,
    z = 0;
  if (active) {
    const onRoad = p.y <= ground(p.x, p.z) + 0.015;
    if (onRoad) {
      const max = active.max * (p.z > 15 && !active.truck ? 0.61 : 1);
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
      speed = clamp(speed, -9, max);
      active.yaw -=
        steer * dt * clamp(speed / 4, -1, 1) * (2.2 - Math.abs(speed) * 0.025);
    }
    heading = active.yaw;
    if (drag < 0) look *= Math.exp(-4 * dt);
    x = Math.sin(heading) * speed * dt;
    z = Math.cos(heading) * speed * dt;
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
  if (free(p.x + x, p.z + z, r)) {
    p.x += x;
    p.z += z;
  } else if (active) speed = 0;
  else if (free(p.x + x, p.z, r)) p.x += x;
  else if (free(p.x, p.z + z, r)) p.z += z;
  const floor = ground(p.x, p.z);
  if (!active) {
    p.y = floor + 0.05;
    return;
  }
  const prev = p.y;
  vy -= 22 * dt;
  p.y += vy * dt;
  if (p.y <= floor) {
    p.y = floor;
    vy = Math.max(0, (floor - prev) / dt);
  }
  const sin = Math.sin(heading),
    cos = Math.cos(heading);
  const slope = (a: number, b: number) =>
    Math.atan2(ground(p.x + a, p.z + b) - ground(p.x - a, p.z - b), 2);
  const rot = active.root.rotation;
  rot.y = heading;
  rot.x = T.MathUtils.damp(
    rot.x,
    p.y > floor + 0.05
      ? -Math.atan2(vy, Math.abs(speed) + 1)
      : -slope(sin, cos),
    10,
    dt,
  );
  rot.z = T.MathUtils.damp(rot.z, slope(cos, -sin), 10, dt);
}
function draw() {
  const p = (active?.root || hero).position,
    angle = heading + look;
  const target = p.clone();
  target.y += active ? (active.truck ? 1.55 : 1) : 1.23;
  const far = active ? 8.6 : 4.7;
  const dir = new T.Vector3(
    -Math.sin(angle),
    Math.tan(pitch),
    -Math.cos(angle),
  );
  camera.position.copy(target).addScaledVector(dir, 0.25);
  for (let i = 0.3; i <= far + 0.01; i += 0.2) {
    const q = target.clone().addScaledVector(dir, i);
    if (blocked(q.x, q.z, 0.18) || q.y < ground(q.x, q.z) + 0.25) break;
    camera.position.copy(q);
  }
  camera.lookAt(target);
  followLight(p);
  ui("zone").textContent =
    Math.abs(p.z) < 13 && Math.abs(p.x) < 16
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
  renderer.render(scene, camera);
}
let last = performance.now();
function frame(now: number) {
  let remaining = Math.min(0.1, (now - last) / 1000);
  last = now;
  while (remaining > 0) {
    const dt = Math.min(remaining, 1 / 120);
    update(dt);
    remaining -= dt;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
