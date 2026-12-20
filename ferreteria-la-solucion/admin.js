/* Ferretería La Solución · panel del dueño (demo) */
(function () {
  "use strict";
  var S = LS.load();
  Object.defineProperty(window, "__S", { get: function () { return S; } });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = LS.money, esc = LS.esc, icon = LS.icon, L = LS.statusLabel;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var today = LS.dayStr(0);

  function fmtDate(iso, long) { return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" }); }
  function fmtTime(iso) { var d = new Date(iso), diff = (Date.now() - d) / 60000; if (diff < 60) return "hace " + Math.max(1, Math.round(diff)) + " min"; if (diff < 1440) return "hace " + Math.round(diff / 60) + " h"; return d.toLocaleDateString("es-AR", { day: "numeric", month: "short" }); }
  function hasRental(o) { return o.items.some(function (i) { return i.type === "alquiler"; }); }
  function flow(o) {
    var f = o.fulfil === "delivery" ? ["nuevo", "preparando", "en_camino", "entregado"] : ["nuevo", "preparando", "listo", "entregado"];
    if (hasRental(o)) f = f.slice(0, 3).concat(["alquilado", "devuelto"]);
    return f;
  }
  function nextStatus(o) { var f = flow(o), i = f.indexOf(o.status); return i >= 0 && i < f.length - 1 ? f[i + 1] : null; }
  var nextLabel = { preparando: "Empezar a preparar", en_camino: "Salió el delivery", listo: "Avisar que está listo", entregado: "Marcar entregado", alquilado: "Entregado (alquiler en curso)", devuelto: "Registrar devolución" };
  function badge(st) {
    var c = { nuevo: "b-rojo", preparando: "b-am", listo: "b-am", en_camino: "b-az", entregado: "b-verde", alquilado: "b-az", devuelto: "b-verde", cancelado: "b-gris" }[st] || "b-gris";
    return '<span class="badge ' + c + '">' + (st === "nuevo" ? '<span class="nuevo-dot" style="background:#fff"></span>' : "") + L[st] + "</span>";
  }
  function done(o) { return ["entregado", "devuelto", "cancelado"].indexOf(o.status) >= 0 && !(o.status === "entregado" && hasRental(o)); }

  /* ---------- Navegación ---------- */
  var current = "inicio";
  function go(tab) {
    current = tab; closeHoja();
    $$(".tab").forEach(function (t) { if (t.dataset.tab === tab) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current"); });
    $$(".panel").forEach(function (p) { p.classList.toggle("on", p.id === "p-" + tab); });
    render[tab]();
    if (location.hash !== "#" + tab) history.replaceState(null, "", "#" + tab);
    scrollTo(0, 0);
  }
  $$(".tab").forEach(function (t) { t.addEventListener("click", function () { go(t.dataset.tab); }); });
  function twice(el, msg, fn) {
    if (el.dataset.arm) { fn(); return; }
    var old = el.textContent; el.dataset.arm = "1"; el.textContent = msg;
    setTimeout(function () { delete el.dataset.arm; el.textContent = old; }, 3500);
  }
  $("#resetDemo").addEventListener("click", function (e) { e.preventDefault(); twice(this, "Tocá de nuevo para reiniciar", function () { LS.reset(); }); });
  function badgeCount() { var n = S.orders.filter(function (o) { return o.status === "nuevo"; }).length; var c = $("#cntNuevos"); c.hidden = !n; c.textContent = n; }

  /* ---------- Inicio ---------- */
  var render = {};
  render.inicio = function () {
    var ventasHoy = S.sales.filter(function (s) { return LS.localDay(s.created) === today; }).reduce(function (a, s) { return a + s.total; }, 0) +
      S.orders.filter(function (o) { return LS.localDay(o.created) === today; }).reduce(function (a, o) { return a + o.subtotal + o.shipping; }, 0);
    var nuevos = S.orders.filter(function (o) { return o.status === "nuevo"; });
    var hoyEnt = S.orders.filter(function (o) { return o.date === today && !done(o) && ["nuevo", "preparando", "listo", "en_camino"].indexOf(o.status) >= 0; });
    var afuera = S.orders.filter(function (o) { return o.status === "alquilado"; });
    var vuelven = [];
    S.orders.forEach(function (o) { if (o.status === "alquilado") o.items.forEach(function (i) { if (i.type === "alquiler" && i.to <= today) vuelven.push({ o: o, i: i }); }); });
    var bajo = S.products.filter(function (p) { return p.type !== "alquiler" && p.stock <= (p.min || 0); });
    var h = '<div class="top"><div><h1 class="display">¡Buen día!</h1><p>' + cap(fmtDate(today, true)) + '</p></div><button class="btn btn-am" data-go="vender">+ Registrar venta</button></div>';
    h += '<div class="kpis"><div class="kpi am"><small>Vendido hoy</small><b data-count="' + ventasHoy + '">' + money(ventasHoy) + '</b></div><div class="kpi"><small>Pedidos nuevos</small><b>' + nuevos.length +
      '</b></div><div class="kpi"><small>Entregas y retiros hoy</small><b>' + hoyEnt.length + '</b></div><div class="kpi"><small>Alquileres afuera</small><b>' + afuera.length + "</b></div></div>";
    h += '<div class="box"><h2 class="display">Para hacer hoy</h2>';
    var tareas = nuevos.map(function (o) { return row(o, "rj", "Pedido nuevo #" + o.n + " · " + o.customer.name, "Pagado " + money(o.total) + " · " + fmtTime(o.created)); })
      .concat(hoyEnt.filter(function (o) { return o.status !== "nuevo"; }).map(function (o) { return row(o, "", (o.fulfil === "delivery" ? "Entregar #" : "Retira #") + o.n + " · " + o.customer.name, esc(o.slot) + (o.fulfil === "delivery" ? " · " + esc(o.address) : " · en el local")); }))
      .concat(vuelven.map(function (x) { return row(x.o, "az", "Vuelve: " + x.i.name, x.o.customer.name + " · " + (x.i.to < today ? "atrasado desde el " + fmtDate(x.i.to) : "hoy")); }));
    h += tareas.length ? tareas.join("") : '<p style="color:var(--texto-suave)">Nada pendiente. ¡A tomar unos mates!</p>';
    h += "</div>";
    if (bajo.length) h += '<div class="box"><h2 class="display">Poco stock</h2>' + bajo.map(function (p) { return '<div class="row"><div class="ic">' + icon(p.icon, "") + '</div><div class="tx"><b>' + esc(p.name) + "</b><small>Quedan " + LS.qtyFmt(p.stock, p.um) + " · mínimo " + LS.qtyFmt(p.min, p.um) + '</small></div><button class="btn btn-ghost btn-sm" data-go="inventario">Pedir</button></div>'; }).join("") + "</div>";
    $("#p-inicio").innerHTML = h;
  };
  function row(o, cls, title, sub) {
    return '<div class="row"><div class="ic ' + cls + '">' + icon(o.items[0] && LS.byId(o.items[0].pid) ? LS.byId(o.items[0].pid).icon : "bag", "") + '</div><div class="tx"><b>' + esc(title) + "</b><small>" + sub + '</small></div><button class="btn btn-az btn-sm" data-order="' + o.id + '">Ver</button></div>';
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- Pedidos ---------- */
  var filtro = "activos";
  render.pedidos = function () {
    var f = { activos: function (o) { return !done(o); }, nuevo: function (o) { return o.status === "nuevo"; }, alquileres: function (o) { return hasRental(o) && o.status !== "devuelto"; }, cerrados: done, todos: function () { return true; } };
    var list = S.orders.filter(f[filtro]);
    var h = '<div class="top"><div><h1 class="display">Pedidos</h1><p>Los pedidos de la web llegan pagados con Mercado Pago o para cobrar en efectivo. Tocá uno para avanzar el estado.</p></div></div>';
    h += '<div class="chips">' + [["activos", "En curso"], ["nuevo", "Nuevos"], ["alquileres", "Alquileres"], ["cerrados", "Terminados"], ["todos", "Todos"]].map(function (c) { return '<button class="chip" data-f="' + c[0] + '" aria-pressed="' + (filtro === c[0]) + '">' + c[1] + "</button>"; }).join("") + "</div>";
    h += list.length ? list.map(function (o) {
      var qty = o.items.reduce(function (s, i) { return s + i.qty; }, 0);
      return '<button class="ord" data-order="' + o.id + '"><span class="n">#' + o.n + '</span><span class="who"><b>' + esc(o.customer.name) + "</b><small>" + qty + " artículo" + (qty > 1 ? "s" : "") + (hasRental(o) ? " · incluye alquiler" : "") + " · " + (o.fulfil === "delivery" ? "Delivery" : "Retira") + " " + fmtDate(o.date) + ", " + esc(o.slot) + (o.pay.status === "a cobrar" ? ' · <b style="color:var(--rojo)">a cobrar en efectivo</b>' : "") + '</small></span><span class="r"><b>' + money(o.total) + "</b>" + badge(o.status) + "</span></button>";
    }).join("") : '<div class="box" style="text-align:center;color:var(--texto-suave)">No hay pedidos en esta lista.</div>';
    $("#p-pedidos").innerHTML = h;
  };
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-f]"); if (c) { filtro = c.dataset.f; render.pedidos(); return; }
    var o = e.target.closest("[data-order]"); if (o) { openOrder(o.dataset.order); return; }
    var g = e.target.closest("[data-go]"); if (g) { go(g.dataset.go); return; }
  });

  /* ---------- Detalle del pedido ---------- */
  function openOrder(id) {
    var o = S.orders.filter(function (x) { return x.id === id; })[0]; if (!o) return;
    var f = flow(o), idx = f.indexOf(o.status), nx = nextStatus(o);
    var h = '<div class="hoja-h"><h3 class="display">Pedido #' + o.n + '</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b">';
    h += '<div class="flujo">' + f.map(function (s, i) { return '<div class="' + (i < idx || o.status === "devuelto" || (i === idx && i === f.length - 1) ? "on" : i === idx ? "cur" : "") + '"><i></i>' + L[s] + "</div>"; }).join("") + "</div>";
    if (nx) h += '<button class="btn btn-am btn-block" id="avanzar" style="font-size:17px">' + nextLabel[nx] + "</button>";
    else h += '<div class="badge b-verde" style="font-size:14px;padding:8px 14px">Pedido terminado</div>';
    h += '<div class="box" style="margin-top:14px"><h2 class="display" style="font-size:20px">Cliente</h2><b>' + esc(o.customer.name) + "</b><br>" + esc(o.customer.phone) + " · " + esc(o.customer.email) +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn btn-sm" style="background:#1f9d55;color:#fff" target="_blank" rel="noopener" href="https://wa.me/549' + esc(o.customer.phone.replace(/\D/g, "")) + "?text=" + encodeURIComponent("Hola " + o.customer.name.split(" ")[0] + ", te escribimos de Ferretería La Solución por tu pedido #" + o.n + ".") + '">WhatsApp</a><a class="btn btn-ghost btn-sm" href="tel:' + esc(o.customer.phone) + '">Llamar</a></div></div>';
    h += '<div class="box"><h2 class="display" style="font-size:20px">' + (o.fulfil === "delivery" ? "Delivery" : "Retiro en el local") + "</h2>" + cap(fmtDate(o.date, true)) + ", " + esc(o.slot) + (o.address ? "<br>" + esc(o.address) : "") +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn btn-az btn-sm" target="_blank" rel="noopener" href="' + gcalLink(o) + '">Agregar a Google Calendar</a></div></div>';
    h += '<div class="box"><h2 class="display" style="font-size:20px">Artículos</h2>' + o.items.map(function (i) {
      var p = LS.byId(i.pid);
      return '<div class="row"><div class="ic ' + (i.type === "alquiler" ? "az" : "") + '">' + icon(p ? p.icon : "bag", "") + '</div><div class="tx"><b>' + (i.qty > 1 ? i.qty + " × " : "") + esc(i.name) + "</b><small>" + (i.type === "alquiler" ? "Alquiler del " + fmtDate(i.from) + " al " + fmtDate(i.to) + " · depósito " + money(i.deposit) : money(i.price) + " c/u") + "</small></div><b>" + money(i.price * i.qty) + "</b></div>";
    }).join("") +
      '<div class="tot" style="display:flex;justify-content:space-between;margin-top:8px"><span>Envío</span><span>' + (o.shipping ? money(o.shipping) : "Gratis") + "</span></div>" + (o.deposit ? '<div style="display:flex;justify-content:space-between"><span>Depósito</span><span>' + money(o.deposit) + "</span></div>" : "") +
      '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:18px;margin-top:6px"><span>Total</span><span>' + money(o.total) + "</span></div></div>";
    var aCobrar = o.pay.status === "a cobrar";
    h += '<div class="box"><h2 class="display" style="font-size:20px">Pago</h2>' + (aCobrar ? '<span class="badge b-rojo">A cobrar ' + money(o.total) + "</span> " : o.pay.status === "cobrado" ? '<span class="badge b-verde">Cobrado</span> ' : '<span class="badge b-verde">Aprobado</span> ') + esc(o.pay.method) + "<br>" + (o.pay.ref ? '<small style="color:var(--texto-suave)">Operación ' + esc(o.pay.ref) + "</small>" : aCobrar ? '<small style="color:var(--texto-suave)">Se cobra en efectivo al entregar. Sin comisión.</small><button class="btn btn-am btn-sm" id="cobrarEf" style="margin-top:8px;display:block">Marcar cobrado en efectivo</button>' : '<small style="color:var(--texto-suave)">Cobrado en efectivo. Sin comisión.</small>') +
      (o.deposit && o.status === "devuelto" ? '<div class="badge b-az" style="margin-top:8px">Depósito devuelto</div>' : o.deposit ? '<p style="font-size:13px;color:var(--texto-suave);margin:8px 0 0">Al registrar la devolución en buen estado, el depósito se devuelve desde Mercado Pago.</p>' : "") + "</div>";
    if (!done(o) && o.status === "nuevo") h += '<button class="btn btn-ghost btn-block" id="cancelar">Cancelar pedido</button>';
    h += "</div>";
    var hoja = $("#hoja"); hoja.innerHTML = h; hoja.classList.add("on"); hoja.setAttribute("aria-hidden", "false"); $("#velo").classList.add("on");
    setTimeout(function () { $("#hoja .x").focus(); }, 60);
    var av = $("#avanzar"); if (av) av.addEventListener("click", function () {
      o.status = nx; if (o.pay.status === "a cobrar" && (nx === "entregado" || nx === "retirado" || nx === "devuelto")) { o.pay.status = "cobrado"; o.pay.paidAt = new Date().toISOString(); } LS.save(); pop(L[nx]); badgeCount(); render[current](); openOrder(o.id);
    });
    var ce = $("#cobrarEf"); if (ce) ce.addEventListener("click", function () { o.pay.status = "cobrado"; o.pay.paidAt = new Date().toISOString(); LS.save(); pop("Cobrado en efectivo"); render[current](); openOrder(o.id); });
    var cn = $("#cancelar"); if (cn) cn.addEventListener("click", function () {
      twice(cn, "Tocá de nuevo para cancelar (se devuelve el pago)", function () {
      o.status = "cancelado"; o.items.forEach(function (i) { var p = LS.byId(i.pid); if (p && i.type === "venta") p.stock += i.qty; });
      LS.save(); badgeCount(); render[current](); closeHoja(); toast("Pedido cancelado y stock repuesto");
    }); });
  }
  function closeHoja() { $("#hoja").classList.remove("on"); $("#hoja").setAttribute("aria-hidden", "true"); $("#velo").classList.remove("on"); }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-cerrar]")) closeHoja(); });
  $("#velo").addEventListener("click", closeHoja);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeHoja(); });

  function slotHours(o) { var m = (o.slot || "9 a 12 h").match(/(\d+) a (\d+)/); return m ? [+m[1], +m[2]] : [9, 12]; }
  function stamp(date, h) { return date.replace(/-/g, "") + "T" + ("0" + h).slice(-2) + "0000"; }
  function evTitle(o) { return (o.fulfil === "delivery" ? "Delivery" : "Retiro") + " pedido #" + o.n + " · " + o.customer.name; }
  function evDesc(o) { return o.items.map(function (i) { return (i.qty > 1 ? i.qty + " x " : "") + i.name; }).join(", ") + ". Tel " + o.customer.phone; }
  function gcalLink(o) {
    var hs = slotHours(o);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(evTitle(o)) + "&dates=" + stamp(o.date, hs[0]) + "/" + stamp(o.date, hs[1]) +
      "&details=" + encodeURIComponent(evDesc(o)) + "&location=" + encodeURIComponent(o.address || "Ferretería La Solución") + "&ctz=America/Argentina/Buenos_Aires";
  }
  /* ---------- Calendario ---------- */
  var calM = new Date(); calM.setDate(1); var selDay = today;
  function eventsOn(day) {
    var ev = [];
    S.orders.forEach(function (o) {
      if (o.status === "cancelado") return;
      if (o.date === day) ev.push({ cls: o.fulfil === "delivery" ? "ent" : "ret", t: (o.fulfil === "delivery" ? "Delivery #" : "Retira #") + o.n, o: o, sub: o.customer.name + " · " + o.slot });
      o.items.forEach(function (i) { if (i.type === "alquiler" && i.to === day && o.status !== "devuelto") ev.push({ cls: "dev", t: "Vuelve " + i.name, o: o, sub: o.customer.name }); });
    });
    return ev;
  }
  render.calendario = function () {
    var y = calM.getFullYear(), m = calM.getMonth(), first = new Date(y, m, 1), start = (first.getDay() + 6) % 7;
    var h = '<div class="top"><div><h1 class="display">Calendario</h1><p>Entregas, retiros y devoluciones de alquileres, todo junto.</p></div></div><div class="box">';
    h += '<div class="cal-h"><button class="x" id="calPrev" aria-label="Mes anterior">‹</button><h2 class="display">' + first.toLocaleDateString("es-AR", { month: "long", year: "numeric" }) + '</h2><button class="x" id="calNext" aria-label="Mes siguiente">›</button><button class="btn btn-ghost btn-sm" id="calHoy">Hoy</button></div>';
    h += '<div class="cal">' + ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(function (d) { return '<div class="dn">' + d + "</div>"; }).join("");
    for (var i = 0; i < 42; i++) {
      var d = new Date(y, m, 1 - start + i, 12), iso = d.toISOString().slice(0, 10), ev = eventsOn(iso);
      if (i >= 35 && d.getMonth() !== m) break;
      h += '<button class="dia' + (d.getMonth() !== m ? " fuera" : "") + (iso === today ? " hoy" : "") + (iso === selDay ? " sel" : "") + '" data-day="' + iso + '"><span class="d">' + d.getDate() + "</span>" +
        ev.slice(0, 3).map(function (e) { return '<span class="ev ' + e.cls + '">' + esc(e.t) + "</span>"; }).join("") + (ev.length > 3 ? '<span style="font-size:11px">+' + (ev.length - 3) + "</span>" : "") + "</button>";
    }
    h += '</div><div class="legend"><span><i style="background:var(--azul)"></i>Delivery</span><span><i style="background:var(--amarillo)"></i>Retiro en el local</span><span><i style="background:var(--rojo)"></i>Vuelve un alquiler</span></div></div>';
    var ev = eventsOn(selDay);
    h += '<div class="box"><h2 class="display">' + cap(fmtDate(selDay, true)) + "</h2>" + (ev.length ? ev.map(function (e) {
      return '<div class="row"><div class="ic ' + (e.cls === "dev" ? "rj" : e.cls === "ent" ? "az" : "") + '">' + icon(e.cls === "dev" ? "mixer" : e.cls === "ent" ? "bag" : "brick", "") + '</div><div class="tx"><b>' + esc(e.t) + "</b><small>" + esc(e.sub) + '</small></div><button class="btn btn-az btn-sm" data-order="' + e.o.id + '">Ver</button></div>';
    }).join("") : '<p style="color:var(--texto-suave)">Nada agendado este día.</p>') + "</div>";
    h += '<div class="nota" style="background:#fff;border:1px dashed var(--borde);border-radius:12px;padding:12px;font-size:14px;color:var(--texto-suave)">En la versión real, cada pedido pagado se agrega solo al Google Calendar de la ferretería. En la demo podés agregarlo a mano con el botón de cada pedido.</div>';
    $("#p-calendario").innerHTML = h;
    $("#calPrev").onclick = function () { calM.setMonth(calM.getMonth() - 1); render.calendario(); };
    $("#calNext").onclick = function () { calM.setMonth(calM.getMonth() + 1); render.calendario(); };
    $("#calHoy").onclick = function () { calM = new Date(); calM.setDate(1); selDay = today; render.calendario(); };
    $$(".dia").forEach(function (b) { b.onclick = function () { selDay = b.dataset.day; render.calendario(); }; });
  };

  /* ---------- Productos ---------- */
  var prodQ = "", prodT = "venta";
  render.productos = function () {
    var list = S.products.filter(function (p) { return (p.type || "venta") === prodT && (!prodQ || p.name.toLowerCase().indexOf(prodQ) >= 0); });
    var h = '<div class="top"><div><h1 class="display">Productos</h1><p>Lo que agregues acá aparece al instante en la tienda.</p></div><button class="btn btn-am" id="nuevoP">+ Agregar producto</button></div>';
    h += '<div class="chips"><button class="chip" data-pt="venta" aria-pressed="' + (prodT === "venta") + '">Para vender</button><button class="chip" data-pt="alquiler" aria-pressed="' + (prodT === "alquiler") + '">Para alquilar</button></div>';
    h += '<input class="in" id="prodQ" type="search" placeholder="Buscar" value="' + esc(prodQ) + '" style="margin-bottom:12px"><div class="box">';
    h += list.map(function (p) {
      var alq = p.type === "alquiler";
      return '<div class="row prow"><div class="ic ' + (alq ? "az" : "") + '">' + icon(p.icon, "") + '</div><div class="tx"><b>' + esc(p.name) + "</b><small>" + (alq ? money(p.day) + "/día · " + money(p.week) + "/semana · " + p.units + " unidad" + (p.units > 1 ? "es" : "") : money(p.price) + (p.unit ? " por " + esc(p.unit) : "")) + "</small></div>" +
        (alq ? "" : '<div class="stk"><button data-sm="' + p.id + '" aria-label="Restar stock">−</button><b class="' + (p.stock <= 8 ? "low" : "") + '">' + p.stock + '</b><button data-sp="' + p.id + '" aria-label="Sumar stock">+</button></div>') +
        '<button class="btn btn-ghost btn-sm" data-edit="' + p.id + '">Editar</button></div>';
    }).join("") + "</div>";
    $("#p-productos").innerHTML = h;
    $("#nuevoP").onclick = function () { editProduct(null); };
    var q = $("#prodQ"); q.oninput = function () { prodQ = q.value.trim().toLowerCase(); var pos = q.selectionStart; render.productos(); var n = $("#prodQ"); n.focus(); n.setSelectionRange(pos, pos); };
  };
  $("#p-productos").addEventListener("click", function (e) {
    var t = e.target.closest("[data-pt],[data-sm],[data-sp],[data-edit]"); if (!t) return;
    if (t.dataset.pt) { prodT = t.dataset.pt; render.productos(); return; }
    if (t.dataset.edit) { editProduct(t.dataset.edit); return; }
    var p = LS.byId(t.dataset.sm || t.dataset.sp); p.stock = Math.max(0, p.stock + (t.dataset.sp ? 1 : -1)); LS.save(); render.productos();
  });
  function editProduct(id, preset) {
    var p = preset || (id ? LS.byId(id) : null) || { id: "n" + Date.now(), name: "", cat: "herramientas", icon: "wrench", price: 0, stock: 0, type: prodT === "alquiler" ? "alquiler" : undefined, day: 0, week: 0, deposit: 0, units: 1 };
    var alq = p.type === "alquiler";
    var iconOpts = ["drill", "grinder", "hammer", "saw", "wrench", "screwdriver", "tape", "bag", "brick", "bulb", "cable", "switch", "plug", "faucet", "pipe", "bucket", "roller", "brush", "hose", "shovel", "screw", "mixer", "scaffold"];
    var h = '<div class="hoja-h"><h3 class="display">' + (id ? "Editar" : "Nuevo producto") + '</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b"><form id="fp">';
    h += '<div class="chips"><button type="button" class="chip" data-ty="venta" aria-pressed="' + !alq + '">Para vender</button><button type="button" class="chip" data-ty="alquiler" aria-pressed="' + alq + '">Para alquilar</button></div>';
    h += '<label class="campo"><span>Nombre</span><input class="in" name="name" required value="' + esc(p.name) + '" placeholder="Ej: Taladro percutor 650 W"></label>';
    h += '<label class="campo"><span>Categoría</span><select class="in" name="cat">' + LS.CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === p.cat ? " selected" : "") + ">" + c.name + "</option>"; }).join("") + "</select></label>";
    if (alq) {
      h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo"><span>Precio por día</span><input class="in" name="day" type="number" min="0" inputmode="numeric" value="' + (p.day || "") + '"></label><label class="campo"><span>Precio por semana</span><input class="in" name="week" type="number" min="0" inputmode="numeric" value="' + (p.week || "") + '"></label>' +
        '<label class="campo"><span>Depósito en garantía</span><input class="in" name="deposit" type="number" min="0" inputmode="numeric" value="' + (p.deposit || "") + '"></label><label class="campo"><span>Cuántas unidades tenés</span><input class="in" name="units" type="number" min="1" inputmode="numeric" value="' + (p.units || 1) + '"></label></div>' +
        '<label class="campo" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="big"' + (p.big ? " checked" : "") + "> <span style=\"margin:0\">Máquina grande (lleva flete)</span></label>";
    } else {
      var sup = LS.state.suppliers || LS.SUPPLIERS;
      h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
        '<label class="campo"><span>Costo (lo que te sale)</span><input class="in" name="cost" type="number" min="0" step="any" inputmode="decimal" value="' + (p.cost || "") + '"></label>' +
        '<label class="campo"><span>Margen %</span><input class="in" name="margin" type="number" min="0" step="any" inputmode="decimal" value="' + (p.margin != null ? p.margin : 45) + '"></label>' +
        '<label class="campo"><span>Precio de venta</span><input class="in" name="price" type="number" min="0" step="any" inputmode="decimal" value="' + (p.price || "") + '"></label>' +
        '<label class="campo"><span>Se vende por</span><select class="in" name="um"><option value="u"' + (p.um !== "m" && p.um !== "kg" ? " selected" : "") + '>Unidad</option><option value="m"' + (p.um === "m" ? " selected" : "") + '>Metro</option><option value="kg"' + (p.um === "kg" ? " selected" : "") + '>Kilo</option></select></label>' +
        '<label class="campo"><span>Stock actual</span><input class="in" name="stock" type="number" min="0" step="any" inputmode="decimal" value="' + (p.stock || 0) + '"></label>' +
        '<label class="campo"><span>Stock mínimo (avisa)</span><input class="in" name="min" type="number" min="0" step="any" inputmode="decimal" value="' + (p.min || 0) + '"></label>' +
        '<label class="campo"><span>Código de barras</span><input class="in" name="barcode" inputmode="numeric" value="' + esc(p.barcode || "") + '" placeholder="Escanealo o escribilo"></label>' +
        '<label class="campo"><span>Ubicación</span><input class="in" name="loc" value="' + esc(p.loc || "") + '" placeholder="Pasillo 2 · Estante B"></label></div>' +
        '<label class="campo"><span>Proveedor</span><select class="in" name="supplier">' + sup.map(function (s) { return '<option value="' + s.id + '"' + (s.id === p.supplier ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") + "</select></label>" +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo"><span>Precio por cantidad: desde</span><input class="in" name="qmin" type="number" min="0" inputmode="numeric" value="' + (p.qtyPrice ? p.qtyPrice.min : "") + '" placeholder="Ej: 100"></label><label class="campo"><span>a cuánto c/u</span><input class="in" name="qprice" type="number" min="0" step="any" inputmode="decimal" value="' + (p.qtyPrice ? p.qtyPrice.price : "") + '"></label></div>';
    }
    h += '<label class="campo"><span>Etiqueta (opcional)</span><input class="in" name="tag" value="' + esc(p.tag || "") + '" placeholder="Oferta, Nuevo, Más vendido"></label>';
    h += '<div class="campo"><span>Dibujo (en la versión real se sube la foto del producto)</span><div class="tiles" style="grid-template-columns:repeat(auto-fill,minmax(52px,1fr))">' + iconOpts.map(function (ic) { return '<button type="button" class="tile" data-ic="' + ic + '" aria-pressed="' + (ic === p.icon) + '" style="align-items:center;padding:8px;' + (ic === p.icon ? "outline:3px solid var(--azul)" : "") + '"><span class="ic">' + icon(ic, "") + "</span></button>"; }).join("") + "</div></div>";
    h += '<button class="btn btn-am btn-block" type="submit" style="font-size:17px">Guardar</button>' + (id ? '<button type="button" class="btn btn-ghost btn-block" id="borrarP" style="margin-top:8px">Quitar de la tienda</button>' : "") + "</form></div>";
    var hoja = $("#hoja"); hoja.innerHTML = h; hoja.classList.add("on"); hoja.setAttribute("aria-hidden", "false"); $("#velo").classList.add("on");
    var draft = JSON.parse(JSON.stringify(p));
    function grab() {
      var f = $("#fp");
      ["name", "cat", "price", "stock", "day", "week", "deposit", "units", "tag", "cost", "margin", "min", "barcode", "loc", "supplier", "um"].forEach(function (k) { if (f[k]) draft[k] = f[k].type === "number" ? +f[k].value : f[k].value; });
      if (f.big) draft.big = f.big.checked;
      if (f.qmin) { if (+f.qmin.value > 1 && +f.qprice.value > 0) draft.qtyPrice = { min: +f.qmin.value, price: +f.qprice.value }; else delete draft.qtyPrice; }
    }
    $$("[data-ty]", hoja).forEach(function (b) { b.onclick = function () { grab(); draft.type = b.dataset.ty === "alquiler" ? "alquiler" : undefined; editProduct(id, draft); }; });
    $$("[data-ic]", hoja).forEach(function (b) { b.onclick = function () { grab(); draft.icon = b.dataset.ic; $$("[data-ic]", hoja).forEach(function (x) { x.style.outline = x === b ? "3px solid var(--azul)" : ""; }); }; });
    var fpf = $("#fp");
    function autoPrice() { if (fpf.cost && +fpf.cost.value > 0) { fpf.price.value = LS.priceFromCost(+fpf.cost.value, +fpf.margin.value || 0, +fpf.cost.value < 200 ? 1 : 10); } }
    function autoMargin() { if (fpf.cost && +fpf.cost.value > 0 && +fpf.price.value > 0) fpf.margin.value = Math.round((fpf.price.value / fpf.cost.value - 1) * 1000) / 10; }
    if (fpf.cost) { fpf.cost.addEventListener("input", autoPrice); fpf.margin.addEventListener("input", autoPrice); fpf.price.addEventListener("input", autoMargin); }
    $("#fp").onsubmit = function (e) {
      e.preventDefault(); grab();
      if (draft.name.trim().length < 3) { toast("Escribí el nombre del producto"); return; }
      if (draft.type === "alquiler" ? !(draft.day > 0) : !(draft.price > 0)) { toast("Poné el precio"); return; }
      if (draft.type !== "alquiler") { var orig = LS.byId(draft.id); if (!orig || orig.price !== draft.price) draft.priceDate = LS.dayStr(0); if (!draft.code) draft.code = "LS-" + String(Date.now()).slice(-5); }
      if (draft.type === "alquiler") { if (!draft.week) draft.week = draft.day * 5; if (!draft.units) draft.units = 1; if (!draft.tag) draft.tag = draft.big ? "Máquina grande" : "Alquiler"; }
      else if (draft.tag === "") delete draft.tag;
      var ex = LS.byId(draft.id);
      if (ex) Object.assign(ex, draft); else LS.state.products.unshift(draft);
      LS.save(); closeHoja(); prodT = draft.type === "alquiler" ? "alquiler" : "venta"; (render[current] || render.productos)(); pop(ex ? "Producto guardado" : "Producto agregado a la tienda");
    };
    var b = $("#borrarP"); if (b) b.onclick = function () { twice(b, "Tocá de nuevo para quitarlo", function () { LS.state.products.splice(LS.state.products.indexOf(LS.byId(p.id)), 1); LS.save(); closeHoja(); render[current](); toast("Producto quitado"); }); };
  }
  /* ---------- Conexiones ---------- */
  var CONS = [
    { n: "Mercado Pago", st: "Recomendado", c: "b-rojo", d: "Cobros online con Checkout Pro (tarjeta, cuotas, dinero en cuenta y efectivo) y QR en el mostrador. El pedido se confirma solo cuando Mercado Pago avisa que el pago se aprobó. Devoluciones de depósitos desde el panel.", b: "Conectar cuenta" },
    { n: "Mercado Libre", st: "Opcional", c: "b-am", d: "Publicar los productos en Mercado Libre y que el stock se descuente en los dos lados cuando se vende en la web, en el mostrador o en Mercado Libre. Evita vender algo que ya no está.", b: "Conectar tienda" },
    { n: "WhatsApp Business", st: "Recomendado", c: "b-rojo", d: "Aviso automático al cliente cuando el pedido se paga, sale el delivery o está listo para retirar. Y un aviso al dueño por cada pedido nuevo.", b: "Conectar número" },
    { n: "Google Calendar", st: "Recomendado", c: "b-rojo", d: "Cada entrega, retiro y devolución de alquiler aparece sola en el calendario de la ferretería y del repartidor.", b: "Conectar calendario" },
    { n: "Facturación electrónica (ARCA)", st: "Necesario para vender online", c: "b-az", d: "Factura electrónica automática por cada venta, a través de un proveedor habilitado. El cliente la recibe por email.", b: "Configurar" },
    { n: "Perfil de Google del negocio", st: "Recomendado", c: "b-rojo", d: "Horarios, ubicación en Google Maps, link a la tienda online y pedido de reseña a los clientes después de la entrega.", b: "Conectar" },
    { n: "Envíos al interior", st: "Opcional", c: "b-am", d: "Correo Argentino o Andreani para mandar productos chicos fuera de la zona de delivery propio, con el costo calculado en el checkout.", b: "Configurar" },
    { n: "Instagram y Facebook", st: "Opcional", c: "b-am", d: "Catálogo de productos en Instagram para etiquetar productos en las publicaciones y que lleven directo a la tienda.", b: "Conectar" }
  ];
  render.conexiones = function () {
    $("#p-conexiones").innerHTML = '<div class="top"><div><h1 class="display">Conexiones</h1><p>Lo que conviene conectar para que la ferretería venda sola. En la demo los botones no conectan nada.</p></div></div><div class="cons">' +
      CONS.map(function (c) { return '<div class="con"><h3>' + esc(c.n) + ' <span class="badge ' + c.c + '">' + esc(c.st) + "</span></h3><p>" + esc(c.d) + '</p><button class="btn btn-az btn-sm" data-con="' + esc(c.n) + '">' + esc(c.b) + "</button></div>"; }).join("") + "</div>";
  };
  $("#p-conexiones").addEventListener("click", function (e) { var b = e.target.closest("[data-con]"); if (b) toast(b.dataset.con + ": se conecta al pasar la app a producción"); });

  /* ---------- Avisos ---------- */
  var tt;
  function toast(m) { var el = $("#toast"); el.textContent = m; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("on"); }, 2200); }
  function pop(m) {
    if (reduce) { toast(m); return; }
    var d = document.createElement("div"); d.className = "ok-pop"; d.setAttribute("role", "status");
    d.innerHTML = '<div><svg viewBox="0 0 64 64" fill="none" stroke="#FFD200" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 33l11 11 22-24"/></svg><p style="margin:6px 0 0;font-weight:700">' + esc(m) + "</p></div>";
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 950);
  }

  /* ---------- Pedidos nuevos desde la tienda en otra pestaña ---------- */
  addEventListener("storage", function (e) {
    if (e.key !== LS.KEY) return;
    var before = S.orders.length; S = LS.load(); badgeCount(); render[current]();
    if (S.orders.length > before) toast("¡Entró un pedido nuevo!");
  });

  addEventListener("hashchange", function () { var h = location.hash.slice(1); closeHoja(); if (render[h] && h !== current) go(h); });
  window.ADM = { render: render, go: go, toast: toast, pop: pop, closeHoja: closeHoja, editProduct: editProduct, fmtDate: fmtDate, fmtTime: fmtTime, cap: cap, twice: twice, today: today, current: function () { return current; },
    openHoja: function (html) { var hoja = $("#hoja"); hoja.innerHTML = html; hoja.classList.add("on"); hoja.setAttribute("aria-hidden", "false"); $("#velo").classList.add("on"); hoja.scrollTop = 0; } };
  badgeCount();
  function boot() { var start = (location.hash || "").slice(1); go(render[start] ? start : "inicio"); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else setTimeout(boot, 0);
})();
