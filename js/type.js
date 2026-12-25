/* ELVORA — the headline letters that thin under the pointer */
/* ---------- pointer-reactive display type (the reference's signature feel) ---------- */
function reactiveType(selector) {
  if (calm.matches) return;
  const REACH = 0.62, STIFF = 190, DAMP = 10;
  const live = new Map();
  const split = el => {
    if (el.dataset.split) return live.get(el);
    const text = el.textContent;
    el.dataset.split = "1";
    el.innerHTML = [...text].map(ch => /\s/.test(ch) ? " " : `<w-c>${ch}</w-c>`).join("");
    const letters = [...el.querySelectorAll("w-c")].map(l => ({ l, k: 1, v: 0, size: parseFloat(getComputedStyle(l).fontSize) || 40 }));
    const box = el.getBoundingClientRect();
    letters.forEach(a => { const r = a.l.getBoundingClientRect(); a.x = r.left + r.width / 2 - box.left; a.y = r.top + r.height / 2 - box.top; });
    const t = { el, letters, at: null }; live.set(el, t); return t;
  };
  let raf = 0;
  const step = () => {
    raf = 0;
    let moving = false;
    for (const t of live.values()) {
      for (const a of t.letters) {
        const dx = t.at ? (t.at[0] - a.x) / a.size : 0, dy = t.at ? (t.at[1] - a.y) / a.size * 0.8 : 0;
        const goal = t.at ? 1 - Math.exp(-((Math.hypot(dx, dy) / REACH) ** 2) / 2) : 1;
        a.v += (STIFF * (goal - a.k) - DAMP * a.v) / 240;
        a.k += a.v / 240;
        if (Math.abs(goal - a.k) > 0.004) moving = true; else { a.k = goal; a.v = 0; }
        a.l.style.fontVariationSettings = `"wght" ${Math.round(300 + 300 * a.k)}`;
        a.l.style.opacity = (0.55 + 0.45 * a.k).toFixed(2);
      }
    }
    if (moving) raf ||= requestAnimationFrame(step);
  };
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    for (const el of document.querySelectorAll(selector)) {
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      const near = e.clientX > r.left - 40 && e.clientX < r.right + 40 && e.clientY > r.top - 30 && e.clientY < r.bottom + 30;
      if (near) { const t = split(el); t.at = [e.clientX - r.left, e.clientY - r.top]; raf ||= requestAnimationFrame(step); }
      else { const t = live.get(el); if (t && t.at) { t.at = null; raf ||= requestAnimationFrame(step); } }
    }
  }, { passive: true });
}
