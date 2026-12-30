/* Al Khayma · Carta — app. Dishes and prices live in menu.js, not here. */
(function () {
  "use strict";

  var MENU = window.MENU;
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var TEA_ID = "te-pequeno";

  /* Storage that never crashes (some browsers block it) */
  function safeStore(name) {
    var mem = {};
    try { var st = window[name]; st.setItem("ak_t", "1"); st.removeItem("ak_t"); return st; }
    catch (e) { return { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } }; }
  }
  var local = safeStore("localStorage"), session = safeStore("sessionStorage");

  /* ---------- Index the menu ---------- */
  var ITEMS = {}, ORDER_IDS = [];
  MENU.sections.forEach(function (s) {
    s.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        it.ticket = g.ticket ? g.ticket + " " + it.name.toLowerCase() : it.name;
        ITEMS[it.id] = it; ORDER_IDS.push(it.id);
      });
    });
  });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { var s = Math.round(n * 100) % 100 === 0 ? String(Math.round(n)) : n.toFixed(2).replace(".", ","); return s + "\u00a0€"; }

  /* ---------- Icons (thin gold lines) ---------- */
  var I = {
    meat: '<path d="M4 12.8C4 8.1 7.9 4.5 13 4.5c4.4 0 7.5 2.6 7.5 6.3 0 2.4-1.5 4.2-3.5 5.2-1.7.9-2.5 2.4-3.6 3.5-1 1-2.4 1.1-4 .5C6.2 19 4 16.4 4 12.8z"/><path d="M9.2 8.2v8.2M9.2 12.3h5.6"/>',
    chicken: '<path d="M14.8 3.6a5.4 5.4 0 0 1 4.6 8.7c-1.6 1.7-4 2.1-6 1.5l-3.3 3.3.4 1.2a1.9 1.9 0 1 1-2.9 2.3 1.9 1.9 0 1 1-2.3-2.9l1.2.4 3.3-3.3c-.6-2-.2-4.4 1.5-6a5.3 5.3 0 0 1 3.5-5.2z"/>',
    fish: '<path d="M5 12c2.6-3.3 5.8-5 9-5 3.4 0 5.9 2 7.4 5-1.5 3-4 5-7.4 5-3.2 0-6.4-1.7-9-5z"/><path d="M5 12L2 8.5v7z"/><circle cx="17" cy="11" r=".6"/>',
    seafood: '<path d="M19 6.5C13 6 7.5 8.5 6.5 13c-.6 3 1.4 5.5 4.3 5.5 2.4 0 3.6-2.1 2.6-3.8"/><path d="M19 6.5l1.8-2.6M19 6.5l2.7.6M9.2 10.9l1.4 2.1M12.3 9.4l1.1 2.3M15.4 8.5l.7 2.4"/>',
    veg: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15z"/><path d="M5 19l8.5-8.5"/>',
    soup: '<path d="M3.5 11h17c0 4.4-3.8 8-8.5 8s-8.5-3.6-8.5-8z"/><path d="M9 19.5h6M9 4.5c-1 1 1 2 0 3.5M12.5 4.5c-1 1 1 2 0 3.5M16 4.5c-1 1 1 2 0 3.5"/>',
    bread: '<ellipse cx="12" cy="12" rx="8.5" ry="5.5"/><path d="M8 10.5l2 1M12 9.5l2.2 1.1M9.5 13.5l2 .8M14.5 13l1.6.6"/>',
    egg: '<path d="M6.4 7.6c2-2.8 6-3.6 8.8-2.2 2.4 1.2 5 1.2 5 4.6 0 3.2-2.1 4.4-3 6.4-1 2.2-4 3.2-7 2.2-3.4-1.1-6-2.6-6-5.6 0-2.4 1.1-3.8 2.2-5.4z"/><circle cx="12" cy="11.6" r="2.6"/>',
    burger: '<path d="M4 10c0-3.3 3.6-5.5 8-5.5s8 2.2 8 5.5z"/><path d="M3.5 13.5h17M4 16.5h16c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3z"/>',
    cake: '<path d="M4 19.5h16v-7L4 8.5z"/><path d="M4 13.5l16 3.2M8 7.4V4.5"/>',
    icecream: '<path d="M7.2 10.5a4.8 4.8 0 1 1 9.6 0z"/><path d="M7.5 10.5L12 21l4.5-10.5"/>',
    shake: '<path d="M6.5 7h11l-1.5 13.5h-8z"/><path d="M12 7l2.6-4.5h2.6M7 11h10"/>',
    coffee: '<path d="M4.5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 10.5H18a2.5 2.5 0 0 1 0 5h-1.8M8 3.5c-.8 1 .8 1.8 0 3M12 3.5c-.8 1 .8 1.8 0 3"/>',
    tea: '<path d="M7 7h10l-1.4 12.2a1.6 1.6 0 0 1-1.6 1.4h-4a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M7.6 12h8.8M10 3c-.6.8.6 1.5 0 2.3M14 3c-.6.8.6 1.5 0 2.3"/>',
    soda: '<path d="M10 2.5h4v3l1.5 3v12a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-12l1.5-3z"/><path d="M8.5 12h7"/>',
    water: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    arch: '<path d="M6.5 21V11.5c0-3 2.6-4.6 4.2-6C11.5 4.8 12 3.6 12 2.5c0 1.1.5 2.3 1.3 3 1.6 1.4 4.2 3 4.2 6V21"/><path d="M12 10.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5z"/>',
    none: '<circle cx="12" cy="12" r="8.5"/><path d="M6 18L18 6"/>',
    waiter: '<path d="M3.5 16.5h17M5 16.5a7 7 0 0 1 14 0M12 9.5V7.5M10.5 7.5h3M3.5 19.5h17"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || I.spark) + "</svg>"; }
  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  var MINUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>';

  /* ---------- Order (kept on this phone for 6 hours) ---------- */
  var order = (function () {
    try {
      var o = JSON.parse(local.getItem("ak2_order") || "{}");
      if (o.t && Date.now() - o.t < 6 * 3600 * 1000) {
        var q = o.q || {}; Object.keys(q).forEach(function (k) { if (!ITEMS[k] || !(q[k] > 0)) delete q[k]; }); return q;
      }
    } catch (e) {}
    return {};
  })();
  function save() { local.setItem("ak2_order", JSON.stringify({ t: Date.now(), q: order })); }
  function qty(id) { return order[id] || 0; }
  function count() { return Object.keys(order).reduce(function (a, k) { return a + order[k]; }, 0); }
  function total() {
    var sum = 0, ask = false;
    Object.keys(order).forEach(function (k) { var p = ITEMS[k].price; if (p == null) ask = true; else sum += p * order[k]; });
    return { sum: sum, ask: ask };
  }
  function change(id, d) {
    var n = Math.max(0, qty(id) + d);
    if (n) order[id] = n; else delete order[id];
    save(); syncSteppers(id); updateBar(true);
    if (!$("#sheet").hidden) renderSheet();
    return n;
  }

  function stepper(it) {
    var q = qty(it.id), nm = esc(it.name);
    return '<div class="step' + (q ? " on" : "") + '" data-id="' + it.id + '">' +
      '<button type="button" class="minus" data-d="-1" aria-label="Quitar ' + nm + '">' + MINUS + "</button>" +
      '<span class="n" aria-live="polite">' + q + "</span>" +
      '<button type="button" class="plus-b" data-d="1" aria-label="Añadir ' + nm + '">' + PLUS + "</button></div>";
  }
  function syncSteppers(id) {
    var q = qty(id);
    $$('.step[data-id="' + id + '"]').forEach(function (st) {
      st.classList.toggle("on", !!q);
      var n = $(".n", st);
      if (n.textContent !== String(q)) { n.textContent = q; n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump"); }
    });
    $$('.dish[data-id="' + id + '"]').forEach(function (li) { li.classList.toggle("has", !!q); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".step button"); if (!b) return;
    change(b.parentNode.dataset.id, +b.dataset.d);
  });

  /* ---------- Carta ---------- */
  function priceHTML(it) {
    return it.price == null ? '<span class="price ask">Consultar</span>' : '<span class="price">' + money(it.price) + "</span>";
  }
  function renderCarta() {
    $("#sections").innerHTML = MENU.sections.map(function (s, i) {
      var items = [], prices = [];
      s.groups.forEach(function (g) { g.items.forEach(function (it) { items.push(it); if (it.price != null) prices.push(it.price); }); });
      var hint = items.length + " " + (items.length === 1 ? "plato" : "platos") + (prices.length ? " · desde " + money(Math.min.apply(null, prices)) : "");
      var groups = s.groups.map(function (g) {
        return '<div class="group">' +
          (g.title ? '<div class="group-h"><h3>' + esc(g.title) + "</h3></div>" : "") +
          (g.note ? '<p class="group-note">' + esc(g.note) + "</p>" : "") +
          '<ul class="dishes">' + g.items.map(function (it) {
            return '<li class="dish' + (qty(it.id) ? " has" : "") + '" data-id="' + it.id + '">' +
              '<span class="ico">' + icon(it.icon) + "</span>" +
              '<div><div class="dish-name">' + esc(it.name) + "</div>" + (it.desc ? '<div class="dish-desc">' + esc(it.desc) + "</div>" : "") + priceHTML(it) + "</div>" +
              stepper(it) + "</li>";
          }).join("") + "</ul></div>";
      }).join("");
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<div class="sec reveal" id="s-' + s.id + '">' +
        '<h2><button type="button" class="sec-btn" aria-expanded="false" aria-controls="p-' + s.id + '">' +
          '<span class="sec-num">' + num + "</span>" +
          '<span class="sec-text"><span class="sec-title">' + esc(s.title) + '</span><span class="sec-hint">' + hint + "</span></span>" +
          '<span class="plus"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="chev" d="M6 9.5l6 6 6-6"/><path class="cross" d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></span></button></h2>' +
        '<div class="panel closed" id="p-' + s.id + '" inert><div class="panel-in"><div class="panel-body">' + groups + "</div></div></div></div>";
    }).join("");

    $$(".sec-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        if (open) { setOpen(btn, false); return; }
        var above = 0;
        $$(".sec-btn").forEach(function (o) {
          if (o === btn || o.getAttribute("aria-expanded") !== "true") return;
          if (o.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING) above += panelOf(o).getBoundingClientRect().height;
          setOpen(o, false);
        });
        setOpen(btn, true);
        var top = btn.getBoundingClientRect().top - above;
        if (above > 0 || top < 70 || top > innerHeight * 0.55) scrollToY(scrollY + top - 70);
      });
    });
  }
  function panelOf(btn) { return document.getElementById(btn.getAttribute("aria-controls")); }
  function setOpen(btn, open) {
    var p = panelOf(btn);
    btn.setAttribute("aria-expanded", String(open));
    p.classList.toggle("closed", !open);
    if (open) p.removeAttribute("inert"); else p.setAttribute("inert", "");
  }

  /* Slow scrolling, like the CV */
  var anim = null;
  function scrollToY(to) {
    if (anim) cancelAnimationFrame(anim);
    to = Math.max(0, to);
    if (reduce) { scrollTo(0, to); return; }
    var from = scrollY, t0 = null, D = 1000;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / D), e = 1 - Math.pow(1 - p, 4);
      scrollTo(0, from + (to - from) * e);
      anim = p < 1 ? requestAnimationFrame(step) : null;
    }
    anim = requestAnimationFrame(step);
  }
  function scrollToEl(el) { scrollToY(el.getBoundingClientRect().top + scrollY - 64); }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1), el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      if (id === "inicio") scrollToY(0); else scrollToEl(el);
    });
  });

  /* ---------- Bottom bar ---------- */
  function updateBar(bump) {
    var c = count(), t = total();
    $("#badge").textContent = c;
    $("#bar-total").textContent = c ? money(t.sum) : "";
    $("#btn-order").classList.toggle("empty", !c);
    $("#btn-order").setAttribute("aria-label", "Mi pedido, " + c + (c === 1 ? " plato" : " platos") + (c ? ", " + money(t.sum) : ""));
    if (bump) { var b = $("#badge"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  }
  $("#btn-more").addEventListener("click", function () {
    var go = function () { scrollToEl($("#carta")); };
    if (!$("#sheet").hidden) { closeLayer($("#sheet")); setTimeout(go, reduce ? 0 : 350); } else go();
  });
  $("#btn-order").addEventListener("click", function () { openSheet(); });

  /* ---------- Layers (sheet + pop-up) ---------- */
  var lastFocus = null;
  function openLayer(el) {
    lastFocus = document.activeElement;
    el.hidden = false; void el.offsetWidth; el.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLayer(el) {
    if (el.hidden) return;
    el.classList.remove("open");
    setTimeout(function () { el.hidden = true; if ($("#sheet").hidden && $("#pop").hidden) document.body.style.overflow = ""; }, reduce ? 0 : 450);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!$("#pop").hidden) closeLayer($("#pop")); else if (!$("#sheet").hidden) closeLayer($("#sheet"));
  });

  /* ---------- Order sheet ---------- */
  function openSheet() { renderSheet(); openLayer($("#sheet")); setTimeout(function () { $("#sheet-close").focus(); }, 50); }
  function renderSheet() {
    var ids = ORDER_IDS.filter(function (k) { return order[k]; });
    var body;
    if (!ids.length) {
      body = '<div class="empty-msg">' + icon("tea") + "<p>Tu pedido está vacío.<br>Añade platos con el botón +.</p></div>" +
        '<div class="sheet-actions"><button type="button" class="btn btn-gold" data-more>Ver la carta</button></div>';
    } else {
      var t = total();
      body = '<div class="waiter">' + icon("waiter") + "<p><b>Enseña esta pantalla al camarero.</b>Él tomará nota de tu pedido.</p></div>" +
        '<ul class="lines">' + ids.map(function (k) {
          var it = ITEMS[k];
          return '<li class="line"><span class="q">' + order[k] + "×</span>" +
            '<span><span class="nm">' + esc(it.ticket) + "</span>" +
            (it.price == null ? '<span class="pr ask">Consultar</span>' : '<span class="pr">' + money(it.price * order[k]) + "</span>") + "</span>" +
            stepper(it) + "</li>";
        }).join("") + "</ul>" +
        '<div class="total"><span>Total</span><b>' + money(t.sum) + "</b></div>" +
        (t.ask ? '<p class="total-note">+ platos con precio a consultar</p>' : "") +
        '<div class="sheet-actions"><button type="button" class="btn btn-ghost" data-more>Pedir más</button></div>' +
        '<button type="button" class="text-btn" id="clear">Vaciar pedido</button>';
    }
    $("#sheet-body").innerHTML = body;
    var more = $("[data-more]", $("#sheet-body"));
    if (more) more.addEventListener("click", function () { $("#btn-more").click(); });
    var clr = $("#clear");
    if (clr) clr.addEventListener("click", function () {
      if (clr.classList.contains("armed")) {
        var ks = Object.keys(order); order = {}; save(); ks.forEach(syncSteppers); updateBar(false); renderSheet(); return;
      }
      clr.classList.add("armed"); clr.textContent = "Toca otra vez para vaciar";
      setTimeout(function () { if (clr.isConnected) { clr.classList.remove("armed"); clr.textContent = "Vaciar pedido"; } }, 4000);
    });
  }
  $("#sheet-close").addEventListener("click", function () { closeLayer($("#sheet")); });
  $("#sheet").addEventListener("click", function (e) { if (e.target.id === "sheet") closeLayer($("#sheet")); });

  /* ---------- "¿No sabes qué pedir?" ---------- */
  var QUESTIONS = [
    { key: "protein", title: "¿Qué te apetece?", opts: [["meat", "Carne", "meat"], ["chicken", "Pollo", "chicken"], ["fish", "Pescado", "fish"], ["surprise", "Sorpréndeme", "spark"]] },
    { key: "style", title: "¿Qué estilo prefieres?", opts: [["moroccan", "Marroquí", "arch"], ["world", "Algo conocido", "globe"], ["either", "Me da igual", "spark"]] },
    { key: "size", title: "¿Cuánta hambre tienes?", opts: [["light", "Algo ligero", "veg"], ["hearty", "Mucha hambre", "soup"]] },
    { key: "sweet", title: "¿Algo dulce al final?", opts: [["yes", "Sí, por favor", "icecream"], ["no", "No, gracias", "none"]] }
  ];
  var LABEL = { starter: "Entrante", main: "Principal", sweet: "Dulce", tea: "Para beber" };
  var H = { step: 0, a: {}, res: null, seen: { starter: [], main: [], sweet: [] } };

  function score(it, course, a) {
    var s = 0, t = it.tags;
    if (a.protein !== "surprise" && t.indexOf(a.protein) > -1) s += 8;
    if (a.style !== "either" && t.indexOf(a.style) > -1) s += 4;
    if (course === "main" && t.indexOf(a.size) > -1) s += 2;
    return s;
  }
  function pick(course, a) {
    var all = ORDER_IDS.map(function (k) { return ITEMS[k]; }).filter(function (it) { return it.tags.indexOf(course) > -1 && it.price != null; });
    var pool = all.filter(function (it) { return H.seen[course].indexOf(it.id) === -1; });
    if (!pool.length) { H.seen[course] = []; pool = all; }
    if (!pool.length) return null;
    var best = -1, top = [];
    pool.forEach(function (it) { var s = score(it, course, a); if (s > best) { best = s; top = [it]; } else if (s === best) top.push(it); });
    var c = top[Math.floor(Math.random() * top.length)];
    H.seen[course].push(c.id);
    return c;
  }
  function suggest() {
    var r = [], x;
    if ((x = pick("starter", H.a))) r.push(["starter", x]);
    if ((x = pick("main", H.a))) r.push(["main", x]);
    if (H.a.sweet === "yes" && (x = pick("sweet", H.a))) r.push(["sweet", x]);
    if (ITEMS[TEA_ID] && ITEMS[TEA_ID].price != null) r.push(["tea", ITEMS[TEA_ID]]);
    H.res = r;
  }
  function openHelp() {
    session.setItem("ak2_help", "1");
    H.step = 0; H.a = {}; H.res = null;
    renderHelp(); openLayer($("#pop"));
    setTimeout(function () { var f = $("#pop .opt"); if (f) f.focus({ preventScroll: true }); }, 60);
  }
  function renderHelp() {
    var b = $("#pop-body");
    var dots = '<div class="dots">' + [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i === H.step ? "on" : "") + '"></i>'; }).join("") + "</div>";
    if (H.step < QUESTIONS.length) {
      var Q = QUESTIONS[H.step];
      b.innerHTML = '<div class="pop-step"><div class="pop-top">' + dots + '<button type="button" class="pop-skip" id="h-skip">Ahora no</button></div>' +
        '<h2 id="pop-title">' + (H.step === 0 ? "¿No sabes qué pedir?" : esc(Q.title)) + "</h2>" +
        '<p class="sub">' + (H.step === 0 ? "Cuatro preguntas. " + esc(Q.title) : "Pregunta " + (H.step + 1) + " de 4") + "</p>" +
        '<div class="opts' + (Q.opts.length === 3 ? " three" : "") + '">' + Q.opts.map(function (o) {
          return '<button type="button" class="opt" data-v="' + o[0] + '">' + icon(o[2]) + "<span>" + esc(o[1]) + "</span></button>";
        }).join("") + "</div></div>";
      $$(".opt", b).forEach(function (o) {
        o.addEventListener("click", function () {
          H.a[Q.key] = o.dataset.v; H.step++;
          if (H.step === QUESTIONS.length) { H.seen = { starter: [], main: [], sweet: [] }; suggest(); }
          renderHelp();
        });
      });
    } else {
      var sum = H.res.reduce(function (a, x) { return a + x[1].price; }, 0);
      b.innerHTML = '<div class="pop-step"><div class="pop-top">' + dots + '<button type="button" class="pop-skip" id="h-skip">Cerrar</button></div>' +
        '<h2 id="pop-title">Te sugerimos</h2>' +
        '<ul class="sugg">' + H.res.map(function (x, i) {
          return '<li style="animation-delay:' + i * 90 + 'ms"><span class="ico">' + icon(x[1].icon) + "</span>" +
            "<span><small>" + LABEL[x[0]] + "</small><b>" + esc(x[1].ticket) + "</b></span>" + priceHTML(x[1]) + "</li>";
        }).join("") + "</ul>" +
        '<div class="sugg-total"><span>Total</span><b>' + money(sum) + "</b></div>" +
        '<div class="pop-actions"><button type="button" class="btn btn-gold" id="h-add">Añadir todo</button>' +
        '<button type="button" class="btn btn-ghost" id="h-again">Otra idea</button>' +
        '<button type="button" class="btn btn-ghost" id="h-restart">Empezar</button></div></div>';
      $("#h-add").addEventListener("click", function () {
        H.res.forEach(function (x) { change(x[1].id, 1); });
        closeLayer($("#pop")); toast("Añadido a tu pedido");
      });
      $("#h-again").addEventListener("click", function () { suggest(); renderHelp(); });
      $("#h-restart").addEventListener("click", function () { H.step = 0; H.a = {}; renderHelp(); });
    }
    $("#h-skip").addEventListener("click", function () { closeLayer($("#pop")); });
  }
  $$("[data-help]").forEach(function (b) { b.addEventListener("click", openHelp); });
  $("#pop").addEventListener("click", function (e) { if (e.target.id === "pop") closeLayer($("#pop")); });

  /* ---------- Toast ---------- */
  var tt;
  function toast(m) { var el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove("show"); }, 1900); }

  /* ---------- Contact ---------- */
  $("#phone-text").textContent = MENU.phone;
  $("#phone-link").href = "tel:+34" + MENU.phone.replace(/\D/g, "");
  if (MENU.reviewUrl) $("#review-link").href = MENU.reviewUrl; else $("#review-link").hidden = true;

  /* ---------- Reveal on scroll (only things below the first screen) ---------- */
  function reveals() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -4% 0px" });
    els.forEach(function (e, i) {
      if (e.getBoundingClientRect().top < innerHeight) { e.style.transitionDelay = Math.min(i, 5) * 70 + "ms"; e.classList.add("in"); }
      else io.observe(e);
    });
    setTimeout(function () { els.forEach(function (e) { e.classList.add("in"); }); }, 9000); // never leave text hidden
  }

  /* ---------- Splash (once per visit) ---------- */
  function afterSplash() {
    root.classList.remove("splash-on");
    requestAnimationFrame(function () { root.classList.add("ready"); });
    if (!session.getItem("ak2_help")) setTimeout(openHelp, reduce ? 0 : 900);
  }
  function splash() {
    if (session.getItem("ak2_splash")) { afterSplash(); return; }
    session.setItem("ak2_splash", "1");
    root.classList.add("splash-on");
    var sp = $("#splash"), hole = $("#arch-hole"), line = $("#arch-line"), done = false, opening = false;
    var A = "M-1,1.25 L-1,-0.3 C-1,-0.78 -0.6,-1.05 -0.25,-1.3 C-0.1,-1.42 -0.02,-1.6 0,-1.9 C0.02,-1.6 0.1,-1.42 0.25,-1.3 C0.6,-1.05 1,-0.78 1,-0.3 L1,1.25 Z";
    function arch(s) {
      var tr = "translate(" + innerWidth / 2 + "," + innerHeight * 0.5 + ") scale(" + s + ")";
      hole.setAttribute("d", A); hole.setAttribute("transform", tr);
      line.setAttribute("d", A); line.setAttribute("transform", tr);
    }
    function finish() { if (done) return; done = true; sp.style.display = "none"; afterSplash(); }
    function open() {
      if (opening) return; opening = true;
      sp.classList.add("opening");
      if (reduce) { sp.style.transition = "opacity .3s"; sp.style.opacity = "0"; setTimeout(finish, 300); return; }
      var max = Math.max(innerWidth / 2, innerHeight / 1.2) * 2.1, D = 850, t0 = performance.now();
      (function frame(now) {
        var p = Math.min(1, (now - t0) / D), e = p * p * p;
        arch(2 + e * max); line.style.opacity = String(1 - p * p);
        if (p < 1) requestAnimationFrame(frame); else finish();
      })(t0);
    }
    arch(0);
    sp.addEventListener("click", open);
    setTimeout(open, reduce ? 500 : 1450);
    setTimeout(finish, 4500); // safety net
  }

  /* ---------- Start ---------- */
  renderCarta();
  updateBar(false);
  reveals();
  splash();
})();
