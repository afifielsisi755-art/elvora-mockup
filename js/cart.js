/* ELVORA — the bag counter and the toast */
/* ---------- cart ---------- */
let cart = 0;
function addToCart(name) {
  cart++;
  const c = $("#cartCount");
  c.textContent = cart; c.classList.add("on");
  toast("Added · " + name);
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
}
