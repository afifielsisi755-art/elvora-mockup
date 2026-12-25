/* ELVORA — the curved-line page transition */
/* ---------- curved-line page wipe (provisional, reference-style) ---------- */
function makeWipe() {
  const c = document.createElement("canvas");
  c.id = "wipe"; document.body.append(c);
  const ctx = c.getContext("2d");
  const COLOR = "#2C3A26";
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * d; c.height = innerHeight * d; c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px"; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const draw = k => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const n = 46;
    for (let i = 0; i <= n; i++) {
      const f = i / n;
      const front = k * 1.6;
      if (f > front) break;
      const y0 = f * innerHeight;
      const bow = Math.sin(f * Math.PI) * innerWidth * 0.22;
      ctx.beginPath();
      ctx.moveTo(-10, y0);
      ctx.bezierCurveTo(innerWidth * 0.3, y0 - bow, innerWidth * 0.7, y0 + bow, innerWidth + 10, y0);
      ctx.strokeStyle = COLOR;
      ctx.lineWidth = Math.max(1, innerHeight / n) * Math.min(1, (front - f) * 3);
      ctx.stroke();
    }
  };
  let busy = false;
  window.wipe = (mid) => new Promise(done => {
    if (busy || calm.matches) { mid(); return done(); }
    busy = true; size(); c.classList.add("on");
    const t0 = performance.now(), IN = 900, HOLD = 180, OUT = 820;
    const run = (ms, from, to) => new Promise(res => {
      const s = performance.now();
      const tick = t => {
        const x = Math.min(1, (t - s) / ms);
        const e = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
        draw(from + (to - from) * e);
        x < 1 ? requestAnimationFrame(tick) : res();
      };
      requestAnimationFrame(tick);
    });
    (async () => {
      await run(IN, 0, 1); mid(); await new Promise(r => setTimeout(r, HOLD));
      await run(OUT, 1, 0); c.classList.remove("on"); busy = false; done();
    })();
  });
}
