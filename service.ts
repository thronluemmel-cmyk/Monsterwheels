import * as T from "three";

export type Condition = {
  dirt: number;
  damage: number;
  coat: (d: number) => void;
};

// Photograph the selected model in a small studio, independent of screen orientation.
function portrait(
  renderer: T.WebGLRenderer,
  root: T.Object3D,
  rider: T.Object3D,
  car: boolean,
  truck: boolean,
) {
  const studio = new T.Scene(),
    copy = root.clone();
  copy.position.set(0, 0, 0);
  copy.rotation.set(0, 0, 0);
  copy.visible = true;
  if(root.userData.bike)copy.children.forEach(c=>{if(c.userData.pilot)c.visible=false});
  const idx = root.children.indexOf(rider);
  if (idx >= 0) copy.children[idx].visible = false;
  const light = new T.DirectionalLight(0xffedcd, 2.4);
  light.position.set(4, 6, 3);
  studio.background = new T.Color(0x15344a);
  studio.add(copy, light, new T.HemisphereLight(0xf0fbff, 0xd4a08c, 1.95));
  const width = root.userData.bike ? 4.35 : car ? 6.6 : 6.25,
    mid = car ? (truck ? 1.55 : 1) : 1.66;
  const lens = new T.OrthographicCamera(
    -width / 2,
    width / 2,
    width * 0.3,
    -width * 0.3,
    0.1,
    40,
  );
  lens.position.set(-10, mid + 1.6, 1.8);
  lens.lookAt(0, mid, 0);
  const target = new T.WebGLRenderTarget(800, 480);
  target.texture.colorSpace = T.SRGBColorSpace;
  const prev = renderer.getRenderTarget();
  renderer.setRenderTarget(target);
  renderer.render(studio, lens);
  const data = new Uint8Array(800 * 480 * 4);
  renderer.readRenderTargetPixels(target, 0, 0, 800, 480, data);
  renderer.setRenderTarget(prev);
  target.dispose();
  copy.traverse((node) => { if (node instanceof T.InstancedMesh) node.dispose(); });
  const photo = new ImageData(800, 480);
  for (let y = 0; y < 480; y++)
    photo.data.set(data.subarray(y * 3200, (y + 1) * 3200), (479 - y) * 3200);
  return photo;
}

export function manual(
  panel: HTMLElement,
  renderer: T.WebGLRenderer,
  root: T.Object3D,
  rider: T.Object3D,
  state: Condition,
  wash: boolean,
  car: boolean,
  truck: boolean,
  refresh: () => void,
  close: () => void,
) {
  const key = wash ? "dirt" : "damage",
    initial = state[key];
  const tools = wash
    ? ["🧽 Schwamm", "🪥 Bürste"]
    : [car ? "🪛 Schraubenzieher" : "💉 Spritze"];
  const label = wash ? "Schmutz" : car ? "Defekt" : "Krankheit";
  panel.innerHTML =
    '<div class="job"><strong></strong><progress max="100"></progress><div class="tools"></div><canvas width="800" height="480"></canvas><div class="hint"></div><button class="done">Schließen</button></div>';
  const board = panel.querySelector("canvas")!,
    g = board.getContext("2d")!,
    hint = panel.querySelector<HTMLElement>(".hint")!;
  const bar = panel.querySelector("progress")!,
    title = panel.querySelector("strong")!;
  const done = panel.querySelector<HTMLButtonElement>(".done")!;
  done.onclick = close;
  let tool = 0;
  tools.forEach((name, i) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.classList.toggle("picked", i === 0);
    b.onclick = () => {
      tool = i;
      panel.querySelector(".picked")?.classList.remove("picked");
      b.classList.add("picked");
      paint();
    };
    panel.querySelector(".tools")!.append(b);
  });
  state.coat(0);
  const photo = portrait(renderer, root, rider, car, truck);
  state.coat(state.dirt);
  const sites = root.userData.bike
    ? [[400,301],[207,331],[593,331],[448,217],[319,244],[563,245],[231,211],[356,308],[468,283],[517,199]]
    : car
    ? [
        [230, 310],
        [565, 310],
        [396, 265],
        [290, 246],
        [485, 239],
        [156, 269],
        [645, 265],
        [350, 216],
        [446, 207],
        [514, 286],
      ]
    : [
        [313, 265],
        [473, 273],
        [393, 233],
        [505, 191],
        [324, 343],
        [472, 356],
        [315, 213],
        [392, 291],
        [464, 222],
        [489, 320],
      ];
  const n = Math.max(1, Math.ceil(initial * (wash ? 10 : 5)));
  const marks = sites
    .slice(0, n)
    .map(([x, y]) => ({ x, y: y + (truck ? -24 : 0), left: wash ? 3 : 1 }));
  let pointer = -1,
    x = -100,
    y = -100;
  hint.textContent = wash
    ? "Wische über alle Flecken."
    : car
      ? "Tippe die markierten Schrauben an."
      : "Tippe auf die Herzen, um dein Tier zu behandeln.";
  function paint() {
    g.putImageData(photo, 0, 0);
    for (const m of marks) {
      if (!m.left) continue;
      g.save();
      g.translate(m.x, m.y);
      if (wash) {
        g.globalAlpha = 0.35 + 0.21 * m.left;
        g.rotate(Math.sin(m.x) * 0.65);
        for (let j = 0; j < 42; j++) {
          g.fillStyle = ["#704527", "#986239", "#57321f"][j % 3];
          const a = j * 2.39 + m.y,
            radius = j < 9 ? 21 - j : 2 + (j % 5);
          g.beginPath();
          g.ellipse(
            Math.cos(a) * Math.sqrt(j) * 8,
            Math.sin(a) * Math.sqrt(j) * 6,
            radius * 1.2,
            radius * 0.78,
            0.3,
            0,
            Math.PI * 2,
          );
          g.fill();
        }
      } else {
        g.fillStyle = car ? "#ff9b27" : "#ed4a78";
        g.lineWidth = 5;
        g.strokeStyle = "white";
        g.beginPath();
        g.arc(0, 0, 33, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = "white";
        g.font = "bold 44px sans-serif";
        g.textAlign = "center";
        if (car) {
          g.fillStyle = "#445568";
          g.beginPath();
          g.arc(0, 0, 23, 0, Math.PI * 2);
          g.fill();
          g.rotate(0.45);
          g.fillStyle = "white";
          g.fillRect(-15, -4, 30, 8);
          g.fillRect(-4, -15, 8, 30);
        } else g.fillText("♥", 0, 15);
      }
      g.restore();
    }
    if (pointer !== -1) {
      g.font = "60px sans-serif";
      g.fillText(tools[tool].split(" ")[0], x - 18, y - 5);
    }
    title.textContent = label + " · " + Math.ceil(state[key] * 100) + " %";
    bar.value = 100 * (1 - state[key] / initial);
  }
  function use(e: PointerEvent) {
    if (pointer !== e.pointerId || !state[key]) return;
    const b = board.getBoundingClientRect(),
      nx = ((e.clientX - b.left) * 800) / b.width,
      ny = ((e.clientY - b.top) * 480) / b.height;
    if (e.type === "pointermove" && Math.hypot(nx - x, ny - y) < 9) return;
    x = nx;
    y = ny;
    const hit = marks
      .filter((m) => m.left && Math.hypot(m.x - x, m.y - y) < (tool ? 53 : 64))
      .sort(
        (a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y),
      )[0];
    if (hit) {
      hit.left = Math.max(0, hit.left - (tool ? 2 : 1));
      const remaining = marks.reduce((s, m) => s + m.left, 0);
      state[key] = (initial * remaining) / (n * (wash ? 3 : 1));
      refresh();
      if (!remaining) {
        pointer = -1;
        hint.textContent = wash
          ? "✨ Blitzsauber!"
          : car
            ? "✓ Alles repariert!"
            : "♥ Wieder gesund!";
        done.textContent = "Weiter";
        done.classList.add("picked");
      }
    }
    paint();
  }
  board.onpointerdown = (e) => {
    if (pointer !== -1 || !state[key]) return;
    pointer = e.pointerId;
    board.setPointerCapture(pointer);
    use(e);
  };
  board.onpointermove = use;
  board.onlostpointercapture = () => {
    pointer = -1;
    paint();
  };
  paint();
}
