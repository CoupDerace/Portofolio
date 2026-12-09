import { worldMap } from "../data/worldMap.js";

export function initWorldMap() {
  const canvas = document.getElementById("world-map");
  if (!canvas) return;

  const holder = canvas.parentElement; // ukuran diambil dari pembungkus, bukan dari kanvas
  const ctx = canvas.getContext("2d");
  const { bounds, step, islands, markers } = worldMap;
  const COLS = Math.round((bounds.east - bounds.west) / step);
  const ROWS = Math.round((bounds.north - bounds.south) / step);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  // Apakah titik (lon, lat) ada di dalam kontur pulau?
  function inside(lon, lat, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (
        yi > lat !== yj > lat &&
        lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
      )
        c = !c;
    }
    return c;
  }

  // Simpan kotak batas tiap pulau supaya pengecekan lebih cepat
  const shapes = Object.values(islands).map((poly) => {
    const xs = poly.map((p) => p[0]);
    const ys = poly.map((p) => p[1]);
    return {
      poly,
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minY: Math.min(...ys),
      maxY: Math.max(...ys),
    };
  });

  // Hitung titik daratan sekali saja
  const land = [];
  for (let y = 0; y < ROWS; y++) {
    const lat = bounds.north - (y + 0.5) * step;
    for (let x = 0; x < COLS; x++) {
      const lon = bounds.west + (x + 0.5) * step;
      const onLand = shapes.some(
        (s) =>
          lon >= s.minX &&
          lon <= s.maxX &&
          lat >= s.minY &&
          lat <= s.maxY &&
          inside(lon, lat, s.poly),
      );
      if (onLand) land.push({ x, y });
    }
  }

  const pins = markers.map((m) => ({
    x: (m.lon - bounds.west) / step,
    y: (bounds.north - m.lat) / step,
  }));

  let w = 0,
    h = 0,
    cell = 0,
    offX = 0,
    offY = 0;
  let frame = 0,
    last = 0,
    running = false,
    inView = true;

  function resize() {
    const rect = holder.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.min(rect.width, 1200);
    h = Math.min(rect.height, 600);

    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cell = Math.min(w / COLS, h / ROWS);
    offX = (w - cell * COLS) / 2;
    offY = (h - cell * ROWS) / 2;
  }

  function draw(t) {
    if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);

    // Titik daratan, dengan gelombang cahaya tipis dari kiri ke kanan
    const radius = cell * 0.22;
    for (const d of land) {
      const wave = reduceMotion
        ? 0.5
        : Math.sin(t / 1600 - d.x * 0.125 + d.y * 0.06) * 0.5 + 0.5;
      ctx.fillStyle = `rgba(154, 160, 170, ${0.18 + wave * 0.14})`;
      ctx.beginPath();
      ctx.arc(
        offX + (d.x + 0.5) * cell,
        offY + (d.y + 0.5) * cell,
        radius,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    // Titik lokasi, ukurannya diberi batas minimum agar tetap terlihat
    const unit = Math.max(cell, 5);
    for (const p of pins) {
      const cx = offX + p.x * cell;
      const cy = offY + p.y * cell;
      const phase = reduceMotion ? 0.4 : (t % 3000) / 3000;

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * 3);
      glow.addColorStop(0, "rgba(255, 138, 31, 0.32)");
      glow.addColorStop(1, "rgba(255, 138, 31, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, unit * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 138, 31, ${0.35 * (1 - phase)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, unit * (0.8 + phase * 4.5), 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 138, 31, 0.85)";
      ctx.beginPath();
      ctx.arc(cx, cy, unit * 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(t) {
    if (!running) return;
    if (t - last > 33) {
      draw(t);
      last = t;
    }
    frame = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion) return;
    running = true;
    frame = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(frame);
  }

  resize();
  draw(0);

  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      resize();
      draw(performance.now());
    }).observe(holder);
  } else {
    window.addEventListener("resize", () => {
      resize();
      draw(performance.now());
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      inView ? start() : stop();
    }).observe(holder);
  } else {
    start();
  }

  document.addEventListener("visibilitychange", () => {
    document.hidden ? stop() : inView && start();
  });
}
