// =======================================================
// CONFIGURACIÓN GLOBAL Y-CARS (Fácil de migrar a WP API)
// =======================================================
const CONFIG = {
  whatsappNumber: "584122017818",
  bcvRate: 928.55, // Tasa BCV editable en un solo lugar
  instagramUrl: "https://www.instagram.com/ycarstudireccionhidraulica/"
};

// Catálogo basado en los 8 productos reales de Y-CARS en MercadoLibre
const PRODUCTS = [
  {
    id: 1,
    name: "Kit Bomba Dirección Toyota Corolla 93/02",
    brandPart: "TRANS-TEC",
    oem: "8299",
    origin: "Italia",
    category: "Kits de Bomba",
    carBrand: "Toyota",
    carModel: "Corolla",
    yearFrom: 1993,
    yearTo: 2002,
    engine: "1.6L / 1.8L",
    priceUsd: 25,
    oldPriceUsd: 36.25,
    discount: 31,
    rating: "5.0",
    badge: "MÁS VENDIDO",
    description: "Kit de reparación con estopera y O-rings esenciales para bomba de dirección hidráulica Toyota Corolla 1993-2002.",
    svgType: "pumpKit"
  },
  {
    id: 2,
    name: "Bocina Buje Cremallera Cajetín Mecánico Mitsubishi Signo",
    brandPart: "ALLPARK",
    oem: "BCM6500",
    origin: "Italia",
    category: "Bocinas y Bujes",
    carBrand: "Mitsubishi",
    carModel: "Signo",
    yearFrom: 2000,
    yearTo: 2012,
    engine: "Dirección Mecánica",
    priceUsd: 24,
    oldPriceUsd: 38,
    discount: 36,
    rating: "4.6",
    badge: "CALIDAD OEM",
    description: "Bocina guía plástica antirruido de alta precisión para cremallera de cajetín mecánico Mitsubishi Signo.",
    svgType: "bushing"
  },
  {
    id: 3,
    name: "Buje Montaje Cajetín Dirección Ford Ecosport",
    brandPart: "ALLPARK",
    oem: "BM6434",
    origin: "Importado OEM",
    category: "Bocinas y Bujes",
    carBrand: "Ford",
    carModel: "Ecosport",
    yearFrom: 2004,
    yearTo: 2012,
    engine: "1.6L / 2.0L (Par x2)",
    priceUsd: 55,
    oldPriceUsd: 82.5,
    discount: 33,
    rating: "4.9",
    badge: "ÚLTIMAS 3 UNIDADES",
    description: "Kit de 2 bujes de montaje en acero y goma reforzada para sujeción del cajetín de dirección hidráulica Ford Ecosport.",
    svgType: "mountBushing"
  },
  {
    id: 4,
    name: "Kit Cajetín Dirección Jeep Grand Cherokee WK 05/11",
    brandPart: "ALLPARK",
    oem: "3677S",
    origin: "Importado OEM",
    category: "Kits de Cajetín",
    carBrand: "Jeep",
    carModel: "Grand Cherokee WK",
    yearFrom: 2005,
    yearTo: 2011,
    engine: "Medio Kit / 4 Estoperas",
    priceUsd: 69,
    oldPriceUsd: 103.75,
    discount: 33,
    rating: "5.0",
    badge: "OFERTA IMPERDIBLE",
    description: "Medio kit de reparación (kit de fuga con 4 estoperas y sellos) para cajetín de dirección hidráulica Grand Cherokee WK.",
    svgType: "rackKit"
  },
  {
    id: 5,
    name: "Envase Bomba Dirección Jeep Grand Cherokee ZJ Pico Lateral",
    brandPart: "ALLPARK",
    oem: "020DEP61242N",
    origin: "Estados Unidos",
    category: "Envases y Depósitos",
    carBrand: "Jeep",
    carModel: "Grand Cherokee ZJ",
    yearFrom: 1992,
    yearTo: 1998,
    engine: "6 Cil. / 4.0L (Incluye tapa)",
    priceUsd: 45,
    oldPriceUsd: 61.25,
    discount: 26,
    rating: "4.6",
    badge: "INCLUYE TAPA",
    description: "Depósito de aceite hidráulico pico lateral para bomba de dirección Jeep Grand Cherokee ZJ Laredo / Limited 4.0L.",
    svgType: "reservoir"
  },
  {
    id: 6,
    name: "Kit Cajetín Dirección Chevrolet Grand Vitara 98-03",
    brandPart: "ALLPARK",
    oem: "3149S",
    origin: "US. Importación",
    category: "Kits de Cajetín",
    carBrand: "Chevrolet",
    carModel: "Grand Vitara",
    yearFrom: 1998,
    yearTo: 2003,
    engine: "Medio Kit / 4 Estoperas",
    priceUsd: 44,
    oldPriceUsd: 65,
    discount: 32,
    rating: "4.3",
    badge: "ÚLTIMAS 4 UNIDADES",
    description: "Kit de fuga con 4 estoperas y sellos de alta presión para cajetín hidráulico Chevrolet Grand Vitara 1998 al 2003.",
    svgType: "rackKit"
  },
  {
    id: 7,
    name: "Kit Sello Estopera Cajetín Dirección Ford Tritón 11 Diente",
    brandPart: "ALLPARK",
    oem: "3675",
    origin: "Italia",
    category: "Kits de Cajetín",
    carBrand: "Ford",
    carModel: "F-350 Tritón",
    yearFrom: 1999,
    yearTo: 2010,
    engine: "Línea Pesada (11 Dientes)",
    priceUsd: 63,
    oldPriceUsd: 92.5,
    discount: 31,
    rating: "4.5",
    badge: "ÚLTIMA UNIDAD",
    description: "Kit completo de sellos y estoperas ALLPARK calidad OEM para cajetín de dirección hidráulica Ford F-350 Tritón.",
    svgType: "rackKit"
  },
  {
    id: 8,
    name: "Bocina Buje Cremallera Cajetín Mecánico Orinoco / X1 / Arauca",
    brandPart: "ALLPARK",
    oem: "BCM6724",
    origin: "Italia",
    category: "Bocinas y Bujes",
    carBrand: "Chery",
    carModel: "Orinoco / X1 / Arauca",
    yearFrom: 2011,
    yearTo: 2020,
    engine: "Dirección Mecánica",
    priceUsd: 20,
    oldPriceUsd: 31,
    discount: 35,
    rating: "4.8",
    badge: "+100 VENDIDOS",
    description: "Bocina plástica OEM italiana para eliminar juegos y ruidos en el cajetín de dirección mecánica Chery Arauca, X1 y Orinoco.",
    svgType: "bushing"
  }
];

// Videos reales basados en el feed de @ycarstudireccionhidraulica
const IG_VIDEOS = [
  {
    tag: "DIAGNÓSTICO",
    title: "5 señales de que tu cajetín está fallando",
    summary: "Aprende a detectar botes de aceite, volante duro, ruidos al girar o juego excesivo antes de dañar la bomba.",
    gradient: "linear-gradient(155deg, #3a080f, #11151c)"
  },
  {
    tag: "TIPS DE COMPRA",
    title: "No te confundas: Nuestros 2 tipos de kits para cajetín",
    summary: "Te explicamos la diferencia entre el medio kit (4 estoperas) y el kit completo de reparación para no gastar de más.",
    gradient: "linear-gradient(155deg, #3b3005, #11151c)"
  },
  {
    tag: "PREVENCIÓN",
    title: "3 fallas de dirección que debes revisar antes de comprar auto usado",
    summary: "Checklist rápido de Y-CARS para inspeccionar el sistema hidráulico y evitar reparaciones costosas.",
    gradient: "linear-gradient(155deg, #0d2247, #11151c)"
  },
  {
    tag: "BENEFICIOS",
    title: "Delivery GRATIS en Caracas y Envíos Nacionales",
    summary: "Conoce nuestras zonas de entrega gratuita en CCs y cómo despachamos tu pedido el mismo día a todo el país.",
    gradient: "linear-gradient(155deg, #083324, #11151c)"
  }
];

// =======================================================
// UTILIDADES DE FORMATO Y SVG TÉCNICOS
// =======================================================
function formatBs(usd) {
  const bs = usd * CONFIG.bcvRate;
  return "Bs. " + bs.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getProductSvg(type) {
  const svgs = {
    pumpKit: `<svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="42" stroke="#FFD100" stroke-width="5" stroke-dasharray="10 5"/>
      <circle cx="60" cy="60" r="24" stroke="#D9142B" stroke-width="6"/>
      <circle cx="30" cy="86" r="10" stroke="#9AA4B5" stroke-width="4"/>
      <circle cx="92" cy="34" r="8" stroke="#9AA4B5" stroke-width="4"/>
    </svg>`,
    rackKit: `<svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      <rect x="20" y="25" width="80" height="70" rx="10" stroke="#D9142B" stroke-width="3" fill="rgba(217,20,43,0.08)"/>
      <circle cx="44" cy="54" r="13" stroke="#FFD100" stroke-width="4.5"/>
      <circle cx="76" cy="54" r="13" stroke="#FFD100" stroke-width="4.5"/>
      <circle cx="44" cy="80" r="6" stroke="#9AA4B5" stroke-width="3"/>
      <circle cx="76" cy="80" r="6" stroke="#9AA4B5" stroke-width="3"/>
    </svg>`,
    bushing: `<svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      <rect x="34" y="26" width="52" height="68" rx="8" fill="#1F2633" stroke="#FFD100" stroke-width="3.5"/>
      <line x1="34" y1="48" x2="86" y2="48" stroke="#D9142B" stroke-width="4"/>
      <line x1="34" y1="72" x2="86" y2="72" stroke="#D9142B" stroke-width="4"/>
      <line x1="60" y1="26" x2="60" y2="40" stroke="#090B0E" stroke-width="5"/>
    </svg>`,
    mountBushing: `<svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      <circle cx="43" cy="60" r="22" fill="#1F2633" stroke="#9AA4B5" stroke-width="4"/>
      <circle cx="43" cy="60" r="9" fill="#090B0E" stroke="#FFD100" stroke-width="3"/>
      <circle cx="79" cy="60" r="22" fill="#1F2633" stroke="#9AA4B5" stroke-width="4"/>
      <circle cx="79" cy="60" r="9" fill="#090B0E" stroke="#D9142B" stroke-width="3"/>
    </svg>`,
    reservoir: `<svg width="115" height="115" viewBox="0 0 120 120" fill="none">
      <rect x="42" y="18" width="36" height="10" rx="3" fill="#FFD100"/>
      <path d="M35 28H85V88C85 95 79 100 72 100H48C41 100 35 95 35 88V28Z" fill="#1F2633" stroke="#9AA4B5" stroke-width="3.5"/>
      <path d="M85 74H100V84H85" stroke="#D9142B" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  };
  return svgs[type] || svgs.rackKit;
}

// =======================================================
// ESTADO DE LA APLICACIÓN
// =======================================================
let state = {
  category: "all",
  brand: "",
  model: "",
  year: "",
  keyword: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("ycars_cart")) || []
};

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const resultsCount = document.getElementById("resultsCount");
const filterBrand = document.getElementById("filterBrand");
const filterModel = document.getElementById("filterModel");
const filterYear = document.getElementById("filterYear");
const filterKeyword = document.getElementById("filterKeyword");
const bcvRateDisplay = document.getElementById("bcvRateDisplay");

bcvRateDisplay.textContent = `Bs. ${CONFIG.bcvRate.toLocaleString("es-VE", { minimumFractionDigits: 2 })}`;

// =======================================================
// INICIALIZAR FILTROS DE VEHÍCULOS
// =======================================================
function initFilters() {
  const brands = [...new Set(PRODUCTS.map(p => p.carBrand))].sort();
  brands.forEach(brand => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    filterBrand.appendChild(opt);
  });
  populateModels("");
}

function populateModels(selectedBrand) {
  filterModel.innerHTML = `<option value="">Todos los modelos</option>`;
  const filtered = selectedBrand ? PRODUCTS.filter(p => p.carBrand === selectedBrand) : PRODUCTS;
  const models = [...new Set(filtered.map(p => p.carModel))].sort();
  models.forEach(model => {
    const opt = document.createElement("option");
    opt.value = model;
    opt.textContent = model;
    filterModel.appendChild(opt);
  });
}

filterBrand.addEventListener("change", (e) => {
  state.brand = e.target.value;
  state.model = "";
  populateModels(state.brand);
  renderProducts();
});

filterModel.addEventListener("change", (e) => {
  state.model = e.target.value;
  renderProducts();
});

document.getElementById("heroQuickSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  state.brand = filterBrand.value;
  state.model = filterModel.value;
  state.year = filterYear.value.trim();
  state.keyword = filterKeyword.value.trim().toLowerCase();
  renderProducts();
  document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  state.category = "all";
  state.brand = "";
  state.model = "";
  state.year = "";
  state.keyword = "";
  filterBrand.value = "";
  populateModels("");
  filterYear.value = "";
  filterKeyword.value = "";
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  document.querySelector('.pill[data-category="all"]').classList.add("active");
  renderProducts();
});

document.querySelectorAll(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    state.category = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderProducts();
});

// =======================================================
// RENDERIZADO DE PRODUCTOS
// =======================================================
function renderProducts() {
  let list = PRODUCTS.filter(p => {
    if (state.category !== "all" && p.category !== state.category) return false;
    if (state.brand && p.carBrand !== state.brand) return false;
    if (state.model && p.carModel !== state.model) return false;
    if (state.year) {
      const yr = parseInt(state.year, 10);
      if (!isNaN(yr) && (yr < p.yearFrom || yr > p.yearTo)) return false;
    }
    if (state.keyword) {
      const hay = `${p.name} ${p.oem} ${p.brandPart} ${p.carBrand} ${p.carModel}`.toLowerCase();
      if (!hay.includes(state.keyword)) return false;
    }
    return true;
  });

  if (state.sort === "price-asc") list.sort((a, b) => a.priceUsd - b.priceUsd);
  if (state.sort === "price-desc") list.sort((a, b) => b.priceUsd - a.priceUsd);

  resultsCount.textContent = `Mostrando ${list.length} repuesto${list.length === 1 ? "" : "s"} disponible${list.length === 1 ? "" : "s"}`;

  if (list.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:45px; background:var(--bg-card); border-radius:16px; border:1px solid var(--border-metal);">
        <h3>No encontramos ese repuesto en la vista filtrada</h3>
        <p style="color:var(--text-muted); margin:10px 0 18px;">Tenemos +100 piezas en inventario. Escríbenos por WhatsApp con el modelo y año de tu carro.</p>
        <a href="https://wa.me/${CONFIG.whatsappNumber}?text=Hola%20Y-CARS%2C%20busco%20un%20repuesto%20para%20mi%20veh%C3%ADculo." target="_blank" class="btn-whatsapp">Consultar Stock por WhatsApp</a>
      </div>`;
    return;
  }

  productsGrid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-visual" onclick="openProductModal(${p.id})">
        <span class="product-badge-top">${p.badge}</span>
        <span class="product-brand-pill">${p.brandPart}</span>
        ${getProductSvg(p.svgType)}
      </div>
      <div class="product-body">
        <div class="product-meta">OEM: <strong>${p.oem}</strong> · ★ ${p.rating} · Nuevo</div>
        <h3 class="product-title" onclick="openProductModal(${p.id})">${p.name}</h3>
        <div class="product-compat">🚗 ${p.carBrand} ${p.carModel} (${p.yearFrom}-${p.yearTo})</div>

        <div class="price-block">
          <div class="old-price">US$ ${p.oldPriceUsd.toFixed(2)}</div>
          <div class="main-price-row">
            <span class="usd-price">US$ ${p.priceUsd}</span>
            <span class="off-badge">${p.discount}% OFF</span>
          </div>
          <div class="bs-price">${formatBs(p.priceUsd)} <small>(BCV)</small></div>
          <div class="free-shipping">✓ Envío gratis a todo el país</div>
        </div>

        <div class="card-actions">
          <button class="btn-add-cart" onclick="addToCart(${p.id})">+ Agregar al Carrito</button>
          <button class="btn-specs" onclick="openProductModal(${p.id})" title="Ver ficha técnica">Ficha</button>
        </div>
      </div>
    </article>
  `).join("");
}

// =======================================================
// RENDERIZADO DE VIDEOS INSTAGRAM
// =======================================================
function renderVideos() {
  const grid = document.getElementById("videosGrid");
  grid.innerHTML = IG_VIDEOS.map((v, idx) => `
    <article class="video-card" onclick="openVideoModal(${idx})">
      <div class="video-thumb" style="background: ${v.gradient};">
        <span class="video-tag">${v.tag}</span>
        <div class="play-circle">▶</div>
        <div class="video-caption-overlay">
          <h3>${v.title}</h3>
        </div>
      </div>
      <div class="video-footer">
        <span>@ycarstudireccionhidraulica</span>
        <strong style="color:var(--ycars-yellow)">Ver resumen →</strong>
      </div>
    </article>
  `).join("");
}

// =======================================================
// CARRITO DE COMPRAS Y WHATSAPP CHECKOUT
// =======================================================
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
  cartDrawer.classList.add("active");
  cartOverlay.classList.add("active");
}
function closeCart() {
  cartDrawer.classList.remove("active");
  cartOverlay.classList.remove("active");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function saveAndRenderCart() {
  localStorage.setItem("ycars_cart", JSON.stringify(state.cart));
  const totalCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartCount").textContent = totalCount;

  const container = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Tu carrito está vacío.<br>Agrega los repuestos que necesites para generar tu pedido por WhatsApp.</p>`;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";
  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-price">US$ ${item.priceUsd} c/u · ${formatBs(item.priceUsd)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
    </div>
  `).join("");

  const totalUsd = state.cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);
  document.getElementById("cartTotalUsd").textContent = `US$ ${totalUsd.toFixed(2)}`;
  document.getElementById("cartTotalBs").textContent = formatBs(totalUsd);
}

window.addToCart = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = state.cart.find(c => c.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: product.id, name: product.name, oem: product.oem, priceUsd: product.priceUsd, qty: 1 });

  saveAndRenderCart();
  showToast("✓ Agregado al carrito");
};

window.updateQty = function(productId, delta) {
  const item = state.cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(c => c.id !== productId);
  saveAndRenderCart();
};

window.removeFromCart = function(productId) {
  state.cart = state.cart.filter(c => c.id !== productId);
  saveAndRenderCart();
};

document.getElementById("sendWhatsAppOrder").addEventListener("click", () => {
  if (state.cart.length === 0) return;
  const payment = document.getElementById("checkoutPayment").value;
  const delivery = document.getElementById("checkoutDelivery").value;
  const totalUsd = state.cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);

  let msg = `¡Hola *Y-CARS*! Quisiera realizar el siguiente pedido desde la web:\n\n`;
  state.cart.forEach((item, i) => {
    msg += `${i + 1}. *${item.name}* (OEM: ${item.oem})\n   Cantidad: ${item.qty} x US$ ${item.priceUsd} = US$ ${(item.qty * item.priceUsd).toFixed(2)}\n`;
  });
  msg += `\n*Subtotal:* US$ ${totalUsd.toFixed(2)}`;
  msg += `\n*Equivalente BCV:* ${formatBs(totalUsd)}`;
  msg += `\n*Método de pago:* ${payment}`;
  msg += `\n*Entrega:* ${delivery}`;
  msg += `\n\n¿Me confirman disponibilidad y datos para concretar?`;

  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

// =======================================================
// MODALES Y MAPA DESPLEGABLE
// =======================================================
const productModal = document.getElementById("productModalOverlay");
const videoModal = document.getElementById("videoModalOverlay");

window.openProductModal = function(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  document.getElementById("productModalContent").innerHTML = `
    <span class="section-tag">${p.category.toUpperCase()}</span>
    <h2 style="margin-bottom:8px;">${p.name}</h2>
    <p style="color:var(--text-muted); margin-bottom:16px;">${p.description}</p>
    <table class="specs-table">
      <tr><td>Marca del Repuesto</td><td><strong>${p.brandPart}</strong></td></tr>
      <tr><td>Número de Pieza / OEM</td><td><strong>${p.oem}</strong></td></tr>
      <tr><td>Vehículo Compatible</td><td>${p.carBrand} ${p.carModel} (${p.yearFrom}-${p.yearTo})</td></tr>
      <tr><td>Especificación</td><td>${p.engine}</td></tr>
      <tr><td>Origen</td><td>${p.origin}</td></tr>
      <tr><td>Condición y Garantía</td><td>Nuevo · Garantía de fábrica Y-CARS</td></tr>
    </table>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-top:18px;">
      <div>
        <div class="usd-price">US$ ${p.priceUsd} <span class="off-badge">${p.discount}% OFF</span></div>
        <div class="bs-price">${formatBs(p.priceUsd)} (Tasa BCV)</div>
      </div>
      <button class="btn-primary" onclick="addToCart(${p.id}); document.getElementById('productModalOverlay').classList.remove('active');">
        + Agregar al Carrito
      </button>
    </div>
  `;
  productModal.classList.add("active");
};

window.openVideoModal = function(idx) {
  const v = IG_VIDEOS[idx];
  document.getElementById("videoModalContent").innerHTML = `
    <span class="section-tag">${v.tag} · INSTAGRAM REEL</span>
    <h2 style="margin-bottom:12px;">${v.title}</h2>
    <p style="color:var(--text-muted); margin-bottom:20px;">${v.summary}</p>
    <div style="background:var(--bg-card); padding:18px; border-radius:12px; border:1px solid var(--border-metal); margin-bottom:20px;">
      <p style="font-size:0.9rem;">💡 <strong>Nota para la versión final:</strong> Aquí podemos incrustar el código <em>Embed</em> directo del Reel de Instagram o archivo MP4 optimizado.</p>
    </div>
    <a href="${CONFIG.instagramUrl}" target="_blank" rel="noopener" class="btn-instagram" style="display:inline-block;">
      Ver video completo en @ycarstudireccionhidraulica →
    </a>
  `;
  videoModal.classList.add("active");
};

document.getElementById("closeProductModal").addEventListener("click", () => productModal.classList.remove("active"));
document.getElementById("closeVideoModal").addEventListener("click", () => videoModal.classList.remove("active"));
productModal.addEventListener("click", (e) => { if (e.target === productModal) productModal.classList.remove("active"); });
videoModal.addEventListener("click", (e) => { if (e.target === videoModal) videoModal.classList.remove("active"); });

// Mapa Google Maps desplegable
const toggleMapBtn = document.getElementById("toggleMapBtn");
const mapCollapse = document.getElementById("mapCollapse");
const mapIframe = document.getElementById("googleMapIframe");

toggleMapBtn.addEventListener("click", () => {
  const isOpen = mapCollapse.classList.toggle("open");
  toggleMapBtn.setAttribute("aria-expanded", isOpen);
  toggleMapBtn.textContent = isOpen ? "✕ Ocultar Mapa" : "📍 Ver Mapa de Ubicación (Google Maps)";
  if (isOpen && !mapIframe.src) {
    mapIframe.src = mapIframe.dataset.src;
  }
});

// Menú móvil
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// Inicialización
initFilters();
renderProducts();
renderVideos();
saveAndRenderCart();