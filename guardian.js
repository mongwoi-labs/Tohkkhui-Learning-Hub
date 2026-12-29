// The Guardian. Shared perspective mesh for the static artwork and the interactive scene.
(() => {
  const points = [
    [0, 105, 24],
    [45, 94, 16],
    [97, 106, -12],
    [156, 12, -42],
    [169, 141, -48], // 0 crown, ear
    [145, 45, -18],
    [146, 114, -9],
    [126, 134, 6],
    [74, 136, 37],
    [0, 161, 53],
    [34, 179, 58],
    [94, 158, 37],
    [145, 161, 2],
    [205, 207, -29],
    [158, 197, -2], //10
    [213, 295, -46],
    [162, 258, -4],
    [184, 340, -32],
    [136, 291, 7],
    [130, 376, -24],
    [100, 323, 18],
    [80, 397, -6],
    [50, 355, 35],
    [0, 446, 8],
    [0, 371, 39], //20
    [0, 357, 85],
    [36, 345, 88],
    [59, 311, 85],
    [91, 248, 61],
    [132, 220, 26],
    [90, 195, 50],
    [77, 180, 52],
    [49, 201, 61],
    [31, 193, 67],
    [0, 222, 81], //30
    [35, 234, 83],
    [0, 260, 115],
    [35, 275, 115],
    [24, 286, 133],
    [0, 282, 143],
    [0, 312, 149],
    [18, 305, 143],
    [36, 313, 122],
    [0, 329, 121],
    [26, 324, 108], //40
    [0, 344, 104],
    [60, 332, 58],
    [120, 264, 36],
    [148, 295, 7],
    [127, 89, 5],
    [13, 127, 44],
    [33, 158, 57],
    [59, 162, 53],
    [73, 212, 62],
    [111, 181, 34], //50
    [111, 316, 13],
    [149, 183, 5],
    [121, 246, 34],
    [119, 196, 36],
    [116, 144, 35],
    [66, 190, 62],
    [50, 195, 65],
    [41, 187, 67],
    [80, 177, 54],
    [0, 173, 60],
    [23, 211, 76],
    [55, 268, 98],
    [59, 295, 95],
    [24, 258, 112],
    [14, 318, 137],
    [27, 290, 133],
    [0, 294, 150],
    [93, 281, 60],
    [51, 312, 101],
    [107, 233, 54],
    [69, 360, 29],
    [98, 351, 19],
    [0, 362, 62],
    [32, 371, 41],
    [125, 158, 20],
    [92, 213, 57],
    [9, 298, 149],
    [140, 64, 0],
    [101, 117, 26],
    [56, 124, 38],
  ];
  // Facets use a two-sided index into the ice and twilight palettes.
  const planes = [
    [3, 4, 5, 8],
    [4, 6, 5, 5],
    [5, 49, 3, 10],
    [3, 49, 2, 7],
    [5, 82, 49, 4],
    [82, 5, 6, 1],
    [49, 82, 6, 2],
    [49, 6, 7, 3],
    [49, 7, 83, 5],
    [2, 49, 83, 8],
    [83, 7, 59, 3],
    [7, 6, 4, 7],
    [7, 4, 12, 4],
    [4, 13, 12, 6],
    [12, 13, 14, 8],
    [14, 15, 16, 5],
    [16, 17, 18, 5],
    [18, 19, 20, 4],
    [22, 20, 21, 4],
    [24, 22, 23, 5],
    [25, 22, 24, 4],
    [1, 2, 83, 8],
    [0, 1, 50, 8],
    [1, 83, 84, 7],
    [84, 83, 8, 6],
    [50, 1, 84, 9],
    [0, 50, 9, 6],
    [50, 84, 51, 8],
    [51, 84, 8, 6],
    [51, 8, 52, 7],
    [50, 51, 9, 9],
    [8, 83, 59, 9],
    [8, 59, 11, 6],
    [52, 8, 11, 8],
    [11, 59, 79, 7],
    [59, 7, 79, 5],
    [7, 12, 79, 6],
    [79, 12, 56, 5],
    [12, 14, 56, 4],
    [14, 29, 56, 6],
    [14, 16, 29, 3],
    [29, 16, 47, 7],
    [47, 16, 18, 4],
    [47, 18, 20, 3],
    [47, 20, 72, 6],
    [72, 20, 46, 4],
    [46, 20, 22, 3],
    [46, 22, 26, 5],
    [26, 22, 25, 3],
    [9, 51, 10, 8],
    [9, 10, 64, 6],
    [51, 52, 10, 9],
    [10, 52, 63, 8],
    [52, 11, 63, 6],
    [11, 79, 54, 4],
    [54, 79, 56, 3],
    [54, 56, 58, 5],
    [58, 56, 29, 4],
    [54, 58, 30, 3],
    [63, 11, 54, 2],
    [63, 54, 30, 1],
    [10, 63, 30, 0],
    [10, 30, 32, 1],
    [10, 32, 33, 2],
    [32, 30, 53, 3],
    [53, 30, 80, 4],
    [30, 58, 80, 6],
    [80, 58, 29, 7],
    [80, 29, 74, 9],
    [74, 29, 47, 6],
    [74, 47, 28, 7],
    [28, 47, 72, 8],
    [53, 80, 28, 8],
    [28, 80, 74, 7],
    [64, 10, 34, 7],
    [34, 10, 33, 6],
    [34, 33, 65, 5],
    [33, 32, 65, 3],
    [65, 32, 35, 5],
    [35, 32, 53, 6],
    [35, 53, 28, 8],
    [35, 28, 66, 9],
    [66, 28, 72, 8],
    [66, 72, 27, 7],
    [72, 46, 27, 5],
    [27, 46, 26, 6],
    [34, 65, 35, 7],
    [34, 35, 68, 8],
    [34, 68, 36, 9],
    [68, 35, 66, 8],
    [36, 68, 39, 8],
    [68, 66, 37, 9],
    [68, 37, 38, 10],
    [68, 38, 39, 9],
    [37, 66, 67, 7],
    [67, 66, 27, 9],
    [67, 27, 42, 8],
    [38, 37, 42, 8],
    [37, 67, 42, 9],
    [38, 42, 41, 6],
    [41, 42, 43, 9],
    [40, 41, 43, 6],
    [43, 42, 44, 1],
    [44, 42, 27, 4],
    [43, 44, 45, 4],
    [44, 27, 26, 7],
    [45, 44, 26, 6],
    [45, 26, 25, 4],
    [39, 38, 71, 3],
    [71, 38, 41, 1],
    [71, 41, 40, 0],
    [38, 70, 41, 0],
    [62, 63, 60, 11],
    [62, 60, 61, 12],
    [61, 60, 63, 11],
  ];
  const palette = [
    "050e25 0b203c 13345a 18517b 267797 369dad 54c6c5 83e1da b7f6e9 e2fff4 f5fffb 25ebeb defff9",
    "070b21 101534 1a2551 243874 36569c 4772c8 6293e9 89adff a7d2fc b9ebff e0faff 58efef efffff",
  ].map((s) => s.split(" "));
  const neutral = -0.23;
  function project(angle, pitch, draw, assembly = 1) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      cp = Math.cos(pitch),
      sp = Math.sin(pitch);
    for (const sign of [-1, 1]) {
      const v = points.map(([x, y, z]) => {
        const a = x * sign * c + z * s,
          b = z * c - x * sign * s,
          depth = b * cp + (y - 220) * sp,
          k = 1500 / (1500 - depth);
        return [260 + a * k, 222 + ((y - 220) * cp - b * sp) * k];
      });
      planes.forEach(([a, b, c, t], i) => {
        const col = "#" + palette[sign > 0 ? 1 : 0][t];
        let ps = [v[a], v[b], v[c]];
        if (assembly < 1) {
          const u = Math.min(1, assembly * 1.6 - (i % 11) * 0.06),
            f = 1 - Math.max(0, u);
          const [x, y] = ps[0];
          ps = ps.map(([a, b]) => [
            a + (x - a + Math.sin(i) * 76) * f,
            b + (y - b + Math.cos(i) * 68) * f,
          ]);
        }
        draw(ps, col, t, i);
      });
    }
  }
  if (typeof module !== "undefined") {
    let svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 454">';
    project(
      neutral,
      0,
      (p, c) =>
        (svg +=
          '<polygon fill="' +
          c +
          '" stroke="' +
          c +
          '" stroke-width=".65" points="' +
          p.map((v) => v.map((x) => x.toFixed(2)).join(",")).join(" ") +
          '"/>'),
    );
    module.exports = svg + "</svg>";
    return;
  }
  const canvas = document.getElementById("guardian"),
    ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const root = document.documentElement,
    wrap = canvas.parentElement;
  let active = false,
    raf = 0,
    last = 0,
    yaw = neutral,
    pitch = 0,
    x = 0,
    y = 0,
    age = 0;
  const slow =
    navigator.hardwareConcurrency <= 4 || navigator.connection?.saveData;
  function size() {
    const ratio = Math.min(2, devicePixelRatio || 1),
      w = Math.round(canvas.clientWidth * ratio);
    if (w) {
      canvas.width = w;
      canvas.height = Math.round((w * 454) / 520);
      ctx.setTransform(w / 520, 0, 0, w / 520, 0, 0);
    }
  }
  function frame(time) {
    raf = 0;
    if (time - last > (slow ? 65 : 35)) {
      const dt = Math.min(75, time - last);
      last = time;
      age += dt;
      yaw += (neutral + x + Math.sin(age / 3200) * 0.036 - yaw) * 0.12;
      pitch += (y + 0.015 * Math.cos(age / 2200) - pitch) * 0.12;
      ctx.clearRect(0, 0, 520, 454);
      const a = slow ? 1 : Math.min(1, age / 750);
      project(
        yaw,
        pitch,
        ([p, q, r], col, t, i) => {
          ctx.beginPath();
          ctx.moveTo(...p);
          ctx.lineTo(...q);
          ctx.lineTo(...r);
          ctx.closePath();
          ctx.fillStyle = ctx.strokeStyle = col;
          ctx.lineWidth = 0.7;
          ctx.fill();
          ctx.stroke();
          if ((i % 3 === 1 || t === 11) && !slow) {
            ctx.lineWidth = 0.75;
            ctx.strokeStyle = "rgba(197,255,255,.35)";
            ctx.stroke();
          }
          if (a < 1 || i % 8 === 0) {
            ctx.fillStyle = "#c0fffa";
            ctx.fillRect(p[0], p[1], a < 1 ? 2 : 1.35, a < 1 ? 2 : 1.35);
          }
        },
        a,
      );
      if (age < 850)
        wrap.style.setProperty("--assembled", Math.min(1, a * 1.3));
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (
      matchMedia("(max-width:720px)").matches ||
      root.dataset.motion === "paused" ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    ) {
      wrap.style.removeProperty("--assembled");
      return;
    }
    if (active && !document.hidden) {
      size();
      raf = requestAnimationFrame(frame);
    }
  }
  wrap.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const b = wrap.getBoundingClientRect();
    x = (0.5 - (e.clientX - b.x) / b.width) * -0.32;
    y = (0.5 - (e.clientY - b.y) / b.height) * 0.2;
  });
  wrap.addEventListener("pointerleave", () => (x = y = 0));
  matchMedia("(max-width:720px)").addEventListener("change", sync);
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => {
    active = e.isIntersecting;
    sync();
  }).observe(canvas);
  new MutationObserver(sync).observe(root, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  document.addEventListener("visibilitychange", sync);
})();
