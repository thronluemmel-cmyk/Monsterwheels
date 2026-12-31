import * as T from "three";
// Use a small shared sky panorama for distant haze and glossy reflections.
export function daylight(scene: T.Scene) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const g = canvas.getContext("2d")!,
    sky = g.createLinearGradient(0, 0, 0, 512);
  for (const [h, c] of [
    [0, "#2452a2"],
    [0.28, "#54a5ea"],
    [0.415, "#90cdf8"],
    [0.475, "#cce4f6"],
    [0.5, "#ffdfad"],
    [0.54, "#d3e6ee"],
    [0.72, "#bed0ce"],
    [1, "#485746"],
  ] as const)
    sky.addColorStop(h, c);
  g.fillStyle = sky;
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 42; i++) {
    const x = (i * 173) % 1024,
      y = 95 + ((i * 47) % 144);
    for (let j = 0; j < 7; j++) {
      const u = x + 10 * j,
        r = 9 + 9 * Math.sin(j * 0.5) + 5 * Math.sin(i + 3 * j);
      const f = g.createRadialGradient(u, y, 1, u, y, r);
      f.addColorStop(0, "#ffffffe0");
      f.addColorStop(.52, "#fff9ec96");
      f.addColorStop(1, "#ffffff00");
      g.fillStyle = f;
      g.globalAlpha = 0.44;
      g.fillRect(u - r, y - r, 2 * r, 2 * r);
    }
  }
  g.globalAlpha = 1;
  // Backlit cloud ribbons are baked into the panorama once at startup.
  for(let n=0;n<16;n++){
    const x=(n*317)%950+28, y=140+((n*43)%84);
    const light=g.createLinearGradient(0,y-9,0,y+7);
    light.addColorStop(0,"#fff8ed94");
    light.addColorStop(1,"#dae3ff00");
    g.fillStyle=light;
    for(let i=0;i<6;i++){
      g.beginPath();
      g.ellipse(x+i*7,y-Math.sin(i*.8)*3,12+i,4+Math.sin(i)*2,0,0,Math.PI*2);
      g.fill();
    }
  }
  const sun = g.createRadialGradient(108, 112, 3, 108, 112, 80);
  sun.addColorStop(0, "#fffffa");
  sun.addColorStop(0.14, "#fffde6");
  sun.addColorStop(0.19, "#fff6cab0");
  sun.addColorStop(.47, "#ffeabe47");
  sun.addColorStop(1, "#ffffef00");
  g.fillStyle = sun;
  g.fillRect(28, 32, 160, 160);
  // Paint seamless hills into the static sky so distant scenery costs no draw calls.
  for (let layer = 0; layer < 3; layer++) {
    const haze = g.createLinearGradient(0, 226 + layer * 10, 0, 274);
    haze.addColorStop(0, ["#9bb2cb", "#8daaba", "#739698"][layer]);
    haze.addColorStop(1, "#d3e6ee");
    g.fillStyle = haze;
    g.beginPath();
    g.moveTo(0, 276);
    for (let x = 0; x <= 1024; x++) {
      const t = x * Math.PI / 512 + layer * 2.3;
      const ridge = 6 * Math.sin(6*t) + 3 * Math.cos(13*t)
        + 2 * Math.sin(32*t) + Math.cos(55*t);
      g.lineTo(x, 243 + layer * 9 + ridge * (1 - layer * .26));
    }
    g.lineTo(1024, 276);
    g.fill();
    // Snow, sunlit shoulders and cooler facets along the distant skyline.
    if(layer===0){
      for(let j=0;j<21;j++){
        const u=(j*173)%1024,y=217+Math.sin(j*12.23)*8;
        for(const shift of [-1024,0,1024]){
          const x=u+shift;
          for(const s of [-1,1]){
            const fade=g.createLinearGradient(0,y,0,255);
            fade.addColorStop(0,s<0?"#c9dded":"#89accd");
            fade.addColorStop(1,"#dae9f2");
            g.fillStyle=fade;
            g.beginPath();g.moveTo(x,y);g.lineTo(x+s*54,255);g.lineTo(x-3,255);g.fill();
            g.fillStyle=s<0?"#f6fbff":"#d6e8f5";
            g.beginPath();g.moveTo(x,y);g.lineTo(x+s*11,y+7.8);
            g.lineTo(x+s*6,y+6);g.lineTo(x+s*3,y+8);g.lineTo(x,y+5);g.fill();
          }
        }
      }
    }
  }
  const env = new T.CanvasTexture(canvas);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  scene.background = scene.environment = env;
  scene.environmentIntensity = 0.72;
}
export function terrainFinish() {
  const bytes = new Uint8Array(256 * 256);
  let v = 19;
  for (let i = 0; i < bytes.length; i++) {
    v = (v * 16807) % 2147483647;
    bytes[i] = v % 256;
  }
  const grain = new T.DataTexture(bytes, 256, 256, T.RedFormat);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.minFilter = T.LinearMipMapLinearFilter;
  grain.generateMipmaps = true;
  grain.magFilter = T.LinearFilter;
  grain.needsUpdate = true;
  const ground = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.89,
  });
  ground.onBeforeCompile = (shader) => {
    shader.uniforms.lightMask={value:lightMask};
    shader.uniforms.grain = { value: grain };
    shader.vertexShader =
      "attribute float rut; varying float trail; varying vec3 land;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nland=position; trail=rut;",
      );
    shader.fragmentShader =
      "varying float trail; varying vec3 land; uniform sampler2D grain,lightMask;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 float detail=texture2D(grain,land.xz*.08).r-.5;
 float patches=texture2D(grain,land.xz*.0005).r-.5;
 float chips=texture2D(grain,land.xz*.023).r;
 float city=step(land.z,14.)*step(land.x,230.);
 diffuseColor.rgb*=1.+detail*.29+patches*mix(.32,.08,city);
 diffuseColor.rgb*=mix(vec3(1.06,1.03,.96),vec3(.94,1.,1.05),chips);
 diffuseColor.rgb+=vec3(.036)*smoothstep(.75,.95,chips);
 if(city>.5){
 vec2 lane=abs(mod(land.xz+vec2(25.,50.),vec2(50.,40.))-vec2(25.,20.));
 if(land.z < -15. && land.z > -646. && abs(land.x)<216.){
   vec2 stripe=abs(fract(lane*.8)-.5);
   vec2 paint=(1.-smoothstep(vec2(.20),vec2(.26),stripe))*(1.-smoothstep(vec2(6.6),vec2(6.7),lane));
   vec2 zone=1.-smoothstep(vec2(1.05),vec2(1.13),abs(lane-10.));
   float nearRoad=1.-smoothstep(24.,72.,length(cameraPosition-land));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.75,.74)+detail*.22,dot(paint,zone.yx)*nearRoad*.79);
 }
 float bands=min(abs(lane.x-3.),abs(lane.y-3.));
 float wheelPath=abs(bands-.86);
 diffuseColor.rgb*=.88+.12*smoothstep(.15,1.5,bands);
 diffuseColor.rgb*=1.-.085*(1.-smoothstep(.04,.31,wheelPath))*(.85+patches*.3);
 diffuseColor.rgb+=vec3(.012,.015,.019)*smoothstep(.12,.47,detail);
 } else {
   if(trail<8. && land.z>20. && land.x<12.){
     float line=abs(trail-1.42+patches*.57);
     float grooves=1.-smoothstep(.2,.6,line);
     float gravel=smoothstep(.57,.89,chips)*smoothstep(.05,.4,detail);
     diffuseColor.rgb*=1.-grooves*.24+.21*patches+.29*detail;
     diffuseColor.rgb+=vec3(.26,.17,.08)*gravel;
   }
   float moss=smoothstep(.02,.2,diffuseColor.g-diffuseColor.r);
   diffuseColor.rgb*=1.+patches*vec3(.11,.28,.09)*moss;
   diffuseColor.rgb+=vec3(.043,.029,.012)*smoothstep(.3,.48,detail)*(1.-moss);
   if(land.y>21.)diffuseColor.rgb*=1.+.11*sin(land.y*2.+patches*5.+sin(land.x*.26))+.18*detail;
   float turf=smoothstep(.04,.23,diffuseColor.g-diffuseColor.b)*moss;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.68,1.08,.8)+patches*.43,turf);
 }
 vec2 maskUV=(land.xz+vec2(240.,660.))/vec2(720.,1560.);
 if(all(greaterThan(maskUV,vec2(0.))) && all(lessThan(maskUV,vec2(1.)))){
   diffuseColor.rgb*=texture2D(lightMask,maskUV).rgb;
 }
 `,
      );
  };
  return ground;
}

// One static light mask in world coordinates, also available on mobile without shadow maps.
const shade=document.createElement("canvas");
shade.width=1024;
shade.height=2048;
const ink=shade.getContext("2d")!;
ink.fillStyle="#fff";
ink.fillRect(0,0,shade.width,shade.height);
ink.scale(shade.width/720,shade.height/1560);
ink.translate(240,660);
const lightMask=new T.CanvasTexture(shade);
lightMask.flipY=false;
export function canopy(x:number,z:number,h:number,r:number){
  ink.save();
  ink.translate(x,z);
  ink.rotate(-.66);
  ink.fillStyle="rgba(35,58,87,.39)";
  ink.beginPath();
  ink.ellipse(h*.34,0,h*.4+r*.35,r,0,0,Math.PI*2);
  ink.fill();
  ink.fillStyle="rgba(17,35,55,.52)";
  ink.beginPath();
  ink.arc(0,0,r*.64,0,Math.PI*2);
  ink.fill();
  ink.restore();
}
export function towerShade(x:number,z:number,h:number,w:number,d:number){
  const u=x+h*.64,v=z-h*.5;
  ink.fillStyle="rgba(46,66,103,.38)";
  ink.beginPath();
  ink.moveTo(x-w,z+d);
  ink.lineTo(x-w,z-d);
  ink.lineTo(u-w,v-d);
  ink.lineTo(u+w,v-d);
  ink.lineTo(u+w,v+d);
  ink.lineTo(x+w,z+d);
  ink.fill();
}
