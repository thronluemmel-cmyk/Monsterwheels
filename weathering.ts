import * as T from "three";
import {
  scene,
  ground,
  mudDepth,
  track,
  ridingPath,
  shore,
  dock,
} from "./world";

// A repeating field of overlapping droplets, with larger patches under the fine spray.
const tile = document.createElement("canvas");
tile.width = tile.height = 256;
const brush = tile.getContext("2d")!;
brush.fillStyle = "#000";
brush.fillRect(0, 0, 256, 256);
let seed = 491;
function random() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
for (let i = 0; i < 1150; i++) {
  const x = random() * 256,
    y = random() * 256,
    r = i < 90 ? 6 + random() * 19 : 1 + random() * 4;
  brush.fillStyle = "hsl(0 0% " + (20 + random() * 80) + "%)";
  for (const dx of [-256, 0, 256])
    for (const dy of [-256, 0, 256]) {
      if (
        x + dx + r < 0 ||
        x + dx - r > 256 ||
        y + dy + r < 0 ||
        y + dy - r > 256
      )
        continue;
      brush.beginPath();
      brush.ellipse(x + dx, y + dy, r * 0.8, r, random(), 0, Math.PI * 2);
      brush.fill();
    }
}
const spots = new T.CanvasTexture(tile);
spots.wrapS = spots.wrapT = T.RepeatWrapping;
export function patina(root: T.Object3D, rider: T.Object3D, height: number) {
  const level = { value: 0 },
    inverse = { value: new T.Matrix4() },
    cache = new Map<T.Material, T.Material>();
  function attach(m: T.Object3D) {
    if (m === rider) return;
    if (m instanceof T.Mesh && m.material instanceof T.MeshStandardMaterial) {
      const original = m.material;
      if (!cache.has(original)) {
        const mat = original.clone();
        mat.userData.basePaint=original.uuid;
        mat.customProgramCacheKey=()=>"patina:"+original.customProgramCacheKey();
        mat.onBeforeCompile = (s, renderer) => {
          original.onBeforeCompile(s, renderer);
          Object.assign(s.uniforms, {
            dirtLevel: level,
            bodyInverse: inverse,
            spots: { value: spots },
            bodyHeight: { value: height },
          });
          s.vertexShader =
            "uniform mat4 bodyInverse; varying vec3 localBody;\n" +
            s.vertexShader.replace(
              "#include <project_vertex>",
              `#include <project_vertex>
 vec4 bodyPoint=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 bodyPoint=instanceMatrix*bodyPoint;
 #endif
 localBody=(bodyInverse*modelMatrix*bodyPoint).xyz;`,
            );
          s.fragmentShader =
            "uniform sampler2D spots; uniform float dirtLevel,bodyHeight; varying vec3 localBody;\n" +
            s.fragmentShader.replace(
              "#include <color_fragment>",
              `#include <color_fragment>
 if(dirtLevel>0.){
 vec2 dirtUV=vec2(localBody.z+.65*localBody.x,localBody.y+.27*localBody.x);
 float splash=texture2D(spots,dirtUV*.52).r;
 float grit=texture2D(spots,dirtUV*1.63).r;
 float upBody=clamp(localBody.y/bodyHeight,0.,1.);
 float wetness=smoothstep(.86,.95,.64*splash+.36*grit+dirtLevel*.86+.23-upBody*.52);
 vec3 clay=mix(vec3(.085,.035,.013),vec3(.39,.21,.08),.65*splash+.35*grit);
 diffuseColor.rgb=mix(diffuseColor.rgb,clay,max(wetness*.95,dirtLevel*.34*(1.-upBody)));
 }`,
            );
        };
        cache.set(original, mat);
      }
      m.material = cache.get(original)!;
    }
    m.children.forEach(attach);
  }
  attach(root);
  return (dirt: number) => {
    level.value = Math.floor(dirt * 10 + 1e-8) / 10;
    if (level.value) {
      root.updateWorldMatrix(true, false);
      inverse.value.copy(root.matrixWorld).invert();
    }
  };
}

const puff = document.createElement("canvas");
puff.width = puff.height = 64;
const ctx = puff.getContext("2d")!,
  fade = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
fade.addColorStop(0, "#fff");
fade.addColorStop(0.45, "#ffffffaa");
fade.addColorStop(1, "#ffffff00");
ctx.fillStyle = fade;
ctx.fillRect(0, 0, 64, 64);
const cloud = new T.CanvasTexture(puff);
const pool = Array.from({ length: 80 }, () => {
  const sprite = new T.Sprite(
    new T.SpriteMaterial({ map: cloud, transparent: true, depthWrite: false }),
  );
  sprite.visible = false;
  scene.add(sprite);
  return { sprite, v: new T.Vector3(), age: 0, life: 0, kind: 0, size: 0 };
});
let cursor = 0,
  smokeTime = 0,
  travel = 0;
function emit(
  kind: number,
  root: T.Object3D,
  x: number,
  y: number,
  z: number,
  dir: number,
) {
  const p = pool[cursor++ % pool.length],
    s = p.sprite,
    r = Math.random();
  p.kind = kind;
  p.age = 0;
  p.life = kind === 2 ? 1.18 : kind === 1 ? 0.55 : 0.82;
  p.size = kind === 1 ? 0.09 + 0.18 * r : 0.6 + 0.58 * r;
  s.visible = true;
  s.position.set(x, y, z).applyMatrix4(root.matrixWorld);
  if (kind !== 2) s.position.y = ground(s.position.x, s.position.z) + 0.12;
  s.material.color.setHex(
    kind === 2
      ? 0x454954
      : kind === 1
        ? r > 0.5
          ? 0x592e17
          : 0x885230
        : 0xd8ae7b,
  );
  s.material.opacity = 0;
  p.v
    .set(
      kind === 2 ? 0.35 : Math.sign(x) * (0.45 + r * 2),
      kind === 2 ? 1.8 : kind === 1 ? 1.9 + r * 3 : 0.4 + r * 0.62,
      kind === 2 ? -0.4 : -dir * (1 + r * 3),
    )
    .applyQuaternion(root.quaternion);
}
export function particles(
  dt: number,
  root: T.Object3D | undefined,
  speed: number,
  damage: number,
  car: boolean,
  truck: boolean,
  air: boolean,
) {
  if (root) {
    const { x, y, z } = root.position;
    root.updateWorldMatrix(true, false);
    if (car && damage >= 0.8) {
      smokeTime += dt;
      while (smokeTime >= 0.064) {
        smokeTime -= 0.064;
        emit(2, root, Math.random() * 0.54 - 0.27, truck ? 2.2 : 1.04, 1.55, 1);
      }
    }
    if (
      !air &&
      Math.abs(speed) > 0.55 &&
      z > 10 &&
      y < ground(x, z) + 0.48 &&
      !dock(x, z) &&
      shore(x, z) > 0
    ) {
      travel += Math.abs(speed) * dt;
      const spacing = car ? 0.43 : 0.66;
      while (travel >= spacing) {
        travel -= spacing;
        for (const side of [-1, 1]) {
          const lateral = side * (car ? (truck ? 1.4 : 0.91) : 0.245),
            back = -Math.sign(speed) * (car ? (truck ? 1.54 : 1.39) : 0.615);
          const v = new T.Vector3(lateral, 0, back).applyMatrix4(
            root.matrixWorld,
          );
          const wet = mudDepth(v.x, v.z) > 0.008;
          if (
            wet ||
            ridingPath(v.x, v.z) ||
            (v.z > 15 &&
              (track(v.x, v.z) < 8 || (Math.abs(v.x) < 9 && v.z < 55))) ||
            (v.x > 24 && v.x < 52 && v.z > 14 && v.z < 48)
          ) {
            emit(wet ? 1 : 0, root, lateral, 0, back, Math.sign(speed));
            if (wet) emit(1, root, lateral, 0, back, Math.sign(speed));
          }
        }
      }
    }
  }
  for (const p of pool) {
    const s = p.sprite;
    if (!s.visible) continue;
    const f = (p.age += dt) / p.life;
    if (f >= 1) {
      s.visible = false;
      continue;
    }
    if (p.kind === 1) p.v.y -= 15 * dt;
    s.position.addScaledVector(p.v, dt);
    if (p.kind === 1 && s.position.y < ground(s.position.x, s.position.z)) {
      s.visible = false;
      continue;
    }
    s.scale.setScalar(p.size * (p.kind === 1 ? 1 : 0.32 + f * 1.75));
    s.material.opacity =
      (p.kind === 1 ? 1 : p.kind === 2 ? 0.73 : 0.45) * (1 - f);
  }
}
