/* ELVORA — the sideways showcase panel */
/* ---------- the travelling showcase ---------- */
let scIndex = 0, scTimer = null, scHeld = false;
function buildShowcase() {
  const track = $("#showTrack");
  track.innerHTML = PRODUCTS.map((p, i) => `
    <article class="panel${i === 0 ? " is-live" : ""}" style="--field:${p.field}" data-i="${i}">
      <div class="panel-nav">
        <span class="p-word">ELVORA</span>
        <span class="p-links"><a href="#/" data-link>Home</a><a href="#/collection" data-link>Collection</a><a href="#/contact" data-link>Story</a></span>
        <span class="p-count">${String(i + 1).padStart(2, "0")} / ${String(PRODUCTS.length).padStart(2, "0")}</span>
      </div>
      <div class="panel-copy">
        <p class="p-eyebrow">${p.cat === "pots" ? "Pots" : p.cat === "flowering" ? "Flowering" : "Trees & ficuses"} · potted</p>
        <h2 class="p-name">${p.short}</h2>
        <p class="p-desc">${p.desc}</p>
        <p class="p-price">${money(p.price)}${p.available ? "" : '<span class="p-stock">Out of stock</span>'}</p>
        <div class="p-actions">
          <a class="btn btn-cream" href="#/product/${p.handle}" data-link>Open the plant</a>
          <a class="btn btn-ghost" href="https://wa.me/201000000000" target="_blank" rel="noopener">Ask on WhatsApp</a>
        </div>
      </div>
      <div class="panel-media">
        <div class="panel-halo" aria-hidden="true"></div>
        <img src="${p.imgs[0]}" alt="${p.name}">
      </div>
    </article>`).join("");

  $("#scDots").innerHTML = PRODUCTS.map((p, i) =>
    `<button class="${i === 0 ? "on" : ""}" data-i="${i}" aria-label="${p.name}"></button>`).join("");

  $$("#scDots button").forEach(b => b.onclick = () => goPanel(+b.dataset.i, true));
  $("#scNext").onclick = () => goPanel(scIndex + 1, true);
  $("#scPrev").onclick = () => goPanel(scIndex - 1, true);

  const sc = $("#showcase");
  sc.addEventListener("mouseenter", () => scHeld = true);
  sc.addEventListener("mouseleave", () => scHeld = false);
  sc.addEventListener("touchstart", () => { scHeld = true; }, { passive: true });
  sc.addEventListener("touchend", () => setTimeout(() => scHeld = false, 4000));
  sc.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") goPanel(scIndex + 1, true);
    if (e.key === "ArrowLeft") goPanel(scIndex - 1, true);
  });
  sc.tabIndex = 0;

  // swipe on touch
  let sx = 0;
  sc.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
  sc.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 44) goPanel(scIndex + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  startShowcase();
}

function goPanel(i, manual) {
  const n = PRODUCTS.length;
  scIndex = (i + n) % n;
  $("#showTrack").style.transform = `translate3d(${-scIndex * 100}vw,0,0)`;
  $$(".panel").forEach((p, k) => p.classList.toggle("is-live", k === scIndex));
  $$("#scDots button").forEach((b, k) => b.classList.toggle("on", k === scIndex));
  if (manual) startShowcase();
}
let frozen = false;
function startShowcase() {
  clearInterval(scTimer);
  if (calm.matches || frozen) return;
  scTimer = setInterval(() => { if (!scHeld) goPanel(scIndex + 1); }, 4200);
}
