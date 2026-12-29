import * as T from "three";
import {
  scene,
  part,
  pi,
  steel,
  glass,
  black,
  white,
  orange,
  batch,
  sign,
} from "./world";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const round = new RoundedBoxGeometry(1, 1, 1, 2, 0.14),
  disk = new T.CylinderGeometry(0.5, 0.5, 1, 24);
const chrome = 0xb6c1cc;
function group(p: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
export const hero = group(scene);
const suit = 0x203046;
const torso = group(hero, 0, 0.92, 0);
part(torso, 0, 0.34, 0, 0.51, 0.66, 0.31, suit, round);
part(torso, 0, 0.48, 0, 0.53, 0.15, 0.33, orange, round);
part(torso, 0, 0.86, 0, 0.41, 0.45, 0.43, white, round);
part(torso, 0, 0.86, 0.077, 0.425, 0.19, 0.39, black, round);
part(torso, 0, 0.88, 0, 0.093, 0.45, 0.45, orange, round);
sign(torso, "MW", 0, 0.29, -0.16, 0.33, 0.13, pi);
const limbs = [-1, 1].map((s) => {
  const arm = group(torso, s * 0.33, 0.56),
    leg = group(hero, s * 0.145, 0.94),
    knee = group(leg, 0, -0.415);
  part(arm, 0, -0.18, 0, 0.16, 0.43, 0.21, orange, round);
  part(arm, 0, -0.49, 0.07, 0.155, 0.31, 0.17, suit, round).rotation.x = -0.42;
  part(arm, 0, -0.65, 0.15, 0.17, 0.18, 0.18, black, round);
  part(leg, 0, -0.2, 0, 0.22, 0.46, 0.25, suit, round);
  part(knee, 0, -0.2, 0, 0.2, 0.44, 0.215, suit, round);
  part(knee, 0, -0.43, 0.05, 0.22, 0.16, 0.34, black, round);
  return { arm, leg, knee, s };
});
export function walk(phase: number, moving: number) {
  torso.position.y = 0.92 + Math.abs(Math.sin(phase)) * 0.05 * moving;
  for (const { arm, leg, knee, s } of limbs) {
    arm.rotation.x = s * Math.sin(phase) * 0.6 * moving;
    leg.rotation.x = -arm.rotation.x;
    knee.rotation.x = Math.max(0, -s * Math.cos(phase)) * 0.85 * moving;
  }
}
function vehicle(
  name: string,
  x: number,
  z: number,
  color: number,
  accent: number,
  variant: number,
) {
  const truck = z > 0,
    root = group(scene, x, 0, z),
    body = group(root),
    wheels: T.Group[] = [];
  const yaw = truck ? 0 : pi,
    r = truck ? 0.88 : 0.41,
    axle = truck ? 1.54 : 1.39,
    width = truck ? 1.4 : 0.91,
    h = truck ? 1.49 : 0.53;
  root.rotation.order = "YXZ";
  root.rotation.y = yaw;
  const paint = (
    x: number,
    y: number,
    z: number,
    w: number,
    b: number,
    l: number,
    c = color,
  ) => part(body, x, h + y, z, w, b, l, c, round);
  paint(0, -0.21, 0, 1.9, 0.32, 4.36, black);
  paint(0, 0.1, 0, 2.1, truck ? 0.72 : 0.51, 4.54);
  paint(
    0,
    0.49,
    -0.22,
    1.83,
    truck ? 0.88 : variant === 2 ? 0.51 : 0.66,
    2.13,
    glass,
  );
  paint(0, truck ? 0.97 : variant === 2 ? 0.77 : 0.84, -0.29, 1.86, 0.13, 1.94);
  paint(0, 0.05, 2.27, 1.15, 0.29, 0.12, black);
  paint(0, -0.19, 2.29, 2.08, 0.14, 0.15, steel);
  for (const s of [-1, 1]) {
    paint(
      0.76 * s,
      0.11,
      2.27,
      0.45,
      0.18,
      0.09,
      0xfffbd0,
    ).material.emissive.setHex(0xffedb5);
    paint(
      0.69 * s,
      0.08,
      -2.27,
      0.63,
      0.17,
      0.1,
      0xe81322,
    ).material.emissive.setHex(0x9b0808);
    paint(0.24 * s, truck ? 0.47 : 0.36, 1.52, 0.23, 0.04, 1.36, accent);
    paint(s * 1.05, 0.08, 0, 0.05, 0.13, 4.12, accent);
    paint(s * 0.87, 0.58, -1.15, 0.15, truck ? 0.8 : 0.51, 0.19);
    paint(s * 0.86, 0.55, 0.72, 0.11, truck ? 0.84 : 0.46, 0.14).rotation.x =
      -0.27;
    paint(s, 0.48, 0.42, 0.3, 0.11, 0.21, black);
    paint(0.6 * s, -0.22, -2.32, 0.19, 0.19, 0.31, chrome);
    if (truck) {
      paint(0.9 * s, 0.56, -1.48, 0.18, 1.22, 0.19, chrome);
      paint(0.9 * s, 1.14, -1.48, 0.2, 0.08, 0.2, black);
      paint(0.76 * s, -0.46, 0, 0.16, 0.15, 3.8, accent);
    } else {
      paint(
        0.73 * s,
        0.55,
        -1.91,
        0.1,
        variant === 2 ? 0.84 : 0.55,
        0.12,
        steel,
      );
      paint(s * 1.05, -0.16, 0, 0.14, 0.09, 4, accent);
    }
    for (const t of [-1, 1]) {
      const wheel = group(root, s * width, r, t * axle);
      wheels.push(wheel);
      function ring(offset: number, d: number, w: number, c: number) {
        part(wheel, s * offset, 0, 0, d, w, d, c, disk).rotation.z = pi / 2;
      }
      ring(0, 1.93 * r, truck ? 0.86 : 0.39, black);
      ring(truck ? 0.44 : 0.2, r * 1.15, 0.045, steel);
      ring(truck ? 0.47 : 0.23, r * 0.92, 0.05, accent);
      ring(truck ? 0.5 : 0.26, r * 0.52, 0.06, black);
      for (let j = 0; j < 20; j++) {
        const a = (j * pi) / 10;
        if (truck)
          part(
            wheel,
            0,
            r * 0.95 * Math.cos(a),
            r * 0.95 * Math.sin(a),
            0.92,
            0.1,
            0.18,
            0x23252b,
          ).rotation.set(a, 0.24 * (j % 2 ? 1 : -1), 0);
        if (j % 4 === 0)
          part(
            wheel,
            (truck ? 0.54 : 0.3) * s,
            0.33 * r * Math.cos(a),
            0.33 * r * Math.sin(a),
            0.04,
            r * 0.34,
            0.08,
            chrome,
          ).rotation.x = a;
      }
      batch(wheel);
      if (truck) {
        paint(s * 0.78, -0.52, t * axle, 0.21, 0.9, 0.21, accent).rotation.z =
          s * 0.35;
        paint(s, -0.56, t * 0.86, 0.13, 0.12, 1.9, chrome).rotation.x =
          t * 0.31;
      }
    }
    if (truck) paint(0, r - h, s * axle, 2.9, 0.22, 0.22, steel);
  }
  if (!truck)
    paint(0, variant === 2 ? 0.98 : 0.8, -1.95, 2.42, 0.09, 0.46, accent);
  if (variant === 3) paint(0, 0.46, 1.25, 0.78, 0.28, 0.7, black);
  if (variant === 1)
    for (let i = -2; i <= 2; i++)
      paint(i * 0.32, 1.16, 0.46, 0.26, 0.23, 0.19, 0xfffbd0);
  sign(body, name, 0, h + 0.1, -2.29, 0.71, 0.18, pi);
  batch(body);
  return {
    name,
    root,
    wheels,
    yaw,
    truck,
    r,
    radius: truck ? 2.36 : 2.08,
    home: new T.Vector3(x, 0, z),
    max: [25, 28, 40, 35][variant],
  };
}
export const cars = [
  vehicle("TITAN", 6, 6, orange, black, 0),
  vehicle("VORTEX", -6, 6, 0x5935cc, 0xc0ff38, 1),
  vehicle("PULSE", 6, -6, 0x04cddb, 0xff2870, 2),
  vehicle("FURY", -6, -6, 0xce192a, white, 3),
];

// Soft contact shadows also work with the battery preset.
const mask = document.createElement("canvas");
mask.width = mask.height = 128;
const ctx = mask.getContext("2d")!,
  gradient = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
gradient.addColorStop(0, "#000c");
gradient.addColorStop(0.6, "#0008");
gradient.addColorStop(1, "#0000");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 128, 128);
const shadow = new T.MeshBasicMaterial({
  map: new T.CanvasTexture(mask),
  transparent: true,
  depthWrite: false,
});
for (const obj of [hero, ...cars.map((c) => c.root)]) {
  const m = new T.Mesh(
    new T.PlaneGeometry(obj === hero ? 1.4 : 5, obj === hero ? 1 : 6.4),
    shadow,
  );
  m.rotation.x = -pi / 2;
  m.position.y = obj === hero ? 0.022 : 0.08;
  obj.add(m);
}

export function riderPose(mounted: boolean) {
  walk(0, 0);
  for (const { arm, leg, knee, s } of limbs) {
    leg.position.x = s * (mounted ? 0.31 : 0.145);
    leg.rotation.z = mounted ? s * 0.38 : 0;
    leg.rotation.x = mounted ? -0.75 : 0;
    knee.rotation.x = mounted ? 1 : 0;
    arm.rotation.x = mounted ? -0.84 : 0;
  }
}

const oval = new T.SphereGeometry(0.5, 16, 12);
const cone = new T.ConeGeometry(0.5, 1, 16);
function horse(index: number, name: string, coat: number, mane: number) {
  const root = group(scene, 29 + 6 * index, 0, -2.25),
    body = group(root),
    head = group(body, 0, 1.47, 0.53);
  const gold = 0xf7b733,
    hoof = 0x28222b,
    leather = 0x5d301e;
  const shape = (
    g: T.Group,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => part(g, x, y, z, w, h, d, c, oval);
  shape(body, 0, 1.31, 0, 0.84, 0.83, 1.99, coat);
  shape(body, 0, 1.35, -0.61, 0.85, 0.85, 0.91, coat);
  shape(body, 0, 1.56, 0, 0.94, 0.46, 0.91, index === 0 ? 0x19545e : 0x783c94);
  part(body, 0, 1.77, 0, 0.72, 0.15, 0.62, leather, round);
  shape(head, 0, 0.33, 0.28, 0.52, 1.32, 0.66, coat).rotation.x = 0.49;
  shape(head, 0, 0.85, 0.58, 0.47, 0.52, 0.67, coat);
  shape(head, 0, 0.72, 0.84, 0.37, 0.38, 0.72, coat).rotation.x = 0.48;
  shape(head, 0, 0.58, 1.1, 0.39, 0.33, 0.34, index ? 0xe9bfd7 : 0x542a20);
  shape(head, 0, 0.64, 1, 0.415, 0.375, 0.095, leather).rotation.x = 0.4;
  if (index)
    part(head, 0, 1.28, 0.92, 0.17, 0.73, 0.17, gold, cone).rotation.x = 0.52;
  for (let i = 0; i < 8; i++) {
    const c = index ? [mane, 0x82e6f4, 0xffaacc][i % 3] : mane;
    shape(
      head,
      0,
      0.15 + i * 0.114,
      -0.12 + i * 0.071,
      0.29,
      0.45,
      0.21,
      c,
    ).rotation.x = 0.28;
    shape(
      body,
      ((i % 3) - 1) * 0.063,
      1.48 - i * 0.12,
      -1 - i * 0.047,
      0.23,
      0.49,
      0.25,
      c,
    ).rotation.x = 0.32;
  }
  const legs: { leg: T.Group; shin: T.Group; s: number; t: number }[] = [],
    wings: { wing: T.Group; s: number }[] = [];
  for (const s of [-1, 1]) {
    part(head, s * 0.15, 1.17, 0.49, 0.15, 0.33, 0.15, coat, cone).rotation.z =
      -s * 0.18;
    shape(head, s * 0.207, 0.907, 0.74, 0.087, 0.11, 0.11, black);
    shape(head, s * 0.113, 0.61, 1.231, 0.055, 0.06, 0.053, hoof);
    for (const t of [-1, 1]) {
      const leg = group(root, s * 0.245, 1.35, t * 0.615),
        shin = group(leg, 0, -0.64, 0);
      shape(leg, 0, -0.22, 0, 0.31, 0.89, t < 0 ? 0.46 : 0.34, coat);
      shape(shin, 0, -0.28, 0, 0.155, 0.74, 0.18, coat);
      shape(shin, 0, -0.49, 0, 0.17, 0.25, 0.19, white);
      part(shin, 0, -0.615, 0.035, 0.194, 0.17, 0.26, hoof, round);
      legs.push({ leg, shin, s, t });
    }
    if (index === 2) {
      const wing = group(body, s * 0.35, 1.55, 0.28);
      for (let i = 0; i < 10; i++) {
        const feather = shape(
          wing,
          s * (0.42 + 0.157 * i),
          0.03 * i,
          -0.56 + i * 0.085,
          0.44,
          0.17,
          1.55 - i * 0.045,
          i % 2 ? 0x99defa : 0xf8f2ff,
        );
        feather.rotation.y = -s * (0.12 + i * 0.088);
      }
      shape(wing, s * 0.87, 0.17, 0.09, 1.8, 0.33, 0.64, mane).rotation.z =
        s * 0.16;
      batch(wing);
      wings.push({ wing, s });
    }
  }
  batch(head);
  batch(body);
  const shade = new T.Mesh(new T.PlaneGeometry(2.2, 3.2), shadow);
  shade.rotation.x = -pi / 2;
  shade.position.y = 0.065;
  root.add(shade);
  let cycle = 0;
  function animate(dt: number, pace: number, flying: boolean) {
    cycle += dt * (flying ? 6 : 3 + pace * 9);
    shade.visible = !flying;
    body.position.y = flying
      ? 0.065 * Math.sin(cycle)
      : 0.06 * pace * Math.abs(Math.sin(cycle));
    head.rotation.x = 0.075 * Math.cos(cycle) * pace;
    for (const { leg, shin, s, t } of legs) {
      const step = Math.sin(cycle) * s * t;
      leg.rotation.x = flying ? 0.4 : 0.52 * pace * step;
      shin.rotation.x = flying
        ? 0.62
        : Math.max(0, Math.cos(cycle) * s * t) * pace * 0.67;
    }
    for (const { wing, s } of wings) {
      wing.scale.x = flying ? 1 : 0.48;
      wing.rotation.z = s * (flying ? 0.56 * Math.sin(cycle) : 0.3);
      wing.rotation.y = s * (flying ? 0 : 1.26);
    }
  }
  animate(0, 0, false);
  return {
    name,
    root,
    animate,
    home: root.position.clone(),
    yaw: 0,
    radius: 1.49,
    canFly: index === 2,
  };
}
export const horses = [
  horse(0, "Pferd", 0xa55429, 0x362022),
  horse(1, "Einhorn", 0xfff6e8, 0xf167b0),
  horse(2, "Alihorn", 0xd9eaff, 0x7761df),
];
