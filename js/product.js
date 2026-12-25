/* ELVORA — the product page: gallery, thumbnails, add to bag */
/* ---------- product ---------- */
function buildPDP(handle) {
  const p = PRODUCTS.find(x => x.handle === handle) || PRODUCTS[1];
  $("#pdp").innerHTML = `
    <div class="pdp-gallery">
      <div class="pdp-thumbs">
        ${p.imgs.map((src, i) => `<button class="thumb${i === 0 ? " is-on" : ""}" data-i="${i}"><img src="${src}" alt=""></button>`).join("")}
      </div>
      <div class="pdp-main"><div class="pdp-track">${p.imgs.map(s => `<img src="${s}" alt="${p.name}">`).join("")}</div></div>
    </div>
    <div class="pdp-info">
      <p class="crumb"><a href="#/collection" data-link>Collection</a> · ${p.cat === "pots" ? "Pots" : p.cat === "flowering" ? "Flowering" : "Trees"}</p>
      <h1 class="pdp-title">${p.name}</h1>
      <p class="pdp-price">${money(p.price)}</p>
      <p class="pdp-stock${p.available ? "" : " out"}">${p.available ? "In stock · ships in 3–7 days" : "Out of stock · ask us to hold one"}</p>
      <p class="pdp-desc">${p.desc}</p>
      <div class="pdp-block"><h3>In the box</h3><p style="margin:0;font-size:14.5px;color:var(--ink-soft)">${p.box}</p></div>
      <div class="pdp-block"><h3>Size &amp; care</h3>
        <dl class="spec">${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </div>
      <div class="buy">
        <div class="qty"><button aria-label="Less" id="qMinus">−</button><span id="qVal">1</span><button aria-label="More" id="qPlus">+</button></div>
        <button class="btn btn-solid" id="addBtn"${p.available ? "" : ' disabled style="opacity:.4"'}>${p.available ? "Add to cart" : "Out of stock"}</button>
      </div>
      <p class="delivery-line"><span>Cash on delivery</span><span>3–7 days</span><span>14-day exchange</span></p>
      <div class="pdp-block pairs">
        <h3>Pairs well with</h3>
        <a class="pair" href="#/product/elvora-acrylic-pot" data-link>
          <img src="assets/img/pot-1.jpg" alt="Elvora Acrylic Pot">
          <span><b>Elvora Acrylic Pot</b><em>${money(999)} · sold on its own</em></span>
          <span class="pair-go" aria-hidden="true">→</span>
        </a>
      </div>
      <p class="pdp-wa">Not sure it fits your corner? <a href="https://wa.me/201000000000" target="_blank" rel="noopener">Send us a photo on WhatsApp</a>.</p>
    </div>`;

  let qty = 1;
  $("#qPlus").onclick = () => { qty++; $("#qVal").textContent = qty; };
  $("#qMinus").onclick = () => { qty = Math.max(1, qty - 1); $("#qVal").textContent = qty; };
  if (p.available) $("#addBtn").onclick = () => addToCart(p.name);
  $$(".thumb", $("#pdp")).forEach(b => b.onclick = () => {
    $(".pdp-track").style.transform = `translate3d(${-b.dataset.i * 100}%,0,0)`;
    $$(".thumb", $("#pdp")).forEach(x => x.classList.toggle("is-on", x === b));
  });
}
