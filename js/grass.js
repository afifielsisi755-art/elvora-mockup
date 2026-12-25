/* ELVORA — the hero meadow: blades that lean away from the pointer and settle back */
/* ---------- living hero grass ----------
   Behaviour measured from the reference's meadow: a coarse pointer field that every blade
   samples, each blade answering at its own pace, a two-sine gust plus a small flutter,
   and a slow settle back once the pointer leaves. Own implementation, own palette. */
function initHeroGrass() {
  const canvas = document.getElementById("heroGrass");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const still = calm.matches;
  const GRID = 48;                 // pointer field columns (the reference uses a 120x20 sim)
  const DECAY = 0.94;              // how fast the field forgets the pointer
  const RESP_MIN = 0.72, RESP_MAX = 1.25;   // per-blade response range, as in the reference
  const COLS = ["#4A5A42", "#55654B", "#63735A", "#7E8C6E", "#96A184"];

  let w = 0, h = 0, dpr = 1, blades = [], field = new Float32Array(GRID);
  let pointer = { x: -9999, y: -9999, active: false };
  let raf = 0, running = false, t0 = performance.now();

  const rnd = (a, b) => a + Math.random() * (b - a);

  function build() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(1400, Math.max(200, Math.round(w / 1.2)));
    blades = [];
    for (let i = 0; i < count; i++) {
      const x = (i + rnd(-0.4, 0.4)) * (w / count);
      const base = h - rnd(0, 10);
      const len = rnd(h * 0.30, h * 1.0);
      blades.push({
        x, base, len,
        lean: 0.12 + rnd(-0.20, 0.20),
        curl: rnd(0.25, 0.85) * (Math.random() < 0.5 ? -1 : 1),
        width: rnd(2.4, 6.0),
        phase: rnd(0, Math.PI * 2),
        resp: rnd(RESP_MIN, RESP_MAX),
        tone: COLS[Math.floor(rnd(0, COLS.length))],
        alpha: rnd(0.5, 0.98),
        depth: Math.random()
      });
    }
    blades.sort((a, b) => a.len - b.len);
  }

  function sampleField(x) {
    const gx = Math.max(0, Math.min(GRID - 1, Math.floor((x / w) * GRID)));
    return field[gx];
  }

  function stepField() {
    const gx = Math.floor((pointer.x / w) * GRID);
    for (let i = 0; i < GRID; i++) {
      let v = field[i] * DECAY;
      if (pointer.active && gx >= 0 && gx < GRID) {
        const d = Math.abs(i - gx);
        if (d < 4) v = Math.max(v, (1 - d / 4) * 0.95);
      }
      field[i] = v;
    }
    // a light blur so the wake spreads instead of snapping
    const copy = field.slice();
    for (let i = 0; i < GRID; i++) {
      field[i] = copy[i] * 0.6 + (copy[i - 1] || 0) * 0.2 + (copy[i + 1] || 0) * 0.2;
    }
  }

  function draw(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);

    // ground line: a soft wash so the blades sit on something
    const g = ctx.createLinearGradient(0, h - 26, 0, h);
    g.addColorStop(0, "rgba(110,126,98,0)");
    g.addColorStop(1, "rgba(110,126,98,.22)");
    ctx.fillStyle = g;
    ctx.fillRect(0, h - 26, w, 26);

    for (const b of blades) {
      const s = sampleField(b.x);
      const gust = Math.sin(t * 0.9 + b.x * 0.006) * 0.6 + Math.sin(t * 1.7 + b.x * 0.017 + b.phase) * 0.4;
      const flutter = Math.sin(t * (2.2 + b.resp * 2) + b.phase * 3) * 0.05;
      const push = (b.x < pointer.x ? -1 : 1) * s * b.resp;   // blades lean away from the pointer
      const bend = b.lean + push * 0.8 + gust * 0.09 + flutter;

      const tipX = b.x + Math.sin(bend) * b.len;
      const tipY = b.base - Math.cos(bend) * b.len;
      const midX = b.x + Math.sin(bend * 0.45) * b.len * 0.55 + b.curl * 6 * (1 - s);
      const midY = b.base - Math.cos(bend * 0.45) * b.len * 0.55;

      ctx.beginPath();
      ctx.moveTo(b.x - b.width / 2, b.base);
      ctx.quadraticCurveTo(midX, midY, tipX, tipY);
      ctx.lineTo(tipX + b.width * 0.35, tipY + 0.5);
      ctx.quadraticCurveTo(midX + b.width * 0.5, midY, b.x + b.width / 2, b.base);
      ctx.closePath();
      ctx.globalAlpha = b.alpha * (0.55 + 0.45 * b.depth) * (0.78 + 0.22 * s);
      ctx.fillStyle = b.tone;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (!running) return;
    stepField();
    draw(now);
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running || still) return;
    running = true;
    t0 = performance.now();
    raf = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // pointer: the whole hero is the surface, so the grass answers from a distance too
  const hero = document.querySelector(".hero");
  const track = e => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = e.clientY > r.top - 260 && e.clientY < r.bottom + 80;
  };
  hero.addEventListener("pointermove", track, { passive: true });
  hero.addEventListener("pointerleave", () => { pointer.active = false; });
  hero.addEventListener("touchmove", e => {
    const touch = e.touches[0];
    if (!touch) return;
    pointer.x = touch.clientX;
    pointer.active = true;
  }, { passive: true });
  hero.addEventListener("touchend", () => { pointer.active = false; }, { passive: true });

  // only animate while the hero is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? start() : stop());
    }, { threshold: 0.05 }).observe(canvas);
  } else {
    start();
  }

  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => { build(); if (!running) draw(performance.now()); }, 180);
  });

  build();
  const gp = new URLSearchParams(location.search).get("gp");   // screenshot hook: hold the pointer at x
  if (gp) { pointer.x = w * parseFloat(gp); pointer.active = true; for (let i = 0; i < 26; i++) stepField(); }
  draw(performance.now());
  if (still) {                       // reduced motion: one calm still frame, no loop
    pointer.active = false;
    draw(performance.now());
  }
}
