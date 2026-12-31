import {honey} from "./honey";
import {jet} from "./eurofighter";
import {festivalTruck} from "./specials";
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
  disk = new T.CylinderGeometry(0.5, 0.5, 1, 20);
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
const oval = new T.SphereGeometry(0.5, 16, 12);
const cone = new T.ConeGeometry(0.5, 1, 16);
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
  const lacquer=new T.MeshStandardMaterial({color,roughness:.24,metalness:.31});
  root.userData.paintId=lacquer.uuid;
  lacquer.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 sight=normalize(vViewPosition);
      vec3 mirrorRay=(vec4(reflect(-sight,normal),0.)*viewMatrix).xyz;
      float horizon=1.-smoothstep(.015,.14,abs(mirrorRay.y-.21));
      float sheen=pow(1.-clamp(dot(normal,sight),0.,1.),3.);
      outgoingLight+=vec3(.48,.75,1.)*(.25*horizon+.34*sheen);
      outgoingLight+=vec3(1.,.86,.63)*pow(max(dot(mirrorRay,normalize(vec3(-.64,1.,.5))),0.),72.);
      #include <opaque_fragment>`);
  };
  // Recessed exhausts and rear diffuser.
  for(const side of [-1,1]){
    part(body,side*.67,h-.23,-2.422,.17,.092,.03,black);
    for(let i=0;i<3;i++)
      part(body,side*(.09+i*.148),h-.245,-2.214,.05,.18,.27,black);
  }
  const paint = (
    x: number,
    y: number,
    z: number,
    w: number,
    b: number,
    l: number,
    c = color,
  ) => {
    const m=part(body,x,h+y,z,w,b,l,c,round);
    if(c===color)m.material=lacquer;
    return m;
  };
  for (const s of [-1, 1]) {
    paint(s * 1.14, 0.47, 0.86, 0.27, 0.15, 0.25, chrome);
    paint(s * 1.14, 0.47, 0.735, 0.216, 0.12, 0.04, glass);
    paint(s * 0.82, 0.04, -2.283, 0.39, 0.17, 0.08, 0xff293a);
    paint(s * 0.82, 0.082, -2.33, 0.33, 0.041, 0.018, 0xffac80);
    paint(s * 0.67, -0.23, -2.26, 0.24, 0.15, 0.31, chrome);
  }
  paint(0, -0.21, 0, 1.9, 0.32, 4.36, black);
  paint(0, 0.1, 0, 2.1, truck ? 0.72 : 0.51, 4.54);
  const special = [2, 4, 5, 6, 7, 9, 10, 11, 13, 19].includes(variant);
  // Vary the greenhouse, beltline and wheel arches independently of the wheelbase.
  if ([2, 4, 5, 9, 13, 19].includes(variant)) {
    const width = variant === 4 ? 1.12 : variant === 5 ? 1.82 : 1.55;
    const height = truck ? 1.58 : variant === 2 ? 0.82 : 1.17;
    const center = variant === 4 ? 0.22 : -0.14;
    part(
      body,
      0,
      h + (truck ? 0.48 : 0.31),
      center,
      width,
      height,
      2.77,
      glass,
      oval,
    );
    part(
      body,
      0,
      h + (truck ? 0.48 : 0.31),
      center - 0.25,
      width + 0.04,
      height + 0.06,
      2.38,
      color,
      oval,
    );
    for (const s of [-1, 1]) {
      part(
        body,
        s * 0.92,
        h + 0.19,
        1.42,
        0.51,
        truck ? 0.98 : 0.71,
        1.97,
        color,
        oval,
      );
      paint(s * 1.04, 0.22, -0.43, 0.17, 0.42, 1.37, accent).rotation.x = 0.17;
    }
  }
  if (variant === 10 || variant === 6) {
    const cabin = round.clone(),
      pos = cabin.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const level = pos.getY(i) + 0.5;
      pos.setX(i, pos.getX(i) * (1 - level * 0.23));
      pos.setZ(i, pos.getZ(i) * (1 - level * 0.52) - level * 0.085);
    }
    cabin.computeVertexNormals();
    part(
      body,
      0,
      h + 0.66,
      variant === 6 ? -0.78 : -0.15,
      1.94,
      variant === 6 ? 1.05 : 0.63,
      variant === 6 ? 1.65 : 2.86,
      glass,
      cabin,
    );
    paint(
      0,
      variant === 6 ? 1.18 : 0.97,
      variant === 6 ? -0.94 : -0.39,
      1.56,
      0.11,
      variant === 6 ? 0.87 : 1.45,
      accent,
    );
  }
  if (!special) {
    paint(
      0,
      0.49,
      -0.22,
      1.83,
      truck ? 0.88 : variant === 2 ? 0.51 : 0.66,
      2.13,
      glass,
    );
    paint(
      0,
      truck ? 0.97 : variant === 2 ? 0.77 : 0.84,
      -0.29,
      1.86,
      0.13,
      1.94,
    );
  }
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
    if (!special) {
      paint(s * 0.87, 0.58, -1.15, 0.15, truck ? 0.8 : 0.51, 0.19);
      paint(s * 0.86, 0.55, 0.72, 0.11, truck ? 0.84 : 0.46, 0.14).rotation.x =
        -0.27;
    }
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
      ring(truck ? .425 : .19,r*1.34,.04,chrome);
      ring(truck ? .57 : .33,r*.27,.055,chrome);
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
  // Distinct silhouettes and equipment, all in local chassis coordinates.
  const spike = (
    x: number,
    y: number,
    z: number,
    size: number,
    c: number,
    lean = 0,
  ) => {
    part(
      body,
      x,
      h + y,
      z,
      size * 0.39,
      size,
      size * 0.39,
      c,
      cone,
    ).rotation.z = lean;
  };
  const jet = (x: number, y: number, z: number, radius: number) => {
    for (const [offset, scale, c] of [
      [0, 1, steel],
      [-0.65, 0.85, chrome],
      [-0.71, 0.66, accent],
      [-0.77, 0.38, white],
    ]) {
      const m = part(
        body,
        x,
        h + y,
        z + offset * radius,
        radius * scale,
        offset === 0 ? 1.32 * radius : 0.1,
        radius * scale,
        c,
        disk,
      );
      m.rotation.x = pi / 2;
    }
  };
  for (const s of [-1, 1]) {
    switch (variant) {
      case 0: // Titan: roll cage and bed
        paint(s * 0.94, 0.75, -1.34, 0.14, 1.3, 0.16, black).rotation.x = 0.55;
        paint(s * 0.8, 0.58, -1.84, 0.22, 0.35, 0.85, black);
        break;
      case 1:
        for (let i = 0; i < 4; i++)
          spike(s * 0.98, 0.73, -1.8 + i * 0.35, 0.7, accent, -s * 0.55);
        break;
      case 2:
        paint(s * 1.04, 0.81, -1.86, 0.11, 0.62, 0.7, accent).rotation.z =
          -s * 0.32;
        break;
      case 3:
        for (let i = 0; i < 3; i++)
          paint(
            s * 1.09,
            0.22,
            -0.92 + i * 0.22,
            0.12,
            0.43,
            0.09,
            black,
          ).rotation.x = -0.44;
        break;
      case 4: // jet
        jet(s * 1.08, 0.54, -1.54, 0.9);
        paint(s * 1.19, 0.97, -1.8, 0.1, 1.06, 0.86, accent).rotation.z =
          -s * 0.33;
        break;
      case 5: // manta
        paint(s * 1.21, 0.42, -0.57, 0.92, 0.16, 2.38, accent).rotation.set(
          0.21,
          -s * 0.35,
          s * 0.28,
        );
        paint(s * 0.67, 0.51, 1.72, 0.44, 0.16, 1.55).rotation.x = 0.19;
        break;
      case 6: // hot rod
        for (let j = 0; j < 4; j++)
          paint(
            s * (0.55 + j * 0.12),
            0.76,
            0.98 + j * 0.27,
            0.17,
            0.94,
            0.18,
            chrome,
          ).rotation.z = -s * 0.5;
        paint(s * 1.13, 0.09, -0.13, 0.2, 0.24, 1.74, chrome);
        break;
      case 7: // bubble
        part(body, s * 0.67, h + 0.25, -1.56, 1.24, 1.34, 1.6, accent, oval);
        jet(s * 0.7, 0.32, -1.99, 0.53);
        break;
      case 8: // rally
        for (let j = 0; j < 2; j++)
          paint(s * (0.2 + j * 0.4), 0.46, 2.18, 0.35, 0.36, 0.25, 0xfffbd0);
        paint(s * 0.91, 1.06, 0, 0.09, 0.13, 2.05, chrome);
        break;
      case 9: // dragon
        for (let j = 0; j < 6; j++)
          spike(
            s * 0.87,
            0.53,
            -2 + j * 0.38,
            0.86 - j * 0.07,
            accent,
            -s * 0.85,
          );
        break;
      case 10: // cyber
        for (let j = 0; j < 6; j++)
          paint(
            s * 1.09,
            0.13,
            -1.08 + j * 0.38,
            0.12,
            0.49,
            0.15,
            accent,
          ).rotation.x = 0.54;
        jet(s * 0.84, 0.47, -1.79, 0.54);
        break;
      case 11: // roadster
        part(
          body,
          s * 0.5,
          h + 0.7,
          -0.53,
          0.1,
          0.1,
          0.1,
          chrome,
          new T.TorusGeometry(3.9, 0.7, 6, 20),
        );
        paint(s * 0.52, 0.49, -0.13, 0.59, 0.65, 0.3, black);
        break;
      case 12: // bull
        paint(s * 1.08, 1.06, 0.2, 0.96, 0.29, 0.37, white).rotation.z =
          s * 0.31;
        spike(s * 1.55, 1.57, 0.2, 1.05, white, -s * 0.28);
        paint(s * 0.83, 0.14, 2.43, 0.22, 0.87, 0.19, steel);
        break;
      case 13: // shark
        for (let j = 0; j < 7; j++)
          spike(s * 1.05, 0.05, -0.27 + j * 0.36, 0.41, white, pi);
        paint(s * 1.05, 0.43, 1.58, 0.18, 0.21, 0.56, black).rotation.x = 0.33;
        paint(s * 1.29, 0.53, -1.74, 1.04, 0.11, 0.95, accent).rotation.y =
          -s * 0.58;
        break;
      case 14: // rescue
        paint(
          s * 0.59,
          1.25,
          0.25,
          0.83,
          0.3,
          0.43,
          s > 0 ? 0x206bff : 0xff2020,
        );
        for (let j = 0; j < 6; j++)
          paint(s * 1.05, 0.81, -2 + j * 0.19, 0.12, 0.86, 0.06, chrome);
        break;
      case 15: // scorpion
        paint(s * 1.14, 0.28, 2.25, 0.47, 0.54, 0.97, accent).rotation.y =
          s * 0.39;
        spike(s * 0.98, 0.36, 2.73, 0.63, white, pi);
        break;
      case 16: // ice
        for (let j = 0; j < 4; j++)
          spike(
            s * 0.68,
            1.03,
            -2 + j * 0.29,
            1.5 - j * 0.24,
            j % 2 ? white : accent,
            s * 0.31,
          );
        break;
      case 17: // expedition
        paint(s * 0.94, 1.21, -0.5, 0.1, 0.24, 2.36, steel);
        paint(s * 0.55, 1.41, -0.39, 0.83, 0.41, 1.1, accent);
        paint(s * 0.91, 0.38, 2.37, 0.17, 1.16, 0.19, steel);
        break;
      case 18: // wasp
        for (let j = 0; j < 3; j++)
          paint(
            s * 0.86,
            1.29,
            -1.67 + j * 0.51,
            0.17,
            1.61,
            0.39,
            accent,
          ).rotation.set(-0.37, 0, -s * 0.58);
        break;
      case 19: // turbine
        jet(s * 0.89, 1, -1.76, 1.14);
        paint(s * 0.89, 0.98, -0.84, 0.49, 0.53, 0.9, steel);
    }
  }
  switch (variant) {
    case 0:
      paint(0, 1.25, -1.05, 2, 0.14, 0.15, black);
      break;
    case 3:
      paint(0, 0.69, 1.26, 0.83, 0.25, 0.53, chrome);
      break;
    case 6:
      paint(0, 0.63, 1.37, 1, 0.57, 1.2, black);
      break;
    case 7:
      part(body, 0, h + 0.56, 0.15, 1.91, 1.58, 2.3, glass, oval);
      break;
    case 8:
      paint(0, 0.99, -0.07, 1.23, 0.22, 0.68, accent);
      break;
    case 9:
      for (let j = 0; j < 5; j++)
        spike(0, 1.12, -1 + j * 0.35, 1 - j * 0.12, accent);
      break;
    case 10:
      paint(0, 0.41, 1.44, 1.97, 0.1, 1.46, black).rotation.x = 0.13;
      break;
    case 11:
      paint(0, 0.54, 0.68, 1.85, 0.46, 0.12, glass).rotation.x = -0.35;
      break;
    case 12:
      paint(0, 0.26, 2.48, 1.79, 0.17, 0.15, steel);
      break;
    case 13:
      spike(0, 1.52, -0.65, 1.51, accent);
      break;
    case 14:
      paint(0, 0.81, -1.57, 2.06, 1.08, 1.4);
      paint(0, 1.44, -1.52, 1.95, 0.16, 1.54, white);
      break;
    case 15:
      for (let j = 0; j < 8; j++)
        paint(
          0,
          0.56 + j * 0.29,
          -1.83 - 0.46 * Math.sin(j * 0.72),
          0.39,
          0.47,
          0.47,
          j % 2 ? accent : black,
        );
      spike(0, 2.39, -1.13, 0.94, accent, pi);
      break;
    case 16:
      paint(0, 0.09, 2.54, 2.95, 0.89, 0.23, chrome).rotation.x = -0.35;
      break;
    case 17:
      paint(0, 1.13, -0.51, 2.04, 0.14, 2.42, steel);
      break;
    case 18:
      for (let j = 0; j < 3; j++)
        paint(0, 0.49, 1 + j * 0.48, 2.1, 0.07, 0.22, accent);
      break;
    case 19:
      jet(0, 1.46, -1.63, 0.93);
  }
  if(variant===30 || variant===31) honey(body,h,truck);
  else if (variant === 28 || variant === 29) festivalTruck(body,variant === 28);
  else if (variant >= 20) {
    for (const s of [-1, 1]) {
      paint(s * 0.83, 1.22, -1.7, 0.1, 0.76, 1, accent).rotation.x = 0.4;
      if (variant % 2) jet(s * 0.66, 1, -1.9, 0.45);
      else paint(s * 0.97, 0.72, 0.26, 0.23, 0.19, 3.8, accent);
    }
    if (variant % 4 < 2) paint(0, 1.61, -1.85, 2.4, 0.13, 0.65, accent);
  }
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
  };
}
const specs: [string, number, number, number][] = [
  ["TITAN", orange, black, 25],
  ["VORTEX", 0x5935cc, 0xc0ff38, 28],
  ["PULSE", 0x04cddb, 0xff2870, 40],
  ["FURY", 0xce192a, white, 35],
  ["JETSTREAM", 0x3041dd, 0xff9a17, 44],
  ["MANTA", 0x00c993, 0x5426ac, 41],
  ["HELLFIRE", 0xff4030, 0xffcb22, 38],
  ["BUBBLE GUM", 0xff64bc, 0x44f9fc, 34],
  ["DUST DEVIL", 0xffba12, black, 36],
  ["DRAGON", 0x35bb65, 0xff5b22, 39],
  ["LASER", 0x282245, 0x14eafa, 43],
  ["SUNSET", 0xe14182, 0xffb620, 37],
  ["EL TORO", 0xaa1d22, 0xffb624, 27],
  ["REEF", 0x1678ce, 0x82eafc, 29],
  ["RESCUE", 0xf02629, white, 26],
  ["SKORPION", 0x332640, 0xff389d, 28],
  ["FROST", 0x608aec, 0x8bfff6, 24],
  ["SAFARI", 0x367046, 0xffbc28, 27],
  ["HORNET", 0xffbc09, black, 30],
  ["NOVA", 0x6736dc, 0x47f6ff, 32],
  ["BISON", 0x985434, 0xffcb43, 31],
  ["VIPER", 0x327150, 0xbdff36, 30],
  ["TUNDRA", 0xc4e6ff, 0x3377dd, 30],
  ["RAVEN", 0x31304c, 0xec33ef, 33],
  ["ORBIT", 0xcd77ef, 0x22fefe, 42],
  ["BLITZ", 0xfdb816, 0x212933, 46],
  ["CORAL", 0xea473d, 0xffcdaa, 38],
  ["GECKO", 0x5bcd35, 0x0d2935, 41],
  ["PRISMA", 0xfff5ff, 0xff4bae, 29],
  ["KRALLENKÖNIG", 0x211b31, 0xff5b18, 30],
  ["GULD KORN GT",0x0052bd,0xffb412,43],
  ["GULD KORN BÄR",0x0052bd,0xffb412,31],
];
export const fleet = specs.map(([name, color, accent, max], i) => {
  const truck = i < 2 || (i >= 12 && i < 24) || i===28 || i===29 || i===31;
  const car = vehicle(
    name,
    i === 1 || i === 3 ? -6 : 6,
    truck ? 6 : -6,
    color,
    accent,
    i,
  );
  if (i >= 4) car.root.removeFromParent();
  return { ...car, max, color, accent };
});
export const cars = fleet.slice(0, 4);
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
export const shadow = new T.MeshBasicMaterial({
  map: new T.CanvasTexture(mask),
  transparent: true,
  depthWrite: false,
});
for (const obj of [hero, ...fleet.map((c) => c.root)]) {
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

export function horse(
  index: number,
  name: string,
  coat: number,
  mane: number,
  second: number,
  third: number,
) {
  const root = group(scene, 29 + 6 * [0, 1, 3, 2][index], 0, -2.25),
    body = group(root),
    head = group(body, 0, 1.47, 0.53);
  const gold = 0xf7b733,
    hoof = 0x28222b,
    leather = 0x5d301e;
  const coatMat = new T.MeshStandardMaterial({color:coat,roughness:.84,metalness:0});
  const shape = (
    g: T.Group,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => {
    const m=part(g,x,y,z,w,h,d,c,oval);
    if(c===coat)m.material=coatMat;
    return m;
  };
  shape(body, 0, 1.31, 0, 0.84, 0.83, 1.99, coat);
  shape(body, 0, 1.35, -0.61, 0.85, 0.85, 0.91, coat);
  shape(body, 0, 1.56, 0, 0.94, 0.46, 0.91, second);
  part(body, 0, 1.77, 0, 0.72, 0.15, 0.62, leather, round);
  shape(head, 0, 0.33, 0.28, 0.52, 1.32, 0.66, coat).rotation.x = 0.49;
  shape(head, 0, 0.85, 0.58, 0.47, 0.52, 0.67, coat);
  shape(head, 0, 0.72, 0.84, 0.37, 0.38, 0.72, coat).rotation.x = 0.48;
  shape(head, 0, 0.58, 1.1, 0.39, 0.33, 0.34, index ? 0xe9bfd7 : 0x542a20);
  shape(head, 0, 0.64, 1, 0.415, 0.375, 0.095, leather).rotation.x = 0.4;
  if (index === 1 || index === 2)
    part(head, 0, 1.28, 0.92, 0.17, 0.73, 0.17, gold, cone).rotation.x = 0.52;
  for (let i = 0; i < 8; i++) {
    const c = index
      ? [mane, second, third, 0xffffff, third, second, mane, third][i]
      : mane;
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
    for (let i = 0; i < 4; i++) {
      const c = [mane, second, third, white][i];
      if (index) {
        shape(
          head,
          s * 0.16,
          0.18 + i * 0.22,
          -0.06 + i * 0.098,
          0.19,
          0.53,
          0.31,
          c,
        ).rotation.x = 0.44;
        part(
          body,
          s * 0.399,
          1.46,
          -0.57 - i * 0.084,
          0.045,
          0.12,
          0.12,
          c,
          round,
        ).rotation.x = 0.785;
      } else if (name === "Flocke")
        shape(
          body,
          s * 0.378,
          1.4 + (i % 2) * 0.1,
          -0.38 - i * 0.13,
          0.09,
          0.15,
          0.13,
          mane,
        );
    }
    shape(head, s * 0.207, 0.907, 0.74, 0.087, 0.11, 0.11, black);
    shape(head, s * 0.227, 0.924, 0.782, 0.028, 0.032, 0.03, white);
    shape(head, s * 0.166, 1.155, 0.548, 0.067, 0.135, 0.041, 0xc88976);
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
    if (index >= 2) {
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
          [mane, second, third, white, second][i % 5],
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
    head,
    home: root.position.clone(),
    yaw: 0,
    radius: 1.49,
    canFly: index >= 2,
  };
}
const breeds: [number, string, number, number, number, number][] = [
  [0, "Karamell", 0xb85b29, 0x422329, 0xeeae53, 0xfff4d0],
  [1, "Regenbogen", 0xfff8fa, 0xff268b, 0x04e3fa, 0xffc622],
  [2, "Sternenwind", 0xd9eaff, 0x7761df, 0x0ccfec, 0xff7ac7],
  [0, "Flocke", 0xeee6d4, 0x8a6d54, 0xdea548, 0xffffff],
  [0, "Mitternacht", 0x292840, 0x151625, 0x775998, 0xcab1ff],
  [1, "Zuckerwatte", 0xff97ca, 0x9e32ff, 0xfff773, 0x66fff7],
  [1, "Meeresglanz", 0x4fe9d7, 0x145aff, 0xed3bbe, 0xc5ff45],
  [1, "Sonnenfunke", 0xffcd46, 0xff3d26, 0xfa35b5, 0x732dff],
  [2, "Mondlicht", 0x5942b7, 0x29eeff, 0xff5bf3, 0xffe569],
  [2, "Morgenrot", 0xff7d74, 0xffde33, 0xea248e, 0x944bfd],
  [3, "Wolkenweiß", 0xfffefa, 0xf5c654, 0xffedb5, 0xaedfff],
  [3, "Gewitter", 0x323751, 0xa086fa, 0x569bff, 0xd5ccff],
  [3, "Koralle", 0xffb19b, 0xb52058, 0xff7654, 0xffea82],
];
export const stud = breeds.map(
  ([index, name, coat, mane, second, third], i) => {
    const h = horse(index, name, coat, mane, second, third);
    if (i >= 3) h.root.removeFromParent();
    return { ...h, index, color: coat, accent: mane };
  },
);
export const horses = [...stud.slice(0, 3), stud[10]];
scene.add(stud[10].root);

function helicopter(
  name: string,
  color: number,
  accent: number,
  style: number,
) {
  const root = new T.Group(),
    shell = group(root),
    rotor = group(root, 0, 2.88, 0),
    tail = group(root, 0.18, 1.9, -3.56);
  const hull = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    c = color,
  ) => part(shell, x, y, z, w, h, l, c, round);
  root.position.set(-29, 0, -5);
  part(shell, 0, 1.41, 0.4, 2.04, 1.93, 3.8, color, oval);
  part(shell, 0, 1.56, 1, 1.98, 1.6, 2.84, glass, oval);
  hull(0, 1.51, -1.96, 0.28, 0.33, 3.42).rotation.x = 0.13;
  hull(0, 1.99, -3.48, 0.15, 1.4, 0.58, accent).rotation.x = -0.25;
  hull(0, 1.64, -3, 1.9, 0.12, 0.43, accent);
  hull(0, 2.47, -0.15, 1.02, 0.37, 1.92);
  hull(0, 2.66, 0, 0.19, 0.52, 0.19, steel);
  hull(0, 1.66, 2.29, 0.062, 1.12, 0.08, steel).rotation.x = -0.36;
  hull(0, 0.84, 1.81, 0.39, 0.2, 0.29, white);
  for (const s of [-1, 1]) {
    // Cockpit frame, handles and turbine vents
    hull(s*.67,1.57,1.98,.061,1.12,.08,steel).rotation.x=-.26;
    hull(s*1.013,1.29,-.08,.054,.064,.24,chrome);
    hull(s*.514,2.46,-.57,.045,.24,.71,steel);
    for(let i=0;i<4;i++)
      hull(s*.542,2.46,-.8+i*.15,.028,.19,.04,chrome).rotation.x=.32;
    hull(s*.92,1.69,-3,.12,.1,.24,s<0?0xff4034:0x34f493);
    hull(s*.152,1.66,-3.39,.025,.13,.38,white).rotation.x=-.25;
    hull(s * 0.92, 0.11, 0.31, 0.11, 0.16, 3.14, steel);
    hull(s * 0.92, 0.21, 1.92, 0.11, 0.16, 0.51, steel).rotation.x = -0.42;
    for (const t of [-1, 1])
      hull(
        s * 0.76,
        0.45,
        0.28 + t * 0.83,
        0.09,
        0.91,
        0.11,
        steel,
      ).rotation.z = s * 0.48;
    hull(s * 0.946, 1.42, 0.19, 0.09, 1.08, 1.24);
    hull(s * 0.99, 1.63, 0.19, 0.07, 0.56, 0.98, glass);
    hull(s * 1.01, 1.14, 0.24, 0.055, 0.15, 1.26, accent);
    if (style === 0) {
      hull(s * 1.08, 1, -0.38, 0.05, 0.54, 0.17, white);
      hull(s * 1.08, 1, -0.38, 0.05, 0.17, 0.54, white);
    } else if (style === 1) {
      hull(s * 1.13, 0.97, -0.38, 1.15, 0.12, 0.66, accent).rotation.z =
        s * 0.28;
      part(shell, s * 1.33, 1.19, -0.4, 0.52, 0.56, 1.8, color, oval);
    } else {
      part(shell, s * 0.93, 0.24, 0.36, 0.53, 0.52, 3.44, accent, oval);
      hull(s * 0.51, 2.42, -0.45, 0.42, 0.48, 1.68, steel);
    }
  }
  for (let i = 0; i < 3 + style; i++) {
    const arm = group(rotor);
    arm.rotation.y = (i * 2 * pi) / (3 + style);
    part(arm, 1.56, 0, 0, 3.09, 0.045, 0.18, black);
    part(arm, 2.73, 0, 0, .066, .053, .188, white);
    part(arm, 3, 0, 0, 0.27, 0.055, 0.19, accent);
  }
  for (let i = 0; i < 2; i++)
    part(tail, 0, 0, 0, 0.06, 1.36, 0.1, black).rotation.x = (i * pi) / 2;
  hull(0,2.58,-3.35,.17,.12,.36,white).rotation.x=-.25;
  hull(0,1.62,-1.43,.68,.26,.12,steel);
  for(const side of [-1,1]){
    hull(side*.22,1.62,-1.51,.19,.16,.08,0xff4630);
    hull(side*.146,1.65,-2.62,.02,.16,.27,accent).rotation.x=.13;
  }
  batch(shell);
  function animate(dt: number, _pace: number, air: boolean) {
    rotor.rotation.y += dt * (air ? 33 : 5);
    tail.rotation.x += dt * (air ? 53 : 8);
  }
  return {
    root,
    home: root.position.clone(),
    yaw: 0,
    name,
    color,
    accent,
    index: 4,
    canFly: true,
    radius: 3.72,
    animate,
  };
}
export const helicopters = [
  helicopter("Lifeguard", 0xea3326, white, 0),
  helicopter("Falke", 0x202f50, 0x3cfcf4, 1),
  helicopter("Seestern", 0xffad21, 0x1962ac, 2),
];
export const armyHeli=helicopter("Bundeswehr · Adler",0x58683f,0x293329,1);
armyHeli.root.position.set(-336,0,-300);
armyHeli.yaw=armyHeli.root.rotation.y=pi/2;
armyHeli.home.copy(armyHeli.root.position);
insignia(armyHeli.root,1.05,1.56,-.22);
scene.add(armyHeli.root);
export const mounts = [...horses, helicopters[0],armyHeli,jet];
scene.add(mounts[4].root);
export function trackTruck(i: number) {
  const [name, color, accent] = specs[[12, 14, 18][i]];
  return vehicle(name, 6, 6, color, accent, [12, 14, 18][i]);
}

// Allocate the wardrobe once. Never modify the shared world materials.
function tintable(o: T.Object3D) {
  const m = o as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
  m.material = m.material.clone();
  return m.material.color;
}
const cloth = [tintable(torso.children[0])],
  pants: T.Color[] = [];
// Keep the rain gear in the same dye group as the selected outfit.
export const rainGear=group(hero);
rainGear.visible=false;
cloth.push(tintable(part(rainGear,0,1.17,0,.61,.71,.46,suit,round)),
           tintable(part(rainGear,0,1.87,0,.71,.22,.71,suit,round)));
const stripe = tintable(torso.children[1]);
for (const { arm, leg, knee } of limbs) {
  cloth.push(tintable(arm.children[0]), tintable(arm.children[1]));
  pants.push(tintable(leg.children[1]), tintable(knee.children[0]));
}
for (const v of torso.children.slice(2, 5)) v.visible = false;
part(torso, 0, 0.86, 0, 0.43, 0.45, 0.44, 0xf4bc8e, round);
part(torso, 0, 0.775, 0.222, 0.086, 0.016, 0.012, 0x853c2a, round);
for (const s of [-1, 1]) {
  part(torso, s * 0.219, 0.844, 0, 0.065, 0.114, 0.095, 0xf4bc8e, round);
  part(
    torso,
    s * 0.092,
    0.93,
    0.221,
    0.079,
    0.016,
    0.018,
    0x683f31,
    round,
  ).rotation.z = 0.085 * s;
  part(torso, s * 0.17, 0.326, -0.158, 0.032, 0.5, 0.026, 0x172b43, round);
}
part(torso, 0, 0.308, -0.175, 0.273, 0.236, 0.05, 0x14283a, round);
sign(torso, "MW", 0, 0.31, -0.207, 0.236, 0.087, pi);
const locks: T.Color[] = [];
function lock(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
) {
  const m = part(torso, x, y, z, w, h, d, black, round);
  locks.push(tintable(m));
  return m;
}
const fringe = lock(0, 1.04, 0, 0.47, 0.16, 0.48);
const backHair = lock(0, 0.92, -0.19, 0.47, 0.34, 0.17);
const sides = [-1, 1].map((s) => {
  part(torso, s * 0.092, 0.86, 0.22, 0.043, 0.063, 0.023, black, round);
  part(torso, s * 0.087, 0.877, 0.234, 0.012, 0.014, 0.006, white);
  const braid = lock(s * 0.275, 0.77, -0.085, 0.14, 0.53, 0.18);
  braid.rotation.z = s * 0.16;
  const bang = lock(s * 0.204, 0.935, 0.111, 0.071, 0.18, 0.16);
  const tie = part(
    torso,
    s * 0.25,
    0.965,
    -0.085,
    0.15,
    0.07,
    0.19,
    orange,
    round,
  );
  return { braid, bang, tie };
});
const cap = part(torso, 0, 1.112, 0, 0.521, 0.183, 0.522, suit, round);
const brim = part(torso, 0, 1.054, 0.285, 0.526, 0.055, 0.26, suit, round);
const hood = part(torso, 0, 0.615, -0.117, 0.6, 0.24, 0.42, suit, round);
const badge = part(torso, 0, 1.128, 0.261, 0.125, 0.076, 0.013, white, round);
const strings = [-1, 1].map((s) =>
  part(torso, s * 0.075, 0.457, 0.175, 0.017, 0.19, 0.02, white),
);
cloth.push(...[cap, brim, hood].map(tintable));
export function dress(
  girl: boolean,
  hair: number,
  style: number,
  color: number,
  outfit: number,
) {
  styles.forEach((g,i)=>g.visible=style===4+i);
  looks.forEach((g,i)=>g.visible=outfit===3+i);
  cloth.forEach((c) => c.setHex(color));
  locks.forEach((c) => c.setHex(hair));
  pants.forEach((c) => c.setHex(outfit === 2 ? color : 0x273c55));
  stripe.setHex(outfit === 1 ? color : outfit === 2 ? white : orange);
  cap.visible = brim.visible = badge.visible = style === 0;
  hood.visible = outfit === 1;
  strings.forEach((s) => (s.visible = hood.visible));
  backHair.scale.y = style === 1 ? 0.73 : 0.34;
  backHair.position.y = style === 1 ? 0.72 : 0.92;
  fringe.scale.x = girl ? 0.5 : 0.47;
  for (const { braid, bang, tie } of sides) {
    braid.visible = tie.visible = style === 2;
    bang.scale.y = style === 1 ? 0.64 : girl ? 0.36 : 0.15;
    bang.position.y = 1.02 - bang.scale.y / 2;
    bang.position.x = Math.sign(bang.position.x) * (girl ? 0.229 : 0.205);
  }
}

function localCar(
  name: string,
  x: number,
  z: number,
  color: number,
  variant: number,
) {
  const c = vehicle(name, x, z, color, white, variant);
  c.yaw = c.root.rotation.y = 0;
  return { ...c, color, accent: white, max: 38 };
}
export const cityRide = localCar("FLASH", 450, -334, 0xff6827, 24);
export const patrol = localCar("Polizei", -39, -198, 0x1265d4, 3);
export const engine = localCar("Feuerwehr", -26, -198, 0xe5302b, 2);
const olive=0x5d7148, deep=0x344031, tan=0xa59467;
function insignia(body:T.Group,x:number,y:number,z:number){
  for(const s of [-1,1]){
    for(const [offset,w,c] of [[0,.21,white],[.014,.125,black]]){
      part(body,s*(x+offset),y,z,.025,w,.61,c);
      part(body,s*(x+offset),y,z,.025,.61,w,c);
    }
    [black,0xe8392e,0xffcb29].forEach((c,i)=>part(body,s*x,y+.1-i*.1,z-.65,.035,.1,.45,c));
  }
}
function armyVehicle(kind:number,name:string,x:number,z:number){
  const root=group(scene,x,0,z), body=group(root), wheels:T.Group[]=[];
  root.userData.army=true;
  root.rotation.y=pi/2;
  const tank=kind===0, cargo=kind===2, r=tank?.43:cargo?.61:.52;
  const b=(x:number,y:number,z:number,w:number,h:number,d:number,c=olive)=>
    part(body,x,y,z,w,h,d,c,round);
  const axle=tank?2:cargo?2.12:1.55, width=tank?1.38:cargo?1.23:1;
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      const w=group(root,s*width,r,t*axle);
      wheels.push(w);
      for(const [off,d,l,c] of [[0,2*r,.55,black],[.29,r*1.35,.1,olive],[.35,r*.61,.07,deep]])
        part(w,s*off,0,0,d,l,d,c,disk).rotation.z=pi/2;
      if(!tank)for(let k=0;k<14;k++){
        const a=k*pi/7;
        part(w,0,r*Math.cos(a),r*Math.sin(a),.58,.075,.13,steel).rotation.x=a;
      }
      batch(w);
    }
    b(s*.84,1,tank?2.71:cargo?2.99:2.26,.39,.2,.13,0xfff4bd);
    b(s*.88,1,tank?-2.71:cargo?-3:-2.26,.26,.17,.1,0xff3624);
    if(tank){
      b(s*width,.5,0,.68,.86,4.7,black);
      for(let j=-3;j<=3;j++){
        part(body,s*1.69,.49,j*.57,.53,.1,.53,olive,disk).rotation.z=pi/2;
        part(body,s*1.76,.49,j*.57,.25,.08,.25,deep,disk).rotation.z=pi/2;
      }
      for(let j=-11;j<=11;j++)b(s*width,.092,j*.215,.76,.14,.145,steel);
      for(let j=-3;j<=3;j++)b(s*1.53,1.06,j*.68,.55,.44,.66,[deep,olive,tan,olive][(j+3)%4]);
    }else{
      b(s*width,1.24,cargo?2.1:1.55,.65,.16,1.42,deep);
      b(s*(width+.17),2.02,cargo?2.4:1.01,.22,.38,.2,black);
      b(s*width,.75,0,.52,.15,1.52,steel);
    }
  }
  if(tank){
    b(0,1.02,0,2.85,.78,5.42);
    b(0,1.42,-.15,2.82,.38,4.42,deep);
    b(0,1.96,-.24,2.48,.89,2.85).rotation.y=.02;
    part(body,0,2.48,-.64,1,.22,1,deep,disk);
    b(0,2.67,-.39,.51,.23,.27,glass);
    b(-.93,2.97,-1.34,.04,1.61,.04,black);
    for(const [z,d,l,c] of [[2.55,.25,3.8,olive],[1.51,.49,1.24,deep],[4.26,.4,.6,deep],[4.57,.26,.035,black]])
      part(body,0,2,z,d,l,d,c,disk).rotation.x=pi/2;
    insignia(body,1.275,1.99,0);
    for(let i=0;i<8;i++)b(0,1.435,-1.74-i*.11,1.8,.07,.07,black);
  }else{
    const w=cargo?2.57:2.1, front=cargo?3:2.25;
    b(0,1.1,0,w,.83,2*front);
    b(0,.68,front,w+.2,.22,.18,black);
    b(0,1.21,front,.99,.52,.11,black);
    for(let j=-3;j<=3;j++) b(j*.137,1.21,front+.075,.065,.46,.05,olive);
    const y=cargo?2.18:1.93, z=cargo?2:-.38,d=cargo?1.9:3.26;
    b(0,y,z,w-.19,cargo?1.25:.9,d,glass);
    b(0,y+(cargo?.68:.49),z,w,.2,d+.14);
    for(const s of [-1,1]){
      for(const k of [-1,0,1]) b(s*(w/2-.07),y,z+k*(d/2-.06),.16,cargo?1.26:.96,.16);
      b(s*(w/2-.03),1.31,z,.14,.59,d-.25,deep);
    }
    if(cargo){
      b(0,2.12,-1.03,2.68,1.85,3.85,olive);
      for(let i=0;i<6;i++)b(0,2.19,-2.81+i*.71,2.75,1.79,.1,deep);
      b(0,2.02,-2.99,2.19,1.67,.09,deep);
      insignia(body,1.36,2.18,-.34);
    }else{
      part(body,0,1.62,-2.26,1.04,.39,1.04,black,disk).rotation.x=pi/2;
      part(body,0,1.62,-2.47,.65,.08,.65,olive,disk).rotation.x=pi/2;
      b(0,2.51,-.61,1.92,.1,2.25,steel);
      b(0,2.71,-.89,1.54,.35,1.41,tan);
      insignia(body,1.1,1.25,.28);
    }
  }
  for(const side of [-1,1]){
    const z=tank?2.75:cargo?3.07:2.33;
    b(side*.84,1.18,z,.54,.064,.16,deep);
    b(side*.84,.84,z,.54,.064,.16,deep);
    for(let j=-1;j<2;j++)b(side*.84+j*.18,1,z,.028,.34,.08,steel);
    b(side*.79,.94,-z,.19,.16,.1,orange);
    if(tank){
      for(let j=-3;j<=3;j++)b(side*1.83,1.13,j*.68,.046,.086,.36,tan);
      b(side*1.25,1.96,-.52,.19,.58,1.45,deep);
      for(let j=0;j<5;j++)b(side*1.36,1.98,-1.03+j*.26,.08,.42,.13,tan);
    }else{
      b(side*.89,.83,z+.04,.67,.14,.27,steel);
      b(side*.87,1.29,z,.32,.12,.12,orange);
      if(cargo)for(let j=0;j<5;j++){
        b(side*1.369,2.1,-2.46+j*.71,.04,.99,.43,j%2?0x52654d:0x485c49);
        b(side*1.398,1.47,-2.46+j*.71,.04,.11,.19,tan);
      }
    }
  }
  batch(body);
  return {name,root,wheels,yaw:pi/2,truck:tank||cargo,r,radius:tank||cargo?3.14:2.38,
    home:root.position.clone(),color:olive,accent:tan,max:tank?17:cargo?25:37};
}
export const garrison=[
  armyVehicle(0,"Panzer",-306,-243),
  armyVehicle(1,"Geländewagen",-306,-255),
  armyVehicle(2,"Transport-LKW",-306,-231)
];

function rescueVan(){
  const home=new T.Vector3(-114.2,0,-121.4),root=group(scene,home.x,0,home.z),body=group(root);
  root.rotation.order="YXZ";
  const red=0xf0341a,lime=0xeeff45,wheels:T.Group[]=[];
  const shell=(x:number,y:number,z:number,w:number,h:number,d:number,c:number)=>
    part(body,x,y,z,w,h,d,c,round);
  shell(0,.52,0,1.97,.41,5.02,black);
  shell(0,1.79,-.86,2.27,2.56,3.49,white);
  shell(0,1.08,1.66,2.12,1.13,1.66,white);
  shell(0,1.98,1.42,2.03,1.08,1.19,glass);
  shell(0,2.54,1.35,2.13,.14,1.37,white);
  shell(0,2.16,2.02,1.98,.76,.092,glass).rotation.x=-.24;
  shell(0,1.56,2.27,2.06,.18,.63,red);
  shell(0,.93,2.49,1.28,.58,.13,black);
  for(let k=0;k<4;k++)shell(0,.74+k*.12,2.565,1.13,.034,.02,chrome);
  shell(0,.52,2.5,2.15,.22,.21,red);
  shell(0,3.087,-.86,1.2,.056,.38,red);
  shell(0,3.087,-.86,.38,.056,1.2,red);
  sign(body,"RETTUNG",0,2.8,.915,1.99,.36,0,"#cf281a");
  sign(body,"112",0,1.15,2.579,.54,.21,0,"#bd2111");
  for(const s of [-1,1]){
    shell(s*1.143,1.2,-.84,.045,.58,3.45,red);
    shell(s*1.143,2.88,-.84,.045,.118,3.45,red);
    shell(s*1.166,.88,-.84,.04,.103,3.46,lime);
    shell(s*1.166,1.94,.27,.059,.67,.24,red);
    shell(s*1.166,1.94,.27,.059,.24,.67,red);
    sign(body,"112",s*1.168,2.03,-1.34,1.42,.61,s*pi/2,"#ce2819");
    sign(body,"RETTUNGSDIENST",s*1.18,1.21,-.84,3.24,.447,s*pi/2,"#cf2518");
    shell(s*1.07,1.23,1.64,.046,.44,1.52,red);
    shell(s*1.016,2,1.02,.087,1,.17,white);
    shell(s*1.063,1.941,2.05,.11,1.1,.117,white).rotation.x=-.25;
    shell(s*1.18,1.97,1.98,.32,.307,.185,black);
    shell(s*.837,1.166,2.49,.348,.24,.08,0xfff8dd);
    shell(s*.533,1.84,-2.62,1.03,2.15,.062,white);
    shell(s*.533,2.21,-2.661,.813,.749,.041,glass);
    shell(s*.996,.894,-2.702,.17,.48,.046,red);
    shell(s*.531,1.53,-2.673,1.029,.365,.058,red);
    sign(body,"112",s*.531,1.53,-2.71,.69,.27,pi,"#c82215");
    for(let i=0;i<4;i++)shell(s*.52,.641+i*.18,-2.673,.864,.176,.045,i%2?red:lime).rotation.z=s*.26;
    const lamp=part(root,s*.68,2.703,1.5,.702,.3,.422,0x226bea,round);
    lamp.name=s===1?"right":"left";
    (lamp as T.Mesh).material=new T.MeshBasicMaterial({color:0x1939bc});
    const rear=part(root,s*.886,2.9,-2.603,.373,.21,.128,0x226bea,round);
    rear.material=lamp.material;
    for(const z of [-1.62,1.67]){
      const w=group(root,s*1.027,.466,z);wheels.push(w);
      for(const [offset,width,d,c] of [[0,.362,.932,black],[.19,.052,.597,chrome],[.22,.058,.241,steel]])
        part(w,s*offset,0,0,d,width,d,c,disk).rotation.z=pi/2;
      for(let j=0;j<6;j++)part(w,s*.223,.21*Math.cos(j*pi/3),.21*Math.sin(j*pi/3),.031,.078,.078,black,round);
      batch(w);
    }
  }
  batch(body);
  const contact=new T.Mesh(new T.PlaneGeometry(5.3,7),shadow);
  contact.rotation.x=-pi/2;contact.position.y=.044;root.add(contact);
  return {root,home,yaw:0,wheels,truck:false,r:.466,radius:2.44,max:36,color:white,accent:red,name:"Rettungswagen"};
}
export const ambulance=rescueVan();
export const extras = [cityRide, patrol, engine,...garrison,ambulance];
for (const car of [engine, patrol]) {
  const g = car.root,
    fire = car === engine;
  if (fire) {
    part(g, 0, 1.72, -0.67, 2.1, 1.95, 2.96, 0xc92628);
    for (const side of [-1, 1]) {
      part(g, side * 1.06, 1.7, -0.7, 0.06, 1.46, 2.44, chrome);
      for (let i = 0; i < 7; i++)
        part(g, side * 1.1, 1.1 + i * 0.2, -0.7, 0.04, 0.034, 2.4, steel);
      part(g, side * 0.4, 2.8, -0.25, 0.1, 0.1, 3.8, white);
    }
    for (let i = 0; i < 11; i++)
      part(g, 0, 2.8, -2 + i * 0.34, 0.8, 0.08, 0.08, white);
    part(g, 0, 1.77, 1.26, 2, 1.62, 1.03, 0xed3a2f);
    part(g, 0, 2.05, 1.8, 1.9, 0.8, 0.08, glass);
  }
  for (const s of [-1, 1]) {
    part(g, s * 1.12, 1, 0, 0.05, 0.38, 3.7, fire ? 0xffea00 : white);
    sign(
      g,
      fire ? "112" : "POLIZEI",
      s * 1.16,
      1.05,
      0,
      1.76,
      0.36,
      (s * pi) / 2,
    );
    const lamp = part(
      g,
      s * 0.58,
      fire ? 2.83 : 1.88,
      fire ? 1.26 : 0,
      0.74,
      0.3,
      0.44,
      0x226bea,
    );
    lamp.name = s === 1 ? "right" : "left";
    (lamp as T.Mesh).material = new T.MeshBasicMaterial({ color: 0x203aaf });
  }
}

// Bake the display fleet into shared, coloured instances. These are not playable cars.
const gallery=group(scene);
const instances=new Map<T.BufferGeometry,Array<[T.Matrix4,T.Color]>>();
const trim=new T.BoxGeometry();
const bevel=new RoundedBoxGeometry(1,1,1,1,.13);
function exhibit(i:number,x:number,y:number,z:number,yaw:number,scale:number){
  const root=fleet[i].root;
  root.updateMatrixWorld(true);
  const base=new T.Matrix4().makeRotationY(yaw).scale(new T.Vector3(scale,scale,scale))
    .setPosition(x,y,z).multiply(root.matrixWorld.clone().invert());
  root.traverseVisible(m=>{
    if(!(m instanceof T.Mesh)||m.material.map||!m.material.color)return;
    const geo=m.geometry===round?bevel:m.geometry;
    if(!instances.has(geo))instances.set(geo,[]);
    const transform=base.clone().multiply(m.matrixWorld);
    for(let k=0;k<(m instanceof T.InstancedMesh?m.count:1);k++){
      const local=new T.Matrix4();
      if(m instanceof T.InstancedMesh)m.getMatrixAt(k,local);
      const pose=transform.clone().multiply(local);
      const tiny=geo===bevel && new T.Vector3().setFromMatrixScale(pose).length()<.58;
      if(tiny&&!instances.has(trim))instances.set(trim,[]);
      instances.get(tiny?trim:geo)!.push([pose,m.material.color]);
    }
  });
}
let slot=0;
for(const side of [-1,1]){
  for(let n=-2;n<=2;n++){
    if(side<0||Math.abs(n)===2)exhibit([2,4,28,9,6,5,7,29,8,11][slot++],side*13.35,20.23,n*4.65,-side*1.35,.68);
    exhibit(15+n+(side>0?5:0),n*4.5,20.25,side*13.5,side>0?pi:0,.56);
    exhibit([3,24,10,25,26][n+2],n*4.5,22.7,side*16.65,(side>0?pi:0)+.25,.56);
  }
}
const enamelPaint=new T.MeshStandardMaterial({roughness:.29,metalness:.28});
for(const [geo,list] of instances){
  const m=new T.InstancedMesh(geo,enamelPaint,list.length);
  list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)});
  gallery.add(m);
}
instances.clear();
export function showGallery(p:T.Vector3){
  gallery.visible=Math.hypot(p.x,p.z)<85 && (p.y>6 || Math.hypot(p.x,p.z)>25);
}
gallery.visible=false;

// Extra cuts are only selectable at the fashion shop.
const styles=Array.from({length:10},()=>group(torso));
const looks=Array.from({length:10},()=>group(torso));
function curl(i:number,x:number,y:number,z:number,w:number,h:number,d:number,tilt=0){
  const m=part(styles[i],x,y,z,w,h,d,black,oval);
  locks.push(tintable(m));m.rotation.z=tilt;
}
curl(0,0,1.22,-.09,.36,.33,.36);
curl(1,0,1.09,-.29,.21,.23,.22);
curl(1,0,.81,-.32,.19,.59,.19,-.22);
for(let j=0;j<7;j++){
  const a=j*pi/6;
  curl(2,.258*Math.cos(a),.97+.19*Math.sin(a),.01,.22,.21,.49);
  curl(3,0,1.15,-.21+j*.07,.134,.21+.08*Math.sin(a),.14);
  curl(4,.26+.058*Math.sin(j*2),1-j*.081,.05,.15,.16,.17);
}
curl(5,-.05,1.06,.165,.54,.2,.24,.31);
for(const s of [-1,1]){
  curl(6,s*.23,1.145,-.05,.26,.27,.25);
  curl(7,s*.231,.869,0,.143,.54,.44);
  for(let k=0;k<4;k++)curl(8,s*(.055+.06*k),1.10,.08,.113,.28-k*.026,.37,-s*.145*k);
  for(let k=0;k<5;k++)curl(9,s*(.225+.032*Math.sin(2*k)),.96-.098*k,-.045,.168,.22,.33);
}
function garment(i:number,x:number,y:number,z:number,w:number,h:number,d:number,c?:number,angle=0){
  const m=part(looks[i],x,y,z,w,h,d,c??white,round);
  if(c===undefined)cloth.push(tintable(m));
  m.rotation.z=angle;
}
for(let i=0;i<10;i++)garment(i,0,.343,0,.548,.645,.362);
for(const s of [-1,1]){
  garment(0,s*.188,.38,.187,.12,.58,.04,black);
  garment(1,s*.112,.56,.206,.07,.29,.042,white,-s*.9);
  garment(2,s*.185,.445,.203,.13,.43,.048,0xffcb22);
  garment(3,s*.263,.563,0,.245,.21,.448,steel,-s*.28);
  garment(4,s*.15,.36,.197,.16,.17,.04,0x936337);
  garment(5,s*.16,.28,.198,.085,.61,.038,white);
  garment(6,s*.13,.5,.195,.11,.44,.037,black);
  garment(7,s*.13,.53,.2,.10,.41,.035,0x182439,-s*.54);
  garment(8,s*.218,.06,.02,.22,.39,.39,undefined,s*.26);
  garment(9,s*.16,.48,.2,.27,.12,.05,orange,s*.48);
}
garment(0,0,.36,.21,.034,.6,.03,chrome);
garment(1,0,.035,0,.59,.21,.392);
garment(2,0,.22,.211,.56,.09,.04,white);
garment(3,0,.4,.195,.27,.28,.055,0x3cddee,.785);
garment(4,0,.649,0,.63,.128,.47,0xd6442b);
garment(5,0,.14,.22,.557,.085,.03,black);
garment(6,0,.253,.22,.42,.31,.045,0x263953);
garment(7,0,.56,.224,.082,.23,.04,0xff3434);
garment(8,0,.203,0,.579,.088,.4,0xffcf48);
garment(9,0,.685,0,.6,.096,.43,0x193449);
