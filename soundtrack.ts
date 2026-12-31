const fx = ["auto", "v8", "marine", "rotor", "pony", "whinny", "f1"] as const;
type Track = (typeof fx)[number] | "city" | "metal" | "ride" | "skid";
const layers = new Map<
  Track,
  { gain: GainNode; source: AudioBufferSourceNode }
>();
let context: AudioContext | undefined,
  mode = 0,
  zone: Track = "city",
  previous = "";
const toggle = document.getElementById("sound")!;
const labels = ["Ton an", "Nur Effekte", "Ton aus"];
function sync() {
  const hidden = document.hidden || !document.getElementById("portal")!.hidden;
  const signature = zone + mode + hidden;
  if (previous === signature) return;
  previous = signature;
  for (const [name, layer] of layers) {
    const volume = !hidden && mode === 0 && zone === name ? 0.53 : 0;
    layer.gain.gain.setTargetAtTime(
      volume,
      layer.gain.context.currentTime,
      name === "skid" || mode !== 0 || hidden ? 0.035 : 0.48,
    );
  }
}
async function loadTrack(ctx: AudioContext, name: Track) {
  const response = await fetch("./audio/" + name + ".mp3");
  if (!response.ok) throw Error(name);
  const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
  const source = ctx.createBufferSource(),
    gain = ctx.createGain();
  gain.gain.value = 0;
  source.buffer = buffer;
  source.loop = true;
  source.connect(gain).connect(ctx.destination);
  if (name !== "whinny") source.start();
  layers.set(name, { source, gain });
  previous = "";
  sync();
}
export function startSound() {
  if (!window.AudioContext) {
    toggle.hidden = true;
    return;
  }
  if (!context) {
    const ctx = (context = new AudioContext());
    for (const n of ["city", "skid", "metal", "ride", ...fx] as const)
      loadTrack(ctx, n).catch(() => {
        toggle.title = "Ton konnte nicht vollständig geladen werden";
      });
  }
  void context.resume().catch(() => {});
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) void context?.suspend();
  else if (context && mode !== 2) void context.resume().catch(() => {});
  sync();
});
export function mix(track: Track, slip: number, paused: boolean) {
  sync();
  const layer = layers.get("skid");
  if (!layer) return;
  const t = layer.gain.context.currentTime;
  layer.gain.gain.setTargetAtTime(
    mode === 2 || paused || document.hidden ? 0 : slip * 0.65,
    t,
    0.055,
  );
  layer.source.playbackRate.setTargetAtTime(0.87 + 0.25 * slip, t, 0.08);
}
// Filtered airflow and a turbine whine, generated once on first use.
let turbine: {gain:GainNode,whine:OscillatorNode,filter:BiquadFilterNode}|undefined;
function jetSound(ctx:AudioContext,on:boolean,speed:number){
  if(on&&!turbine){
    const gain=ctx.createGain(),whine=ctx.createOscillator(),mix=ctx.createGain(),filter=ctx.createBiquadFilter();
    const noise=ctx.createBufferSource(),buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const samples=buffer.getChannelData(0);
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
    gain.gain.value=0;mix.gain.value=.049;
    noise.buffer=buffer;noise.loop=true;noise.connect(filter).connect(gain);
    whine.connect(mix).connect(gain);gain.connect(ctx.destination);
    noise.start();whine.start();turbine={gain,filter,whine};
  }
  if(!turbine)return;
  const t=ctx.currentTime;
  turbine.gain.gain.setTargetAtTime(on?.23:0,t,.09);
  turbine.whine.frequency.setTargetAtTime(175+speed*9,t,.17);
  turbine.filter.frequency.setTargetAtTime(340+speed*27,t,.18);
}
let nextCall = 0;
export function motor(
  name: Track | "jet" | undefined,
  speed: number,
  paused: boolean,
  horse: boolean,
) {
  if (!context) return;
  const t = context.currentTime;
  jetSound(context,name==="jet"&&mode!==2&&!paused&&!document.hidden,Math.abs(speed));
  for (const n of fx) {
    const l = layers.get(n);
    if (!l) continue;
    const audible = mode !== 2 && !paused && !document.hidden;
    if (n === "whinny") {
      if (audible && horse && t > nextCall) {
        nextCall = t + 12 + Math.random() * 22;
        const call = context.createBufferSource();
        call.buffer = l.source.buffer;
        call.connect(l.gain);
        call.start();
      }
      l.gain.gain.setTargetAtTime(audible && horse ? 0.34 : 0, t, 0.08);
      continue;
    }
    const rate =
      n === "pony"
        ? 0.52 + Math.abs(speed) * 0.062
        : n === "rotor"
          ? 1
          : 0.66 + Math.min(0.94, Math.abs(speed) / (n === "f1" ? 48 : 33));
    l.source.playbackRate.setTargetAtTime(rate, t, 0.15);
    l.gain.gain.setTargetAtTime(
      audible && name === n && (n !== "pony" || Math.abs(speed) > 0.45)
        ? 0.41
        : 0,
      t,
      0.08,
    );
  }
}
const radio = document.getElementById("radio")!;
toggle.onclick = () => (radio.hidden = !radio.hidden);
[
  "1 · City-Action",
  "2 · Offroad-Metal",
  "3 · Reitmusik",
  "Nur Effekte",
  "Ton aus",
].forEach((label, i) => {
  const b = document.createElement("button");
  b.textContent = label;
  radio.append(b);
  b.onclick = () => {
    mode = i < 3 ? 0 : i - 2;
    if (i < 3) zone = (["city", "metal", "ride"] as const)[i];
    radio.hidden = true;
    toggle.textContent = i < 3 ? "♫ Radio " + (i + 1) : label;
    startSound();
    sync();
  };
});

let siren: { tone: OscillatorNode; level: GainNode } | undefined;
export function horn(on: boolean) {
  if (!context) return;
  if (on && !siren) {
    const tone = context.createOscillator(),
      level = context.createGain();
    level.gain.value = 0;
    tone.type = "triangle";
    tone.connect(level).connect(context.destination);
    tone.start();
    siren = { tone, level };
  }
  if (!siren) return;
  const t = context.currentTime;
  siren.tone.frequency.value = Math.floor(t * 2) % 2 ? 440 : 585;
  siren.level.gain.setTargetAtTime(
    on && !document.hidden && mode !== 2 ? 0.18 : 0,
    t,
    0.03,
  );
}
