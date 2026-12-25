/* ELVORA — boot: start everything once the page is ready */
/* ---------- boot ---------- */
function boot() {
  // exact full-bleed: subtract the scrollbar so 100vw does not overflow
  const setSb = () => document.documentElement.style.setProperty("--sb", (window.innerWidth - document.documentElement.clientWidth) + "px");
  setSb(); addEventListener("resize", setSb);
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  buildShowcase();
  initHeroGrass();
  initAmbient();
  wireCardHover();
  wireChips();
  wireMenu();
  makeWipe();
  reactiveType(".hero h1, .pdp-title, .pull");
  $("#cartBtn").onclick = () => toast(cart ? cart + " in the bag" : "Your bag is empty");
  addEventListener("hashchange", () => route(false));
  addEventListener("scroll", onScroll, { passive: true });

  const params = new URLSearchParams(location.search);
  const screen = params.get("screen");
  if (screen === "collection") history.replaceState(null, "", "#/collection");
  else if (screen === "product") history.replaceState(null, "", "#/product/" + (params.get("handle") || "elvora-monstera-luxe"));
  else if (screen === "contact") history.replaceState(null, "", "#/contact");

  route(true);
  onScroll();
  observeReveals();

  if (params.get("static")) frozen = true;
  if (params.get("panel")) goPanel(+params.get("panel"), true);
  $("#scHint").textContent = "Hover to hold";
}


/* everything is loaded by now: start the site */
boot();
