/* ELVORA — the collection grid: filtering, and the hover that swaps to the second photo */
/* ---------- collection ---------- */
let currentFilter = "all";
function buildGrid(filter = "all") {
  const items = PRODUCTS.filter(p => filter === "all" || p.cat === filter);
  $("#collCount").textContent = items.length + (items.length === 1 ? " plant" : " plants");
  $("#grid").innerHTML = items.map((p, i) => `
    <a class="card" href="#/product/${p.handle}" data-link style="animation-delay:${i * 55}ms">
      <div class="card-media">
        <img class="card-img" src="${p.imgs[0]}" alt="${p.name}">
        ${p.imgs[1] ? `<img class="card-img card-img-2" src="${p.imgs[1]}" alt="" aria-hidden="true">` : ""}
        <span class="card-idx">${String(PRODUCTS.indexOf(p) + 1).padStart(2, "0")}</span>
      </div>
      <div class="card-body">
        <p class="card-name">${p.short}</p>
        <p class="card-price">${money(p.price)}${p.available ? "" : '<span class="quiet-stock">Out of stock</span>'}</p>
      </div>
    </a>`).join("");
}


function wireCardHover() {
  const grid = document.getElementById("grid");
  if (!grid || grid.dataset.hoverWired) return;
  grid.dataset.hoverWired = "1";
  grid.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;            // touch never swaps: nothing to get stuck
    const card = e.target.closest && e.target.closest(".card");
    if (card) card.classList.add("is-swap");
  });
  grid.addEventListener("pointerout", e => {
    const card = e.target.closest && e.target.closest(".card");
    if (card && !card.contains(e.relatedTarget)) card.classList.remove("is-swap");
  });
}

function wireChips() {
  $$("#chips .chip").forEach(c => c.onclick = () => {
    $$("#chips .chip").forEach(x => x.classList.toggle("is-on", x === c));
    currentFilter = c.dataset.filter;
    buildGrid(currentFilter);
  });
}


