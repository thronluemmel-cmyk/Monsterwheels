const games = ["Bowling", "Basketball", "Turbo Sprint"];
export function play(panel: HTMLElement, id: number, close: () => void) {
  panel.innerHTML =
    "<h2>" +
    games[id] +
    '</h2><canvas width="640" height="420" id="cabinet"></canvas><div class="guide"></div><button id="leaveGame">Zur Halle</button>';
  const cv = panel.querySelector("canvas")!,
    g = cv.getContext("2d")!,
    note = panel.querySelector(".guide")!;
  panel.querySelector<HTMLButtonElement>("#leaveGame")!.onclick = close;
  note.textContent = [
    "Auf die Bahn tippen und alle zehn Pins in zwei Würfen abräumen.",
    "Tippe zum Werfen, wenn der Ball mittig unter dem Korb ist. Fünf Versuche!",
    "Tippe auf eine Spur und weiche 15 Autos aus.",
  ][id];
  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  };
  const ball = (x: number, y: number, r: number, c: string) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = "#151632";
    g.lineWidth = 3;
    g.stroke();
  };
  const label = (s: string, y: number) => {
    g.font = "bold 26px Arial";
    g.fillStyle = "white";
    g.textAlign = "center";
    g.fillText(s, 320, y);
  };
  let time = 0,
    last = performance.now(),
    score = 0,
    tries = 0,
    x = 320,
    aim = 320,
    shot = -1,
    lane = 1,
    bad = 0,
    scroll = 0,
    end = "";
  const pins = Array.from({ length: 10 }, (_, i) => {
    const row = Math.floor((Math.sqrt(1 + 8 * i) - 1) / 2);
    return {
      x: 320 + (i - (row * (row + 1)) / 2 - row / 2) * 58,
      y: 197 - row * 35,
      up: true,
    };
  });
  function tap(px: number) {
    if (end) {
      play(panel, id, close);
      return;
    }
    if (id === 2) lane = Math.min(2, Math.max(0, Math.floor((px - 95) / 150)));
    else if (shot < 0) {
      aim = id === 0 ? Math.max(130, Math.min(510, px)) : x;
      shot = 0;
      tries++;
    }
  }
  cv.onpointerdown = (e) => {
    const b = cv.getBoundingClientRect();
    tap(((e.clientX - b.left) * 640) / b.width);
  };
  function car(cx: number, y: number, c: string) {
    for (const i of [-1, 1])
      for (const j of [-1, 1])
        rect(cx + i * 30 - 7, y + j * 27 - 12, 14, 24, "#060a17");
    rect(cx - 30, y - 47, 60, 94, c);
    rect(cx - 21, y - 20, 42, 37, "#1a2243");
    rect(cx - 4, y - 47, 8, 27, "white");
  }
  function frame(now: number) {
    if (!cv.isConnected || panel.hidden) return;
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    if (!end) {
      time += dt;
      if (shot >= 0) shot += dt;
    }
    const bg = g.createLinearGradient(0, 0, 0, 420);
    bg.addColorStop(0, "#301963");
    bg.addColorStop(1, "#070b26");
    g.fillStyle = bg;
    g.fillRect(0, 0, 640, 420);
    for (let i = 0; i < 16; i++) rect(i * 43, 0, 2, 420, "#41357e");
    if (id === 0) {
      rect(95, 48, 450, 372, "#ff6eaf");
      rect(104, 48, 432, 372, "#b77542");
      for (let j = 0; j < 12; j++)
        rect(104 + j * 36, 48, 34, 372, j % 2 ? "#eca868" : "#ffd894");
      const u = shot < 0 ? 0 : Math.min(1, shot / 0.8),
        bx = 320 + (aim - 320) * Math.min(1, u * 1.35),
        by = 366 - 340 * u;
      for (const p of pins)
        if (p.up) {
          if (shot >= 0 && Math.hypot(p.x - bx, p.y - by) < 42) {
            for (const q of pins)
              if (
                q.up &&
                q.y <= p.y &&
                Math.abs(q.x - p.x) < 31 + (p.y - q.y) * 0.78
              ) {
                q.up = false;
                score++;
              }
          }
          if (p.up) {
            ball(p.x, p.y, 14, "white");
            rect(p.x - 6, p.y - 21, 12, 16, "#fa4550");
            ball(p.x, p.y - 22, 8, "white");
          }
        }
      ball(bx, by, 25, "#7d39de");
      ball(bx + 4, by - 9, 4, "#252243");
      if (shot > 0.88) {
        shot = -1;
        if (tries === 2 || score === 10)
          end =
            score === 10
              ? tries === 1
                ? "Strike!"
                : "Spare!"
              : "Pins · " + score + "/10";
      }
      label(
        "Pins " +
          score +
          " / 10     Wurf " +
          Math.min(2, tries + (shot < 0 ? 1 : 0)) +
          "/2",
        32,
      );
    } else if (id === 1) {
      rect(223, 55, 194, 88, "#f4fcff");
      rect(264, 73, 112, 64, "#eb5b37");
      rect(271, 80, 98, 57, "#292448");
      for (let i = 0; i < 9; i++) rect(273 + i * 11, 143, 3, 44, "#defafa");
      if (shot < 0) x = 320 + 224 * Math.sin(time * 2.35);
      const u = shot < 0 ? 0 : shot;
      ball(x, 356 - 1150 * u + 1190 * u * u, 26, "#ff862e");
      rect(x - 25, 354 - 1150 * u + 1190 * u * u, 50, 4, "#632b21");
      rect(259, 138, 122, 10, "#ff5124");
      if (shot > 1) {
        if (Math.abs(aim - 320) < 41) score++;
        shot = -1;
        if (tries === 5) end = "Treffer · " + score + "/5";
      }
      label("Treffer " + score + "     Würfe " + tries + "/5", 33);
    } else {
      rect(89, 0, 462, 420, "#2ae3dc");
      rect(95, 0, 450, 420, "#232c45");
      scroll += end ? 0 : dt * (265 + score * 14);
      for (let i = -1; i < 7; i++)
        for (const a of [245, 395])
          rect(a - 3, i * 80 + (scroll % 80), 6, 40, "#9aaaca");
      if (scroll > 535) {
        scroll = 0;
        score++;
        bad = (bad + 1 + Math.floor(Math.random() * 2)) % 3;
        if (score >= 15) end = "Ziel erreicht!";
      }
      car(170 + bad * 150, scroll - 55, "#ff4767");
      car(170 + lane * 150, 345, "#24ebea");
      if (Math.abs(scroll - 400) < 90 && lane === bad)
        end = "Crash · " + score + "/15";
      label("Überholt " + score + " / 15", 34);
    }
    if (end) {
      rect(62, 155, 516, 114, "#10162aef");
      label(end, 201);
      label("Tippen für eine neue Runde", 242);
      return;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
