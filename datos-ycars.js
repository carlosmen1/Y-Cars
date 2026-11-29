// =======================================================
// BASE DE DATOS MODULAR Y-CARS
// Puedes editar este archivo manualmente o usar admin.html
// =======================================================
window.YCARS_DEFAULT_DATA = {
  config: {
    siteUrl: "https://www.tudireccionhidraulica.com",
    email: "ycarsmotors@gmail.com",
    whatsappNumber: "584122017818",
    bcvRate: 928.55,          // Tasa de respaldo o manual
    bcvAutoUpdate: true,      // true = consulta API BCV automática varias veces al día
    bcvApiIntervalMinutes: 120,
    instagramUrl: "https://www.instagram.com/ycarstudireccionhidraulica/",
    mercadolibreUrl: "https://www.mercadolibre.com.ve/pagina/tudireccionhidraulicaycars",
    facebookUrl: "#"          // Coloca aquí el link de Facebook cuando lo tengas
  },

  // 4 Reels de Instagram (usa el ID del Reel o la URL completa)
  videos: [
    {
      tag: "TIPS DE COMPRA",
      title: "No te confundas: Nuestros 2 tipos de kits para cajetín",
      summary: "Te explicamos la diferencia entre el medio kit (4 estoperas) y el kit completo de reparación para no gastar de más.",
      reelUrl: "https://www.instagram.com/reel/DAjsVrASi5Z/?gwpx=cGUwZzU1bG1seHhq",
      gradient: "linear-gradient(155deg, #3b3005, #11151c)"
    },
    {
      tag: "PREVENCIÓN",
      title: "3 fallas de dirección que debes revisar antes de comprar auto usado",
      summary: "Checklist rápido de Y-CARS para inspeccionar el sistema hidráulico y evitar reparaciones costosas.",
      reelUrl: "https://www.instagram.com/reel/DcKMotNulKC/?avpt=b3k5eWp5dGFrbmwx",
      gradient: "linear-gradient(155deg, #0d2247, #11151c)"
    },
    {
      tag: "DIAGNÓSTICO",
      title: "5 señales de que tu cajetín está fallando",
      summary: "Aprende a detectar botes de aceite, volante duro, ruidos al girar o juego excesivo antes de dañar la bomba.",
      reelUrl: "https://www.instagram.com/reel/DeHNmgoBP6D/?cnvx=cWlxenZjZTk3am9s",
      gradient: "linear-gradient(155deg, #3a080f, #11151c)"
    },
    {
      tag: "BENEFICIOS",
      title: "Delivery GRATIS en Caracas y Envíos Nacionales",
      summary: "Conoce nuestras zonas de entrega gratuita en CCs y cómo despachamos tu pedido el mismo día a todo el país.",
      reelUrl: "https://www.instagram.com/reel/DAE3-mqyEC7/?lqvp=NDljYW5qamplemYz",
      gradient: "linear-gradient(155deg, #083324, #11151c)"
    }
  ],

  // Catálogo de Productos
  // - Si no tiene descuento, coloca discount: 0 y oldPriceUsd: null
  // - En images coloca las rutas en img/productos/ con extensión .png para la galería carrusel
  products: [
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
      svgType: "pumpKit",
      images: [
        "img/productos/corolla-8299-1.png",
        "img/productos/corolla-8299-2.png"
      ]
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
      svgType: "bushing",
      images: [
        "img/productos/signo-bcm6500-1.png",
        "img/productos/signo-bcm6500-2.png"
      ]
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
      svgType: "mountBushing",
      images: [
        "img/productos/ecosport-bm6434-1.png"
      ]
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
      svgType: "rackKit",
      images: [
        "img/productos/cherokee-wk-3677s-1.png",
        "img/productos/cherokee-wk-3677s-2.png"
      ]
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
      svgType: "reservoir",
      images: [
        "img/productos/envase-zj-1.png",
        "img/productos/envase-zj-2.png"
      ]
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
      svgType: "rackKit",
      images: [
        "img/productos/vitara-3149s-1.png"
      ]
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
      svgType: "rackKit",
      images: [
        "img/productos/triton-3675-1.png"
      ]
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
      svgType: "bushing",
      images: [
        "img/productos/chery-bcm6724-1.png"
      ]
    }
  ]
};
