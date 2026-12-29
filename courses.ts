import * as T from "three";
// Sample at equal distances so steering, timing, artwork and the map agree.
function course(points: number[][]) {
  // Round each corner while retaining the straight starting grid.
  points = points.flatMap(([x, z], i) => {
    const [a, b] = points[(i + points.length - 1) % points.length],
      [c, d] = points[(i + 1) % points.length];
    return [
      [(a + 4 * x + c) / 6, (b + 4 * z + d) / 6],
      [(x + c) / 2, (z + d) / 2],
    ];
  });
  const path = new T.CatmullRomCurve3(
    points.map(([x, z]) => new T.Vector3(x, 0, z)),
    true,
  );
  path.arcLengthDivisions = 4096;
  const lap = path.getLength(),
    n = Math.ceil(lap / 2),
    step = lap / n;
  const samples = path.getSpacedPoints(n);
  const cells = new Map<number, number[]>();
  const cell = (x: number) => Math.floor(x / 20);
  for (let i = 0; i < n; i++) {
    const a = samples[i],
      b = samples[i + 1];
    for (
      let x = cell(Math.min(a.x, b.x) - 16);
      x <= cell(Math.max(a.x, b.x) + 16);
      x++
    )
      for (
        let z = cell(Math.min(a.z, b.z) - 16);
        z <= cell(Math.max(a.z, b.z) + 16);
        z++
      ) {
        const key = x * 256 + z;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key)!.push(i);
      }
  }
  function nearest(x: number, z: number, station = false) {
    const ids = cells.get(cell(x) * 256 + cell(z));
    if (!ids) return 1000;
    let best = Infinity,
      s = 0;
    for (const i of ids) {
      const a = samples[i],
        b = samples[i + 1],
        dx = b.x - a.x,
        dz = b.z - a.z,
        u = x - a.x,
        v = z - a.z;
      const t = Math.max(
        0,
        Math.min(1, (u * dx + v * dz) / (dx * dx + dz * dz)),
      );
      const d = (u - dx * t) ** 2 + (v - dz * t) ** 2;
      if (d < best) {
        best = d;
        s = (i + t) * step;
      }
    }
    return station ? s : Math.sqrt(best);
  }
  function route(s: number, lane = 0) {
    const f = T.MathUtils.euclideanModulo(s, lap) / step,
      i = Math.min(n - 1, Math.floor(f)),
      t = f - i;
    const a = samples[i],
      b = samples[i + 1],
      prev = samples[(i + n - 1) % n],
      next = samples[(i + 2) % n];
    const yaw = Math.atan2(
      (b.x - prev.x) * (1 - t) + (next.x - a.x) * t,
      (b.z - prev.z) * (1 - t) + (next.z - a.z) * t,
    );
    return [
      a.x + (b.x - a.x) * t + lane * Math.cos(yaw),
      a.z + (b.z - a.z) * t - lane * Math.sin(yaw),
      yaw,
    ];
  }
  return { lap, route, nearest, samples };
}
export const formula = course([
  [425, -350],
  [425, -300],
  [407, -252],
  [360, -222],
  [368, -173],
  [400, -139],
  [375, -103],
  [304, -110],
  [251, -154],
  [258, -217],
  [311, -262],
  [315, -300],
  [258, -343],
  [248, -403],
  [294, -438],
  [347, -414],
  [360, -464],
  [283, -513],
  [261, -567],
  [300, -602],
  [391, -589],
  [425, -531],
  [425, -469],
  [425, -400],
]);
export const dirt = course([
  [0, 48],
  [0, 66],
  [0, 107],
  [-28, 148],
  [-62, 188],
  [-51, 224],
  [-19, 267],
  [-34, 307],
  [-92, 343],
  [-84, 387],
  [-30, 433],
  [-30, 500],
  [-93, 553],
  [-174, 530],
  [-203, 472],
  [-161, 406],
  [-170, 363],
  [-206, 321],
  [-186, 264],
  [-125, 236],
  [-120, 191],
  [-184, 139],
  [-193, 77],
  [-151, 34],
  [-102, 57],
  [-81, 112],
  [-50, 103],
  [-46, 54],
  [-28, 29],
  [0, 30],
]);
