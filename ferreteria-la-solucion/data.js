/* Ferretería La Solución · datos y almacenamiento de la demo (todo en el navegador) */
(function () {
  "use strict";
  var KEY = "ls_demo_v2";

  var CATS = [
    { id: "herramientas", name: "Herramientas", icon: "drill" },
    { id: "construccion", name: "Construcción", icon: "brick" },
    { id: "electricidad", name: "Electricidad", icon: "bulb" },
    { id: "plomeria", name: "Plomería", icon: "faucet" },
    { id: "pintura", name: "Pintura", icon: "roller" },
    { id: "jardin", name: "Jardín", icon: "shovel" },
    { id: "fijaciones", name: "Tornillería", icon: "screw" }
  ];

  // Precios de ejemplo en pesos argentinos. type: venta | alquiler
  var SEED_PRODUCTS = [
    { id: "p1", name: "Taladro percutor 650 W", cat: "herramientas", icon: "drill", price: 89900, stock: 12, tag: "Más vendido" },
    { id: "p2", name: "Amoladora angular 115 mm 820 W", cat: "herramientas", icon: "grinder", price: 74500, stock: 8 },
    { id: "p3", name: "Set de destornilladores 12 piezas", cat: "herramientas", icon: "screwdriver", price: 18900, stock: 25 },
    { id: "p4", name: "Martillo carpintero 27 mm", cat: "herramientas", icon: "hammer", price: 12400, stock: 30 },
    { id: "p5", name: "Llave francesa 10\"", cat: "herramientas", icon: "wrench", price: 15800, stock: 18 },
    { id: "p6", name: "Cinta métrica 5 m", cat: "herramientas", icon: "tape", price: 6900, stock: 40 },
    { id: "p7", name: "Cemento Portland 50 kg", cat: "construccion", icon: "bag", price: 11200, stock: 120, unit: "bolsa", tag: "Precio por bolsa" },
    { id: "p8", name: "Arena gruesa (m³)", cat: "construccion", icon: "bag", price: 38000, stock: 15, unit: "m³" },
    { id: "p9", name: "Ladrillo hueco 12x18x33", cat: "construccion", icon: "brick", price: 690, stock: 2400, unit: "unidad" },
    { id: "p10", name: "Cal hidráulica 25 kg", cat: "construccion", icon: "bag", price: 7400, stock: 60, unit: "bolsa" },
    { id: "p11", name: "Lámpara LED 12 W luz fría", cat: "electricidad", icon: "bulb", price: 2900, stock: 200 },
    { id: "p12", name: "Cable unipolar 2,5 mm (por metro)", cat: "electricidad", icon: "cable", price: 690, stock: 420, unit: "metro", um: "m" },
    { id: "p13", name: "Disyuntor diferencial 2x40 A", cat: "electricidad", icon: "switch", price: 42500, stock: 9 },
    { id: "p14", name: "Tomacorriente doble con tapa", cat: "electricidad", icon: "plug", price: 4800, stock: 75 },
    { id: "p15", name: "Canilla monocomando cocina", cat: "plomeria", icon: "faucet", price: 58900, stock: 7, tag: "Nuevo" },
    { id: "p16", name: "Caño termofusión 20 mm (4 m)", cat: "plomeria", icon: "pipe", price: 5400, stock: 90 },
    { id: "p17", name: "Cinta de teflón (x10)", cat: "plomeria", icon: "tape", price: 3200, stock: 150 },
    { id: "p18", name: "Sifón flexible para pileta", cat: "plomeria", icon: "pipe", price: 6700, stock: 33 },
    { id: "p19", name: "Látex interior blanco 20 L", cat: "pintura", icon: "bucket", price: 96500, stock: 16, tag: "Oferta", was: 112000 },
    { id: "p20", name: "Rodillo lana 22 cm", cat: "pintura", icon: "roller", price: 8900, stock: 45 },
    { id: "p21", name: "Pincel cerda 2\"", cat: "pintura", icon: "brush", price: 3600, stock: 60 },
    { id: "p22", name: "Enduido plástico 4 L", cat: "pintura", icon: "bucket", price: 14200, stock: 22 },
    { id: "p23", name: "Manguera reforzada 15 m", cat: "jardin", icon: "hose", price: 27900, stock: 19 },
    { id: "p24", name: "Pala ancha con mango", cat: "jardin", icon: "shovel", price: 19800, stock: 14 },
    { id: "p25", name: "Tornillo autoperforante 8 x 1/2\"", cat: "fijaciones", icon: "screw", price: 70, stock: 4200, unit: "unidad", qtyPrice: { min: 100, price: 55 } },
    { id: "p26", name: "Tarugo nylon 8 mm", cat: "fijaciones", icon: "screw", price: 45, stock: 3000, unit: "unidad", qtyPrice: { min: 100, price: 35 } },
    { id: "p27", name: "Cadena eslabón 4 mm (por metro)", cat: "fijaciones", icon: "cable", price: 3900, stock: 48.5, unit: "metro", um: "m" },
    { id: "p28", name: "Clavos punta París 2\" (por kg)", cat: "fijaciones", icon: "screw", price: 6800, stock: 37.5, unit: "kg", um: "kg", tag: "Suelto" },
    { id: "p29", name: "Serrucho carpintero 20\"", cat: "herramientas", icon: "saw", price: 15900, stock: 14 },
    { id: "p30", name: "Martillo galponero 25 mm", cat: "herramientas", icon: "hammer", price: 10900, stock: 12 },
    // Alquiler: herramientas eléctricas
    { id: "r1", name: "Rotomartillo demoledor 1500 W", cat: "herramientas", icon: "drill", type: "alquiler", day: 18000, week: 90000, deposit: 60000, units: 2, tag: "Alquiler" },
    { id: "r2", name: "Hidrolavadora 2200 W", cat: "herramientas", icon: "hose", type: "alquiler", day: 15000, week: 75000, deposit: 40000, units: 3, tag: "Alquiler" },
    { id: "r3", name: "Lijadora de pisos", cat: "herramientas", icon: "grinder", type: "alquiler", day: 32000, week: 160000, deposit: 120000, units: 1, tag: "Alquiler" },
    { id: "r4", name: "Amoladora 230 mm 2200 W", cat: "herramientas", icon: "grinder", type: "alquiler", day: 12000, week: 60000, deposit: 40000, units: 2, tag: "Alquiler" },
    // Alquiler: máquinas grandes
    { id: "r5", name: "Hormigonera 130 L", cat: "construccion", icon: "mixer", type: "alquiler", big: true, day: 25000, week: 120000, deposit: 150000, units: 2, tag: "Máquina grande" },
    { id: "r6", name: "Andamio tubular (cuerpo)", cat: "construccion", icon: "scaffold", type: "alquiler", big: true, day: 6000, week: 30000, deposit: 50000, units: 20, tag: "Máquina grande" },
    { id: "r7", name: "Compactadora vibro pisón", cat: "construccion", icon: "mixer", type: "alquiler", big: true, day: 45000, week: 220000, deposit: 250000, units: 1, tag: "Máquina grande" },
    { id: "r8", name: "Generador 5,5 kVA nafta", cat: "electricidad", icon: "plug", type: "alquiler", big: true, day: 35000, week: 170000, deposit: 200000, units: 1, tag: "Máquina grande" }
  ];

  var ZONES = [
    { id: "z1", name: "Centro (hasta 3 km)", cost: 3500 },
    { id: "z2", name: "Barrios (3 a 8 km)", cost: 6500 },
    { id: "z3", name: "Alrededores (8 a 15 km)", cost: 11000 }
  ];

  // Datos de gestión: costo, margen, código de barras, proveedor, ubicación y stock mínimo
  var SUPPLIERS = [
    { id: "s1", name: "Distribuidora Cuyo Herramientas (ejemplo)", phone: "11 5555-0201", cats: ["herramientas", "jardin"] },
    { id: "s2", name: "Corralón Andino (ejemplo)", phone: "11 5555-0202", cats: ["construccion"] },
    { id: "s3", name: "Eléctrica del Oeste (ejemplo)", phone: "11 5555-0203", cats: ["electricidad"] },
    { id: "s4", name: "Sanitarios Norte (ejemplo)", phone: "11 5555-0204", cats: ["plomeria"] },
    { id: "s5", name: "Pinturerías Mayoristas (ejemplo)", phone: "11 5555-0205", cats: ["pintura"] },
    { id: "s6", name: "Bulonera Central (ejemplo)", phone: "11 5555-0206", cats: ["fijaciones"] }
  ];
  var AISLE = { herramientas: 1, jardin: 1, construccion: 2, electricidad: 3, plomeria: 4, pintura: 5, fijaciones: 6 };
  function ean13(base12) { var s = 0; for (var i = 0; i < 12; i++) s += (+base12[i]) * (i % 2 ? 3 : 1); return base12 + ((10 - s % 10) % 10); }
  (function enrich() {
    var shelfN = {};
    SEED_PRODUCTS.forEach(function (p, i) {
      if (p.type === "alquiler") { p.cost = 0; return; }
      p.margin = p.margin || 45;
      p.cost = Math.round(p.price / (1 + p.margin / 100) * 100) / 100;
      if (p.qtyPrice) p.qtyPrice.cost = p.cost;
      p.barcode = ean13("779" + String(100000000 + i * 7919).slice(-9));
      p.code = "LS-" + String(1000 + i);
      p.supplier = SUPPLIERS.filter(function (s) { return s.cats.indexOf(p.cat) >= 0; })[0].id;
      var a = AISLE[p.cat]; shelfN[a] = (shelfN[a] || 0) + 1;
      p.loc = "Pasillo " + a + " · Estante " + "ABCDEF"[Math.floor((shelfN[a] - 1) / 2)];
      p.min = p.um ? Math.round(p.stock * 0.3) : Math.max(3, Math.round(p.stock * 0.25));
      p.um = p.um || "u";
      p.priceDate = dayStr(-20 - (i % 15));
    });
    // Un par de productos por debajo del mínimo para que se vea el pedido sugerido
    SEED_PRODUCTS.forEach(function (p) { if (p.id === "p13") p.stock = 2; if (p.id === "p16") p.stock = 14; if (p.id === "p20") p.stock = 6; });
  })();
  var BIG_SHIPPING = 15000; // flete para máquinas grandes, ida
  var SLOTS = ["9 a 12 h", "12 a 15 h", "15 a 18 h"];

  function localDay(iso) { var d = new Date(iso); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dayStr(offset) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  }

  // Comisiones de ejemplo (Mercado Pago Argentina, dic 2026, + IVA). Se pueden cambiar en Números.
  var FEES = [
    { k: "efectivo", name: "Efectivo", pct: 0, iva: false, dias: "Al instante" },
    { k: "transf", name: "Transferencia", pct: 0, iva: false, dias: "Al instante" },
    { k: "qr", name: "Mercado Pago QR (dinero en cuenta)", pct: 0.8, iva: true, dias: "Al instante" },
    { k: "debito", name: "Débito (Point)", pct: 2.99, iva: true, dias: "Al instante" },
    { k: "credito", name: "Crédito (Point)", pct: 5.99, iva: true, dias: "Al instante" },
    { k: "mpweb", name: "Mercado Pago web (tarjetas)", pct: 6.29, iva: true, dias: "Al instante" }
  ];
  function feeKey(m) {
    m = String(m || "").toLowerCase();
    if (m.indexOf("efectivo") >= 0) return "efectivo";
    if (m.indexOf("transfer") >= 0) return "transf";
    if (m.indexOf("qr") >= 0) return "qr";
    if (m.indexOf("débito") >= 0 || m.indexOf("debito") >= 0) return m.indexOf("mercado pago ·") >= 0 ? "mpweb" : "debito";
    if (m.indexOf("crédito") >= 0 || m.indexOf("credito") >= 0) return m.indexOf("mercado pago ·") >= 0 ? "mpweb" : "credito";
    if (m.indexOf("mercado pago") >= 0) return "mpweb";
    return "";
  }
  function feeRate(k) { var st = state || {}; var f = (st.fees || FEES).filter(function (x) { return x.k === k; })[0]; return f ? f.pct * (f.iva ? 1.21 : 1) / 100 : 0; }
  function seedOrders() {
    var P = {}; SEED_PRODUCTS.forEach(function (p) { P[p.id] = p; });
    function it(id, qty) { var p = P[id]; return { pid: id, name: p.name, qty: qty, price: p.price, cost: p.cost, type: "venta" }; }
    function rent(id, from, days) {
      var p = P[id]; var r = rentalPrice(p, days);
      return { pid: id, name: p.name, qty: 1, price: r, type: "alquiler", from: dayStr(from), to: dayStr(from + days), days: days, deposit: p.deposit };
    }
    var list = [
      { n: 1041, c: ["Martín Gómez (ejemplo)", "11 5555-0141", "martin@ejemplo.com"], items: [it("p1", 1), it("p25", 100)], f: "delivery", zone: "z2", addr: "Av. San Martín 1234 (ejemplo)", date: 0, slot: 0, status: "nuevo", ago: 0.3 },
      { n: 1040, c: ["Lucía Fernández (ejemplo)", "11 5555-0140", "lucia@ejemplo.com"], items: [it("p19", 2), it("p20", 2), it("p21", 3)], f: "retiro", date: 0, slot: 1, status: "preparando", ago: 2 },
      { n: 1039, c: ["Constructora Sur (ejemplo)", "11 5555-0139", "obras@ejemplo.com"], items: [rent("r5", 0, 7), it("p7", 20)], f: "delivery", zone: "z3", addr: "Lote 14, Barrio Los Álamos (ejemplo)", date: 0, slot: 0, status: "en_camino", ago: 20 },
      { n: 1038, c: ["Jorge Ruiz (ejemplo)", "11 5555-0138", "jorge@ejemplo.com"], items: [rent("r2", -2, 2)], f: "retiro", date: -2, slot: 0, status: "alquilado", ago: 50 },
      { n: 1037, c: ["Ana Torres (ejemplo)", "11 5555-0137", "ana@ejemplo.com"], items: [it("p15", 1), it("p17", 1), it("p18", 1)], f: "delivery", zone: "z1", addr: "Belgrano 455, 3° B (ejemplo)", date: 1, slot: 2, status: "nuevo", ago: 5 },
      { n: 1036, c: ["Pedro Sosa (ejemplo)", "11 5555-0136", "pedro@ejemplo.com"], items: [rent("r6", 2, 14)], f: "delivery", zone: "z2", addr: "Ruta 40 km 3 (ejemplo)", date: 2, slot: 0, status: "nuevo", ago: 8 },
      { n: 1035, c: ["Sofía Díaz (ejemplo)", "11 5555-0135", "sofia@ejemplo.com"], items: [it("p11", 6), it("p14", 4), it("p13", 1)], f: "delivery", zone: "z1", addr: "Mitre 88 (ejemplo)", date: -1, slot: 1, status: "entregado", ago: 30 }
    ];
    return list.map(function (o) {
      var ship = o.f === "delivery" ? shippingFor(o.items, o.zone) : 0;
      var sub = o.items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
      var dep = o.items.reduce(function (s, i) { return s + (i.deposit || 0); }, 0);
      return {
        id: "o" + o.n, n: o.n, created: new Date(Date.now() - o.ago * 3600e3).toISOString(),
        customer: { name: o.c[0], phone: o.c[1], email: o.c[2] }, items: o.items,
        fulfil: o.f, zone: o.zone || null, address: o.addr || "", date: dayStr(o.date), slot: SLOTS[o.slot],
        subtotal: sub, shipping: ship, deposit: dep, total: sub + ship + dep,
        pay: { method: "Mercado Pago", status: "aprobado", ref: "MP-DEMO-" + (88231000 + o.n) },
        status: o.status, notes: ""
      };
    });
  }

  function seedSales() {
    var r = 7; function rnd() { r = (r * 16807) % 2147483647; return (r - 1) / 2147483646; }
    var venta = SEED_PRODUCTS.filter(function (p) { return p.type !== "alquiler"; });
    var weights = { p7: 5, p11: 4, p25: 5, p26: 4, p28: 4, p12: 4, p17: 3, p4: 2, p21: 3, p20: 2, p14: 3, p9: 3, p3: 1, p1: 1 };
    var pool = []; venta.forEach(function (p) { for (var k = 0; k < (weights[p.id] || 1); k++) pool.push(p); });
    var methods = ["Efectivo", "Efectivo", "Débito", "Mercado Pago QR", "Mercado Pago QR", "Transferencia", "Crédito"];
    var out = [], id = 1;
    for (var d = -30; d <= 0; d++) {
      var date = new Date(); date.setDate(date.getDate() + d);
      if (date.getDay() === 0) continue; // domingo cerrado
      var n = d === 0 ? 4 : 7 + Math.floor(rnd() * 10);
      for (var k = 0; k < n; k++) {
        var lines = 1 + Math.floor(rnd() * 3), items = [], seen = {};
        for (var j = 0; j < lines; j++) {
          var p = pool[Math.floor(rnd() * pool.length)]; if (seen[p.id]) continue; seen[p.id] = 1;
          var q = p.um === "m" ? 5 + Math.floor(rnd() * 20) : p.um === "kg" ? Math.round((0.5 + rnd() * 2.5) * 2) / 2 : p.qtyPrice ? 20 + Math.floor(rnd() * 120) : p.cat === "construccion" ? 1 + Math.floor(rnd() * 10) : 1 + Math.floor(rnd() * 3);
          var unit = p.qtyPrice && q >= p.qtyPrice.min ? p.qtyPrice.price : p.price;
          items.push({ pid: p.id, name: p.name, qty: q, price: unit, cost: p.cost });
        }
        var hour = 8 + Math.floor(rnd() * 11), min = Math.floor(rnd() * 60);
        var t = new Date(date); t.setHours(hour, min, 0, 0);
        if (d === 0) { var lim = Date.now() - (k + 1) * 23 * 60e3; if (t.getTime() > lim) t = new Date(lim); var open = new Date(); open.setHours(8, 0, 0, 0); if (t < open) continue; }
        var total = items.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
        out.push({ id: "s" + (id++), created: t.toISOString(), items: items, total: Math.round(total), method: methods[Math.floor(rnd() * methods.length)], customer: "c0", paid: Math.round(total) });
      }
    }
    // dos ventas fiadas
    out.push({ id: "s" + (id++), created: new Date(Date.now() - 6 * 86400e3).toISOString(), items: [{ pid: "p12", name: "Cable unipolar 2,5 mm (por metro)", qty: 100, price: 690, cost: byIdSeed("p12").cost }, { pid: "p13", name: "Disyuntor diferencial 2x40 A", qty: 1, price: 38250, cost: byIdSeed("p13").cost }], total: 107250, method: "Cuenta corriente", customer: "c2", paid: 20000 });
    out.push({ id: "s" + (id++), created: new Date(Date.now() - 19 * 86400e3).toISOString(), items: [{ pid: "p19", name: "Látex interior blanco 20 L", qty: 1, price: 96500, cost: byIdSeed("p19").cost }], total: 96500, method: "Cuenta corriente", customer: "c3", paid: 0 });
    return out.sort(function (a, b) { return a.created < b.created ? 1 : -1; });
  }
  function byIdSeed(id) { return SEED_PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
  function seedCustomers() {
    return [
      { id: "c0", name: "Consumidor final", gremio: 0 },
      { id: "c1", name: "Constructora Sur (ejemplo)", phone: "11 5555-0139", gremio: 10, limit: 1500000, moves: [] },
      { id: "c2", name: "Raúl, electricista (ejemplo)", phone: "11 5555-0301", gremio: 10, limit: 300000, moves: [{ date: new Date(Date.now() - 6 * 86400e3).toISOString(), type: "venta", amount: 87250, ref: "Venta mostrador" }] },
      { id: "c3", name: "Carlos, vecino (ejemplo)", phone: "11 5555-0302", gremio: 0, limit: 100000, moves: [{ date: new Date(Date.now() - 19 * 86400e3).toISOString(), type: "venta", amount: 96500, ref: "Venta mostrador" }, { date: new Date(Date.now() - 9 * 86400e3).toISOString(), type: "pago", amount: 40000, ref: "Pagó en efectivo" }] }
    ];
  }
  function seedExpenses() {
    function e(d, cat, amount, note) { return { id: "g" + d + cat.length, date: dayStr(d), cat: cat, amount: amount, note: note }; }
    return [e(-28, "Alquiler del local", 450000, "Diciembre (ejemplo)"), e(-22, "Luz", 68000, "Factura bimestral (ejemplo)"), e(-15, "Sueldos", 520000, "Ayudante de mostrador (ejemplo)"), e(-9, "Fletes", 35000, "Retiro en corralón (ejemplo)"), e(-4, "Internet y teléfono", 28000, "(ejemplo)"), e(-2, "Otros", 12500, "Bolsas y cinta (ejemplo)")];
  }

  function rentalPrice(p, days) {
    days = Math.max(1, days | 0);
    var weeks = Math.floor(days / 7), rest = days % 7;
    return weeks * p.week + Math.min(rest * p.day, p.week);
  }
  function shippingFor(items, zoneId) {
    var z = ZONES.filter(function (x) { return x.id === zoneId; })[0] || ZONES[0];
    var big = items.some(function (i) { var p = byId(i.pid); return p && p.big; });
    return z.cost + (big ? BIG_SHIPPING : 0);
  }

  var state;
  function load() {
    try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; }
    // demo: los datos de ejemplo se arman de nuevo cada día para que las ventas y los pedidos se vean de hoy
    if (!state || !state.products || state.seeded !== dayStr(0)) reset(true);
    else if (!state.fees) { state.fees = JSON.parse(JSON.stringify(FEES)); save(); }
    return state;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* almacenamiento no disponible: la demo sigue en memoria */ } }
  function reset(silent) {
    state = { v: 2, seeded: dayStr(0), fees: JSON.parse(JSON.stringify(FEES)), products: JSON.parse(JSON.stringify(SEED_PRODUCTS)), orders: seedOrders(), sales: seedSales(), customers: seedCustomers(), expenses: seedExpenses(), suppliers: JSON.parse(JSON.stringify(SUPPLIERS)), moves: [], counts: [{ id: "k1", date: dayStr(-7), zone: "Pasillo 3", items: 3, diffValue: -4800, note: "Faltaban 2 tomacorrientes" }], labelsPrinted: dayStr(-10), nextN: 1042 };
    save();
    if (!silent) location.reload();
  }
  function byId(id) { return (state ? state.products : SEED_PRODUCTS).filter(function (p) { return p.id === id; })[0]; }

  function money(n) {
    return "$ " + Math.round(n).toLocaleString("es-AR");
  }
  function qtyFmt(q, um) { return um === "m" ? (+q).toLocaleString("es-AR") + " m" : um === "kg" ? (+q).toLocaleString("es-AR") + " kg" : String(+q); }
  function unitPrice(p, q) { return p.qtyPrice && q >= p.qtyPrice.min ? p.qtyPrice.price : p.price; }
  function priceFromCost(cost, margin, round) { round = round || 10; return Math.max(round, Math.round(cost * (1 + margin / 100) / round) * round); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // Íconos de producto (trazo simple, 48x48)
  var ICONS = {
    drill: '<path d="M6 14h22v10H6z"/><path d="M28 16h8l6 3-6 3h-8"/><path d="M12 24l-3 16h10l2-16"/><path d="M10 19h12"/>',
    grinder: '<circle cx="14" cy="22" r="9"/><circle cx="14" cy="22" r="3"/><path d="M23 19h19v7H23z"/>',
    screwdriver: '<path d="M8 40l4-4 14-14"/><path d="M26 22l8-8 6 6-8 8z"/><path d="M34 14l4-4"/>',
    hammer: '<path d="M10 40l20-20"/><path d="M22 10l10-4 10 10-4 4-6-2-4 4-6-6 4-4z"/>',
    saw: '<path d="M6 30l26-18 6 4-24 22z"/><path d="M32 12l8-6 4 6-6 4"/><path d="M10 33l2 3M14 30l2 3M18 27l2 3M22 24l2 3"/>',
    wrench: '<path d="M10 40l18-18"/><path d="M28 22a9 9 0 1 0 8-12l-6 6-4-1-1-4 6-6a9 9 0 0 0-11 11"/>',
    tape: '<circle cx="20" cy="24" r="12"/><circle cx="20" cy="24" r="4"/><path d="M32 30h10v6H26"/>',
    bag: '<path d="M12 12h24l4 28H8z"/><path d="M16 12l2-4h12l2 4"/><path d="M15 24h18M14 31h20"/>',
    brick: '<path d="M6 14h36v20H6z"/><path d="M6 24h36M18 14v10M30 24v10"/>',
    bulb: '<path d="M24 6a12 12 0 0 0-7 22v6h14v-6a12 12 0 0 0-7-22z"/><path d="M18 38h12M20 42h8"/>',
    cable: '<path d="M8 36c0-10 8-10 8-18s-6-8-6-8"/><path d="M16 36c8 0 6-12 14-12s10 6 10 12"/><path d="M38 8v8M44 8v8M36 16h10"/>',
    switch: '<rect x="12" y="6" width="24" height="36" rx="3"/><path d="M20 14h8v20h-8z"/><path d="M20 22h8"/>',
    plug: '<rect x="10" y="10" width="28" height="28" rx="6"/><circle cx="19" cy="22" r="2"/><circle cx="29" cy="22" r="2"/><path d="M20 30h8"/>',
    faucet: '<path d="M10 20h16a8 8 0 0 1 8 8v4"/><path d="M10 14v12"/><path d="M18 20v-8h-8"/><path d="M34 36v4"/><path d="M30 44l4-4 4 4"/>',
    pipe: '<path d="M6 18h20a8 8 0 0 1 8 8v16"/><path d="M6 28h16a2 2 0 0 1 2 2v12"/>',
    bucket: '<path d="M10 14h28l-3 28H13z"/><path d="M10 14c2-6 26-6 28 0"/><path d="M16 26h16"/>',
    roller: '<rect x="8" y="8" width="28" height="10" rx="3"/><path d="M36 13h4v10H24v6"/><path d="M22 29h4v13h-4z"/>',
    brush: '<path d="M18 6h12v14H18z"/><path d="M16 20h16l-2 10H18z"/><path d="M22 30v12h4V30"/>',
    hose: '<path d="M24 24m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0"/><circle cx="24" cy="24" r="5"/><path d="M36 24h8v6"/>',
    shovel: '<path d="M24 4v22"/><path d="M16 26h16l-2 12-6 6-6-6z"/><path d="M18 4h12"/>',
    screw: '<path d="M14 8h20l-4 6H18z"/><path d="M20 14v20l4 8 4-8V14"/><path d="M20 20l8-2M20 26l8-2M20 32l8-2"/>',
    mixer: '<path d="M10 32l8-20 18 6-6 18z"/><path d="M14 22l18 6"/><circle cx="12" cy="40" r="4"/><circle cx="36" cy="40" r="4"/><path d="M16 40h16"/>',
    scaffold: '<path d="M10 6v36M38 6v36M10 14h28M10 28h28M10 42h28"/><path d="M10 14l28 14M38 28L10 42"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "pico") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.wrench) + "</svg>";
  }

  window.LS = {
    FEES: FEES, feeKey: feeKey, feeRate: feeRate, localDay: localDay,
    KEY: KEY, SUPPLIERS: SUPPLIERS,
    CATS: CATS, ZONES: ZONES, SLOTS: SLOTS, BIG_SHIPPING: BIG_SHIPPING,
    load: load, save: save, reset: reset, byId: byId, get state() { return state || load(); },
    money: money, esc: esc, qtyFmt: qtyFmt, unitPrice: unitPrice, priceFromCost: priceFromCost, ean13: ean13, icon: icon, rentalPrice: rentalPrice, shippingFor: shippingFor, dayStr: dayStr,
    statusLabel: {
      nuevo: "Nuevo", preparando: "Preparando", listo: "Listo para retirar", en_camino: "En camino",
      entregado: "Entregado", alquilado: "Alquilado (afuera)", devuelto: "Devuelto", cancelado: "Cancelado"
    }
  };
})();
