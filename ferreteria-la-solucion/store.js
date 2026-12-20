/* Ferretería La Solución · tienda online (demo) */
(function () {
  "use strict";
  var S = LS.load();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = LS.money, esc = LS.esc;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var view = { mode: "venta", cat: "todas", q: "" };
  var CART_KEY = "ls_cart_v1";
  var cart = [];
  try { cart = JSON.parse(sessionStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  function saveCart() { try { sessionStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  /* ---------- Encabezado y cinta ---------- */
  var head = $("#head");
  var wa = $(".wa");
  function onScroll() { head.classList.toggle("scrolled", scrollY > 10); wa.classList.toggle("show", scrollY > 420); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var frases = ["Envíos en el día", "Alquiler de máquinas", "Pagá con Mercado Pago", "Asesoramiento gratis", "Retiro en el local"];
  var cinta = frases.concat(frases).map(function (f) { return "<span>" + f + "</span>"; }).join("");
  $("#cinta").innerHTML = cinta + cinta;

  /* ---------- Zonas ---------- */
  $("#zonas").innerHTML = LS.ZONES.map(function (z) {
    return '<div class="zona"><span>' + esc(z.name) + "</span><b>" + money(z.cost) + "</b></div>";
  }).join("") + '<div class="zona"><span>Flete de máquinas grandes (se suma)</span><b>' + money(LS.BIG_SHIPPING) + "</b></div>" +
    '<div class="zona"><span>Retiro en el local</span><b>Gratis</b></div>';

  /* ---------- Categorías ---------- */
  function renderCats() {
    var cats = [{ id: "todas", name: "Todo", icon: "wrench" }].concat(LS.CATS);
    $("#cats").innerHTML = cats.map(function (c) {
      return '<button class="cat" data-cat="' + c.id + '" aria-pressed="' + (view.cat === c.id) + '"><span class="ci">' + LS.icon(c.icon, "") + "</span>" + esc(c.name) + "</button>";
    }).join("");
  }
  $("#cats").addEventListener("click", function (e) {
    var b = e.target.closest(".cat"); if (!b) return;
    view.cat = b.dataset.cat; renderCats(); renderGrid();
  });

  /* ---------- Comprar / Alquilar ---------- */
  function setMode(m) {
    view.mode = m;
    $("#seg").classList.toggle("r", m === "alquiler");
    $$("#seg button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.mode === m); });
    $("#catTitle").textContent = m === "venta" ? "Todo para tu obra" : "Alquilá por día o semana";
    $("#catSub").textContent = m === "venta" ? "Elegí, sumá al carrito y pagá online. Lo retirás en el local o te lo llevamos." :
      "Herramientas eléctricas y máquinas grandes. Elegí los días y ves el precio y la disponibilidad al instante.";
    renderGrid();
  }
  $("#seg").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setMode(b.dataset.mode); });
  $$("[data-go=alquiler]").forEach(function (a) { a.addEventListener("click", function () { setMode("alquiler"); }); });
  $("#q").addEventListener("input", function (e) { view.q = e.target.value.trim().toLowerCase(); renderGrid(); });

  /* ---------- Disponibilidad de alquiler ---------- */
  function rentedUnits(pid, from, to) {
    var n = 0;
    S.orders.forEach(function (o) {
      if (o.status === "cancelado" || o.status === "devuelto") return;
      o.items.forEach(function (i) {
        if (i.pid === pid && i.type === "alquiler" && i.from < to && i.to > from) n += i.qty;
      });
    });
    return n;
  }
  function freeUnits(p, from, days) {
    var to = addDays(from, days);
    return Math.max(0, p.units - rentedUnits(p.id, from, to));
  }
  function addDays(iso, d) { var x = new Date(iso + "T12:00:00"); x.setDate(x.getDate() + d); return x.toISOString().slice(0, 10); }
  function fmtDate(iso) { return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" }); }

  /* ---------- Grilla ---------- */
  function inCart(pid) { return cart.filter(function (c) { return c.pid === pid && c.type === "venta"; }).reduce(function (s, c) { return s + c.qty; }, 0); }
  function renderGrid() {
    var list = S.products.filter(function (p) {
      var t = p.type || "venta";
      if (t !== view.mode) return false;
      if (view.cat !== "todas" && p.cat !== view.cat) return false;
      if (view.q && p.name.toLowerCase().indexOf(view.q) < 0) return false;
      return true;
    });
    if (!list.length) { $("#grid").innerHTML = '<div class="vacio">No encontramos productos con ese filtro. Probá con otra palabra o escribinos por WhatsApp.</div>'; return; }
    $("#grid").innerHTML = list.map(function (p, i) {
      var alq = p.type === "alquiler";
      var tag = p.tag ? '<span class="badge tag ' + (p.tag === "Oferta" ? "b-rojo" : alq ? "b-az" : "b-am") + '">' + esc(p.tag) + "</span>" : "";
      var stock;
      if (alq) { var f = freeUnits(p, LS.dayStr(0), 1); stock = f > 0 ? '<span class="badge stock b-verde">' + f + " disponible" + (f > 1 ? "s" : "") + " hoy</span>" : '<span class="badge stock b-gris">Reservado hoy</span>'; }
      else stock = p.stock <= 0 ? '<span class="badge stock b-gris">Sin stock</span>' : p.stock <= 8 ? '<span class="badge stock b-rojo">Quedan ' + p.stock + "</span>" : "";
      var precio = alq ? '<div class="precio">' + money(p.day) + " <small>por día</small></div><div style=\"font-size:13px;color:var(--texto-suave)\">" + money(p.week) + " por semana · depósito " + money(p.deposit) + "</div>"
        : '<div class="precio">' + money(p.price) + (p.unit ? " <small>por " + esc(p.unit) + "</small>" : "") + (p.was ? "<s>" + money(p.was) + "</s>" : "") + "</div>" + (p.qtyPrice ? '<div style="font-size:13px;color:var(--texto-suave)">Desde ' + p.qtyPrice.min + " u: " + money(p.qtyPrice.price) + " c/u</div>" : "");
      var btn = alq ? '<button class="btn btn-az" data-rent="' + p.id + '">Elegir días</button>'
        : '<button class="btn btn-am" data-add="' + p.id + '"' + (p.stock <= 0 ? " disabled" : "") + ">Agregar</button>";
      return '<article class="card" style="animation-delay:' + Math.min(i, 12) * 40 + 'ms"><div class="pic' + (alq ? " alq" : "") + '">' + tag + stock + LS.icon(p.icon) +
        '</div><div class="body"><h3>' + esc(p.name) + "</h3>" + precio + '<div class="acc">' + btn + "</div></div></article>";
    }).join("");
  }
  $("#grid").addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), r = e.target.closest("[data-rent]");
    if (a) {
      var p = LS.byId(a.dataset.add);
      if (inCart(p.id) >= p.stock) { toast("No hay más stock de este producto"); return; }
      addToCart({ pid: p.id, qty: 1, type: "venta" }, a.closest(".card").querySelector(".pico"));
    }
    if (r) openRent(r.dataset.rent);
  });

  /* ---------- Carrito ---------- */
  function addToCart(item, fromEl) {
    var ex = item.type === "venta" && cart.filter(function (c) { return c.pid === item.pid && c.type === "venta"; })[0];
    if (ex) ex.qty += item.qty; else { item.key = "k" + Date.now() + Math.random().toString(16).slice(2, 6); cart.push(item); }
    saveCart(); updateCount();
    flyTo(fromEl);
    toast(item.type === "alquiler" ? "Alquiler agregado al carrito" : "Agregado al carrito");
  }
  function flyTo(el) {
    var btn = $("#cartBtn");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    if (!el || reduce || !el.animate) return;
    var a = el.getBoundingClientRect(), b = btn.getBoundingClientRect();
    var c = el.cloneNode(true);
    c.style.cssText = "position:fixed;z-index:95;pointer-events:none;color:#0B2A5B;left:" + a.left + "px;top:" + a.top + "px;width:" + a.width + "px;height:" + a.height + "px";
    document.body.appendChild(c);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    c.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: "translate(" + dx * 0.5 + "px," + (dy * 0.5 - 80) + "px) scale(.6)", opacity: 1, offset: .55 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(.15)", opacity: .2 }], { duration: 700, easing: "cubic-bezier(.4,0,.2,1)" }).onfinish = function () { c.remove(); };
  }
  function lineTotal(c) {
    var p = LS.byId(c.pid);
    return c.type === "alquiler" ? LS.rentalPrice(p, c.days) * c.qty : LS.unitPrice(p, c.qty) * c.qty;
  }
  function totals(fulfil, zone) {
    var sub = 0, dep = 0;
    cart.forEach(function (c) { sub += lineTotal(c); if (c.type === "alquiler") dep += LS.byId(c.pid).deposit * c.qty; });
    var ship = fulfil === "delivery" ? LS.shippingFor(cart, zone) : 0;
    return { sub: sub, dep: dep, ship: ship, total: sub + dep + ship };
  }
  function updateCount() { $("#cartN").textContent = cart.reduce(function (s, c) { return s + c.qty; }, 0); }
  function renderCart() {
    if (!cart.length) {
      $("#cartList").innerHTML = '<div class="vacio"><img src="img/icono.svg" alt="" style="width:120px;opacity:.9"><p>Tu carrito está vacío.<br>¡Dale, que el carpincho te espera!</p></div>';
      $("#cartFoot").innerHTML = '<button class="btn btn-az btn-block" data-close>Seguir mirando</button>'; return;
    }
    $("#cartList").innerHTML = cart.map(function (c) {
      var p = LS.byId(c.pid), alq = c.type === "alquiler";
      var meta = alq ? fmtDate(c.from) + " al " + fmtDate(addDays(c.from, c.days)) + " · " + c.days + " día" + (c.days > 1 ? "s" : "") + "<br>Depósito " + money(p.deposit) + " (se devuelve)" : money(LS.unitPrice(p, c.qty)) + (p.um === "m" ? " el metro" : p.um === "kg" ? " el kg" : " c/u") + (p.qtyPrice && c.qty < p.qtyPrice.min ? " · desde " + p.qtyPrice.min + ": " + money(p.qtyPrice.price) : "");
      var q = alq ? "" : '<div class="qty"><button data-dec="' + c.key + '" aria-label="Quitar uno">−</button><span>' + c.qty + '</span><button data-inc="' + c.key + '" aria-label="Sumar uno">+</button></div>';
      return '<div class="li"><div class="mini' + (alq ? " alq" : "") + '">' + LS.icon(p.icon, "") + '</div><div><h4>' + esc(p.name) + (alq ? ' <span class="badge b-az">Alquiler</span>' : "") +
        '</h4><div class="meta">' + meta + "</div>" + q + '</div><div style="text-align:right"><b>' + money(lineTotal(c)) + '</b><br><button class="del" data-del="' + c.key + '">Quitar</button></div></div>';
    }).join("");
    var t = totals();
    $("#cartFoot").innerHTML = '<div class="tot"><span>Subtotal</span><span>' + money(t.sub) + "</span></div>" +
      (t.dep ? '<div class="tot"><span>Depósito en garantía</span><span>' + money(t.dep) + "</span></div>" : "") +
      '<div class="tot" style="color:var(--texto-suave);font-size:13px"><span>Envío</span><span>se calcula en el próximo paso</span></div>' +
      '<button class="btn btn-am btn-block" id="goCheckout" style="margin-top:10px;font-size:17px">Finalizar compra</button>';
  }
  $("#cajon").addEventListener("click", function (e) {
    var t = e.target, k;
    if ((k = t.dataset.inc)) { var c = find(k), p = LS.byId(c.pid); if (inCart(p.id) >= p.stock) { toast("No hay más stock"); return; } c.qty++; }
    else if ((k = t.dataset.dec)) { var d = find(k); d.qty--; if (d.qty <= 0) cart = cart.filter(function (x) { return x.key !== k; }); }
    else if ((k = t.dataset.del)) { cart = cart.filter(function (x) { return x.key !== k; }); }
    else if (t.id === "goCheckout") { closeCart(); openCheckout(); return; }
    else return;
    saveCart(); updateCount(); renderCart();
  });
  function find(k) { return cart.filter(function (x) { return x.key === k; })[0]; }
  var lastFocus;
  function openCart() { lastFocus = document.activeElement; renderCart(); $("#cajon").classList.add("on"); $("#cajon").setAttribute("aria-hidden", "false"); $("#velo").classList.add("on"); setTimeout(function () { $("#cajon .x").focus(); }, 50); }
  function closeCart() { $("#cajon").classList.remove("on"); $("#cajon").setAttribute("aria-hidden", "true"); if (!$("#modal").classList.contains("on")) $("#velo").classList.remove("on"); if (lastFocus) lastFocus.focus(); }
  $("#cartBtn").addEventListener("click", openCart);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) { closeCart(); closeModal(); } });
  $("#velo").addEventListener("click", function () { closeCart(); closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeModal(); } });

  /* ---------- Modal ---------- */
  function openModal(html) { $("#mCaja").innerHTML = html; $("#modal").classList.add("on"); $("#velo").classList.add("on"); var f = $("#mCaja button, #mCaja input"); if (f) setTimeout(function () { f.focus(); }, 60); }
  function closeModal() { $("#modal").classList.remove("on"); $("#modal").classList.remove("pago"); if (!$("#cajon").classList.contains("on")) $("#velo").classList.remove("on"); }

  /* ---------- Alquiler: elegir días ---------- */
  function openRent(pid) {
    var p = LS.byId(pid), st = { from: LS.dayStr(0), days: 1 };
    function draw() {
      var free = freeUnits(p, st.from, st.days), price = LS.rentalPrice(p, st.days), weeks = st.days >= 7;
      openModal('<div class="mh"><h3 class="display" id="mTitle">Alquilar</h3><button class="x" data-close aria-label="Cerrar">×</button></div><div class="mb">' +
        '<div style="display:flex;gap:14px;align-items:center;margin-bottom:14px"><div class="li" style="margin:0;box-shadow:none;background:none;padding:0;grid-template-columns:72px 1fr"><div class="mini alq" style="width:72px;height:72px">' + LS.icon(p.icon, "") + "</div><div><h4 style=\"font-size:17px\">" + esc(p.name) + "</h4><div class=\"meta\">" + money(p.day) + " por día · " + money(p.week) + " por semana</div></div></div></div>" +
        '<label class="campo"><span>Desde</span><input class="in" type="date" id="rFrom" min="' + LS.dayStr(0) + '" value="' + st.from + '"></label>' +
        '<div class="campo"><span>Cantidad de días</span><div class="dias"><button id="rMenos" aria-label="Un día menos">−</button><b id="rDias">' + st.days + '</b><button id="rMas" aria-label="Un día más">+</button><span style="color:var(--texto-suave)">hasta el ' + fmtDate(addDays(st.from, st.days)) + "</span></div></div>" +
        '<div class="cuenta"><div class="tot"><span>Alquiler ' + st.days + " día" + (st.days > 1 ? "s" : "") + (weeks ? " (precio semanal aplicado)" : "") + "</span><b>" + money(price) + '</b></div><div class="tot"><span>Depósito en garantía (se devuelve)</span><span>' + money(p.deposit) + "</span></div>" +
        '<div class="tot" style="margin-top:8px">' + (free > 0 ? '<span class="badge b-verde">' + free + " de " + p.units + " disponible" + (free > 1 ? "s" : "") + " para esas fechas</span>" : '<span class="badge b-rojo">Sin disponibilidad esas fechas: probá otro día</span>') + "</div></div>" +
        (p.big ? '<div class="nota">Máquina grande: se entrega con flete (' + money(LS.BIG_SHIPPING) + " además del envío) y se pide DNI al recibirla.</div>" : "") +
        '<button class="btn btn-az btn-block" id="rAdd"' + (free > 0 ? "" : " disabled") + ' style="font-size:17px">Agregar al carrito · ' + money(price + p.deposit) + "</button></div>");
      $("#rFrom").addEventListener("change", function (e) { if (e.target.value) { st.from = e.target.value; draw(); } });
      $("#rMenos").addEventListener("click", function () { if (st.days > 1) { st.days--; draw(); $("#rMenos").focus(); } });
      $("#rMas").addEventListener("click", function () { if (st.days < 60) { st.days++; draw(); $("#rMas").focus(); } });
      $("#rAdd").addEventListener("click", function () { closeModal(); addToCart({ pid: p.id, qty: 1, type: "alquiler", from: st.from, days: st.days }); });
    }
    draw();
  }

  /* ---------- Checkout ---------- */
  var co;
  function openCheckout() {
    co = co || { step: 1, fulfil: "delivery", zone: "z1", address: "", date: LS.dayStr(0), slot: LS.SLOTS[1], name: "", phone: "", email: "" };
    co.step = 1; drawCheckout();
  }
  function stepper(n) { return '<div class="stepper" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? "on" : "") + '"></i>'; }).join("") + "</div>"; }
  function drawCheckout() {
    var t = totals(co.fulfil, co.zone), h = "";
    var titles = ["Entrega", "Tus datos", "Revisá y pagá"];
    h += '<div class="mh"><h3 class="display" id="mTitle">' + titles[co.step - 1] + '</h3><button class="x" data-close aria-label="Cerrar">×</button></div>' + stepper(co.step) + '<div class="mb">';
    if (co.step === 1) {
      h += '<div class="opciones"><button class="op" data-ful="delivery" aria-pressed="' + (co.fulfil === "delivery") + '"><b>Delivery</b><small>Te lo llevamos</small></button><button class="op" data-ful="retiro" aria-pressed="' + (co.fulfil === "retiro") + '"><b>Retiro en el local</b><small>Gratis</small></button></div>';
      if (co.fulfil === "delivery") {
        h += '<label class="campo"><span>Dirección</span><input class="in" id="cAddr" autocomplete="street-address" value="' + esc(co.address) + '" placeholder="Calle, número, piso"></label>';
        h += '<label class="campo"><span>Zona</span><select class="in" id="cZone">' + LS.ZONES.map(function (z) { return '<option value="' + z.id + '"' + (z.id === co.zone ? " selected" : "") + ">" + esc(z.name) + " · " + money(z.cost) + "</option>"; }).join("") + "</select></label>";
      }
      h += '<div class="fila"><label class="campo"><span>' + (co.fulfil === "delivery" ? "Día de entrega" : "Día de retiro") + '</span><input class="in" type="date" id="cDate" min="' + LS.dayStr(0) + '" value="' + co.date + '"></label>' +
        '<label class="campo"><span>Horario</span><select class="in" id="cSlot">' + LS.SLOTS.map(function (s) { return "<option" + (s === co.slot ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></label></div>";
      h += '<div class="cuenta">' + sumRows(t) + "</div>";
      h += '<button class="btn btn-az btn-block" id="cNext">Continuar</button>';
    } else if (co.step === 2) {
      h += '<label class="campo"><span>Nombre y apellido</span><input class="in" id="cName" autocomplete="name" value="' + esc(co.name) + '"></label>' +
        '<label class="campo"><span>Teléfono (WhatsApp)</span><input class="in" id="cPhone" type="tel" autocomplete="tel" value="' + esc(co.phone) + '" placeholder="11 5555-5555"></label>' +
        '<label class="campo"><span>Email</span><input class="in" id="cEmail" type="email" autocomplete="email" value="' + esc(co.email) + '"></label>' +
        '<div class="nota">Te avisamos por WhatsApp cuando tu pedido sale. No compartimos tus datos.</div>' +
        '<div class="fila"><button class="btn btn-ghost" id="cBack">Volver</button><button class="btn btn-az" id="cNext">Continuar</button></div>';
    } else {
      h += '<div class="cuenta">' + cart.map(function (c) { var p = LS.byId(c.pid); return '<div class="tot"><span>' + (c.qty > 1 ? c.qty + " × " : "") + esc(p.name) + (c.type === "alquiler" ? " (" + c.days + " d)" : "") + "</span><span>" + money(lineTotal(c)) + "</span></div>"; }).join("") + "<hr style=\"border:0;border-top:1px solid var(--borde)\">" + sumRows(t, true) + "</div>";
      h += '<div class="nota"><b>' + (co.fulfil === "delivery" ? "Delivery a " + esc(co.address) : "Retiro en el local") + "</b><br>" + fmtDate(co.date) + ", " + esc(co.slot) + " · " + esc(co.name) + ", " + esc(co.phone) + "</div>";
      var cashTxt = co.fulfil === "delivery" ? "Efectivo al recibir" : "Efectivo al retirar";
      h += '<div class="campo"><span>¿Cómo pagás?</span><div class="opciones"><button class="op" data-pg="mp" aria-pressed="' + (co.payWith !== "cash") + '"><b>Mercado Pago</b><small>Tarjeta, débito o dinero en cuenta</small></button><button class="op" data-pg="cash" aria-pressed="' + (co.payWith === "cash") + '"><b>' + cashTxt + '</b><small>Pagás cuando ' + (co.fulfil === "delivery" ? "te lo llevamos" : "lo retirás") + '</small></button></div></div>';
      if (co.payWith === "cash") h += '<div class="nota">Tené el monto justo si podés. ' + (t.dep ? "El depósito del alquiler también se paga en efectivo y se devuelve al traer la máquina. " : "") + 'Te confirmamos el pedido por WhatsApp.</div><button class="btn btn-am btn-block btn-glow" id="cCash" style="font-size:18px;padding:16px">Confirmar pedido · ' + money(t.total) + " en efectivo</button>";
      else h += '<button class="btn btn-am btn-block btn-glow" id="cPay" style="font-size:18px;padding:16px">Pagar ' + money(t.total) + " con Mercado Pago</button>";
      h += '<button class="btn btn-ghost btn-block" id="cBack" style="margin-top:8px">Volver</button>';
    }
    h += "</div>";
    openModal(h);
    bindCheckout();
  }
  function sumRows(t, final) {
    return '<div class="tot"><span>Productos y alquileres</span><span>' + money(t.sub) + "</span></div>" +
      (t.dep ? '<div class="tot"><span>Depósito (se devuelve)</span><span>' + money(t.dep) + "</span></div>" : "") +
      '<div class="tot"><span>Envío</span><span>' + (t.ship ? money(t.ship) : "Gratis") + '</span></div><div class="tot big"><span>Total' + (final ? " a pagar" : "") + "</span><b>" + money(t.total) + "</b></div>";
  }
  function bindCheckout() {
    $$("[data-ful]").forEach(function (b) { b.addEventListener("click", function () { keep(); co.fulfil = b.dataset.ful; drawCheckout(); }); });
    var z = $("#cZone"); if (z) z.addEventListener("change", function () { keep(); co.zone = z.value; drawCheckout(); });
    var n = $("#cNext"); if (n) n.addEventListener("click", function () {
      keep();
      if (co.step === 1 && co.fulfil === "delivery" && co.address.length < 5) { invalid("#cAddr", "Escribí la dirección de entrega"); return; }
      if (co.step === 2) {
        if (co.name.length < 3) { invalid("#cName", "Escribí tu nombre"); return; }
        if (co.phone.replace(/\D/g, "").length < 8) { invalid("#cPhone", "Escribí un teléfono válido"); return; }
        if (!/^\S+@\S+\.\S+$/.test(co.email)) { invalid("#cEmail", "Escribí un email válido"); return; }
      }
      co.step++; drawCheckout();
    });
    var b = $("#cBack"); if (b) b.addEventListener("click", function () { keep(); co.step--; drawCheckout(); });
    var p = $("#cPay"); if (p) p.addEventListener("click", openPay);
    $$("[data-pg]").forEach(function (b) { b.addEventListener("click", function () { co.payWith = b.dataset.pg; drawCheckout(); }); });
    var cc = $("#cCash"); if (cc) cc.addEventListener("click", function () { finish("cash", totals(co.fulfil, co.zone)); });
  }
  function keep() {
    var v = function (id) { var el = $(id); return el ? el.value.trim() : null; };
    var a = v("#cAddr"); if (a !== null) co.address = a;
    var d = v("#cDate"); if (d) co.date = d;
    var s = v("#cSlot"); if (s) co.slot = s;
    var nm = v("#cName"); if (nm !== null) co.name = nm;
    var ph = v("#cPhone"); if (ph !== null) co.phone = ph;
    var em = v("#cEmail"); if (em !== null) co.email = em;
  }
  function invalid(sel, msg) {
    var el = $(sel); toast(msg); el.focus(); el.style.borderColor = "var(--rojo)";
    if (!reduce && el.animate) el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 });
  }

  /* ---------- Pago (simulado en la demo) ---------- */
  function openPay() {
    var t = totals(co.fulfil, co.zone), method = "Dinero en cuenta";
    $("#modal").classList.add("pago");
    function draw() {
      openModal('<div class="pago-h"><small>Simulación de pago · demo</small><div>' + money(t.total) + '</div><span style="font-size:14px;opacity:.85">Ferretería La Solución</span></div><div class="mb" style="padding-top:16px">' +
        '<div class="nota" style="margin-top:0">En la versión real, este botón abre el checkout seguro de Mercado Pago y el pedido se confirma solo cuando Mercado Pago avisa que el pago se aprobó.</div>' +
        ["Dinero en cuenta", "Tarjeta de crédito (hasta 6 cuotas)", "Tarjeta de débito", "Efectivo en Rapipago o Pago Fácil"].map(function (m) { return '<button class="mp-op" data-m="' + m + '" aria-pressed="' + (m === method) + '"><i></i>' + m + "</button>"; }).join("") +
        '<button class="btn btn-az btn-block" id="mpOk" style="font-size:17px;margin-top:6px">Aprobar pago de prueba</button><button class="btn btn-ghost btn-block" id="mpNo" style="margin-top:8px">Cancelar</button></div>');
      $$(".mp-op").forEach(function (b) { b.addEventListener("click", function () { method = b.dataset.m; draw(); }); });
      $("#mpNo").addEventListener("click", function () { $("#modal").classList.remove("pago"); co.step = 3; drawCheckout(); });
      $("#mpOk").addEventListener("click", function () {
        $("#mCaja .mb").innerHTML = '<div class="spin" role="progressbar" aria-label="Procesando pago"></div><p style="text-align:center">Procesando el pago…</p>';
        setTimeout(function () { finish(method, t); }, reduce ? 200 : 1300);
      });
    }
    draw();
  }
  function finish(method, t) {
    S = LS.load();
    var n = S.nextN++;
    var order = {
      id: "o" + n, n: n, created: new Date().toISOString(),
      customer: { name: co.name, phone: co.phone, email: co.email },
      items: cart.map(function (c) {
        var p = LS.byId(c.pid);
        return c.type === "alquiler" ? { pid: p.id, name: p.name, qty: 1, price: LS.rentalPrice(p, c.days), type: "alquiler", from: c.from, to: addDays(c.from, c.days), days: c.days, deposit: p.deposit }
          : { pid: p.id, name: p.name, qty: c.qty, price: LS.unitPrice(p, c.qty), cost: p.cost, type: "venta" };
      }),
      fulfil: co.fulfil, zone: co.fulfil === "delivery" ? co.zone : null, address: co.fulfil === "delivery" ? co.address : "",
      date: co.date, slot: co.slot, subtotal: t.sub, shipping: t.ship, deposit: t.dep, total: t.total,
      pay: method === "cash" ? { method: co.fulfil === "delivery" ? "Efectivo al recibir" : "Efectivo al retirar", status: "a cobrar", ref: "" } : { method: "Mercado Pago · " + method, status: "aprobado", ref: "MP-DEMO-" + (88231000 + n) }, status: "nuevo", notes: ""
    };
    order.items.forEach(function (i) { if (i.type === "venta") { var p = S.products.filter(function (x) { return x.id === i.pid; })[0]; if (p) p.stock = Math.max(0, p.stock - i.qty); } });
    S.orders.unshift(order); LS.save();
    cart = []; saveCart(); updateCount(); renderGrid();
    $("#modal").classList.remove("pago");
    openModal('<div class="mb" style="padding-top:24px"><div class="ok"><svg class="check" viewBox="0 0 88 88" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle class="c1" cx="44" cy="44" r="38" stroke="#147a3d" stroke-width="6"/><path class="c2" d="M27 45l12 12 22-24" stroke="#147a3d" stroke-width="7"/></svg>' +
      '<h3 class="display" style="font-size:40px;margin:10px 0 4px" id="mTitle">' + (method === "cash" ? "¡Pedido confirmado!" : "¡Pago aprobado!") + '</h3><p style="margin:0 0 4px">Pedido <b>#' + n + "</b> · " + money(t.total) + (method === "cash" ? " en efectivo" : "") + "</p><p style=\"color:var(--texto-suave);margin:0 0 16px\">" +
      (co.fulfil === "delivery" ? "Te lo llevamos el " : "Podés retirarlo el ") + fmtDate(co.date) + ", " + esc(co.slot) + ". Te escribimos por WhatsApp al " + esc(co.phone) + ".</p>" +
      '<button class="btn btn-az btn-block" data-close>Listo</button><a class="btn btn-ghost btn-block" style="margin-top:8px" href="admin.html#pedidos">Ver cómo le llega al dueño</a></div></div>');
    confetti();
  }

  /* ---------- Confeti ---------- */
  function confetti() {
    if (reduce) return;
    var cv = $("#confeti"), ctx = cv.getContext("2d"), W = cv.width = innerWidth, H = cv.height = innerHeight;
    var cols = ["#FFD200", "#0B2A5B", "#D7141A", "#D98A35", "#fff"], ps = [];
    for (var i = 0; i < 140; i++) ps.push({ x: W / 2 + (Math.random() - .5) * 120, y: H * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 6 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % 5] });
    var t0 = performance.now();
    (function tick(t) {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); });
      if (t - t0 < 2600) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    })(t0);
  }

  /* ---------- Toast ---------- */
  var tt;
  function toast(m) { var el = $("#toast"); el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, 2200); }

  /* ---------- Revelado ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else $$(".rv").forEach(function (el) { el.classList.add("in"); });

  renderCats(); renderGrid(); updateCount();
})();
