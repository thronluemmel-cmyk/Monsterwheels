type Track = "city" | "metal" | "ride" | "skid";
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
  source.start();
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
    for (const n of ["city", "skid", "metal", "ride"] as const)
      loadTrack(ctx, n).catch(() => {
        toggle.title = "Ton konnte nicht vollständig geladen werden";
      });
  }
  void context.resume().catch(() => {});
}
toggle.onclick = () => {
  mode = (mode + 1) % 3;
  toggle.textContent = labels[mode];
  if (mode !== 2) startSound();
  sync();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) void context?.suspend();
  else if (context && mode !== 2) void context.resume().catch(() => {});
  sync();
});
export function mix(track: Track, slip: number, paused: boolean) {
  zone = track;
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
