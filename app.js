// =======================================================
// CONFIGURACIÓN FIREBASE Y-CARS (LECTURA EN TIEMPO REAL)
// =======================================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB9xLHWOYKHfTvtnNMNSufUiyMUkAUnT5g",
  authDomain: "y-cars-2cd41.firebaseapp.com",
  projectId: "y-cars-2cd41",
  storageBucket: "y-cars-2cd41.firebasestorage.app",
  messagingSenderId: "767871495607",
  appId: "1:767871495607:web:86adc8e0ba14e298d58c32"
};

let db = null;
try {
  if (typeof firebase !== "undefined") {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
  }
} catch (err) {
  console.warn("Firebase no disponible, usando respaldo local:", err);
}

// Estado base inicial desde datos-ycars.js (para carga instantánea)
const BASE_DATA = JSON.parse(JSON.stringify(window.YCARS_DEFAULT_DATA));
let CONFIG = BASE_DATA.config;
let PRODUCTS = BASE_DATA.products;
let IG_VIDEOS = BASE_DATA.videos;

// =======================================================
// UTILIDADES DE SEGURIDAD, RUTAS DE IMAGEN Y URLS
// =======================================================
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeImagePath(src) {
  if (!src || typeof src !== "string") return "";
  const clean = src.trim().replace(/\\/g, "/");
  if (!clean) return "";
  if (
    clean.startsWith("data:image/") ||
    clean.startsWith("http://") ||
    clean.startsWith("https://") ||
    clean.startsWith("/") ||
    clean.startsWith("img/")
  ) {
    return clean;
  }
  if (clean.startsWith("productos/")) {
    return "img/" + clean;
  }
  if (!clean.includes("/")) {
    return "img/productos/" + clean;
  }
  return clean;
}

function normalizeExternalUrl(url, fallback = "#") {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return fallback;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return "https://" + trimmed;
}

function getCleanWhatsAppNumber() {
  const digits = String(CONFIG.whatsappNumber || "584122017818").replace(/\D/g, "");
  return digits || "584122017818";
}

function formatDisplayPhone(waDigits) {
  if (waDigits.startsWith("58") && waDigits.length === 12) {
    return `0${waDigits.slice(2, 5)}-${waDigits.slice(5)}`;
  }
  return `+${waDigits}`;
}

// =======================================================
// ACTUALIZACIÓN AUTOMÁTICA DE TASA BCV
// =======================================================
const bcvRateDisplay = document.getElementById("bcvRateDisplay");
const bcvSourceBadge = document.getElementById("bcvSourceBadge");

function updateBcvUi(rate, sourceLabel = "") {
  CONFIG.bcvRate = Number(rate) || CONFIG.bcvRate;
  if (bcvRateDisplay) {
    bcvRateDisplay.textContent = `Bs. ${CONFIG.bcvRate.toLocaleString("es-VE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  }
  if (bcvSourceBadge && sourceLabel) {
    bcvSourceBadge.textContent = sourceLabel;
  }
  renderProducts();
  saveAndRenderCart();
}

async function fetchLiveBcvRate() {
  if (!CONFIG.bcvAutoUpdate) {
    updateBcvUi(CONFIG.bcvRate, "· Manual");
    return;
  }

  // 1) API primaria pública DolarAPI Venezuela (oficial BCV)
  try {
    const res = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const rate = parseFloat(data.promedio || data.venta || data.compra);
      if (rate && rate > 1) {
        updateBcvUi(rate, "· BCV Live");
        return;
      }
    }
  } catch (err) {
    console.warn("Fallo API primaria BCV, intentando respaldo...", err);
  }

  // 2) API secundaria de respaldo
  try {
    const res2 = await fetch("https://pydolarve.org/api/v1/dollar?monitor=bcv", { cache: "no-store" });
    if (res2.ok) {
      const data2 = await res2.json();
      const rate2 = parseFloat(data2.price || data2?.monitors?.bcv?.price);
      if (rate2 && rate2 > 1) {
        updateBcvUi(rate2, "· BCV Live");
        return;
      }
    }
  } catch (err2) {
    console.warn("Fallo API secundaria BCV, usando tasa local.", err2);
  }

  updateBcvUi(CONFIG.bcvRate, "· Ref.");
}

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
// ESTADO Y FILTROS DE VEHÍCULOS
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

const productsGrid = document.getElementById("productsGrid");
const resultsCount = document.getElementById("resultsCount");
const filterBrand = document.getElementById("filterBrand");
const filterModel = document.getElementById("filterModel");
const filterYear = document.getElementById("filterYear");
const filterKeyword = document.getElementById("filterKeyword");

// Respaldo por si img/banner.png o img/banner2.png aún no existen
const heroBannerImg = document.getElementById("heroBannerImg");
if (heroBannerImg) {
  heroBannerImg.addEventListener("error", () => {
    heroBannerImg.style.display = "none";
  });
}

const guidesBannerImg = document.getElementById("guidesBannerImg");
if (guidesBannerImg) {
  guidesBannerImg.addEventListener("error", () => {
    guidesBannerImg.style.display = "none";
  });
}

function applySocialLinks() {
  const igUrl = normalizeExternalUrl(CONFIG.instagramUrl, "https://www.instagram.com/ycarstudireccionhidraulica/");
  const mlUrl = normalizeExternalUrl(CONFIG.mercadolibreUrl, "https://www.mercadolibre.com.ve/pagina/tudireccionhidraulicaycars");
  const fbUrl = normalizeExternalUrl(CONFIG.facebookUrl, "#");
  const waNum = getCleanWhatsAppNumber();

  // Instagram
  ["socialIg", "igFollowBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = igUrl;
  });

  // MercadoLibre
  ["socialMl", "navMlLink", "navMlLinkMobile", "locMlLink"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = mlUrl;
  });

  // Facebook
  const fbEl = document.getElementById("socialFb");
  if (fbEl) {
    fbEl.href = fbUrl;
    if (fbUrl !== "#") {
      fbEl.target = "_blank";
      fbEl.rel = "noopener";
    } else {
      fbEl.removeAttribute("target");
    }
  }

  // WhatsApp (todos los puntos de contacto)
  const heroWa = document.getElementById("heroWaLink");
  if (heroWa) {
    heroWa.href = `https://wa.me/${waNum}?text=${encodeURIComponent("Hola Y-CARS, necesito asesoría para ubicar un repuesto de dirección hidráulica.")}`;
  }
  const locWa = document.getElementById("locWaLink");
  if (locWa) locWa.href = `https://wa.me/${waNum}`;

  const socialWa = document.getElementById("socialWa");
  if (socialWa) socialWa.href = `https://wa.me/${waNum}`;

  const floatWa = document.getElementById("floatWaLink");
  if (floatWa) {
    floatWa.href = `https://wa.me/${waNum}?text=${encodeURIComponent("Hola Y-CARS, quisiera consultar por un repuesto.")}`;
  }

  const footerWaDisplay = document.getElementById("footerWaDisplay");
  if (footerWaDisplay) {
    footerWaDisplay.textContent = formatDisplayPhone(waNum);
  }
}

const socialFbEl = document.getElementById("socialFb");
if (socialFbEl) {
  socialFbEl.addEventListener("click", (e) => {
    const fbUrl = normalizeExternalUrl(CONFIG.facebookUrl, "#");
    if (fbUrl === "#") {
      e.preventDefault();
      showToast("Página de Facebook próximamente disponible");
    }
  });
}

function initFilters() {
  const prevBrand = state.brand;
  filterBrand.innerHTML = `<option value="">Todas las marcas</option>`;
  const brands = [...new Set(PRODUCTS.map(p => p.carBrand))].filter(Boolean).sort();
  brands.forEach(brand => {
    const opt = document.createElement("option");
    opt.value = brand;
    opt.textContent = brand;
    filterBrand.appendChild(opt);
  });
  filterBrand.value = brands.includes(prevBrand) ? prevBrand : "";
  state.brand = filterBrand.value;
  populateModels(state.brand);
}

function populateModels(selectedBrand) {
  const prevModel = state.model;
  filterModel.innerHTML = `<option value="">Todos los modelos</option>`;
  const filtered = selectedBrand ? PRODUCTS.filter(p => p.carBrand === selectedBrand) : PRODUCTS;
  const models = [...new Set(filtered.map(p => p.carModel))].filter(Boolean).sort();
  models.forEach(model => {
    const opt = document.createElement("option");
    opt.value = model;
    opt.textContent = model;
    filterModel.appendChild(opt);
  });
  filterModel.value = models.includes(prevModel) ? prevModel : "";
  state.model = filterModel.value;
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
function getNormalizedProductImages(p) {
  if (!Array.isArray(p.images)) return [];
  return p.images.map(normalizeImagePath).filter(Boolean);
}

function renderProductThumbnail(p) {
  const imgs = getNormalizedProductImages(p);
  if (imgs.length > 0) {
    return `
      <img
        src="${escapeHtml(imgs[0])}"
        alt="${escapeHtml(p.name)}"
        loading="lazy"
        class="product-thumb-img"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
      <div class="svg-fallback" style="display:none; align-items:center; justify-content:center;">
        ${getProductSvg(p.svgType)}
      </div>
      ${imgs.length > 1 ? `<span class="product-photos-count">📷 ${imgs.length}</span>` : ""}
    `;
  }
  return getProductSvg(p.svgType);
}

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
      const hay = `${p.name} ${p.oem || ""} ${p.brandPart} ${p.carBrand} ${p.carModel}`.toLowerCase();
      if (!hay.includes(state.keyword)) return false;
    }
    return true;
  });

  if (state.sort === "price-asc") list.sort((a, b) => a.priceUsd - b.priceUsd);
  if (state.sort === "price-desc") list.sort((a, b) => b.priceUsd - a.priceUsd);

  resultsCount.textContent = `Mostrando ${list.length} repuesto${list.length === 1 ? "" : "s"} disponible${list.length === 1 ? "" : "s"}`;

  if (list.length === 0) {
    const waNum = getCleanWhatsAppNumber();
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:45px; background:var(--bg-card); border-radius:16px; border:1px solid var(--border-metal);">
        <h3>No encontramos ese repuesto en la vista filtrada</h3>
        <p style="color:var(--text-muted); margin:10px 0 18px;">Tenemos +100 piezas en inventario. Escríbenos por WhatsApp con el modelo y año de tu carro.</p>
        <a href="https://wa.me/${waNum}?text=Hola%20Y-CARS%2C%20busco%20un%20repuesto%20para%20mi%20veh%C3%ADculo." target="_blank" rel="noopener" class="btn-whatsapp">Consultar Stock por WhatsApp</a>
      </div>`;
    return;
  }

  productsGrid.innerHTML = list.map(p => {
    const hasDiscount = Number(p.discount) > 0 && Number(p.oldPriceUsd) > Number(p.priceUsd);
    const oemTrim = (p.oem || "").trim();
    const oemSegment = oemTrim ? `OEM: <strong>${escapeHtml(oemTrim)}</strong> · ` : "";

    return `
    <article class="product-card">
      <div class="product-visual" onclick="openProductModal(${p.id})">
        ${p.badge ? `<span class="product-badge-top">${escapeHtml(p.badge)}</span>` : ""}
        <span class="product-brand-pill">${escapeHtml(p.brandPart)}</span>
        ${renderProductThumbnail(p)}
      </div>
      <div class="product-body">
        <div class="product-meta">${oemSegment}★ ${escapeHtml(p.rating || "5.0")} · Nuevo</div>
        <h3 class="product-title" onclick="openProductModal(${p.id})">${escapeHtml(p.name)}</h3>
        <div class="product-compat">🚗 ${escapeHtml(p.carBrand)} ${escapeHtml(p.carModel)} (${p.yearFrom}-${p.yearTo})</div>

        <div class="price-block">
          ${hasDiscount ? `<div class="old-price">US$ ${Number(p.oldPriceUsd).toFixed(2)}</div>` : ""}
          <div class="main-price-row">
            <span class="usd-price">US$ ${p.priceUsd}</span>
            ${hasDiscount ? `<span class="off-badge">${p.discount}% OFF</span>` : ""}
          </div>
          <div class="bs-price">${formatBs(p.priceUsd)} <small>(BCV)</small></div>
          <div class="free-shipping">✓ Envío gratis a todo el país</div>
        </div>

        <div class="card-actions">
          <button class="btn-add-cart" onclick="addToCart(${p.id})">+ Agregar al Carrito</button>
          <button class="btn-specs" onclick="openProductModal(${p.id})" title="Ver galería y ficha técnica">Ficha</button>
        </div>
      </div>
    </article>
  `;
  }).join("");
}

// =======================================================
// VIDEOS INSTAGRAM (PORTADA REAL + REEL EMBEBIDO)
// =======================================================
function extractReelId(url) {
  if (!url) return "";
  const match = url.match(/\/reel\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : "";
}

function renderVideos() {
  const grid = document.getElementById("videosGrid");
  grid.innerHTML = IG_VIDEOS.map((v, idx) => `
    <article class="video-card" onclick="openVideoModal(${idx})">
      <div class="video-thumb" style="background: ${v.gradient || "linear-gradient(155deg, #3a080f, #11151c)"};">
        ${v.cover ? `
          <img
            src="${escapeHtml(v.cover)}"
            alt="${escapeHtml(v.title)}"
            loading="lazy"
            class="video-cover-img"
            onerror="this.style.display='none';"
          />
          <div class="video-cover-overlay" aria-hidden="true"></div>
        ` : ""}
        <span class="video-tag">${escapeHtml(v.tag)}</span>
        <div class="play-circle" aria-hidden="true">▶</div>
        <div class="video-caption-overlay">
          <h3>${escapeHtml(v.title)}</h3>
        </div>
      </div>
      <div class="video-footer">
        <span>@ycarstudireccionhidraulica</span>
        <strong style="color:var(--ycars-yellow)">Reproducir Reel →</strong>
      </div>
    </article>
  `).join("");
}

// =======================================================
// CARRITO DE COMPRAS Y WHATSAPP CHECKOUT CON NOMBRE
// =======================================================
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const customerNameInput = document.getElementById("checkoutCustomerName");
const nameErrorMsg = document.getElementById("nameErrorMsg");

function openCart() {
  hideToast();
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

if (customerNameInput) {
  customerNameInput.addEventListener("input", () => {
    if (customerNameInput.value.trim().length > 0) {
      customerNameInput.classList.remove("input-error");
      if (nameErrorMsg) nameErrorMsg.style.display = "none";
      hideToast();
    }
  });
}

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
        <h4>${escapeHtml(item.name)}</h4>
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
  else {
    state.cart.push({
      id: product.id,
      name: product.name,
      oem: (product.oem || "").trim(),
      priceUsd: product.priceUsd,
      qty: 1
    });
  }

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

  const customerName = customerNameInput.value.trim();
  if (!customerName) {
    customerNameInput.classList.add("input-error");
    if (nameErrorMsg) nameErrorMsg.style.display = "block";
    customerNameInput.focus();
    return;
  }

  customerNameInput.classList.remove("input-error");
  if (nameErrorMsg) nameErrorMsg.style.display = "none";

  const payment = document.getElementById("checkoutPayment").value;
  const delivery = document.getElementById("checkoutDelivery").value;
  const totalUsd = state.cart.reduce((acc, item) => acc + item.priceUsd * item.qty, 0);

  let msg = `¡Hola *Y-CARS*! Mi nombre es *${customerName}* y quisiera realizar el siguiente pedido desde la web:\n\n`;
  state.cart.forEach((item, i) => {
    const oemLabel = (item.oem || "").trim() ? ` (OEM: ${item.oem.trim()})` : "";
    msg += `${i + 1}. *${item.name}*${oemLabel}\n   Cantidad: ${item.qty} x US$ ${item.priceUsd} = US$ ${(item.qty * item.priceUsd).toFixed(2)}\n`;
  });
  msg += `\n*Cliente:* ${customerName}`;
  msg += `\n*Subtotal:* US$ ${totalUsd.toFixed(2)}`;
  msg += `\n*Equivalente BCV:* ${formatBs(totalUsd)}`;
  msg += `\n*Método de pago:* ${payment}`;
  msg += `\n*Entrega:* ${delivery}`;
  msg += `\n\n¿Me confirman disponibilidad y datos para concretar?`;

  const waNum = getCleanWhatsAppNumber();
  const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

// =======================================================
// MODAL PRODUCTO CON GALERÍA CARRUSEL + MODAL VIDEO REELS
// =======================================================
const productModal = document.getElementById("productModalOverlay");
const videoModal = document.getElementById("videoModalOverlay");

let galleryState = { images: [], index: 0, svgType: "rackKit", productName: "" };

function renderGallerySlide() {
  const stage = document.getElementById("galleryStage");
  const thumbs = document.getElementById("galleryThumbs");
  if (!stage) return;

  const total = galleryState.images.length;
  const currentImg = total > 0 ? galleryState.images[galleryState.index] : null;

  stage.innerHTML = `
    ${total > 1 ? `<button class="gallery-arrow prev" onclick="changeGallerySlide(-1)" aria-label="Foto anterior">‹</button>` : ""}
    ${currentImg ? `
      <img src="${escapeHtml(currentImg)}" alt="${escapeHtml(galleryState.productName)} - foto ${galleryState.index + 1}" class="gallery-main-img"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div style="display:none; flex-direction:column; align-items:center; gap:8px;">
        ${getProductSvg(galleryState.svgType)}
        <small style="color:var(--text-muted); font-size:0.74rem;">Imagen no disponible: ${escapeHtml(currentImg.startsWith("data:") ? "Archivo local" : currentImg)}</small>
      </div>
    ` : getProductSvg(galleryState.svgType)}
    ${total > 1 ? `<button class="gallery-arrow next" onclick="changeGallerySlide(1)" aria-label="Siguiente foto">›</button>` : ""}
    ${total > 0 ? `<span class="gallery-counter">${galleryState.index + 1} / ${total}</span>` : ""}
  `;

  if (thumbs) {
    thumbs.innerHTML = total > 1 ? galleryState.images.map((src, i) => `
      <button class="gallery-thumb-btn ${i === galleryState.index ? "active" : ""}" onclick="setGallerySlide(${i})" aria-label="Ver imagen ${i + 1}">
        <img src="${escapeHtml(src)}" alt="" onerror="this.style.opacity='0.25';" />
      </button>
    `).join("") : "";
  }
}

window.changeGallerySlide = function(delta) {
  const total = galleryState.images.length;
  if (total <= 1) return;
  galleryState.index = (galleryState.index + delta + total) % total;
  renderGallerySlide();
};

window.setGallerySlide = function(idx) {
  galleryState.index = idx;
  renderGallerySlide();
};

window.openProductModal = function(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  galleryState = {
    images: getNormalizedProductImages(p),
    index: 0,
    svgType: p.svgType,
    productName: p.name
  };

  const hasDiscount = Number(p.discount) > 0 && Number(p.oldPriceUsd) > Number(p.priceUsd);
  const oemTrim = (p.oem || "").trim();

  document.getElementById("productModalContent").innerHTML = `
    <div class="modal-gallery">
      <div class="gallery-stage" id="galleryStage"></div>
      <div class="gallery-thumbs" id="galleryThumbs"></div>
    </div>

    <span class="section-tag">${escapeHtml((p.category || "").toUpperCase())}</span>
    <h2 style="margin-bottom:8px;">${escapeHtml(p.name)}</h2>
    <p style="color:var(--text-muted); margin-bottom:16px;">${escapeHtml(p.description || "")}</p>
    <table class="specs-table">
      <tr><td>Marca del Repuesto</td><td><strong>${escapeHtml(p.brandPart)}</strong></td></tr>
      ${oemTrim ? `<tr><td>Número de Pieza / OEM</td><td><strong>${escapeHtml(oemTrim)}</strong></td></tr>` : ""}
      <tr><td>Vehículo Compatible</td><td>${escapeHtml(p.carBrand)} ${escapeHtml(p.carModel)} (${p.yearFrom}-${p.yearTo})</td></tr>
      ${p.engine ? `<tr><td>Especificación</td><td>${escapeHtml(p.engine)}</td></tr>` : ""}
      <tr><td>Origen</td><td>${escapeHtml(p.origin || "Importado OEM")}</td></tr>
      <tr><td>Condición y Garantía</td><td>Nuevo · Garantía de fábrica Y-CARS</td></tr>
    </table>
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-top:18px;">
      <div>
        ${hasDiscount ? `<div class="old-price">US$ ${Number(p.oldPriceUsd).toFixed(2)}</div>` : ""}
        <div class="usd-price">US$ ${p.priceUsd} ${hasDiscount ? `<span class="off-badge">${p.discount}% OFF</span>` : ""}</div>
        <div class="bs-price">${formatBs(p.priceUsd)} (Tasa BCV)</div>
      </div>
      <button class="btn-primary" onclick="addToCart(${p.id}); document.getElementById('productModalOverlay').classList.remove('active');">
        + Agregar al Carrito
      </button>
    </div>
  `;
  renderGallerySlide();
  productModal.classList.add("active");
};

window.openVideoModal = function(idx) {
  const v = IG_VIDEOS[idx];
  const reelId = extractReelId(v.reelUrl);
  const embedSrc = reelId ? `https://www.instagram.com/reel/${reelId}/embed/` : "";
  const igFallback = normalizeExternalUrl(CONFIG.instagramUrl, "https://www.instagram.com/ycarstudireccionhidraulica/");

  document.getElementById("videoModalContent").innerHTML = `
    <span class="section-tag">${escapeHtml(v.tag)} · INSTAGRAM REEL</span>
    <h2 style="font-size:1.18rem; margin-bottom:8px;">${escapeHtml(v.title)}</h2>
    <p style="color:var(--text-muted); font-size:0.88rem; margin-bottom:10px;">${escapeHtml(v.summary || "")}</p>
    ${embedSrc ? `
      <div class="ig-embed-wrap">
        <iframe src="${embedSrc}" allowfullscreen scrolling="no" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" title="${escapeHtml(v.title)}"></iframe>
      </div>
    ` : ""}
    <a href="${escapeHtml(v.reelUrl || igFallback)}" target="_blank" rel="noopener" class="btn-instagram full-width">
      Abrir Reel directamente en Instagram →
    </a>
  `;
  videoModal.classList.add("active");
};

document.getElementById("closeProductModal").addEventListener("click", () => productModal.classList.remove("active"));
document.getElementById("closeVideoModal").addEventListener("click", () => {
  videoModal.classList.remove("active");
  document.getElementById("videoModalContent").innerHTML = "";
});
productModal.addEventListener("click", (e) => { if (e.target === productModal) productModal.classList.remove("active"); });
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) {
    videoModal.classList.remove("active");
    document.getElementById("videoModalContent").innerHTML = "";
  }
});

// =======================================================
// MAPA LEAFLET DESPLEGABLE CON PIN Y-CARS
// =======================================================
const toggleMapBtn = document.getElementById("toggleMapBtn");
const mapCollapse = document.getElementById("mapCollapse");
let leafletMapInstance = null;

function initYcarsLeafletMap() {
  if (leafletMapInstance || typeof L === "undefined") return;
  const lat = 10.482881186144612;
  const lng = -66.93840917078955;

  leafletMapInstance = L.map("ycarsLeafletMap", {
    center: [lat, lng],
    zoom: 17,
    scrollWheelZoom: false
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap"
  }).addTo(leafletMapInstance);

  const shieldIcon = L.divIcon({
    className: "",
    iconSize: [90, 74],
    iconAnchor: [45, 56],
    popupAnchor: [0, -54],
    html: `
      <div class="ycars-map-pin">
        <div class="ycars-pin-ring">
          <svg width="30" height="34" viewBox="0 0 64 72" fill="none">
            <path d="M32 3L59 13V34C59 51.5 46.8 64.2 32 69C17.2 64.2 5 51.5 5 34V13L32 3Z" fill="#C8102E" stroke="#FFD100" stroke-width="4"/>
            <path d="M18.5 19H27L32 30.5L37 19H45.5L35.8 38.2V51H28.2V38.2L18.5 19Z" fill="#FFD100"/>
          </svg>
        </div>
        <span class="ycars-pin-label">Y-CARS</span>
      </div>`
  });

  const marker = L.marker([lat, lng], { icon: shieldIcon }).addTo(leafletMapInstance);
  marker.bindPopup(`
    <div style="font-family:sans-serif; color:#111; min-width:190px;">
      <strong style="color:#C8102E;">Y-Cars Tu Dirección Hidráulica</strong><br/>
      <small>Urb. El Paraíso, Av. Washington, Qta. San José, Caracas 1020.</small><br/>
      <a href="https://www.google.com/maps/search/?api=1&query=${lat},${lng}" target="_blank" style="color:#0d47a1; font-weight:700;">Cómo llegar →</a>
    </div>
  `).openPopup();
}

toggleMapBtn.addEventListener("click", () => {
  const isOpen = mapCollapse.classList.toggle("open");
  toggleMapBtn.setAttribute("aria-expanded", isOpen);
  toggleMapBtn.querySelector("span").textContent = isOpen ? "Ocultar Mapa" : "Ver Mapa de Ubicación";

  if (isOpen) {
    initYcarsLeafletMap();
    setTimeout(() => {
      if (leafletMapInstance) leafletMapInstance.invalidateSize();
    }, 360);
  }
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function hideToast() {
  const toast = document.getElementById("toast");
  if (toast) toast.classList.remove("show");
  if (toastTimer) clearTimeout(toastTimer);
}

// =======================================================
// SINCRONIZACIÓN EN TIEMPO REAL CON FIRESTORE
// =======================================================
function applyDataAndRender(remoteData) {
  if (remoteData) {
    CONFIG = { ...BASE_DATA.config, ...(remoteData.config || {}) };
    if (Array.isArray(remoteData.products)) PRODUCTS = remoteData.products;
    if (Array.isArray(remoteData.videos) && remoteData.videos.length) IG_VIDEOS = remoteData.videos;
  }
  applySocialLinks();
  initFilters();
  renderVideos();
  updateBcvUi(CONFIG.bcvRate);
  fetchLiveBcvRate();
}

// 1. Pintar inmediatamente con datos locales
applyDataAndRender(null);

// 2. Escuchar actualizaciones automáticas desde Firebase en vivo
if (db) {
  db.collection("ycars").doc("catalog").onSnapshot(
    (doc) => {
      if (doc.exists) {
        applyDataAndRender(doc.data());
      }
    },
    (error) => {
      console.warn("Escucha Firestore en modo respaldo local:", error.message);
    }
  );
}

// 3. Re-consultar tasa oficial BCV varias veces al día
setInterval(fetchLiveBcvRate, (CONFIG.bcvApiIntervalMinutes || 120) * 60 * 1000);
