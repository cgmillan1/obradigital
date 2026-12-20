/* Ferretería La Solución · Vender, Inventario y Números (demo) */
(function () {
  "use strict";
  var A = window.ADM, R = A.render;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = LS.money, esc = LS.esc, icon = LS.icon, qf = LS.qtyFmt;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function S() { return LS.state; }
  function today() { return LS.dayStr(0); }
  function venta() { return S().products.filter(function (p) { return p.type !== "alquiler"; }); }
  function sup(id) { return (S().suppliers || LS.SUPPLIERS).filter(function (s) { return s.id === id; })[0] || { name: "Sin proveedor", phone: "" }; }
  function cust(id) { return S().customers.filter(function (c) { return c.id === id; })[0]; }
  function step(p) { return p.um === "kg" ? 0.5 : 1; }
  function round2(n) { return Math.round(n * 100) / 100; }
  function low() { return venta().filter(function (p) { return p.stock <= (p.min || 0); }); }
  function badgeLow() { var n = low().length, c = $("#cntBajo"); if (c) { c.hidden = !n; c.textContent = n; } }
  function dmy(iso) { return new Date(iso.length > 10 ? iso : iso + "T12:00:00").toLocaleDateString("es-AR", { day: "numeric", month: "short" }); }
  function waLink(phone, text) { return "https://wa.me/549" + String(phone || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(text); }
  function balance(c) { return (c.moves || []).reduce(function (s, m) { return s + (m.type === "venta" ? m.amount : -m.amount); }, 0); }
  function oldestDebt(c) {
    var bal = balance(c); if (bal <= 0) return null;
    var ventas = (c.moves || []).filter(function (m) { return m.type === "venta"; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var paid = (c.moves || []).filter(function (m) { return m.type === "pago"; }).reduce(function (s, m) { return s + m.amount; }, 0);
    for (var i = 0; i < ventas.length; i++) { paid -= ventas[i].amount; if (paid < 0) return ventas[i].date; }
    return null;
  }
  function daysSince(iso) { return Math.floor((Date.now() - new Date(iso.length > 10 ? iso : iso + "T12:00:00")) / 86400e3); }
  function chips(name, cur, list) { return '<div class="chips">' + list.map(function (c) { return '<button class="chip" data-' + name + '="' + c[0] + '" aria-pressed="' + (cur === c[0]) + '">' + c[1] + "</button>"; }).join("") + "</div>"; }
  function css(id, text) { if (!document.getElementById(id)) { var st = document.createElement("style"); st.id = id; st.textContent = text; document.head.appendChild(st); } }

  css("inv-css", [
    ".kpis.k5{grid-template-columns:repeat(5,1fr)}",
    ".scan{display:flex;gap:8px;margin-bottom:10px}.scan .in{flex:1}",
    ".cam{position:fixed;inset:0;z-index:95;background:rgba(11,42,91,.9);display:grid;place-items:center;padding:16px}",
    ".cam .bx{background:#000;border-radius:16px;overflow:hidden;width:min(480px,100%);position:relative}",
    ".cam video,.cam #camReader{width:100%;display:block}",
    ".cam .aim{position:absolute;left:12%;right:12%;top:38%;height:24%;border:3px solid var(--amarillo);border-radius:12px;box-shadow:0 0 0 999px rgba(0,0,0,.35)}",
    ".cam.h5 .aim{display:none}",
    ".feeline{display:flex;justify-content:space-between;font-size:13px;font-weight:700;background:#FFF4D6;color:#7a5a00;border-radius:10px;padding:7px 12px;margin:-2px 0 10px}.feeline.cero{background:#DDF3E4;color:var(--verde)}",
    ".cmp{width:100%;border-collapse:collapse;font-size:14px}.cmp th{text-align:left;font-size:12px;color:var(--texto-suave);font-weight:700;padding:6px 4px;border-bottom:1px solid var(--borde)}.cmp td{padding:8px 4px;border-bottom:1px solid #eef1f6;vertical-align:top}.cmp .num{text-align:right;white-space:nowrap}.cmp small{color:var(--texto-suave)}",
    ".c100{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) auto;gap:6px 10px;align-items:center;font-size:14px}.c100 i{display:block;height:12px;border-radius:6px;background:var(--verde)}.c100 i.m{background:var(--amarillo-oscuro)}.c100 i.a{background:var(--rojo)}.c100 b{text-align:right;white-space:nowrap}",
    ".cam .bar{display:flex;justify-content:space-between;align-items:center;padding:12px;background:#fff}",
    ".tq{width:78px;text-align:center;padding:6px;min-height:36px;border:1.5px solid var(--borde);border-radius:8px}",
    ".tline2{display:grid;grid-template-columns:1fr auto;gap:4px 10px;padding:10px 0;border-bottom:1px solid #eef0f3;font-size:14px;align-items:center}",
    ".tline2 .nm b{display:block;line-height:1.25}.tline2 .nm small{color:var(--texto-suave)}",
    ".tline2 .ctl{display:flex;align-items:center;gap:6px;justify-content:flex-end}",
    ".tline2 .ctl button{width:30px;height:30px;border-radius:50%;border:1.5px solid var(--borde);background:#fff;font-weight:700}",
    ".pill-g{background:#DDF3E4;color:var(--verde);border-radius:999px;font-size:11px;font-weight:700;padding:1px 7px}",
    ".tbl{width:100%;border-collapse:collapse;font-size:14px}.tbl th{text-align:left;font-size:12px;color:var(--texto-suave);font-weight:700;padding:6px 6px;border-bottom:1px solid var(--borde)}.tbl td{padding:8px 6px;border-bottom:1px solid #eef0f3;vertical-align:middle}",
    ".tbl .num{text-align:right;white-space:nowrap}.tbl input.in{min-height:36px;padding:6px 8px}",
    ".up{color:var(--rojo);font-weight:700}.down{color:var(--verde);font-weight:700}",
    ".flag{background:#fbd9da;color:var(--rojo);border-radius:6px;font-size:11px;font-weight:700;padding:1px 6px}",
    ".drop{border:2px dashed var(--borde);border-radius:16px;padding:22px;text-align:center;background:#fff;transition:border-color .2s,background .2s;cursor:pointer;display:block}",
    ".drop:hover,.drop.over{border-color:var(--azul);background:#F3F7FD}",
    ".drop b{display:block;font-size:17px;margin:6px 0 2px}.drop small{color:var(--texto-suave)}",
    ".drop svg{width:40px;height:40px;color:var(--azul)}",
    ".scanline{position:relative;overflow:hidden;border-radius:12px}.scanline::after{content:'';position:absolute;left:0;right:0;height:3px;background:var(--amarillo);box-shadow:0 0 12px var(--amarillo);animation:scanl 1.1s ease-in-out infinite alternate}",
    "@keyframes scanl{from{top:4%}to{top:94%}}",
    ".bars{display:flex;align-items:flex-end;gap:4px;height:180px;padding-top:8px}",
    ".bars .b{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;position:relative;height:100%}",
    ".bars .b i{display:block;background:var(--azul);border-radius:4px 4px 0 0;transform-origin:bottom;animation:grow .6s var(--ease) both}",
    ".bars .b i.g{background:var(--amarillo);position:absolute;bottom:0;left:22%;right:22%;border-radius:3px 3px 0 0}",
    ".bars .b span{font-size:10px;color:var(--texto-suave);text-align:center;margin-top:4px;white-space:nowrap;overflow:hidden}",
    "@keyframes grow{from{transform:scaleY(0)}}",
    ".hbar{display:grid;grid-template-columns:140px 1fr auto;gap:10px;align-items:center;margin:8px 0;font-size:14px}",
    ".hbar div{height:12px;background:#eef0f3;border-radius:6px;overflow:hidden}.hbar div i{display:block;height:100%;background:var(--azul);border-radius:6px}",
    ".lbls{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}",
    ".lbl{background:#fff;border:1.5px dashed #b9c2d0;border-radius:6px;padding:10px 12px;display:flex;flex-direction:column;gap:2px;break-inside:avoid}",
    ".lbl .n{font-weight:700;font-size:13px;line-height:1.2;min-height:31px}",
    ".lbl .p{font-family:var(--display);font-style:italic;font-weight:900;font-size:34px;line-height:1}",
    ".lbl .p small{font-family:var(--sans);font-style:normal;font-size:12px;font-weight:600}",
    ".lbl .q{font-size:11.5px;font-weight:700;color:var(--rojo)}",
    ".lbl svg.bc{width:100%;height:38px}.lbl .f{font-size:10px;color:var(--texto-suave);display:flex;justify-content:space-between}",
    ".cnt-row .in{width:92px;text-align:center}",".pos.two{grid-template-columns:1fr 1fr}",".kpi b{white-space:nowrap}",
    ".diff-0{color:var(--verde);font-weight:700}.diff-n{color:var(--rojo);font-weight:700}",
    ".prop{outline:3px solid var(--amarillo)}",
    "@media (max-width:900px){.pos.two{grid-template-columns:1fr}.flt{grid-template-columns:1fr 1fr!important}.flt>:first-child{grid-column:1/-1}.kpi b{font-size:clamp(22px,6.6vw,38px)}.cnt-row{flex-wrap:wrap}.cnt-row .tx{flex-basis:calc(100% - 60px)}.cnt-row label{margin-left:auto}.toast{bottom:96px}.kpis.k5{grid-template-columns:1fr 1fr}.hbar{grid-template-columns:100px 1fr auto}.tbl.st thead{display:none}.tbl.st tr{display:grid;grid-template-columns:1fr auto;padding:8px 0;border-bottom:1px solid #eef0f3}.tbl.st td{border:0;padding:2px 4px}.bars{height:140px}}",
    "@media print{body.printing *{visibility:hidden}body.printing #printArea,body.printing #printArea *{visibility:visible}body.printing #printArea{position:absolute;left:0;top:0;width:100%}.lbl{border-color:#999}}"
  ].join("\n"));

  /* ================= Escáner (lector USB o cámara) ================= */
  function findByCode(code) {
    code = String(code).trim(); if (!code) return null;
    return venta().filter(function (p) { return p.barcode === code || (p.code || "").toLowerCase() === code.toLowerCase(); })[0] || null;
  }
  function openCamera(onCode) {
    var box = document.createElement("div"); box.className = "cam"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Escanear código");
    box.innerHTML = '<div class="bx"><div id="camReader"><video playsinline muted></video></div><div class="aim"></div><div class="bar"><span id="camMsg" style="font-weight:600">Apuntá al código de barras</span><button class="btn btn-az btn-sm" id="camX">Cerrar</button></div></div>';
    document.body.appendChild(box);
    var stream, stop = false, h5;
    function close() { stop = true; if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); if (h5) { try { h5.stop(); } catch (e) {} } box.remove(); }
    $("#camX", box).onclick = close;
    function fail(msg) { $("#camMsg", box).textContent = msg; }
    function got(code) { if (stop) return; if (navigator.vibrate) navigator.vibrate(60); close(); onCode(code); }
    function native() {
      var det = new window.BarcodeDetector({ formats: ["ean_13", "ean_8", "code_128", "code_39", "upc_a"] });
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } }).then(function (st) {
        stream = st; var v = $("video", box); v.srcObject = st; v.play();
        (function loop() { if (stop) return; det.detect(v).then(function (r) { if (r && r[0]) got(r[0].rawValue); else setTimeout(loop, 180); }).catch(function () { setTimeout(loop, 300); }); })();
      }).catch(function () { fail("No hay permiso para la cámara. Usá el lector o escribí el código."); });
    }
    function lib() {
      // iPhone y otros: librería que lee códigos con la cámara
      $("#camReader", box).innerHTML = "";
      var sc = document.createElement("script"); sc.src = "vendor/html5-qrcode.min.js";
      sc.onload = function () {
        try {
          var F = window.Html5QrcodeSupportedFormats || {}; var fm = ["EAN_13", "EAN_8", "UPC_A", "CODE_128", "CODE_39"].map(function (k) { return F[k]; }).filter(function (x) { return x !== undefined; });
          box.classList.add("h5");
          h5 = new window.Html5Qrcode("camReader", fm.length ? { formatsToSupport: fm, verbose: false } : undefined);
          h5.start({ facingMode: "environment" }, { fps: 12, qrbox: function (w, h) { return { width: Math.floor(w * 0.82), height: Math.floor(h * 0.5) }; } }, function (t) { got(t); }, function () {}).catch(function () { fail("No hay permiso para la cámara. Usá el lector o escribí el código."); });
        } catch (e) { fail("La cámara no está disponible acá. Usá el lector o escribí el código."); }
      };
      sc.onerror = function () { fail("No se pudo abrir la cámara acá. Usá el lector o escribí el código."); };
      document.head.appendChild(sc);
    }
    if ("BarcodeDetector" in window && navigator.mediaDevices && window.BarcodeDetector.getSupportedFormats) {
      window.BarcodeDetector.getSupportedFormats().then(function (f) { if (f && f.indexOf("ean_13") >= 0) native(); else lib(); }).catch(lib);
    } else lib();
  }

  /* ================= VENDER ================= */
  css("vender-css", [
    ".vcats{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.vcats::-webkit-scrollbar{display:none}",
    ".vcats .chip{flex:0 0 auto}",".pos>*{min-width:0}",".kpis>*{min-width:0}","@media (max-width:1250px) and (min-width:901px){.kpis.k5{grid-template-columns:repeat(3,1fr)}}",
    ".vsec{font-weight:700;font-size:13px;color:var(--texto-suave);margin:4px 0 8px;text-transform:uppercase;letter-spacing:.3px}",
    ".tile.inT{outline:3px solid var(--amarillo);position:relative}",
    ".tile .qb{position:absolute;top:8px;right:8px;background:var(--azul);color:#fff;border-radius:999px;font-size:12px;font-weight:700;padding:1px 8px}",
    ".tile{position:relative}",
    ".qs-velo{position:fixed;inset:0;background:rgba(11,42,91,.45);z-index:80;animation:qf .2s}",
    "@keyframes qf{from{opacity:0}}",
    ".qs{position:fixed;left:0;right:0;bottom:0;z-index:81;background:#fff;border-radius:22px 22px 0 0;padding:16px 18px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(11,42,91,.25);animation:qu .3s var(--ease);max-width:520px;margin:0 auto}",
    "@keyframes qu{from{transform:translateY(100%)}}",
    "@media (min-width:901px){.qs{bottom:auto;top:50%;transform:translateY(-50%);border-radius:22px;animation:qf .2s}}",
    ".qs h3{margin:0;font-size:18px;line-height:1.25}.qs .sub{color:var(--texto-suave);font-size:14px;margin:2px 0 10px}",
    ".qs .disp{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--crema);border-radius:14px;padding:10px 14px;margin-bottom:10px}",
    ".qs .disp .q{font-family:var(--display);font-style:italic;font-weight:900;font-size:46px;line-height:1}",
    ".qs .disp .q small{font-family:var(--sans);font-style:normal;font-size:16px;font-weight:600;margin-left:4px}",
    ".qs .disp .t{text-align:right}.qs .disp .t b{display:block;font-size:22px}.qs .disp .t small{color:var(--texto-suave)}",
    ".qs .quick{display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap}.qs .quick button{flex:1;min-width:56px;border:1.5px solid var(--borde);background:#fff;border-radius:10px;padding:8px 4px;font-weight:700}",
    ".qs .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}",
    ".qs .pad button{height:54px;border:0;border-radius:12px;background:#eef2f8;font-size:22px;font-weight:700;color:var(--azul);transition:transform .1s}",
    ".qs .pad button:active{transform:scale(.94);background:#dbe5f4}",
    ".qs .warn{color:var(--rojo);font-size:13px;font-weight:600;min-height:18px;margin:-4px 0 6px}",
    ".vbar{position:fixed;left:10px;right:10px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:45;background:var(--amarillo);color:var(--azul);border:0;border-radius:16px;padding:12px 16px;display:none;align-items:center;justify-content:space-between;font-weight:700;font-size:16px;box-shadow:var(--sombra-2)}",
    ".vbar b{font-family:var(--display);font-style:italic;font-weight:900;font-size:24px}",
    ".vbar.bump{animation:bump .45s var(--ease)}",
    "@keyframes bump{35%{transform:scale(1.05)}70%{transform:scale(.98)}}",
    "@media (max-width:900px){.vbar.on{display:flex}#p-vender{padding-bottom:70px}.toast{bottom:auto;top:12px;transform:translate(-50%,-180%)}.toast.on{transform:translate(-50%,0)}}",
    ".vuelto{background:#DDF3E4;color:var(--verde);border-radius:10px;padding:8px 12px;font-weight:700;margin-bottom:10px;display:flex;justify-content:space-between}",
    ".anular{border:0;background:none;color:var(--texto-suave);text-decoration:underline;font-size:13px;padding:4px;min-height:32px}"
  ].join("\n"));
  function norm(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function hit(name, q) { var n = norm(name); return norm(q).split(/\s+/).filter(Boolean).every(function (w) { return n.indexOf(w) >= 0; }); }
  var V = { lines: [], cust: "c0", method: "Efectivo", payNow: "", cash: "", q: "", cat: "" };
  function lineP(l) { return l.free ? null : LS.byId(l.pid); }
  function vLinePrice(l) { if (l.free) return l.price; var p = lineP(l), c = cust(V.cust) || { gremio: 0 }; return LS.unitPrice(p, l.qty) * (1 - (c.gremio || 0) / 100); }
  function vTotals() {
    var sub = 0, tot = 0;
    V.lines.forEach(function (l) { sub += (l.free ? l.price : LS.unitPrice(lineP(l), l.qty)) * l.qty; tot += vLinePrice(l) * l.qty; });
    return { sub: Math.round(sub), total: Math.round(tot), desc: Math.round(sub - tot), n: V.lines.length };
  }
  function topSellers() {
    var cnt = {}; S().sales.forEach(function (x) { if (daysSince(x.created) > 30) return; x.items.forEach(function (i) { if (i.pid) cnt[i.pid] = (cnt[i.pid] || 0) + 1; }); });
    return Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).map(LS.byId).filter(function (p) { return p && p.stock > 0; }).slice(0, 8);
  }
  function setLine(p, qty) {
    var l = V.lines.filter(function (x) { return x.pid === p.id; })[0];
    if (qty <= 0) { V.lines = V.lines.filter(function (x) { return x !== l; }); return; }
    if (l) l.qty = round2(qty); else V.lines.push({ pid: p.id, qty: round2(qty) });
  }
  function bumpBar() { var b = $(".vbar"); if (b && !reduce) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); } }

  /* Hoja para elegir cuánto se vendió */
  function openQty(p) {
    var cur = V.lines.filter(function (x) { return x.pid === p.id; })[0];
    var dec = p.um !== "u", txt = cur ? String(cur.qty).replace(".", ",") : "", fresh = true;
    var quick = p.um === "m" ? [1, 2, 5, 10, 25] : p.um === "kg" ? [0.5, 1, 2, 5] : p.qtyPrice ? [10, 50, 100, 500] : [1, 2, 3, 5, 10];
    var velo = document.createElement("div"); velo.className = "qs-velo";
    var box = document.createElement("div"); box.className = "qs"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Cantidad de " + p.name);
    document.body.appendChild(velo); document.body.appendChild(box);
    function val() { var v = parseFloat((txt || "0").replace(",", ".")); return isNaN(v) ? 0 : v; }
    function draw() {
      var q = val(), c = cust(V.cust) || { gremio: 0 }, up = LS.unitPrice(p, q || 1) * (1 - (c.gremio || 0) / 100), over = q > p.stock;
      box.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><h3>' + esc(p.name) + '</h3><div class="sub">' + money(p.price) + (p.um === "m" ? " el metro" : p.um === "kg" ? " el kg" : " c/u") + (p.qtyPrice ? " · desde " + p.qtyPrice.min + ": " + money(p.qtyPrice.price) : "") + " · hay " + qf(p.stock, p.um) + '</div></div><button class="x" id="qsX" aria-label="Cerrar">×</button></div>' +
        '<div class="disp"><div class="q" aria-live="polite">' + (txt || "0") + (p.um !== "u" ? "<small>" + p.um + "</small>" : "") + '</div><div class="t"><b>' + money(up * q) + "</b><small>" + (p.qtyPrice && q >= p.qtyPrice.min ? "precio por cantidad" : c.gremio ? "con descuento gremio" : "") + "</small></div></div>" +
        '<div class="warn">' + (over ? "Solo hay " + qf(p.stock, p.um) + " en stock" : "") + "</div>" +
        '<div class="quick">' + quick.map(function (n) { return '<button data-qk="' + n + '">' + String(n).replace(".", ",") + (p.um !== "u" ? " " + p.um : "") + "</button>"; }).join("") + "</div>" +
        '<div class="pad">' + ["1", "2", "3", "4", "5", "6", "7", "8", "9", dec ? "," : "", "0", "⌫"].map(function (k) { return k ? '<button data-k="' + k + '"' + (k === "⌫" ? ' aria-label="Borrar"' : "") + ">" + k + "</button>" : "<span></span>"; }).join("") + "</div>" +
        '<div style="display:flex;gap:8px">' + (cur ? '<button class="btn btn-ghost" id="qsDel">Quitar</button>' : "") + '<button class="btn btn-am" id="qsOk" style="flex:1;font-size:17px"' + (q > 0 && !over ? "" : " disabled") + ">" + (cur ? "Actualizar" : "Agregar") + (q > 0 ? " " + qf(q, p.um) + " · " + money(up * q) : "") + "</button></div>";
      $("#qsX", box).onclick = close;
      $$("[data-k]", box).forEach(function (b) { b.onclick = function () { key(b.dataset.k); }; });
      $$("[data-qk]", box).forEach(function (b) { b.onclick = function () { txt = String(b.dataset.qk).replace(".", ","); fresh = false; draw(); }; });
      var ok = $("#qsOk", box); ok.onclick = done;
      var del = $("#qsDel", box); if (del) del.onclick = function () { setLine(p, 0); close(); render_vender(); A.toast("Quitado de la venta"); };
    }
    function key(k) {
      if (fresh && k !== "⌫") { txt = ""; fresh = false; }
      if (k === "⌫") txt = txt.slice(0, -1);
      else if (k === ",") { if (dec && txt.indexOf(",") < 0) txt = (txt || "0") + ","; }
      else if (txt.replace(",", "").length < 6) txt = (txt === "0" ? "" : txt) + k;
      draw();
    }
    function done() { var q = val(); if (!(q > 0) || q > p.stock) return; setLine(p, q); close(); render_vender(); bumpBar(); A.toast((cur ? "Actualizado: " : "Agregado: ") + qf(q, p.um) + " " + p.name); }
    function onKey(e) {
      if (e.key === "Escape") close();
      else if (e.key === "Enter") { e.preventDefault(); done(); }
      else if (/^[0-9]$/.test(e.key)) key(e.key);
      else if (e.key === "," || e.key === ".") key(",");
      else if (e.key === "Backspace") key("⌫");
    }
    function close() { document.removeEventListener("keydown", onKey, true); velo.remove(); box.remove(); }
    velo.onclick = close;
    document.addEventListener("keydown", onKey, true);
    if (!txt) { txt = p.um === "u" ? "1" : ""; }
    draw(); setTimeout(function () { var ok = $("#qsOk", box); if (ok) ok.focus(); }, 50);
  }

  function openFree() {
    var velo = document.createElement("div"); velo.className = "qs-velo";
    var box = document.createElement("div"); box.className = "qs"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:start"><div><h3>Producto sin cargar</h3><div class="sub">Para cosas sueltas que no están en el sistema. No descuenta stock.</div></div><button class="x" id="fX" aria-label="Cerrar">×</button></div>' +
      '<label class="campo"><span>Qué es</span><input class="in" id="fN" placeholder="Ej: arandelas sueltas"></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo"><span>Precio c/u</span><input class="in" id="fP" type="number" min="0" inputmode="numeric"></label><label class="campo"><span>Cantidad</span><input class="in" id="fQ" type="number" min="1" value="1" inputmode="numeric"></label></div><button class="btn btn-am btn-block" id="fOk">Agregar a la venta</button>';
    document.body.appendChild(velo); document.body.appendChild(box);
    function close() { velo.remove(); box.remove(); }
    velo.onclick = close; $("#fX", box).onclick = close; setTimeout(function () { $("#fN", box).focus(); }, 50);
    $("#fOk", box).onclick = function () {
      var n = $("#fN", box).value.trim() || "Varios", pr = +$("#fP", box).value, q = +$("#fQ", box).value || 1;
      if (!(pr > 0)) { A.toast("Poné el precio"); return; }
      V.lines.push({ free: true, pid: "free" + Date.now(), name: n, price: pr, qty: q }); close(); render_vender(); bumpBar();
    };
  }

  function render_vender() {
    var s = S(), qn = norm(V.q), t = vTotals(), c = cust(V.cust) || s.customers[0], fiado = V.method === "Cuenta corriente";
    var list = venta().filter(function (p) { return (!qn || hit(p.name, V.q) || (p.barcode || "").indexOf(V.q) === 0 || norm(p.code).indexOf(qn) === 0) && (!V.cat || p.cat === V.cat); });
    var inT = {}; V.lines.forEach(function (l) { inT[l.pid] = l.qty; });
    function tile(p) {
      return '<button class="tile' + (inT[p.id] ? " inT" : "") + '" data-tp="' + p.id + '"' + (p.stock <= 0 ? ' disabled style="opacity:.4"' : "") + ">" + (inT[p.id] ? '<span class="qb">' + qf(inT[p.id], p.um) + "</span>" : "") + '<span class="ic">' + icon(p.icon, "") + "</span><b>" + esc(p.name) + "</b><span>" + money(p.price) + (p.um !== "u" ? ' <small style="font-weight:600">/' + p.um + "</small>" : "") + '</span><small style="color:' + (p.stock <= p.min ? "var(--rojo)" : "var(--texto-suave)") + '">Hay ' + qf(p.stock, p.um) + "</small></button>";
    }
    var payNow = fiado ? Math.min(t.total, Math.max(0, +V.payNow || 0)) : t.total;
    var h = '<div class="top"><div><h1 class="display">Vender</h1><p>Tocá un producto, poné cuánto y cobrá. El stock baja solo.</p></div><button class="btn btn-ghost" id="ctaCC">Cuentas corrientes</button></div>';
    h += '<div class="pos"><div><div class="scan"><input class="in" id="posQ" type="search" autocomplete="off" placeholder="Escaneá o buscá (ej: tornillo, 779...)" value="' + esc(V.q) + '" aria-label="Escanear o buscar producto"><button class="btn btn-az" id="camBtn" aria-label="Escanear con la cámara"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M17 8v8"/></svg></button></div>';
    h += '<div class="vcats"><button class="chip" data-vc="" aria-pressed="' + !V.cat + '">Todo</button>' + LS.CATS.map(function (k) { return '<button class="chip" data-vc="' + k.id + '" aria-pressed="' + (V.cat === k.id) + '">' + k.name + "</button>"; }).join("") + '<button class="chip" id="freeBtn">+ Sin cargar</button></div>';
    if (!qn && !V.cat) { var top = topSellers(); if (top.length) h += '<div class="vsec">Lo más vendido</div><div class="tiles" style="margin-bottom:14px">' + top.map(tile).join("") + '</div><div class="vsec">Todos los productos</div>'; }
    h += '<div class="tiles">' + (list.length ? list.map(tile).join("") : '<p style="color:var(--texto-suave);grid-column:1/-1">No encontré "' + esc(V.q) + '". Probá otra palabra o tocá "+ Sin cargar".</p>') + "</div></div>";
    h += '<div class="ticket box" id="ticket"><h2 class="display">Venta' + (t.n ? " · " + t.n + " producto" + (t.n > 1 ? "s" : "") : "") + "</h2>";
    h += '<label class="campo"><span>Cliente</span><select class="in" id="vCust">' + s.customers.map(function (x) { return '<option value="' + x.id + '"' + (x.id === V.cust ? " selected" : "") + ">" + esc(x.name) + (x.gremio ? " · gremio " + x.gremio + "%" : "") + "</option>"; }).join("") + "</select></label>";
    h += V.lines.length ? V.lines.map(function (l) {
      var p = lineP(l), up = vLinePrice(l), um = p ? p.um : "u";
      return '<div class="tline2" data-tq="' + l.pid + '"><button class="nm" data-vq="' + l.pid + '" style="border:0;background:none;text-align:left;padding:0;cursor:pointer"><b>' + (l.qty !== 1 || um !== "u" ? qf(l.qty, um) + " × " : "") + esc(p ? p.name : l.name) + "</b><small>" + money(up) + (um === "m" ? " el metro" : um === "kg" ? " el kg" : " c/u") + (p && p.qtyPrice && l.qty >= p.qtyPrice.min ? ' <span class="pill-g">x cantidad</span>' : "") + (c.gremio && p ? ' <span class="pill-g">gremio</span>' : "") + (l.free ? ' <span class="pill-g" style="background:#eef0f3;color:var(--texto-suave)">sin cargar</span>' : "") + ' · <u>cambiar</u></small></button><span style="display:flex;align-items:center;gap:6px"><b>' + money(up * l.qty) + '</b><button class="anular" data-rm="' + l.pid + '" aria-label="Quitar ' + esc(p ? p.name : l.name) + '">✕</button></span></div>';
    }).join("") : '<p style="color:var(--texto-suave)">Tocá un producto o escaneá su código.</p>';
    h += (t.desc ? '<div class="tot"><span>Descuento gremio</span><span>− ' + money(t.desc) + "</span></div>" : "") + '<div class="tot"><span>Total</span></div><div class="big">' + money(t.total) + "</div>";
    h += '<div class="pago-m">' + ["Efectivo", "Débito", "Crédito", "Mercado Pago QR", "Transferencia", "Cuenta corriente"].map(function (m) { return '<button data-pm="' + m + '" aria-pressed="' + (m === V.method) + '">' + (m === "Cuenta corriente" ? "Fiado (cta. cte.)" : m) + "</button>"; }).join("") + "</div>";
    if (t.total && V.method !== "Cuenta corriente") { var fk = LS.feeKey(V.method), fr = LS.feeRate(fk), fc = Math.round(t.total * fr); h += '<div class="feeline' + (fc ? "" : " cero") + '"><span>' + (fc ? "Comisión aprox. " + money(fc) : "Sin comisión") + '</span><span>Te queda ' + money(t.total - fc) + "</span></div>"; }
    if (V.method === "Efectivo" && t.total) {
      var cash = +V.cash || 0;
      h += '<label class="campo"><span>Paga con (opcional, para el vuelto)</span><input class="in" id="vCash" type="number" min="0" inputmode="numeric" value="' + esc(V.cash) + '" placeholder="Ej: 20000"></label>';
      if (cash >= t.total) h += '<div class="vuelto"><span>Vuelto</span><span>' + money(cash - t.total) + "</span></div>";
    }
    if (fiado) {
      var bal = balance(c);
      h += '<label class="campo"><span>Paga ahora (el resto queda en su cuenta)</span><input class="in" id="vPay" type="number" min="0" inputmode="numeric" value="' + esc(V.payNow) + '" placeholder="0"></label>';
      if (V.cust === "c0") h += '<div class="nota" style="color:var(--rojo)">Elegí el cliente arriba para poder fiar.</div>';
      else if (c.limit && bal + t.total - payNow > c.limit) h += '<div class="nota" style="color:var(--rojo)">Supera su límite de ' + money(c.limit) + " (ya debe " + money(bal) + "). Podés vender igual.</div>";
      else if (bal > 0) h += '<div class="nota">Ya debe ' + money(bal) + ".</div>";
    }
    var label = fiado ? (payNow > 0 ? "Cobrar " + money(payNow) + " y fiar " + money(t.total - payNow) : "Fiar " + money(t.total)) : "Cobrar " + money(t.total);
    h += '<button class="btn btn-am btn-block" id="regVenta"' + (V.lines.length && !(fiado && V.cust === "c0") ? "" : " disabled") + ' style="font-size:18px;padding:16px">' + label + "</button>" + (V.lines.length ? '<button class="btn btn-ghost btn-block btn-sm" id="limpiar" style="margin-top:6px">Vaciar venta</button>' : "") + "</div></div>";
    var hoy = s.sales.filter(function (x) { return LS.localDay(x.created) === today(); });
    var byM = {}; hoy.forEach(function (x) { var m = x.method === "Cuenta corriente" ? "Fiado" : x.method; byM[m] = (byM[m] || 0) + (x.method === "Cuenta corriente" ? x.total - x.paid : x.total); if (x.method === "Cuenta corriente" && x.paid) byM.Efectivo = (byM.Efectivo || 0) + x.paid; });
    var totHoy = hoy.reduce(function (a, x) { return a + x.total; }, 0);
    h += '<div class="box"><h2 class="display">Caja de hoy · ' + money(totHoy) + "</h2>" + (Object.keys(byM).length ? '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">' + Object.keys(byM).map(function (m) { return '<span class="badge ' + (m === "Fiado" ? "b-rojo" : "b-suave") + '" style="font-size:13px;padding:5px 12px">' + esc(m) + " " + money(byM[m]) + "</span>"; }).join("") + "</div>" : "") +
      (hoy.length ? hoy.slice(0, 15).map(function (x) {
        return '<div class="row"><div class="ic">' + icon("bag", "") + '</div><div class="tx"><b>' + esc(x.items.map(function (i) { return (i.qty !== 1 ? qf(i.qty, (LS.byId(i.pid) || {}).um) + " × " : "") + i.name; }).join(", ")) + "</b><small>" + A.fmtTime(x.created) + " · " + esc(x.method === "Cuenta corriente" ? "Fiado a " + ((cust(x.customer) || {}).name || "") : x.method) + '</small></div><div style="text-align:right"><b>' + money(x.total) + '</b><br><button class="anular" data-anular="' + x.id + '">Anular</button></div></div>';
      }).join("") : '<p style="color:var(--texto-suave)">Todavía no hay ventas de mostrador hoy.</p>') + "</div>";
    h += '<button class="vbar' + (t.n ? " on" : "") + '" id="vbar"><span>' + t.n + " producto" + (t.n !== 1 ? "s" : "") + " · Ver venta</span><b>" + money(t.total) + "</b></button>";
    $("#p-vender").innerHTML = h;
    var q = $("#posQ");
    q.oninput = function () { V.q = q.value.trim(); var pos = q.selectionStart; render_vender(); var n = $("#posQ"); n.focus(); n.setSelectionRange(pos, pos); };
    q.onkeydown = function (e) {
      if (e.key !== "Enter") return; e.preventDefault();
      var p = findByCode(q.value);
      if (p) { V.q = ""; var l = V.lines.filter(function (x) { return x.pid === p.id; })[0]; if (p.um === "u") { if ((l ? l.qty : 0) + 1 > p.stock) { A.toast("No alcanza el stock"); return; } setLine(p, (l ? l.qty : 0) + 1); render_vender(); bumpBar(); A.toast("Agregado: " + p.name); var n = $("#posQ"); n.value = ""; n.focus(); } else { render_vender(); openQty(p); } return; }
      var m = venta().filter(function (x) { return hit(x.name, q.value); });
      if (m.length === 1) openQty(m[0]); else if (!m.length) A.toast("No encontré ese código. Cargalo en Inventario o usá \"+ Sin cargar\".");
    };
    if (!("ontouchstart" in window)) setTimeout(function () { var n = $("#posQ"); if (n && document.activeElement === document.body) n.focus(); }, 30);
    $("#camBtn").onclick = function () { openCamera(function (code) { var p = findByCode(code); if (p) openQty(p); else A.toast("No encontré el código " + code); }); };
    $("#vCust").onchange = function (e) { V.cust = e.target.value; render_vender(); };
    var vp = $("#vPay"); if (vp) vp.oninput = function () { V.payNow = vp.value; var pos = vp.selectionStart; render_vender(); var n = $("#vPay"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    var vc = $("#vCash"); if (vc) vc.oninput = function () { V.cash = vc.value; var pos = vc.selectionStart; render_vender(); var n = $("#vCash"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    $("#ctaCC").onclick = openCC;
    $("#freeBtn").onclick = openFree;
    $("#vbar").onclick = function () { $("#ticket").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); };
    $$("[data-anular]").forEach(function (b) { b.onclick = function () { A.twice(b, "¿Seguro? Tocá de nuevo", function () { anular(b.dataset.anular); }); }; });
  }
  function anular(id) {
    var s = S(), x = s.sales.filter(function (y) { return y.id === id; })[0]; if (!x) return;
    x.items.forEach(function (i) { var p = LS.byId(i.pid); if (p) p.stock = round2(p.stock + i.qty); });
    if (x.method === "Cuenta corriente" && x.total - x.paid > 0) { var c = cust(x.customer); if (c) c.moves.push({ date: new Date().toISOString(), type: "pago", amount: x.total - x.paid, ref: "Venta anulada" }); }
    s.sales = s.sales.filter(function (y) { return y !== x; }); LS.save(); A.pop("Venta anulada y stock devuelto"); badgeLow(); render_vender();
  }
  R.vender = render_vender;
  $("#p-vender").addEventListener("click", function (e) {
    var t = e.target.closest("[data-tp],[data-vq],[data-rm],[data-pm],[data-vc],#regVenta,#limpiar"); if (!t) return;
    if (t.dataset.tp) { openQty(LS.byId(t.dataset.tp)); return; }
    if (t.dataset.vq) { var l = V.lines.filter(function (x) { return x.pid === t.dataset.vq; })[0]; if (l && !l.free) openQty(LS.byId(l.pid)); return; }
    if (t.dataset.rm) { V.lines = V.lines.filter(function (x) { return x.pid !== t.dataset.rm; }); }
    else if (t.dataset.pm) { V.method = t.dataset.pm; }
    else if (t.dataset.vc !== undefined) { V.cat = t.dataset.vc; }
    else if (t.id === "limpiar") { V.lines = []; V.payNow = ""; V.cash = ""; }
    else if (t.id === "regVenta") {
      var s = S(), tt = vTotals(), fiado = V.method === "Cuenta corriente", paid = fiado ? Math.min(tt.total, Math.max(0, +V.payNow || 0)) : tt.total, vuelto = V.method === "Efectivo" && +V.cash >= tt.total ? +V.cash - tt.total : 0;
      var items = V.lines.map(function (l) {
        if (l.free) return { pid: null, name: l.name, qty: l.qty, price: l.price, cost: Math.round(l.price / 1.45 * 100) / 100, free: true };
        var p = LS.byId(l.pid); p.stock = round2(Math.max(0, p.stock - l.qty)); return { pid: p.id, name: p.name, qty: l.qty, price: Math.round(vLinePrice(l) * 100) / 100, cost: p.cost };
      });
      s.sales.unshift({ id: "s" + Date.now(), created: new Date().toISOString(), items: items, total: tt.total, method: V.method, customer: V.cust, paid: paid });
      if (fiado && tt.total - paid > 0) { var c = cust(V.cust); c.moves = c.moves || []; c.moves.push({ date: new Date().toISOString(), type: "venta", amount: tt.total - paid, ref: "Venta mostrador" }); }
      LS.save(); A.pop(fiado ? "Fiado " + money(tt.total - paid) + " a " + cust(V.cust).name : vuelto ? "Cobrado. Vuelto " + money(vuelto) : "Venta de " + money(tt.total) + " registrada");
      V.lines = []; V.payNow = ""; V.cash = ""; V.method = "Efectivo"; V.cust = "c0"; V.q = ""; badgeLow();
      render_vender(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return;
    }
    render_vender();
  });

  /* ---------- Cuentas corrientes ---------- */
  function openCC() {
    var s = S(), list = s.customers.filter(function (c) { return c.id !== "c0"; }).sort(function (a, b) { return balance(b) - balance(a); });
    var total = list.reduce(function (a, c) { return a + Math.max(0, balance(c)); }, 0);
    var h = '<div class="hoja-h"><h3 class="display">Cuentas corrientes</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b">';
    h += '<div class="kpi am" style="margin-bottom:14px"><small>Plata en la calle (fiado)</small><b>' + money(total) + "</b></div>";
    h += list.map(function (c) {
      var bal = balance(c), od = oldestDebt(c), d = od ? daysSince(od) : 0;
      return '<div class="box"><div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div><b style="font-size:17px">' + esc(c.name) + "</b><br><small style=\"color:var(--texto-suave)\">" + (c.gremio ? "Lista gremio " + c.gremio + "% · " : "") + "Límite " + money(c.limit || 0) + "</small></div><div style=\"text-align:right\"><b style=\"font-size:20px;color:" + (bal > 0 ? "var(--rojo)" : "var(--verde)") + '">' + (bal > 0 ? money(bal) : "Al día") + "</b>" + (od ? '<br><small style="color:' + (d > 30 ? "var(--rojo)" : "var(--texto-suave)") + '">debe desde hace ' + d + " días</small>" : "") + "</div></div>" +
        (bal > 0 ? '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><input class="in" data-payin="' + c.id + '" type="number" min="0" inputmode="numeric" placeholder="Monto que paga" style="flex:1;min-width:140px"><button class="btn btn-az btn-sm" data-pay="' + c.id + '">Registrar pago</button>' + (c.phone ? '<a class="btn btn-sm" style="background:#1f9d55;color:#fff" target="_blank" rel="noopener" href="' + waLink(c.phone, "Hola " + c.name.split(/[ ,]/)[0] + ", te escribimos de Ferretería La Solución. Te recordamos que tenés un saldo de " + money(bal) + " en tu cuenta. ¡Gracias!") + '">Recordar por WhatsApp</a>' : "") + "</div>" : "") +
        ((c.moves || []).length ? '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:600;font-size:14px">Movimientos</summary>' + c.moves.slice().reverse().map(function (m) { return '<div style="display:flex;justify-content:space-between;font-size:14px;padding:4px 0;border-bottom:1px solid #eef0f3"><span>' + dmy(m.date) + " · " + esc(m.ref) + '</span><b class="' + (m.type === "pago" ? "down" : "") + '">' + (m.type === "pago" ? "− " : "") + money(m.amount) + "</b></div>"; }).join("") + "</details>" : "") + "</div>";
    }).join("");
    h += '<div class="box"><h2 class="display" style="font-size:20px">Nuevo cliente</h2><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo" style="grid-column:1/-1"><span>Nombre</span><input class="in" id="ncName"></label><label class="campo"><span>WhatsApp</span><input class="in" id="ncPhone" type="tel"></label><label class="campo"><span>Descuento gremio %</span><input class="in" id="ncG" type="number" min="0" max="50" value="0"></label><label class="campo"><span>Límite de fiado</span><input class="in" id="ncL" type="number" min="0" value="100000"></label></div><button class="btn btn-am btn-block" id="ncSave">Agregar cliente</button></div></div>';
    A.openHoja(h);
    $$("[data-pay]").forEach(function (b) { b.onclick = function () { var c = cust(b.dataset.pay), v = +$('[data-payin="' + c.id + '"]').value; if (!(v > 0)) { A.toast("Escribí el monto"); return; } c.moves.push({ date: new Date().toISOString(), type: "pago", amount: Math.min(v, balance(c)), ref: "Pago" }); LS.save(); A.pop("Pago registrado"); openCC(); }; });
    $("#ncSave").onclick = function () { var n = $("#ncName").value.trim(); if (n.length < 3) { A.toast("Escribí el nombre"); return; } S().customers.push({ id: "c" + Date.now(), name: n, phone: $("#ncPhone").value.trim(), gremio: +$("#ncG").value || 0, limit: +$("#ncL").value || 0, moves: [] }); LS.save(); A.pop("Cliente agregado"); openCC(); if (A.current() === "vender") render_vender(); };
  }

  /* ================= INVENTARIO ================= */
  var I = { tab: "stock", q: "", cat: "", sup: "", onlyLow: false, rent: false, entry: null, price: null, count: null, lblSel: null };
  R.inventario = function () {
    var h = '<div class="top"><div><h1 class="display">Inventario</h1><p>Lo que tenés, lo que entra, los precios y los conteos, todo en un lugar.</p></div><button class="btn btn-am" id="newP">+ Agregar producto</button></div>';
    h += chips("it", I.tab, [["stock", "Stock"], ["entrada", "Entró mercadería"], ["precios", "Precios"], ["conteo", "Conteo"], ["etiquetas", "Etiquetas"]]);
    h += '<div id="invBody"></div>';
    $("#p-inventario").innerHTML = h;
    $("#newP").onclick = function () { A.editProduct(null); };
    ({ stock: invStock, entrada: invEntrada, precios: invPrecios, conteo: invConteo, etiquetas: invEtiquetas })[I.tab]();
    badgeLow();
  };
  $("#p-inventario").addEventListener("click", function (e) { var c = e.target.closest("[data-it]"); if (c) { I.tab = c.dataset.it; R.inventario(); } });

  function lastSale(pid) { var s = S().sales; for (var i = 0; i < s.length; i++) if (s[i].items.some(function (x) { return x.pid === pid; })) return s[i].created; return null; }
  function invStock() {
    var all = venta(), val = all.reduce(function (a, p) { return a + p.cost * p.stock; }, 0);
    var parado = all.filter(function (p) { var l = lastSale(p.id); return !l || daysSince(l) > 30; });
    var lowL = low();
    var h = '<div class="kpis"><div class="kpi am"><small>Stock valorizado (a costo)</small><b>' + money(val) + '</b></div><div class="kpi"><small>Productos</small><b>' + all.length + '</b></div><div class="kpi"><small>Bajo el mínimo</small><b style="color:' + (lowL.length ? "var(--rojo)" : "inherit") + '">' + lowL.length + '</b></div><div class="kpi"><small>Sin ventas en 30 días</small><b>' + parado.length + "</b></div></div>";
    if (lowL.length) h += '<div class="box" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border:2px solid var(--amarillo)"><div><b>' + lowL.length + " producto" + (lowL.length > 1 ? "s" : "") + " por debajo del mínimo</b><br><small style=\"color:var(--texto-suave)\">Armamos el pedido para cada proveedor, listo para mandar por WhatsApp.</small></div><button class=\"btn btn-az\" id=\"pedido\">Ver pedido sugerido</button></div>";
    var sups = S().suppliers || LS.SUPPLIERS;
    h += '<div class="box"><div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin-bottom:8px" class="flt"><input class="in" id="iq" type="search" placeholder="Buscar por nombre, código o código de barras" value="' + esc(I.q) + '"><select class="in" id="icat"><option value="">Todas las categorías</option>' + LS.CATS.map(function (c) { return '<option value="' + c.id + '"' + (c.id === I.cat ? " selected" : "") + ">" + c.name + "</option>"; }).join("") + '</select><select class="in" id="isup"><option value="">Todos los proveedores</option>' + sups.map(function (s) { return '<option value="' + s.id + '"' + (s.id === I.sup ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") + "</select></div>";
    h += '<div class="chips"><button class="chip" id="onlyLow" aria-pressed="' + I.onlyLow + '">Solo bajo mínimo</button><button class="chip" id="rentT" aria-pressed="' + I.rent + '">Máquinas de alquiler</button></div>';
    var list = I.rent ? S().products.filter(function (p) { return p.type === "alquiler"; }) : all.filter(function (p) {
      var q = I.q.toLowerCase();
      return (!q || hit(p.name, q) || (p.barcode || "").indexOf(q) >= 0 || (p.code || "").toLowerCase().indexOf(q) >= 0) && (!I.cat || p.cat === I.cat) && (!I.sup || p.supplier === I.sup) && (!I.onlyLow || p.stock <= p.min);
    });
    h += '<table class="tbl st"><thead><tr><th>Producto</th><th>Ubicación</th><th class="num">Costo</th><th class="num">Precio</th><th class="num">Stock</th><th></th></tr></thead><tbody>' + list.map(function (p) {
      if (p.type === "alquiler") return '<tr><td><b>' + esc(p.name) + "</b><br><small style=\"color:var(--texto-suave)\">" + p.units + " unidad" + (p.units > 1 ? "es" : "") + " · " + money(p.day) + "/día</small></td><td></td><td></td><td></td><td></td><td class=\"num\"><button class=\"btn btn-ghost btn-sm\" data-ed=\"" + p.id + '">Editar</button></td></tr>';
      var isLow = p.stock <= p.min;
      return '<tr><td><b>' + esc(p.name) + '</b><br><small style="color:var(--texto-suave)">' + esc(p.code || "") + " · " + esc(sup(p.supplier).name.replace(" (ejemplo)", "")) + "</small></td><td><small>" + esc(p.loc || "") + '</small></td><td class="num">' + money(p.cost) + '</td><td class="num">' + money(p.price) + '<br><small style="color:var(--texto-suave)">' + Math.round(p.margin || 0) + '%</small></td><td class="num"><span class="stk" style="justify-content:flex-end"><button data-sm="' + p.id + '" aria-label="Restar">−</button><b class="' + (isLow ? "low" : "") + '" style="min-width:56px">' + qf(p.stock, p.um) + '</b><button data-sp="' + p.id + '" aria-label="Sumar">+</button></span></td><td class="num"><button class="btn btn-ghost btn-sm" data-ed="' + p.id + '">Editar</button></td></tr>';
    }).join("") + "</tbody></table>" + (list.length ? "" : '<p style="color:var(--texto-suave)">No hay productos con ese filtro.</p>') + "</div>";
    if (parado.length) h += '<div class="box"><h2 class="display">Plata parada en el estante</h2><p style="color:var(--texto-suave);margin-top:-4px">Productos sin ventas en 30 días. Conviene ponerlos en oferta o no volver a pedirlos.</p>' + parado.slice(0, 8).map(function (p) { return '<div class="row"><div class="ic">' + icon(p.icon, "") + '</div><div class="tx"><b>' + esc(p.name) + "</b><small>" + qf(p.stock, p.um) + " en stock</small></div><b>" + money(p.cost * p.stock) + "</b></div>"; }).join("") + "</div>";
    $("#invBody").innerHTML = h;
    var iq = $("#iq"); iq.oninput = function () { I.q = iq.value.trim(); var pos = iq.selectionStart; invStock(); var n = $("#iq"); n.focus(); n.setSelectionRange(pos, pos); };
    iq.onkeydown = function (e) { if (e.key === "Enter") { var p = findByCode(iq.value); if (p) A.editProduct(p.id); } };
    $("#icat").onchange = function (e) { I.cat = e.target.value; invStock(); };
    $("#isup").onchange = function (e) { I.sup = e.target.value; invStock(); };
    $("#onlyLow").onclick = function () { I.onlyLow = !I.onlyLow; invStock(); };
    $("#rentT").onclick = function () { I.rent = !I.rent; invStock(); };
    var pb = $("#pedido"); if (pb) pb.onclick = openPedido;
    $$("[data-ed]").forEach(function (b) { b.onclick = function () { A.editProduct(b.dataset.ed); }; });
    $$("[data-sm],[data-sp]").forEach(function (b) { b.onclick = function () { var p = LS.byId(b.dataset.sm || b.dataset.sp); p.stock = round2(Math.max(0, p.stock + (b.dataset.sp ? 1 : -1) * step(p))); S().moves.push({ date: new Date().toISOString(), pid: p.id, qty: b.dataset.sp ? step(p) : -step(p), type: "ajuste", ref: "Ajuste manual" }); LS.save(); invStock(); badgeLow(); }; });
  }

  function openPedido() {
    var bySup = {};
    low().forEach(function (p) { (bySup[p.supplier] = bySup[p.supplier] || []).push(p); });
    var sugg = function (p) { var q = Math.max(p.min * 2 - p.stock, p.min); return p.um === "u" ? Math.ceil(q) : Math.ceil(q); };
    var h = '<div class="hoja-h"><h3 class="display">Pedido sugerido</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b"><p style="margin-top:0;color:var(--texto-suave)">Sugerimos pedir lo necesario para llegar al doble del mínimo. Cambiá las cantidades si querés.</p>';
    Object.keys(bySup).forEach(function (sid) {
      var s = sup(sid), items = bySup[sid];
      h += '<div class="box" data-sup="' + sid + '"><h2 class="display" style="font-size:20px">' + esc(s.name) + "</h2>" + items.map(function (p) { return '<div class="row"><div class="tx"><b>' + esc(p.name) + "</b><small>Hay " + qf(p.stock, p.um) + " · mínimo " + qf(p.min, p.um) + '</small></div><input class="in tq" data-pq="' + p.id + '" type="number" min="0" value="' + sugg(p) + '"></div>'; }).join("") +
        '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn btn-sm" style="background:#1f9d55;color:#fff" target="_blank" rel="noopener" data-wa="' + sid + '" href="#">Mandar por WhatsApp</a><button class="btn btn-ghost btn-sm" data-cp="' + sid + '">Copiar texto</button></div></div>';
    });
    h += "</div>";
    A.openHoja(h);
    function text(sid) {
      var lines = bySup[sid].map(function (p) { var q = +$('[data-pq="' + p.id + '"]').value; return q > 0 ? "• " + q + (p.um === "m" ? " m" : p.um === "kg" ? " kg" : "") + " " + p.name + (p.code ? " (" + p.code + ")" : "") : null; }).filter(Boolean);
      return "Hola, soy de Ferretería La Solución. Quería hacer este pedido:\n" + lines.join("\n") + "\n¿Me confirmás precio y cuándo lo pueden entregar? Gracias.";
    }
    $$("[data-wa]").forEach(function (a) { a.onclick = function () { a.href = waLink(sup(a.dataset.wa).phone, text(a.dataset.wa)); }; });
    $$("[data-cp]").forEach(function (b) { b.onclick = function () { var t = text(b.dataset.cp); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = "Copiado"; }, function () { A.toast("No se pudo copiar"); }); }; });
  }

  /* ---------- Entró mercadería ---------- */
  function invEntrada() {
    var E = I.entry;
    var h = '<div class="pos two"><div style="display:grid;gap:12px"><label class="drop" id="prodDrop" style="border-color:var(--amarillo-oscuro);background:#FFFBEA"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14l3-5 2 3 3-2v5H8z"/></svg><b>Sacale una foto a los productos</b><small>Poné la mercadería en el mostrador. La IA reconoce cada cosa, cuenta y te arma la lista para aprobar.</small><input type="file" id="prodIn" accept="image/*" capture="environment" hidden></label><label class="drop" id="fotoDrop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="4"/></svg><b>Sacale una foto a la factura o al remito</b><small>La IA lee proveedor, productos, cantidades y costos. Vos revisás y confirmás.</small><input type="file" id="fotoIn" accept="image/*,application/pdf" capture="environment" hidden></label></div>' +
      '<div class="drop" style="cursor:default;text-align:left"><b style="margin-top:0">O cargalo a mano</b><small>Escaneá o buscá el producto y sumalo a la entrada.</small><div class="scan" style="margin-top:10px"><input class="in" id="enQ" type="search" placeholder="Código o nombre" list="enList"><button class="btn btn-az" id="enCam" aria-label="Escanear con la cámara">Cámara</button></div><datalist id="enList">' + venta().map(function (p) { return '<option value="' + esc(p.name) + '">'; }).join("") + "</datalist></div></div>";
    if (E && E.reading) {
      h += '<div class="box" style="margin-top:16px;display:flex;gap:16px;align-items:center"><div class="scanline" style="width:140px;height:180px;flex:0 0 auto">' + (E.img ? '<img src="' + E.img + '" alt="" style="width:100%;height:100%;object-fit:cover">' : "") + '</div><div>' + (E.kind === "productos" ? '<h2 class="display">Mirando los productos…</h2><p style="color:var(--texto-suave)">Reconociendo cada cosa, comparando con tu catálogo y contando.</p>' : '<h2 class="display">Leyendo la factura…</h2><p style="color:var(--texto-suave)">Buscando proveedor, renglones, cantidades y costos.</p>') + "</div></div>";
    } else if (E && E.lines.length) {
      var tot = E.lines.reduce(function (a, l) { return a + (l.pid && l.qty > 0 ? l.qty * l.cost : 0); }, 0);
      h += '<div class="box" style="margin-top:16px">' + (E.kind === "productos" ? '<div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">' + (E.img ? '<img src="' + E.img + '" alt="Tu foto" style="width:96px;height:96px;object-fit:cover;border-radius:12px;flex:0 0 auto">' : "") + '<div class="nota" style="margin:0;flex:1;min-width:200px">Demo: el reconocimiento está simulado y siempre muestra este ejemplo. En la versión real la IA mira tu foto, la compara con las fotos de tu catálogo y marca en amarillo lo que no está segura. Nada cambia el stock hasta que confirmás.</div></div>' : E.fromPhoto ? '<div class="nota" style="margin-top:0">Demo: la lectura de la foto está simulada. En la versión real la IA lee tu factura de verdad y marca en amarillo lo que no está segura.</div>' : "") +
        '<h2 class="display">' + (E.supplier ? esc(sup(E.supplier).name) : "Entrada de mercadería") + "</h2>" + (E.doc ? '<p style="margin-top:-6px;color:var(--texto-suave)">' + esc(E.doc) + "</p>" : "");
      h += '<table class="tbl"><thead><tr><th>Producto</th><th class="num">Cantidad</th><th class="num">Costo c/u</th><th class="num">Antes</th><th class="num">Var.</th><th></th></tr></thead><tbody>' + E.lines.map(function (l, i) {
        if (!l.pid) return '<tr style="background:#EEF3FF"><td colspan="6"><b>' + esc(l.seen) + '</b><br><small style="color:var(--azul)">No está en tu catálogo. ¿Lo agregás?</small><div style="display:flex;gap:8px;margin-top:8px"><button class="btn btn-az btn-sm" data-enew="' + i + '">Agregar al catálogo</button><button class="btn btn-ghost btn-sm" data-edel="' + i + '">Ignorar</button></div></td></tr>';
        var p = LS.byId(l.pid), v = p.cost ? (l.cost / p.cost - 1) * 100 : 0, miss = !(l.qty > 0);
        var alt = l.alts && l.alts.length ? '<br><select class="in" data-ealt="' + i + '" style="margin-top:6px;padding:6px 8px;font-size:13px;width:auto;max-width:100%">' + [l.pid].concat(l.alts.filter(function (x) { return x !== l.pid; })).map(function (id) { return '<option value="' + id + '"' + (id === l.pid ? " selected" : "") + ">" + esc(LS.byId(id).name) + "</option>"; }).join("") + "</select>" : "";
        return '<tr' + (l.unsure || miss ? ' style="background:#FFF7CC"' : "") + "><td><b>" + esc(p.name) + "</b>" + (l.conf ? ' <small style="color:var(--texto-suave)">' + Math.round(l.conf * 100) + "% seguro</small>" : "") + (l.why ? '<br><small class="flag">' + esc(l.why) + "</small>" : l.unsure ? '<br><small class="flag">Revisá: no estoy seguro</small>' : "") + alt + '</td><td class="num"><input class="in tq" data-eq="' + i + '" type="number" min="0" step="any" inputmode="decimal" placeholder="' + (p.um === "kg" ? "kg" : p.um === "m" ? "m" : "") + '" value="' + (miss ? "" : l.qty) + '">' + (p.um !== "u" ? '<br><small style="color:var(--texto-suave)">' + p.um + "</small>" : "") + '</td><td class="num"><input class="in tq" style="width:100px" data-ec="' + i + '" type="number" min="0" step="any" value="' + l.cost + '"></td><td class="num">' + money(p.cost) + '</td><td class="num ' + (v > 0.5 ? "up" : v < -0.5 ? "down" : "") + '">' + (Math.abs(v) < 0.5 ? "=" : (v > 0 ? "+" : "") + v.toFixed(1) + "%") + '</td><td class="num"><button class="btn btn-ghost btn-sm" data-edel="' + i + '" aria-label="Quitar">×</button></td></tr>';
      }).join("") + "</tbody></table>";
      h += '<label style="display:flex;gap:8px;align-items:center;margin:12px 0;font-weight:600"><input type="checkbox" id="keepM"' + (E.keep ? " checked" : "") + "> Mantener mi margen (si subió el costo, sube el precio de venta)</label>";
      var faltan = E.lines.filter(function (l) { return l.pid && !(l.qty > 0); }).length, nuevos = E.lines.filter(function (l) { return !l.pid; }).length;
      if (faltan || nuevos) h += '<div class="nota">' + (faltan ? "Te falta poner la cantidad de " + faltan + " renglón" + (faltan > 1 ? "es" : "") + ". " : "") + (nuevos ? "Hay " + nuevos + " producto" + (nuevos > 1 ? "s" : "") + " que no está en tu catálogo. " : "") + "Lo que quede sin completar no se carga.</div>";
      h += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><b style="font-size:18px">' + (E.kind === "productos" ? "Total a costo " : "Total de la factura ") + money(tot) + '</b><div style="display:flex;gap:8px"><button class="btn btn-ghost" id="enCancel">Descartar</button><button class="btn btn-am" id="enOk">Confirmar entrada</button></div></div></div>';
    }
    var hist = S().moves.filter(function (m) { return m.type === "entrada"; });
    var groups = {}; hist.forEach(function (m) { (groups[m.ref] = groups[m.ref] || { date: m.date, n: 0, val: 0 }); groups[m.ref].n++; groups[m.ref].val += m.qty * (m.cost || 0); });
    h += '<div class="box" style="margin-top:16px"><h2 class="display">Últimas entradas</h2>' + (Object.keys(groups).length ? Object.keys(groups).reverse().map(function (k) { var g = groups[k]; return '<div class="row"><div class="ic az">' + icon("bag", "") + '</div><div class="tx"><b>' + esc(k) + "</b><small>" + dmy(g.date) + " · " + g.n + " producto" + (g.n > 1 ? "s" : "") + "</small></div><b>" + money(g.val) + "</b></div>"; }).join("") : '<p style="color:var(--texto-suave)">Todavía no cargaste entradas. Probá sacándole una foto a cualquier papel para ver cómo funciona.</p>') + "</div>";
    $("#invBody").innerHTML = h;
    $("#fotoIn").onchange = function (e) { var f = e.target.files[0]; if (!f) return; readInvoice(f); };
    $("#prodIn").onchange = function (e) { var f = e.target.files[0]; if (!f) return; readProducts(f); };
    var dz = $("#fotoDrop");
    dz.ondragover = function (e) { e.preventDefault(); dz.classList.add("over"); };
    dz.ondragleave = function () { dz.classList.remove("over"); };
    dz.ondrop = function (e) { e.preventDefault(); dz.classList.remove("over"); if (e.dataTransfer.files[0]) readInvoice(e.dataTransfer.files[0]); };
    var enQ = $("#enQ");
    function addManual(p) { if (!p) { A.toast("No encontré ese producto"); return; } I.entry = I.entry && !I.entry.reading ? I.entry : { lines: [], keep: true }; I.entry.lines.push({ pid: p.id, qty: p.um === "u" ? 1 : 10, cost: p.cost }); invEntrada(); }
    enQ.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); var p = findByCode(enQ.value) || venta().filter(function (x) { return x.name.toLowerCase() === enQ.value.trim().toLowerCase(); })[0]; addManual(p); } };
    enQ.onchange = function () { var p = venta().filter(function (x) { return x.name === enQ.value; })[0]; if (p) addManual(p); };
    $("#enCam").onclick = function () { openCamera(function (code) { addManual(findByCode(code)); }); };
    if (E && E.lines) {
      $$("[data-eq]").forEach(function (inp) { inp.onchange = function () { var l = E.lines[+inp.dataset.eq]; l.qty = round2(+String(inp.value).replace(",", ".") || 0); if (l.qty > 0 && l.ask) { l.why = ""; l.unsure = false; } invEntrada(); }; });
      $$("[data-ec]").forEach(function (inp) { inp.onchange = function () { E.lines[+inp.dataset.ec].cost = round2(+inp.value || 0); E.lines[+inp.dataset.ec].unsure = false; invEntrada(); }; });
      $$("[data-edel]").forEach(function (b) { b.onclick = function () { E.lines.splice(+b.dataset.edel, 1); invEntrada(); }; });
      $$("[data-ealt]").forEach(function (sel) { sel.onchange = function () { var l = E.lines[+sel.dataset.ealt], np = LS.byId(sel.value); l.pid = np.id; l.cost = np.cost; l.unsure = false; l.why = ""; l.conf = 0; invEntrada(); }; });
      $$("[data-enew]").forEach(function (b) { b.onclick = function () { var l = E.lines[+b.dataset.enew]; E.lines.splice(+b.dataset.enew, 1); invEntrada(); A.editProduct(null, { id: "n" + Date.now(), name: l.seen, cat: l.cat || "herramientas", icon: "wrench", price: 0, stock: 0, day: 0, week: 0, deposit: 0, units: 1 }); }; });
      var km = $("#keepM"); if (km) km.onchange = function () { E.keep = km.checked; };
      var ok = $("#enOk"); if (ok) ok.onclick = confirmEntry;
      var cn = $("#enCancel"); if (cn) cn.onclick = function () { I.entry = null; invEntrada(); };
    }
  }
  // Simulación del reconocimiento de productos por foto (en la versión real: IA con visión contra el catálogo)
  var PHOTO_SETS = [
    [{ pid: "p4", qty: 1, conf: 0.74, alts: ["p30"], why: "¿Carpintero o galponero? Elegí el correcto." },
     { pid: "p29", qty: 1, conf: 0.97 },
     { pid: "p28", qty: 0, conf: 0.91, ask: 1, why: "Veo unos 50 clavos sueltos. Contar piezas chicas con una foto no es exacto: pesalos y poné los kg." },
     { seen: "Nivel de aluminio 40 cm", cat: "herramientas" }],
    [{ pid: "p11", qty: 6, conf: 0.95 },
     { pid: "p14", qty: 4, conf: 0.92 },
     { pid: "p17", qty: 3, conf: 0.68, why: "Las cajitas se tapan entre sí. Contalas: pueden ser 3 o 4." },
     { pid: "p25", qty: 0, conf: 0.88, ask: 1, why: "Es una bolsa cerrada. Fijate en la etiqueta cuántos tornillos trae." }]
  ];
  function readProducts(file) {
    var url = /^image\//.test(file.type) ? URL.createObjectURL(file) : "";
    I.entry = { reading: true, kind: "productos", img: url, lines: [] }; invEntrada();
    setTimeout(function () {
      var set = PHOTO_SETS[(I.photoN = (I.photoN || 0) + 1) % PHOTO_SETS.length === 1 ? 0 : 1] || PHOTO_SETS[0];
      I.entry = { kind: "productos", img: url, doc: "Foto de productos · " + dmy(new Date().toISOString()), keep: true, lines: set.map(function (x) {
        if (!x.pid) return { seen: x.seen, cat: x.cat };
        var p = LS.byId(x.pid); return { pid: p.id, qty: x.qty, cost: p.cost, conf: x.conf, alts: x.alts, why: x.why || "", ask: x.ask, unsure: x.conf < 0.8 && !x.ask };
      }) };
      invEntrada(); A.toast("Reconocí " + set.length + " cosas. Lo amarillo, revisalo.");
    }, reduce ? 300 : 2000);
  }
  function readInvoice(file) {
    var url = /^image\//.test(file.type) ? URL.createObjectURL(file) : "";
    I.entry = { reading: true, img: url, lines: [] }; invEntrada();
    setTimeout(function () {
      // Simulación: arma la factura del proveedor que más faltantes tiene
      var lows = low(), sid = lows.length ? lows[0].supplier : "s3";
      var items = venta().filter(function (p) { return p.supplier === sid; }).slice(0, 5);
      var n = 184 + S().moves.filter(function (m) { return m.type === "entrada"; }).length;
      I.entry = { fromPhoto: true, supplier: sid, doc: "Factura A 0003-" + String(n).padStart(8, "0") + " · leída de la foto", keep: true, lines: items.map(function (p, i) {
        var q = Math.max(p.min * 2 - p.stock, p.um === "u" ? 6 : 20); q = p.um === "u" ? Math.ceil(q) : Math.ceil(q / 10) * 10;
        return { pid: p.id, qty: q, cost: Math.round(p.cost * (i === 2 ? 1 : 1.07) * 100) / 100, unsure: i === 3 };
      }) };
      invEntrada();
    }, reduce ? 300 : 1800);
  }
  function confirmEntry() {
    var E = I.entry, ref = E.kind === "productos" ? "Foto de productos " + dmy(new Date().toISOString()) : E.doc ? E.doc.split(" · ")[0] + " · " + sup(E.supplier).name.replace(" (ejemplo)", "") : "Carga manual " + dmy(new Date().toISOString());
    var changed = 0;
    E.lines.forEach(function (l) {
      var p = l.pid && LS.byId(l.pid); if (!p || !(l.qty > 0)) return;
      p.stock = round2(p.stock + l.qty);
      if (l.cost > 0 && Math.abs(l.cost - p.cost) > 0.005) { p.cost = l.cost; if (E.keep) { p.price = LS.priceFromCost(p.cost, p.margin || 45, p.cost < 200 ? 1 : 10); p.priceDate = today(); changed++; } else p.margin = Math.round((p.price / p.cost - 1) * 1000) / 10; }
      S().moves.push({ date: new Date().toISOString(), pid: p.id, qty: l.qty, cost: l.cost, type: "entrada", ref: ref });
    });
    LS.save(); I.entry = null; A.pop("Stock actualizado" + (changed ? " · " + changed + " precio" + (changed > 1 ? "s" : "") + " nuevo" + (changed > 1 ? "s" : "") : "")); badgeLow(); invEntrada();
    if (changed) setTimeout(function () { A.toast("Tenés " + changed + " etiqueta" + (changed > 1 ? "s" : "") + " para reimprimir en Etiquetas"); }, 1100);
  }

  /* ---------- Precios ---------- */
  function invPrecios() {
    var P = I.price, sups = S().suppliers || LS.SUPPLIERS;
    var h = '<div class="box"><h2 class="display">Lista de precios del proveedor</h2><p style="margin-top:-4px;color:var(--texto-suave)">Subí el Excel o CSV tal como te lo manda. Encontramos cada producto por código, vemos cuánto subió y te mostramos todo antes de cambiar nada.</p>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo"><span>Proveedor</span><select class="in" id="plSup">' + sups.map(function (s) { return '<option value="' + s.id + '"' + (P && P.sup === s.id ? " selected" : "") + ">" + esc(s.name) + "</option>"; }).join("") + '</select></label><label class="campo"><span>Archivo (Excel o CSV)</span><input class="in" id="plFile" type="file" accept=".xlsx,.xls,.csv,text/csv"></label></div>' +
      '<button class="btn btn-ghost btn-sm" id="plDemo">Probar con una lista de ejemplo</button></div>';
    if (P && P.rows) {
      var rows = previewRows(P), changes = rows.filter(function (r) { return r.p && r.newCost !== r.p.cost; }), flagged = rows.filter(function (r) { return r.flag; }).length, unmatched = P.rows.length - rows.length;
      h += '<div class="box"><h2 class="display">Vista previa · ' + changes.length + " cambio" + (changes.length !== 1 ? "s" : "") + "</h2>";
      h += '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px" class="flt"><label class="campo"><span>Columna del código</span><select class="in" id="plCode">' + P.headers.map(function (x, i) { return '<option value="' + i + '"' + (i === P.ci ? " selected" : "") + ">" + esc(x || "Columna " + (i + 1)) + "</option>"; }).join("") + '</select></label><label class="campo"><span>Columna del precio</span><select class="in" id="plPrice">' + P.headers.map(function (x, i) { return '<option value="' + i + '"' + (i === P.pi ? " selected" : "") + ">" + esc(x || "Columna " + (i + 1)) + "</option>"; }).join("") + '</select></label><label class="campo"><span>Qué hago con el precio de venta</span><select class="in" id="plRule"><option value="margin"' + (P.rule === "margin" ? " selected" : "") + '>Mantener mi margen</option><option value="price"' + (P.rule === "price" ? " selected" : "") + '>Dejar el precio igual</option></select></label><label class="campo"><span>Redondear a</span><select class="in" id="plRound">' + [1, 10, 50, 100].map(function (r) { return '<option value="' + r + '"' + (r === P.round ? " selected" : "") + ">$ " + r + "</option>"; }).join("") + "</select></label></div>";
      h += '<label style="display:flex;gap:8px;align-items:center;font-weight:600;margin-bottom:10px"><input type="checkbox" id="plIva"' + (P.iva ? " checked" : "") + "> La lista trae los precios con IVA (le saco el 21%)" + (P.ivaGuess ? ' <span class="badge b-am">lo detectamos en la columna</span>' : "") + "</label>";
      if (flagged) h += '<div class="nota" style="color:var(--rojo)">' + flagged + " producto" + (flagged > 1 ? "s cambian" : " cambia") + " 3 veces o más. Puede ser un precio por caja en vez de por unidad: revisalo antes de aplicar.</div>";
      h += '<table class="tbl"><thead><tr><th>Producto</th><th class="num">Costo antes</th><th class="num">Costo nuevo</th><th class="num">Var.</th><th class="num">Precio venta</th></tr></thead><tbody>' + rows.map(function (r) {
        var v = (r.newCost / r.p.cost - 1) * 100;
        return "<tr" + (r.flag ? ' style="background:#fde8e8"' : "") + "><td><b>" + esc(r.p.name) + "</b>" + (r.flag ? ' <span class="flag">revisar</span>' : "") + '<br><small style="color:var(--texto-suave)">' + esc(r.code) + '</small></td><td class="num">' + money(r.p.cost) + '</td><td class="num"><b>' + money(r.newCost) + '</b></td><td class="num ' + (v > 0.5 ? "up" : v < -0.5 ? "down" : "") + '">' + (Math.abs(v) < 0.5 ? "=" : (v > 0 ? "+" : "") + v.toFixed(1) + "%") + '</td><td class="num">' + (r.newPrice !== r.p.price ? '<s style="color:var(--texto-suave)">' + money(r.p.price) + "</s> " : "") + "<b>" + money(r.newPrice) + "</b></td></tr>";
      }).join("") + "</tbody></table>";
      if (unmatched) h += '<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">' + unmatched + " renglón" + (unmatched > 1 ? "es" : "") + " de la lista no coinciden con tus productos</summary>" + P.rows.filter(function (r) { return !matchRow(r, P); }).slice(0, 30).map(function (r) { return '<div style="font-size:13px;padding:3px 0">' + esc(r.join(" · ")) + "</div>"; }).join("") + "</details>";
      h += '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button class="btn btn-ghost" id="plCancel">Descartar</button><button class="btn btn-am" id="plApply"' + (changes.length ? "" : " disabled") + ">Aplicar " + changes.length + " cambio" + (changes.length !== 1 ? "s" : "") + "</button></div></div>";
    }
    h += '<div class="box"><h2 class="display">Aumento general</h2><p style="margin-top:-4px;color:var(--texto-suave)">Cuando un proveedor avisa "aumentamos 8% todo" y no manda lista. Sube costo y precio en la misma proporción, así el margen queda igual.</p><div style="display:grid;grid-template-columns:1fr 1fr 120px;gap:10px" class="flt"><label class="campo"><span>Proveedor</span><select class="in" id="auSup"><option value="">Todos</option>' + sups.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + "</option>"; }).join("") + '</select></label><label class="campo"><span>Categoría</span><select class="in" id="auCat"><option value="">Todas</option>' + LS.CATS.map(function (c) { return '<option value="' + c.id + '">' + c.name + "</option>"; }).join("") + '</select></label><label class="campo"><span>Aumento %</span><input class="in" id="auPct" type="number" step="any" inputmode="decimal" placeholder="8"></label></div><p id="auPrev" style="color:var(--texto-suave);margin:0 0 10px"></p><button class="btn btn-az" id="auApply" disabled>Aplicar aumento</button></div>';
    $("#invBody").innerHTML = h;
    $("#plFile").onchange = function (e) { var f = e.target.files[0]; if (f) loadPriceFile(f, $("#plSup").value); };
    $("#plDemo").onclick = function () { var sid = $("#plSup").value; setPriceData(sampleList(sid), sid); };
    $("#plSup").onchange = function (e) { if (I.price) { I.price.sup = e.target.value; invPrecios(); } };
    if (P && P.rows) {
      $("#plCode").onchange = function (e) { P.ci = +e.target.value; invPrecios(); };
      $("#plPrice").onchange = function (e) { P.pi = +e.target.value; invPrecios(); };
      $("#plRule").onchange = function (e) { P.rule = e.target.value; invPrecios(); };
      $("#plRound").onchange = function (e) { P.round = +e.target.value; invPrecios(); };
      $("#plIva").onchange = function (e) { P.iva = e.target.checked; invPrecios(); };
      $("#plCancel").onclick = function () { I.price = null; invPrecios(); };
      $("#plApply").onclick = function () {
        var n = 0; previewRows(P).forEach(function (r) { if (r.newCost === r.p.cost) return; r.p.cost = r.newCost; if (r.newPrice !== r.p.price) { r.p.price = r.newPrice; r.p.priceDate = today(); } r.p.margin = Math.round((r.p.price / r.p.cost - 1) * 1000) / 10; n++; });
        LS.save(); I.price = null; A.pop(n + " precio" + (n !== 1 ? "s" : "") + " actualizado" + (n !== 1 ? "s" : "")); invPrecios();
        setTimeout(function () { A.toast("Reimprimí las etiquetas que cambiaron en Etiquetas"); }, 1100);
      };
    }
    function auList() { var sid = $("#auSup").value, cat = $("#auCat").value; return venta().filter(function (p) { return (!sid || p.supplier === sid) && (!cat || p.cat === cat); }); }
    function auPrev() { var pct = +$("#auPct").value, l = auList(); $("#auApply").disabled = !(pct && l.length); if (!pct) { $("#auPrev").textContent = "Afecta " + l.length + " productos."; return; } var p = l[0]; $("#auPrev").textContent = "Afecta " + l.length + " productos." + (p ? " Ejemplo: " + p.name + " pasa de " + money(p.price) + " a " + money(LS.priceFromCost(p.cost * (1 + pct / 100), p.margin, p.cost < 200 ? 1 : 10)) + "." : ""); }
    ["#auSup", "#auCat", "#auPct"].forEach(function (id) { $(id).oninput = auPrev; $(id).onchange = auPrev; }); auPrev();
    $("#auApply").onclick = function () { var b = this, pct = +$("#auPct").value, l = auList(); A.twice(b, "Tocá de nuevo para aumentar " + l.length + " productos", function () { l.forEach(function (p) { p.cost = round2(p.cost * (1 + pct / 100)); p.price = LS.priceFromCost(p.cost, p.margin, p.cost < 200 ? 1 : 10); p.priceDate = today(); }); LS.save(); A.pop("Aumento de " + pct + "% aplicado a " + l.length + " productos"); invPrecios(); }); };
  }
  function matchRow(r, P) {
    var code = String(r[P.ci] || "").trim(); if (!code) return null;
    return venta().filter(function (p) { return p.barcode === code || (p.code || "").toLowerCase() === code.toLowerCase() || (p.supCode && p.supCode === code); })[0] || null;
  }
  function parseNum(v) { if (typeof v === "number") return v; v = String(v || "").replace(/[^\d,.-]/g, ""); if (/,\d{1,2}$/.test(v)) v = v.replace(/\./g, "").replace(",", "."); else v = v.replace(/,/g, ""); return parseFloat(v) || 0; }
  function previewRows(P) {
    var out = [];
    P.rows.forEach(function (r) {
      var p = matchRow(r, P); if (!p) return;
      var c = parseNum(r[P.pi]); if (!(c > 0)) return;
      if (P.iva) c = c / 1.21;
      c = Math.round(c * 100) / 100;
      var newPrice = P.rule === "margin" ? LS.priceFromCost(c, p.margin || 45, p.cost < 200 && P.round > 1 ? 1 : P.round) : p.price;
      var ratio = c / p.cost;
      out.push({ p: p, code: String(r[P.ci]), newCost: c, newPrice: newPrice, flag: ratio >= 3 || ratio <= 1 / 3 });
    });
    return out;
  }
  function setPriceData(table, sid) {
    var hi = 0; for (var i = 0; i < Math.min(table.length, 10); i++) if (table[i].filter(function (x) { return String(x).trim(); }).length >= 2 && table[i].some(function (x) { return /[a-z]/i.test(String(x)) && !/^\d+$/.test(String(x)); }) && table[i].some(function (x) { return /c[oó]d|art|ean|barra|sku|precio|costo|lista/i.test(String(x)); })) { hi = i; break; }
    var headers = table[hi].map(String), rows = table.slice(hi + 1).filter(function (r) { return r.some(function (x) { return String(x).trim(); }); });
    var ci = headers.findIndex(function (x) { return /ean|barra/i.test(x); }); if (ci < 0) ci = headers.findIndex(function (x) { return /c[oó]d|art|sku/i.test(x); }); if (ci < 0) ci = 0;
    var pi = headers.findIndex(function (x) { return /costo|neto|p\.? ?lista|precio/i.test(x); }); if (pi < 0) pi = headers.length - 1;
    var ivaGuess = /iva|final/i.test(headers[pi] || "");
    I.price = { sup: sid, headers: headers, rows: rows, ci: ci, pi: pi, rule: "margin", round: 10, iva: ivaGuess, ivaGuess: ivaGuess };
    invPrecios();
  }
  function loadPriceFile(f, sid) {
    if (/\.csv$/i.test(f.name) || f.type === "text/csv") {
      var rd = new FileReader(); rd.onload = function () { setPriceData(parseCSV(String(rd.result)), sid); }; rd.readAsText(f, "utf-8"); return;
    }
    function go() { var rd = new FileReader(); rd.onload = function () { try { var wb = window.XLSX.read(new Uint8Array(rd.result), { type: "array" }); var ws = wb.Sheets[wb.SheetNames[0]]; setPriceData(window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "" }), sid); } catch (e) { A.toast("No pude leer ese Excel. Probá guardarlo como CSV."); } }; rd.readAsArrayBuffer(f); }
    if (window.XLSX) go(); else { A.toast("Abriendo el Excel…"); var sc = document.createElement("script"); sc.src = "vendor/xlsx.full.min.js"; sc.onload = go; sc.onerror = function () { A.toast("No pude abrir Excel acá. Probá con CSV."); }; document.head.appendChild(sc); }
  }
  function parseCSV(t) {
    var sep = (t.split("\n")[0].match(/;/g) || []).length > (t.split("\n")[0].match(/,/g) || []).length ? ";" : ",";
    return t.split(/\r?\n/).map(function (line) { var out = [], cur = "", q = false; for (var i = 0; i < line.length; i++) { var ch = line[i]; if (ch === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; } else if (ch === sep && !q) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out; });
  }
  function sampleList(sid) {
    var items = venta().filter(function (p) { return p.supplier === sid; });
    var rows = [["LISTA DE PRECIOS " + sup(sid).name.toUpperCase(), "", "", ""], ["Vigencia desde " + new Date().toLocaleDateString("es-AR"), "", "", ""], ["Cód. EAN", "Descripción", "Unidad", "P. Lista c/IVA"]];
    items.forEach(function (p, i) { var c = p.cost * (i === 1 ? 1 : 1.09) * 1.21; if (i === items.length - 1 && items.length > 2) c = p.cost * 10 * 1.21; rows.push([p.barcode, p.name.toUpperCase(), p.um === "u" ? "UN" : p.um.toUpperCase(), c.toFixed(2).replace(".", ",")]); });
    rows.push(["7790000000017", "ARTICULO QUE NO TENES CARGADO", "UN", "12345,00"]);
    return rows;
  }

  /* ---------- Conteo ---------- */
  function zones() { var z = {}; venta().forEach(function (p) { var k = (p.loc || "Sin ubicación").split(" · ")[0]; z[k] = 1; }); return Object.keys(z).sort(); }
  function nextZone() {
    var last = {}; S().counts.forEach(function (c) { if (!last[c.zone] || c.date > last[c.zone]) last[c.zone] = c.date; });
    return zones().sort(function (a, b) { return (last[a] || "") < (last[b] || "") ? -1 : 1; })[0];
  }
  function invConteo() {
    var C = I.count;
    if (!C) C = I.count = { zone: nextZone(), vals: {}, prop: {}, done: false };
    var items = venta().filter(function (p) { return (p.loc || "Sin ubicación").split(" · ")[0] === C.zone; });
    var counted = items.filter(function (p) { return C.vals[p.id] !== undefined && C.vals[p.id] !== ""; }).length;
    var h = '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><h2 class="display" style="margin:0">Hoy toca: ' + esc(C.zone) + '</h2><small style="color:var(--texto-suave)">Elegimos la zona que hace más tiempo que no se cuenta. Son 10 minutos.</small></div><select class="in" id="cZone" style="width:auto">' + zones().map(function (z) { return '<option' + (z === C.zone ? " selected" : "") + ">" + esc(z) + "</option>"; }).join("") + "</select></div>";
    h += '<div style="height:8px;background:#eef0f3;border-radius:4px;margin:14px 0 6px;overflow:hidden"><i style="display:block;height:100%;width:' + (items.length ? counted / items.length * 100 : 0) + '%;background:var(--verde);transition:width .4s var(--ease)"></i></div><small style="color:var(--texto-suave)">' + counted + " de " + items.length + " contados</small>";
    h += '<label class="btn btn-am btn-block" style="margin:14px 0 4px;cursor:pointer" id="shelfBtn">' + (C.shelfReading ? "Mirando el estante…" : "Sacale una foto al estante y la IA propone las cantidades") + '<input type="file" id="shelfIn" accept="image/*" capture="environment" hidden></label>';
    h += items.map(function (p) {
      var v = C.vals[p.id], d = v === undefined || v === "" ? null : round2(+v - p.stock);
      return '<div class="row cnt-row"><div class="ic">' + icon(p.icon, "") + '</div><div class="tx"><b>' + esc(p.name) + "</b><small>" + esc(p.loc) + " · el sistema dice <b>" + qf(p.stock, p.um) + "</b>" + (d === null ? "" : d === 0 ? ' · <span class="diff-0">coincide</span>' : ' · <span class="diff-n">' + (d > 0 ? "sobran " : "faltan ") + qf(Math.abs(d), p.um) + "</span>") + "</small>" + (C.why && C.why[p.id] ? '<small class="flag" style="display:block">' + esc(C.why[p.id]) + "</small>" : "") + "</div>" +
        '<label class="btn btn-ghost btn-sm" style="cursor:pointer" title="Contar con foto">Foto<input type="file" accept="image/*" capture="environment" hidden data-cf="' + p.id + '"></label><input class="in' + (C.prop[p.id] ? " prop" : "") + '" data-cv="' + p.id + '" type="number" min="0" step="any" inputmode="decimal" placeholder="¿Cuántos?" value="' + (v === undefined ? "" : esc(v)) + '" aria-label="Cantidad contada de ' + esc(p.name) + '"></div>';
    }).join("");
    h += '<div class="nota">Tornillos, tarugos y clavos: contá las cajas cerradas y pesá lo suelto. "Foto" propone un número con IA (simulado en la demo): revisalo siempre, porque contar muchas piezas amontonadas con una foto todavía falla.</div>';
    var diffs = items.filter(function (p) { var v = C.vals[p.id]; return v !== undefined && v !== "" && round2(+v) !== p.stock; });
    var val = diffs.reduce(function (a, p) { return a + (round2(+C.vals[p.id]) - p.stock) * p.cost; }, 0);
    h += '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:10px"><b>' + (diffs.length ? diffs.length + " diferencia" + (diffs.length > 1 ? "s" : "") + " · " + (val < 0 ? "faltante " : "sobrante ") + money(Math.abs(val)) : counted ? "Todo coincide hasta ahora" : "") + '</b><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + (diffs.length ? '<select class="in" id="cWhy" style="width:auto"><option>Venta sin registrar</option><option>Rotura o falla</option><option>Error de carga</option><option>Robo o pérdida</option></select>' : "") + '<button class="btn btn-am" id="cDone"' + (counted ? "" : " disabled") + ">" + (diffs.length ? "Ajustar stock y terminar" : "Terminar conteo") + "</button></div></div></div>";
    h += '<div class="box"><h2 class="display">Conteos anteriores</h2>' + S().counts.slice().reverse().map(function (c) { return '<div class="row"><div class="ic">' + icon("tape", "") + '</div><div class="tx"><b>' + esc(c.zone) + " · " + dmy(c.date) + "</b><small>" + c.items + " productos" + (c.note ? " · " + esc(c.note) : "") + '</small></div><b class="' + (c.diffValue < 0 ? "up" : c.diffValue > 0 ? "" : "down") + '">' + (c.diffValue ? (c.diffValue < 0 ? "− " : "+ ") + money(Math.abs(c.diffValue)) : "Sin diferencias") + "</b></div>"; }).join("") + "</div>";
    $("#invBody").innerHTML = h;
    $("#cZone").onchange = function (e) { I.count = { zone: e.target.value, vals: {}, prop: {}, why: {} }; invConteo(); };
    $$("[data-cv]").forEach(function (inp) { inp.onchange = function () { C.vals[inp.dataset.cv] = inp.value; delete C.prop[inp.dataset.cv]; if (C.why) delete C.why[inp.dataset.cv]; invConteo(); }; });
    $("#shelfIn").onchange = function (e) {
      if (!e.target.files[0]) return; C.shelfReading = true; invConteo();
      setTimeout(function () {
        C.shelfReading = false; C.why = C.why || {}; var n = 0;
        items.forEach(function (p, i) {
          if (C.vals[p.id] !== undefined && C.vals[p.id] !== "") return;
          if (p.um !== "u") { C.why[p.id] = "Va suelto por " + (p.um === "kg" ? "kilo: pesalo" : "metro: medilo") + ". La foto no sirve para esto."; return; }
          if (p.stock > 60) { C.why[p.id] = "Hay muchos y se tapan. Contá las cajas cerradas."; return; }
          var off = i % 3 === 1 ? -1 : 0; C.vals[p.id] = Math.max(0, Math.round(p.stock + off)); C.prop[p.id] = 1; n++;
          if (off) C.why[p.id] = "No estoy seguro: puede haber uno atrás. Revisalo.";
        });
        invConteo(); A.toast(n ? "La IA propuso " + n + " cantidades. Revisá las amarillas." : "No encontré nada para contar con la foto.");
      }, reduce ? 300 : 1800);
    };
    $$("[data-cf]").forEach(function (inp) { inp.onchange = function () { var p = LS.byId(inp.dataset.cf), lbl = inp.parentNode; lbl.textContent = "Contando…"; setTimeout(function () { var guess = p.um === "u" ? Math.max(0, Math.round(p.stock + (Math.random() < .5 ? 0 : (Math.random() < .5 ? -1 : 1) * Math.ceil(p.stock * 0.06)))) : round2(p.stock); C.vals[p.id] = guess; C.prop[p.id] = 1; invConteo(); A.toast("La IA propone " + qf(guess, p.um) + ". Revisalo y corregí si hace falta."); }, reduce ? 200 : 1200); }; });
    var done = $("#cDone"); if (done) done.onclick = function () {
      var why = $("#cWhy") ? $("#cWhy").value : "";
      diffs.forEach(function (p) { var nv = round2(+C.vals[p.id]); S().moves.push({ date: new Date().toISOString(), pid: p.id, qty: round2(nv - p.stock), type: "ajuste", ref: "Conteo " + C.zone + " · " + why }); p.stock = nv; });
      S().counts.push({ id: "k" + Date.now(), date: today(), zone: C.zone, items: counted, diffValue: Math.round(val), note: diffs.length ? why : "" });
      LS.save(); A.pop(diffs.length ? "Stock ajustado" : "Conteo guardado"); I.count = null; badgeLow(); invConteo();
    };
  }

  /* ---------- Etiquetas ---------- */
  function invEtiquetas() {
    var s = S(), changed = venta().filter(function (p) { return p.priceDate && p.priceDate > (s.labelsPrinted || ""); });
    if (!I.lblSel) { I.lblSel = {}; changed.forEach(function (p) { I.lblSel[p.id] = 1; }); }
    var sel = venta().filter(function (p) { return I.lblSel[p.id]; });
    var h = '<div class="box"><h2 class="display">Etiquetas de góndola</h2><p style="margin-top:-4px;color:var(--texto-suave)">' + (changed.length ? "Hay " + changed.length + " producto" + (changed.length > 1 ? "s" : "") + " con precio nuevo desde la última impresión. Ya están elegidos." : "No hay precios nuevos desde la última impresión. Elegí los que quieras.") + '</p><div class="scan"><input class="in" id="lbQ" type="search" placeholder="Agregar producto por nombre o código" list="lbList"><button class="btn btn-ghost" id="lbAll">Todos</button><button class="btn btn-ghost" id="lbNone">Ninguno</button></div><datalist id="lbList">' + venta().map(function (p) { return '<option value="' + esc(p.name) + '">'; }).join("") + "</datalist>";
    h += '<div style="display:flex;justify-content:space-between;align-items:center;margin:8px 0 12px;flex-wrap:wrap;gap:8px"><b>' + sel.length + ' etiqueta' + (sel.length !== 1 ? "s" : "") + '</b><button class="btn btn-am" id="lbPrint"' + (sel.length ? "" : " disabled") + ">Imprimir etiquetas</button></div>";
    h += '<div id="printArea"><div class="lbls">' + sel.map(function (p) {
      return '<div class="lbl"><div class="n">' + esc(p.name) + '</div><div class="p">' + money(p.price) + (p.um !== "u" ? " <small>el " + (p.um === "m" ? "metro" : "kg") + "</small>" : "") + "</div>" + (p.qtyPrice ? '<div class="q">Desde ' + p.qtyPrice.min + " u: " + money(p.qtyPrice.price) + " c/u</div>" : '<div class="q">&nbsp;</div>') + '<svg class="bc" data-bc="' + esc(p.barcode || "") + '"></svg><div class="f"><span>' + esc(p.code || "") + "</span><span>Precio al " + (p.priceDate ? dmy(p.priceDate) : "") + "</span></div></div>";
    }).join("") + "</div></div>";
    h += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:14px">' + sel.map(function (p) { return '<button class="chip" data-lbx="' + p.id + '" aria-pressed="true">' + esc(p.name) + " ×</button>"; }).join("") + "</div></div>";
    $("#invBody").innerHTML = h;
    drawBarcodes();
    var q = $("#lbQ"); q.onchange = q.onkeydown = function (e) { if (e.type === "keydown" && e.key !== "Enter") return; var p = findByCode(q.value) || venta().filter(function (x) { return x.name === q.value.trim(); })[0]; if (p) { I.lblSel[p.id] = 1; invEtiquetas(); } };
    $("#lbAll").onclick = function () { venta().forEach(function (p) { I.lblSel[p.id] = 1; }); invEtiquetas(); };
    $("#lbNone").onclick = function () { I.lblSel = {}; invEtiquetas(); };
    $$("[data-lbx]").forEach(function (b) { b.onclick = function () { delete I.lblSel[b.dataset.lbx]; invEtiquetas(); }; });
    $("#lbPrint").onclick = function () {
      document.body.classList.add("printing");
      var ok = true; try { window.print(); } catch (e) { ok = false; }
      setTimeout(function () { document.body.classList.remove("printing"); }, 500);
      S().labelsPrinted = today(); LS.save(); I.lblSel = null;
      A.toast(ok ? "Listo. Si no se abrió la impresión, abrí el panel desde el link de la web." : "Imprimí desde el link de la web: acá no se puede.");
    };
  }
  function drawBarcodes() {
    function draw() { $$("svg[data-bc]").forEach(function (el) { var c = el.dataset.bc; if (!c) return; try { window.JsBarcode(el, c, { format: c.length === 13 ? "EAN13" : "CODE128", height: 34, fontSize: 11, margin: 0, displayValue: true, background: "transparent" }); } catch (e) { try { window.JsBarcode(el, c, { format: "CODE128", height: 34, fontSize: 11, margin: 0 }); } catch (e2) {} } }); }
    if (window.JsBarcode) draw(); else { var sc = document.createElement("script"); sc.src = "vendor/JsBarcode.all.min.js"; sc.onload = draw; document.head.appendChild(sc); }
  }

  /* ================= NÚMEROS ================= */
  var N = { per: "30" };
  R.numeros = function () {
    var s = S(), days = N.per === "hoy" ? 1 : +N.per, from = LS.dayStr(-(days - 1));
    if (N.per === "mes") { var d0 = new Date(); from = new Date(d0.getFullYear(), d0.getMonth(), 1, 12).toISOString().slice(0, 10); days = d0.getDate(); }
    var inP = function (iso) { return LS.localDay(iso) >= from; };
    var sales = s.sales.filter(function (x) { return inP(x.created); });
    var orders = s.orders.filter(function (o) { return o.status !== "cancelado" && inP(o.created); });
    var rev = 0, cost = 0, byDay = {}, byProd = {}, ch = { "Mostrador": 0, "Tienda online": 0, "Alquileres": 0 }, byM = {};
    function addItem(i, dkey, channel) {
      var r = i.price * i.qty, c = (i.cost != null ? i.cost : ((LS.byId(i.pid) || {}).cost || 0)) * i.qty;
      rev += r; cost += c; ch[channel] += r;
      byDay[dkey] = byDay[dkey] || { r: 0, c: 0 }; byDay[dkey].r += r; byDay[dkey].c += c;
      var k = i.pid; byProd[k] = byProd[k] || { name: i.name, q: 0, r: 0, g: 0, um: (LS.byId(i.pid) || {}).um }; byProd[k].q += i.qty; byProd[k].r += r; byProd[k].g += r - c;
    }
    sales.forEach(function (x) { var dk = new Date(x.created).toLocaleDateString("en-CA"); x.items.forEach(function (i) { addItem(i, dk, "Mostrador"); }); var m = x.method === "Cuenta corriente" ? "Fiado" : x.method; byM[m] = (byM[m] || 0) + x.total; });
    orders.forEach(function (o) { var dk = new Date(o.created).toLocaleDateString("en-CA"); o.items.forEach(function (i) { addItem(i, dk, i.type === "alquiler" ? "Alquileres" : "Tienda online"); }); byM["Mercado Pago (web)"] = (byM["Mercado Pago (web)"] || 0) + o.subtotal; });
    // comisiones por medio de pago
    var byFee = {}; function addFee(method, amt, when) { var k = LS.feeKey(method); if (!k) return; byFee[k] = byFee[k] || { cob: 0, com: 0, n: 0 }; byFee[k].cob += amt; byFee[k].com += amt * LS.feeRate(k); byFee[k].n++; }
    sales.forEach(function (x) { if (x.method !== "Cuenta corriente") addFee(x.method, x.total); });
    orders.forEach(function (o) { if (o.pay.status !== "a cobrar") addFee(o.pay.method, o.total); });
    var comTot = Object.keys(byFee).reduce(function (a, k) { return a + byFee[k].com; }, 0);
    var gastos = s.expenses.filter(function (g) { return g.date >= from; }), gTot = gastos.reduce(function (a, g) { return a + g.amount; }, 0);
    var bruta = rev - cost, neta = bruta - gTot, n = sales.length + orders.length;
    var fiado = s.customers.reduce(function (a, c) { return a + Math.max(0, balance(c)); }, 0);
    var stockV = venta().reduce(function (a, p) { return a + p.cost * p.stock; }, 0), stockP = venta().reduce(function (a, p) { return a + p.price * p.stock; }, 0);
    var h = '<div class="top"><div><h1 class="display">Números</h1><p>Cuánto vendiste, cuánto ganaste de verdad y a dónde se fue la plata.</p></div><button class="btn btn-am" id="newG">+ Cargar gasto</button></div>';
    h += chips("per", N.per, [["hoy", "Hoy"], ["7", "7 días"], ["30", "30 días"], ["mes", "Este mes"]]);
    h += '<div class="kpis k5"><div class="kpi"><small>Vendiste</small><b>' + money(rev) + '</b></div><div class="kpi"><small>Ganancia bruta</small><b>' + money(bruta) + '</b><small>' + (rev ? Math.round(bruta / rev * 100) : 0) + '% de margen</small></div><div class="kpi"><small>Gastos</small><b>' + money(gTot) + '</b></div><div class="kpi am"><small>Ganancia neta</small><b style="color:' + (neta < 0 ? "var(--rojo)" : "inherit") + '">' + money(neta) + '</b></div><div class="kpi"><small>Ticket promedio</small><b>' + money(n ? rev / n : 0) + "</b><small>" + n + " ventas</small></div></div>";
    if (N.per !== "hoy") {
      var keys = []; for (var i = days - 1; i >= 0; i--) { var dd = new Date(); dd.setDate(dd.getDate() - i); keys.push(dd.toLocaleDateString("en-CA")); }
      var mx = Math.max.apply(null, keys.map(function (k) { return byDay[k] ? byDay[k].r : 0; }).concat([1]));
      h += '<div class="box"><h2 class="display">Ventas por día</h2><div class="legend"><span><i style="background:var(--azul)"></i>Ventas</span><span><i style="background:var(--amarillo)"></i>Ganancia</span></div><div class="bars">' + keys.map(function (k, idx) { var b = byDay[k] || { r: 0, c: 0 }, d = new Date(k + "T12:00:00"); return '<div class="b" title="' + d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric" }) + ": " + money(b.r) + " · ganancia " + money(b.r - b.c) + '"><i style="height:' + (b.r / mx * 100) + "%;animation-delay:" + idx * 15 + 'ms"></i><i class="g" style="height:' + ((b.r - b.c) / mx * 100) + "%;animation-delay:" + idx * 15 + 'ms"></i><span>' + (days <= 7 || idx % 5 === 0 || idx === keys.length - 1 ? d.getDate() : "") + "</span></div>"; }).join("") + "</div></div>";
    }
    var chMax = Math.max.apply(null, Object.keys(ch).map(function (k) { return ch[k]; }).concat([1]));
    var mMax = Math.max.apply(null, Object.keys(byM).map(function (k) { return byM[k]; }).concat([1]));
    h += '<div class="pos two"><div class="box"><h2 class="display">Por dónde vendiste</h2>' + Object.keys(ch).map(function (k) { return '<div class="hbar"><span>' + k + '</span><div><i style="width:' + (ch[k] / chMax * 100) + '%"></i></div><b>' + money(ch[k]) + "</b></div>"; }).join("") + '</div><div class="box"><h2 class="display">Cómo te pagaron</h2>' + Object.keys(byM).sort(function (a, b) { return byM[b] - byM[a]; }).map(function (k) { return '<div class="hbar"><span>' + esc(k) + '</span><div><i style="width:' + (byM[k] / mMax * 100) + "%;background:" + (k === "Fiado" ? "var(--rojo)" : "var(--azul)") + '"></i></div><b>' + money(byM[k]) + "</b></div>"; }).join("") + "</div></div>";
    var FE = s.fees || LS.FEES, cobTot = Object.keys(byFee).reduce(function (a, k) { return a + byFee[k].cob; }, 0);
    h += '<div class="box" id="cmpPagos"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap"><div><h2 class="display" style="margin:0">Efectivo, tarjetas o Mercado Pago</h2><p style="margin:4px 0 0;color:var(--texto-suave)">Lo que te cobra cada medio y lo que te queda de verdad.</p></div><button class="btn btn-ghost btn-sm" id="editFees">Cambiar comisiones</button></div>';
    h += '<div class="kpis" style="margin:14px 0"><div class="kpi"><small>Cobraste</small><b>' + money(cobTot) + '</b></div><div class="kpi"><small>Se fue en comisiones</small><b style="color:var(--rojo)">' + money(comTot) + '</b><small>' + (cobTot ? (comTot / cobTot * 100).toFixed(1).replace(".", ",") : "0") + '% de lo cobrado</small></div></div>';
    h += '<div style="overflow-x:auto"><table class="cmp"><thead><tr><th>Medio</th><th class="num">Cobraste</th><th class="num">Comisión</th><th class="num">Te queda</th></tr></thead><tbody>' + FE.map(function (f) { var b = byFee[f.k] || { cob: 0, com: 0, n: 0 }; return "<tr><td><b>" + esc(f.name) + "</b><br><small>" + (f.pct ? String(f.pct).replace(".", ",") + "%" + (f.iva ? " + IVA" : "") : "Sin comisión") + " · " + esc(f.dias) + "</small></td><td class=\"num\">" + money(b.cob) + '</td><td class="num" style="color:' + (b.com ? "var(--rojo)" : "var(--verde)") + '">' + (b.com ? "−" + money(b.com) : "$ 0") + '</td><td class="num"><b>' + money(b.cob - b.com) + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
    var maxR = Math.max.apply(null, FE.map(function (f) { return LS.feeRate(f.k); }).concat([0]));
    h += '<h3 style="margin:18px 0 8px;font-size:16px">Por cada $ 100.000 que vendés, te quedan:</h3><div class="c100">' + FE.map(function (f) { var r = LS.feeRate(f.k), q = 100000 * (1 - r); return "<span>" + esc(f.name.replace(/ \(.*\)/, "")) + '</span><div><i class="' + (r === 0 ? "" : r >= maxR * 0.7 ? "a" : "m") + '" style="width:' + (q / 1000) + '%"></i></div><b>' + money(q) + "</b>"; }).join("") + "</div>";
    if (maxR > 0) h += '<div class="nota" style="margin-top:12px">Si le hacés hasta <b>' + Math.floor(maxR * 100) + '% de descuento</b> a quien paga en efectivo o transferencia, igual te queda más que cobrando con la comisión más cara. El efectivo tiene otros costos: ir al banco, cambio y riesgo de robo.</div>';
    h += '<p style="font-size:12px;color:var(--texto-suave);margin:8px 0 0">Comisiones de ejemplo de Mercado Pago (diciembre 2026, acreditación al instante). Cargá las de tu banco y tu cuenta. No incluye retenciones de impuestos.</p></div>';
    var top = Object.keys(byProd).map(function (k) { return byProd[k]; }).sort(function (a, b) { return b.g - a.g; }).slice(0, 10);
    h += '<div class="box"><h2 class="display">Lo que más ganancia te deja</h2><table class="tbl"><thead><tr><th>Producto</th><th class="num">Vendido</th><th class="num">Ventas</th><th class="num">Ganancia</th></tr></thead><tbody>' + top.map(function (t) { return "<tr><td>" + esc(t.name) + '</td><td class="num">' + qf(round2(t.q), t.um) + '</td><td class="num">' + money(t.r) + '</td><td class="num"><b>' + money(t.g) + "</b></td></tr>"; }).join("") + "</tbody></table></div>";
    h += '<div class="pos two"><div class="box"><h2 class="display">Plata en la calle</h2><div class="big" style="font-family:var(--display);font-style:italic;font-weight:900;font-size:40px;color:var(--rojo)">' + money(fiado) + '</div><p style="color:var(--texto-suave);margin:4px 0 10px">Lo que te deben los clientes con cuenta corriente.</p><button class="btn btn-ghost btn-sm" id="goCC">Ver quién debe</button></div><div class="box"><h2 class="display">Tu stock vale</h2><div class="big" style="font-family:var(--display);font-style:italic;font-weight:900;font-size:40px">' + money(stockV) + '</div><p style="color:var(--texto-suave);margin:4px 0 0">a costo. Vendido todo a precio de lista serían ' + money(stockP) + ".</p></div></div>";
    h += '<div class="box"><h2 class="display">Gastos del período</h2>' + (gastos.length ? gastos.slice().reverse().map(function (g) { return '<div class="row"><div class="ic rj">' + icon("bag", "") + '</div><div class="tx"><b>' + esc(g.cat) + "</b><small>" + dmy(g.date) + (g.note ? " · " + esc(g.note) : "") + (g.photo ? " · con foto del ticket" : "") + "</small></div><b>" + money(g.amount) + "</b></div>"; }).join("") : '<p style="color:var(--texto-suave)">No cargaste gastos en este período.</p>') + "</div>";
    h += '<p style="font-size:13px;color:var(--texto-suave)">La ganancia usa el costo que tenía cada producto el día que se vendió. Números de ejemplo.</p>';
    $("#p-numeros").innerHTML = h;
    $$("[data-per]").forEach(function (b) { b.onclick = function () { N.per = b.dataset.per; R.numeros(); }; });
    $("#goCC").onclick = openCC;
    $("#newG").onclick = openGasto;
    $("#editFees").onclick = openFees;
  };
  function openFees() {
    var s = S(); s.fees = s.fees || JSON.parse(JSON.stringify(LS.FEES));
    var h = '<div class="hoja-h"><h3 class="display">Comisiones</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b"><p style="margin-top:0;color:var(--texto-suave)">Poné el porcentaje que te cobra cada medio. Está en tu resumen de Mercado Pago o del banco.</p>' + s.fees.map(function (f, i) { return '<label class="campo"><span>' + esc(f.name) + (f.iva ? " (+ IVA)" : "") + '</span><input class="in" type="number" step="0.01" min="0" max="30" inputmode="decimal" data-fee="' + i + '" value="' + f.pct + '"></label>'; }).join("") + '<button class="btn btn-am btn-block" id="feeOk">Guardar</button></div>';
    A.openHoja(h);
    $("#feeOk").onclick = function () { $$("[data-fee]").forEach(function (inp) { var v = parseFloat(String(inp.value).replace(",", ".")); if (!isNaN(v) && v >= 0 && v <= 30) s.fees[+inp.dataset.fee].pct = v; }); LS.save(); A.closeHoja(); A.pop("Comisiones guardadas"); R.numeros(); };
  }
  function openGasto() {
    var cats = ["Alquiler del local", "Luz", "Agua y gas", "Sueldos", "Fletes", "Internet y teléfono", "Impuestos", "Mantenimiento", "Otros"];
    var h = '<div class="hoja-h"><h3 class="display">Cargar gasto</h3><button class="x" data-cerrar aria-label="Cerrar">×</button></div><div class="hoja-b"><form id="fg">' +
      '<label class="drop" style="margin-bottom:12px"><b style="margin-top:0">Foto del ticket (opcional)</b><small>Queda guardada con el gasto.</small><input type="file" id="gPhoto" accept="image/*" capture="environment" hidden></label><div id="gPrev"></div>' +
      '<label class="campo"><span>Qué fue</span><select class="in" id="gCat">' + cats.map(function (c) { return "<option>" + c + "</option>"; }).join("") + '</select></label><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="campo"><span>Monto</span><input class="in" id="gAmt" type="number" min="0" inputmode="numeric" required></label><label class="campo"><span>Fecha</span><input class="in" id="gDate" type="date" value="' + today() + '"></label></div><label class="campo"><span>Nota</span><input class="in" id="gNote" placeholder="Opcional"></label><button class="btn btn-am btn-block" type="submit">Guardar gasto</button></form></div>';
    A.openHoja(h);
    var photo = false;
    $("#gPhoto").onchange = function (e) { var f = e.target.files[0]; if (!f) return; photo = true; $("#gPrev").innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="Ticket" style="max-height:140px;border-radius:10px;margin-bottom:10px">'; };
    $("#fg").onsubmit = function (e) { e.preventDefault(); var amt = +$("#gAmt").value; if (!(amt > 0)) { A.toast("Escribí el monto"); return; } S().expenses.push({ id: "g" + Date.now(), date: $("#gDate").value || today(), cat: $("#gCat").value, amount: amt, note: $("#gNote").value.trim(), photo: photo }); LS.save(); A.closeHoja(); A.pop("Gasto cargado"); R.numeros(); };
  }

  badgeLow();
})();
