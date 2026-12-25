/* ELVORA — screen switching, scroll effects, the menu */
/* ---------- router with the wipe ---------- */
const PAGES = ["home", "collection", "product", "contact"];
function paint(page, param) {
  PAGES.forEach(p => { $("#page-" + p).hidden = p !== page; });
  if (page === "collection") buildGrid(currentFilter);
  if (page === "product") buildPDP(param);
  document.body.dataset.page = page;
  scrollTo(0, 0);
  observeReveals();
  const sc = $("#showcase");
  if (sc) document.body.classList.toggle("showcasing", page === "home" && sc.getBoundingClientRect().top < innerHeight * 0.5);
}
function route(first) {
  const h = location.hash || "#/";
  const [, seg = "", param = ""] = h.split("/");
  const page = seg === "collection" ? "collection" : seg === "product" ? "product" : seg === "contact" ? "contact" : "home";
  if (first) { paint(page, param); return; }
  wipe(() => paint(page, param));
}

/* ---------- scroll effects ---------- */
function onScroll() {
  const y = scrollY;
  $("#nav").classList.toggle("is-scrolled", y > 12);
  const hero = $("#heroImg");
  if (hero) hero.style.setProperty("--py", Math.min(y * 0.06, 40) + "px");
  const stems = $(".stems");
  if (stems) {
    const r = stems.getBoundingClientRect();
    const prog = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height * 0.9)));
    $$(".stem", stems).forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len * (1 - Math.min(1, prog * (1 + i * 0.12)));
    });
  }
  const sc = $("#showcase");
  if (sc) {
    const r = sc.getBoundingClientRect();
    document.body.classList.toggle("showcasing", r.top < innerHeight * 0.45 && r.bottom > innerHeight * 0.4);
  }
}

let io;
function observeReveals() {
  if (!io) io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal:not(.in)").forEach(el => io.observe(el));
}

function wireMenu() {
  const btn = $("#menuBtn"), nav = $("#nav"), panel = $(".pn-links");
  if (!btn || !nav) return;
  const setOpen = on => {
    nav.classList.toggle("is-open", on);
    document.body.classList.toggle("menu-open", on);
    btn.setAttribute("aria-expanded", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Close menu" : "Menu");
  };
  btn.onclick = e => { e.preventDefault(); setOpen(!nav.classList.contains("is-open")); };
  $$(".pn-links a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  // tapping the empty area of the panel closes it
  if (panel) panel.addEventListener("click", e => { if (e.target === panel) setOpen(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false); });
  // never leave the page locked if the viewport grows past the breakpoint
  addEventListener("resize", () => { if (innerWidth > 1080) setOpen(false); });
}
