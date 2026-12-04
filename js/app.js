/* ==========================================================================
   Club Alpha Voyage Ghana — site application
   A single-page site with hash routes (#/tours, #/visa …). No server needed:
   requests are sent to you on WhatsApp or by email, and visitors' saved
   items and trip basket are kept in their own browser.
   ========================================================================== */
(function () {
  "use strict";
  var S = window.SITE, D = window.DATA, IMG = window.IMG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

  /* ---------------- Icons ---------------- */
  var P = {
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    bed: '<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',
    landing: '<path d="M2 22h20"/><path d="M3.8 7.4 5 10l4.6 2.5 1-4L8.5 2.6l2-.5 4.7 6.9 4.7 1.4a2 2 0 0 1-1 3.9L3.5 10.2z"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    suv: '<path d="M3 17V11l2-5h11l4 5h1a1 1 0 0 1 1 1v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6M5 11h17M11 6v5"/>',
    bus: '<path d="M8 6v6M15 6v6M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    passport: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="10" r="3.5"/><path d="M8.5 10h7M12 6.5c1.2 1 1.2 6 0 7M12 6.5c-1.2 1-1.2 6 0 7M9 17h6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    luggage: '<path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/><path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14M10 20h4"/><circle cx="16" cy="20" r="2"/><circle cx="8" cy="20" r="2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m8.5 12 2.5 2.5 5-5"/>',
    xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.7 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.2L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 17.5v-11"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
    whatsapp: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9.5 9.5c.3 2.2 2.3 4.2 4.5 4.6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/>',
    pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    store: '<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4M2 7h20M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.6-.6.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.6-.6.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.6-.6.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.6-.6.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    grad: '<path d="M21.4 10.9a1 1 0 0 0 0-1.8L12.8 5.2a2 2 0 0 0-1.6 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0z"/><path d="M22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>',
    doc: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    rings: '<circle cx="9" cy="14" r="6"/><circle cx="15" cy="14" r="6"/><path d="m10 3 2 3 2-3"/>',
    church: '<path d="M10 9h4M12 7v5M14 22v-4a2 2 0 0 0-4 0v4"/><path d="M18 22V5.6a1 1 0 0 0-.4-.8l-5-3.5a1 1 0 0 0-1.2 0l-5 3.5a1 1 0 0 0-.4.8V22"/><path d="m18 9 3.5 1.9a1 1 0 0 1 .5.9V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8.2a1 1 0 0 1 .5-.9L6 9"/>',
    flower: '<circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5M12 7.5V9M7.5 12H9M16.5 12H15M12 16.5V15"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
    trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path d="M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    snapchat: '<path d="M12 3c-2.9 0-5 2.2-5 5.1v2.3l-1.7.5c-.5.2-.5.8 0 1l1.4.6c-.6 1.6-1.8 2.9-3.4 3.5-.4.2-.3.7.1.8l1.6.4.4 1.3 2-.2c.9.9 2.3 1.9 4.6 1.9s3.7-1 4.6-1.9l2 .2.4-1.3 1.6-.4c.4-.1.5-.6.1-.8-1.6-.6-2.8-1.9-3.4-3.5l1.4-.6c.5-.2.5-.8 0-1L17 10.4V8.1C17 5.2 14.9 3 12 3z"/>',
    star: '<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.6 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.8 3.6a2 2 0 0 0-.6 1.9l.9 5.2a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-2 0l-4.6 2.5a.5.5 0 0 1-.8-.6l.9-5.2a2 2 0 0 0-.6-1.9L1.1 9.8a.5.5 0 0 1 .3-.9l5.2-.8A2 2 0 0 0 8.2 7z"/>'
  };
  function ic(n, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + (P[n] || "") + "</svg>"; }
  var WA_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c2 1.1 4.2 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.8-1.6l-.4-.3-3.9 1.2 1.2-3.7-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.1 10 10 5.3 16 5.3S26.9 10 26.9 15.8 22 26.3 16 26.3zm6-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5 2.4 3.6 5.8 5c2.2.9 3 1 4.1.8.7-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>';

  function logo(cls) {
    return '<svg class="' + (cls || "") + '" viewBox="340 214 400 400" aria-hidden="true">' +
      '<circle cx="540" cy="414" r="190" fill="#11503D"/>' +
      '<circle cx="540" cy="414" r="172" fill="none" stroke="#C49B48" stroke-width="3"/>' +
      '<path d="M437 493 L540 292 L643 493 L601 493 L540 371 L479 493 Z" fill="#C49B48"/>' +
      '<circle cx="540" cy="446" r="17" fill="#C49B48"/>' +
      '<path d="M432 522 q27 -16 54 0 t54 0 t54 0 t54 0" fill="none" stroke="#C49B48" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M457 545 q21 -12 42 0 t42 0 t42 0 t42 0" fill="none" stroke="#8C8A4C" stroke-width="6" stroke-linecap="round"/></svg>';
  }
  function brand() {
    return '<a href="#/" class="brand" aria-label="Club Alpha Voyage Ghana, home">' + logo() +
      '<span class="brand-text"><span class="brand-name">Club Alpha</span><span class="brand-sub">Voyage · Ghana</span></span></a>';
  }

  /* ---------------- Storage ---------------- */
  function load(k, d) { try { return JSON.parse(localStorage.getItem("cav_" + k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem("cav_" + k, JSON.stringify(v)); } catch (e) { } }
  var saved = load("saved", []), basket = load("basket", []), requests = load("requests", []);

  /* ---------------- Currency ---------------- */
  var CURS = S.currencies || [["USD", "US dollar", "$"]];
  function curInfo(code) { for (var i = 0; i < CURS.length; i++) if (CURS[i][0] === code) return CURS[i]; return CURS[0]; }
  var currency = curInfo(load("currency", S.defaultCurrency || CURS[0][0]))[0];
  function setCurrency(code) { currency = curInfo(code)[0]; save("currency", currency); }
  function currencyOptions(sel) {
    return CURS.map(function (c) { return '<option value="' + c[0] + '"' + (c[0] === sel ? " selected" : "") + ">" + c[0] + " · " + esc(c[1]) + "</option>"; }).join("");
  }
  var rates = null, ratesLive = false;
  function getRates(cb) {
    if (rates) return cb();
    var cached = load("rates", null);
    if (cached && cached.t && Date.now() - cached.t < 12 * 3600 * 1000) { rates = cached.r; ratesLive = true; return cb(); }
    rates = S.fallbackRates || { USD: 1 }; ratesLive = false;
    var done = false, finish = function () { if (!done) { done = true; cb(); } };
    setTimeout(finish, 2500); // don't keep visitors waiting on a slow connection
    if (!window.fetch) return finish();
    fetch("https://open.er-api.com/v6/latest/USD").then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.rates && j.rates.GHS) { rates = j.rates; ratesLive = true; save("rates", { t: Date.now(), r: j.rates }); if (done) cb(); }
      finish();
    }).catch(finish);
  }
  // Format an amount given in US dollars in the chosen currency, rounded to a friendly figure
  function convertNice(usd, code) {
    code = code || currency;
    var v = usd * ((rates && rates[code]) || (S.fallbackRates || {})[code] || 1);
    var step = v >= 100000 ? 1000 : v >= 10000 ? 100 : v >= 1000 ? 10 : 1;
    return Math.round(v / step) * step;
  }
  function moneyFrom(usd, code) { return curInfo(code || currency)[2] + convertNice(usd, code).toLocaleString("en-US"); }

  function itemFor(key) {
    var p = key.split(":"), t = p[0], id = p[1], x;
    if (t === "tour") { x = find(D.tours, id); return x && { key: key, title: x.title, img: x.img, meta: x.duration + " · " + x.region, href: "#/tour/" + id }; }
    if (t === "stay") { x = find(D.stays, id); return x && { key: key, title: x.title, img: x.img, meta: x.area, href: "#/stays" }; }
    if (t === "dest") { x = find(D.destinations, id); return x && { key: key, title: x.name, img: x.img, meta: x.tags, href: "#/destination/" + id }; }
    if (t === "out") { x = find(D.outbound, id); return x && { key: key, title: "Trip to " + x.name, img: x.img, meta: x.country, href: "#/flights" }; }
    return null;
  }
  function find(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function updateBadges() {
    $$("[data-count=saved]").forEach(function (b) { b.textContent = saved.length || ""; b.setAttribute("data-n", saved.length); });
    $$("[data-count=basket]").forEach(function (b) { b.textContent = basket.length || ""; b.setAttribute("data-n", basket.length); });
  }

  /* ---------------- Messaging ---------------- */
  function waLink(text, number) { return "https://wa.me/" + (number || S.whatsapp) + (text ? "?text=" + encodeURIComponent(text) : ""); }
  var PHONES = (S.phones && S.phones.length) ? S.phones : [{ display: S.phoneDisplay, tel: S.phoneTel, whatsapp: S.whatsapp }];
  // One number with Call · Text · WhatsApp buttons
  function phoneCards(msg) {
    return '<div class="phone-cards">' + PHONES.map(function (p) {
      return '<div class="phone-card"><a class="phone-num" href="tel:' + esc(p.tel) + '">' + ic("phone") + esc(p.display) + "</a>" +
        '<div class="phone-btns"><a class="pbtn" href="tel:' + esc(p.tel) + '" aria-label="Call ' + esc(p.display) + '">' + ic("phone") + "Call</a>" +
        '<a class="pbtn" href="sms:' + esc(p.tel) + '" aria-label="Text ' + esc(p.display) + '">' + ic("chat") + "Text</a>" +
        '<a class="pbtn pbtn-wa" target="_blank" rel="noopener" href="' + waLink(msg || "Hello Club Alpha Voyage!", p.whatsapp) + '" aria-label="WhatsApp ' + esc(p.display) + '">' + WA_ICON + "WhatsApp</a></div></div>";
    }).join("") + "</div>";
  }
  function mailLink(subject, body) { return "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); }

  var toastTimer;
  function toast(msg, icon) {
    var t = $("#toast"); t.innerHTML = ic(icon || "check") + "<span>" + esc(msg) + "</span>"; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function modal(html) {
    var m = $("#modal");
    m.innerHTML = '<div class="modal-scrim" data-close-modal></div><div class="modal-box" role="dialog" aria-modal="true">' +
      '<button class="icon-btn modal-close" data-close-modal aria-label="Close">' + ic("close") + "</button>" + html + "</div>";
    m.classList.add("open"); m.setAttribute("aria-hidden", "false");
    var f = $(".modal-box a, .modal-box button:not(.modal-close)", m); if (f) f.focus();
  }
  function closeModal() { var m = $("#modal"); m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); m.innerHTML = ""; }

  var SOCIAL_NAMES = { instagram: "Instagram", tiktok: "TikTok", snapchat: "Snapchat", facebook: "Facebook", x: "X" };
  function socialLinks() {
    return ["instagram", "tiktok", "snapchat", "facebook", "x"].filter(function (k) { return S.social[k]; })
      .map(function (k) { return '<a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener" aria-label="' + SOCIAL_NAMES[k] + '" title="' + SOCIAL_NAMES[k] + " " + esc(S.socialHandle || "") + '">' + ic(k) + "</a>"; }).join("");
  }
  function contactLines() {
    return PHONES.map(function (p) {
      return '<span class="phone-line">' + ic("phone") + '<a href="tel:' + esc(p.tel) + '"><strong>' + esc(p.display) + "</strong></a>" +
        '<small><a href="tel:' + esc(p.tel) + '">Call</a> · <a href="sms:' + esc(p.tel) + '">Text</a> · <a target="_blank" rel="noopener" href="' + waLink("", p.whatsapp) + '">WhatsApp</a></small></span>';
    }).join("") +
      "<span>" + ic("mail") + '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></span>" +
      (S.socialHandle ? "<span>" + ic("instagram") + esc(S.socialHandle) + "</span>" : "") +
      "<span>" + ic("pin") + '<a target="_blank" rel="noopener" href="' + mapLink() + '" title="Open in Google Maps">' + esc(S.address) + "</a></span><span>" + ic("clock") + esc(S.hours) + "</span>";
  }
  function mapLink() { return "https://www.google.com/maps/search/?api=1&query=" + S.mapLat + "," + S.mapLng; }
  function mapEmbed() { return "https://maps.google.com/maps?q=" + S.mapLat + "," + S.mapLng + "&z=16&output=embed"; }

  /* ---------------- Layout: header, drawer, footer ---------------- */
  var NAV = [["#/destinations", "Explore"], ["#/tours", "Tours"], ["#/stays", "Stays"], ["#/airport-pickup", "Pickup"], ["#/flights", "Flights"], ["#/visa", "Visas"], ["#/groups", "Groups"], ["#/guide", "Guide"]];
  var DRAWER = [["#/", "Home"], ["#/destinations", "Explore Ghana"], ["#/tours", "Tours"], ["#/stays", "Stays"], ["#/airport-pickup", "Airport Pickup"], ["#/car-rentals", "Car Rentals"], ["#/flights", "Flights & Holidays"], ["#/visa", "Visa Services"], ["#/groups", "Group & Event Travel"], ["#/events", "Festivals & Events"], ["#/guide", "Travel Guide"], ["#/estimator", "Trip Cost Estimator"], ["#/my-trips", "My Requests"], ["#/search", "Search"], ["#/contact", "Contact"]];

  function renderChrome() {
    $("#header").innerHTML = '<div class="wrap nav">' + brand() +
      '<nav class="nav-links" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + "</a>"; }).join("") + "</nav>" +
      '<div class="nav-tools">' +
      '<a class="icon-btn nav-search" href="#/search" aria-label="Search">' + ic("search") + "</a>" +
      '<a class="icon-btn" href="#/saved" aria-label="Saved items">' + ic("heart") + '<span class="badge" data-count="saved"></span></a>' +
      '<a class="icon-btn" href="#/trip" aria-label="Trip basket">' + ic("luggage") + '<span class="badge" data-count="basket"></span></a>' +
      '<a class="btn btn-gold btn-sm nav-cta" href="#/plan">Plan My Trip</a>' +
      '<button class="icon-btn menu-btn" data-open-drawer aria-label="Open menu">' + ic("menu") + "</button>" +
      "</div></div>";

    $("#drawer").innerHTML = '<div class="drawer-scrim" data-close-drawer></div><nav class="drawer-panel" aria-label="Menu">' +
      '<button class="icon-btn drawer-close" data-close-drawer aria-label="Close menu">' + ic("close") + "</button>" +
      DRAWER.map(function (n) { return '<a class="dl" href="' + n[0] + '">' + n[1] + "</a>"; }).join("") +
      '<a class="btn btn-gold" style="margin-top:22px" href="#/plan">Plan My Trip</a>' +
      '<a class="btn btn-wa" style="margin-top:10px" target="_blank" rel="noopener" href="' + waLink("Hello Club Alpha Voyage, I'd like help planning a trip.") + '">' + WA_ICON + " Chat on WhatsApp</a>" +
      '<div class="drawer-phones">' + phoneCards("Hello Club Alpha Voyage, I'd like help planning a trip.") + "</div></nav>";

    var soc = socialLinks();

    $("#footer").innerHTML =
      '<section class="newsletter"><div class="wrap newsletter-inner"><div><h2>Ghana travel inspiration, once a month</h2><p>Festival dates, new tours and seasonal offers. No spam, unsubscribe any time.</p></div>' +
      '<form class="nl-form" data-newsletter><label class="sr" for="nl" style="position:absolute;left:-9999px">Email address</label><input id="nl" type="email" required placeholder="Your email address"><button class="btn btn-gold" type="submit">Subscribe</button></form></div></section>' +
      '<div class="kente thin"></div>' +
      '<div class="wrap foot-grid">' +
      '<div class="foot-brand">' + brand() + "<p>Tours across Ghana, hand-picked stays, airport pickups, flights abroad and visa support, all arranged by one friendly Ghanaian team.</p>" +
      '<div class="foot-contact">' + contactLines() + "</div>" +
      (soc ? '<div class="socials">' + soc + "</div>" : "") + "</div>" +
      '<div><h4>Book</h4><ul><li><a href="#/tours">Tours</a></li><li><a href="#/stays">Stays</a></li><li><a href="#/airport-pickup">Airport Pickup</a></li><li><a href="#/car-rentals">Car Rentals & Transfers</a></li><li><a href="#/flights">Flights & Holidays</a></li><li><a href="#/visa">Visa Services</a></li><li><a href="#/groups">Group & Event Travel</a></li></ul></div>' +
      '<div><h4>Plan</h4><ul><li><a href="#/plan">Plan Your Trip</a></li><li><a href="#/estimator">Trip Cost Estimator</a></li><li><a href="#/destinations">Explore Ghana</a></li><li><a href="#/events">Festivals & Events</a></li><li><a href="#/guide">Travel Guide</a></li><li><a href="#/my-trips">My Requests</a></li></ul></div>' +
      '<div><h4>Company</h4><ul><li><a href="#/about">About Us</a></li><li><a href="#/how-it-works">How It Works</a></li><li><a href="#/faq">FAQ</a></li><li><a href="#/contact">Contact</a></li><li><a href="#/list-your-business">List Your Business</a></li></ul></div>' +
      "</div>" +
      '<div class="wrap foot-bottom"><span>© ' + new Date().getFullYear() + " Club Alpha Voyage Ghana. All rights reserved.</span>" +
      '<nav><a href="#/policy/booking">Booking & Cancellation</a><a href="#/policy/terms">Terms</a><a href="#/policy/privacy">Privacy</a></nav></div>';

    var wf = $("#waFloat"); wf.href = waLink("Hello Club Alpha Voyage, I'd like help planning a trip."); wf.innerHTML = WA_ICON;

    // Phone-only bottom navigation
    $("#mnav").innerHTML =
      '<a href="#/" data-m="">' + ic("home") + "<span>Home</span></a>" +
      '<a href="#/tours" data-m="tours tour">' + ic("compass") + "<span>Tours</span></a>" +
      '<a href="#/plan" class="mnav-main" data-m="plan">' + ic("edit") + "<span>Plan trip</span></a>" +
      '<a href="#/trip" data-m="trip saved">' + ic("luggage") + '<span>My trip</span><span class="badge" data-count="basket"></span></a>' +
      '<button type="button" data-open-drawer>' + ic("menu") + "<span>Menu</span></button>";
  }

  /* ---------------- Shared blocks ---------------- */
  function fav(key) { var on = saved.indexOf(key) > -1; return '<button class="fav' + (on ? " on" : "") + '" data-fav="' + key + '" aria-pressed="' + on + '" aria-label="' + (on ? "Remove from saved" : "Save") + '">' + ic("heart") + "</button>"; }

  function tourCard(t, i) {
    return '<article class="card reveal d' + ((i || 0) % 3) + '">' +
      '<a class="card-media" href="#/tour/' + t.id + '"><img loading="lazy" src="' + IMG(t.img, 800) + '" alt="' + esc(t.title) + '"><span class="card-tag">' + esc(t.tags[0]) + "</span></a>" + fav("tour:" + t.id) +
      '<div class="card-body"><div class="card-meta">' + ic("clock", ' width="15" height="15"') + esc(t.duration) + '<span class="dot"></span>' + esc(t.region) + "</div>" +
      '<h3><a href="#/tour/' + t.id + '">' + esc(t.title) + "</a></h3><p>" + esc(t.summary) + "</p>" +
      '<div class="card-foot"><span class="price">Price on request<strong>Free quote</strong></span><a class="btn btn-ghost btn-sm" href="#/tour/' + t.id + '">View details</a></div></div></article>';
  }
  function destTile(d) {
    return '<a class="dest reveal" href="#/destination/' + d.id + '"><img loading="lazy" src="' + IMG(d.img, 1100) + '" alt="' + esc(d.name) + '">' +
      '<div class="dest-text"><div><small>' + esc(d.tags) + "</small><h3>" + esc(d.name) + '</h3></div><span class="go">' + ic("arrowUR") + "</span></div></a>";
  }
  function stayCard(s, i) {
    return '<article class="card reveal d' + (i % 3) + '"><div class="card-media"><img loading="lazy" src="' + IMG(s.img, 800) + '" alt="' + esc(s.title) + '"><span class="card-tag">' + esc(s.type) + "</span></div>" + fav("stay:" + s.id) +
      '<div class="card-body"><div class="card-meta">' + ic("pin", ' width="15" height="15"') + esc(s.area) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" +
      '<div class="card-foot"><span class="price">Rates on request<strong>Free quote</strong></span><span style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm" data-add="stay:' + s.id + '">' + ic("plus") + 'Add to trip</button></span></div></div></article>';
  }
  function guideCard(g, i) {
    return '<article class="card guide-card reveal d' + (i % 3) + '"><a class="card-media" href="#/guide/' + g.id + '"><img loading="lazy" src="' + IMG(g.img, 800) + '" alt=""></a>' +
      '<div class="card-body"><div class="card-meta"><span class="guide-cat">' + esc(g.cat) + '</span><span class="dot"></span>' + g.mins + " min read</div>" +
      '<h3><a href="#/guide/' + g.id + '">' + esc(g.title) + "</a></h3><p>" + esc(g.intro) + '</p><a class="link-arrow" href="#/guide/' + g.id + '">Read guide ' + ic("arrow") + "</a></div></article>";
  }
  function vehicleCard(v, route) {
    return '<div class="vehicle reveal">' + ic(v.icon) + "<strong>" + esc(v.name) + "</strong><span>" + esc(v.seats) + " · " + esc(v.bags) + "</span><span>Price on request</span>" +
      '<a class="btn btn-ghost btn-sm" href="' + route + "?vehicle=" + v.id + '#form">Request</a></div>';
  }
  function processBlock() {
    var st = [["edit", "Request", "Tell us what you'd like: a tour, a stay, a pickup, a flight or a complete trip. No account needed."],
      ["receipt", "Get a quote", "We check availability with our trusted partners and send a clear, itemised price."],
      ["checkCircle", "Confirm", "Accept the quote and we send payment details and a written confirmation."],
      ["luggage", "Travel", "Your driver, guide or host is ready, and we're on WhatsApp throughout your trip."]];
    return '<div class="process">' + st.map(function (s, i) {
      return '<div class="pstep reveal d' + i + '"><div class="ico">' + ic(s[0]) + "</div><small>Step " + (i + 1) + "</small><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>";
    }).join("") + "</div>";
  }
  function faqList(items) {
    return '<div class="faq">' + items.map(function (f, i) {
      return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(f[0]) + '<span class="pm">' + ic("plus") + "</span></summary><p>" + esc(f[1]) + "</p></details>";
    }).join("") + "</div>";
  }
  function pageHero(o) {
    return '<section class="page-hero' + (o.img ? "" : " plain") + '"' + (o.img ? ' style="background-image:url(\'' + IMG(o.img, 1800) + '\')"' : "") + '><div class="wrap">' +
      '<div class="crumbs"><a href="#/">Home</a><span>/</span>' + (o.crumb || "") + "</div>" +
      (o.eyebrow ? '<div class="eyebrow">' + o.eyebrow + "</div>" : "") + "<h1>" + o.title + "</h1>" + (o.lead ? '<p class="lead">' + o.lead + "</p>" : "") + (o.extra || "") + "</div></section>";
  }
  function ctaBand(title, text) {
    return '<section class="section tight"><div class="wrap"><div class="cta-band reveal"><img loading="lazy" src="' + IMG("1589104602532-9cee07f8f62c", 1800) + '" alt="">' +
      '<div class="eyebrow" style="justify-content:center">Akwaaba · Welcome</div><h2>' + (title || "Your journey starts with one message.") + "</h2><p>" + (text || "Share your dates and what you'd love to do. We'll reply with a plan and a clear, itemised quote.") + "</p>" +
      '<div class="actions"><a class="btn btn-gold" href="#/plan">Plan My Trip ' + ic("arrow") + '</a><a class="btn btn-light" target="_blank" rel="noopener" href="' + waLink("Hello Club Alpha Voyage, I'd like help planning a trip.") + '">' + WA_ICON + " Chat on WhatsApp</a></div></div></div></section>";
  }

  /* ---------------- Forms ---------------- */
  // field: [name, label, type, options|placeholder, full?, optional?]
  function field(f, q) {
    var name = f[0], label = f[1], type = f[2] || "text", opt = f[3], full = f[4], optional = f[5];
    var val = q && q[name] != null ? q[name] : "";
    if (type === "number" && val === "" && !optional) val = opt || "1";
    var lab = '<label for="f-' + name + '">' + esc(label) + (optional ? ' <span class="opt">(optional)</span>' : "") + "</label>";
    var req = optional ? "" : " required";
    var inner;
    if (type === "select") {
      inner = '<select id="f-' + name + '" name="' + name + '"' + req + ">" + opt.map(function (o) { return "<option" + (String(o) === String(val) ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
    } else if (type === "money") {
      var cur = curInfo((q && q.currency) || currency)[0];
      inner = '<div class="money"><select name="currency" aria-label="Currency" data-currency>' + currencyOptions(cur) + "</select>" +
        '<input id="f-' + name + '" name="' + name + '" type="text" inputmode="decimal" autocomplete="off" value="' + esc(val) + '" placeholder="' + esc(opt || "Amount") + '"' + req + "></div>";
    } else if (type === "textarea") {
      inner = '<textarea id="f-' + name + '" name="' + name + '" placeholder="' + esc(opt || "") + '"' + req + ">" + esc(val) + "</textarea>";
    } else if (type === "checks") {
      lab = '<label>' + esc(label) + "</label>";
      var pre = String(val).split(",");
      inner = '<div class="check-grid">' + opt.map(function (o) { return '<label class="check"><input type="checkbox" name="' + name + '" value="' + esc(o) + '"' + (pre.indexOf(o) > -1 ? " checked" : "") + "><span>" + esc(o) + "</span></label>"; }).join("") + "</div>";
    } else {
      inner = '<input id="f-' + name + '" name="' + name + '" type="' + type + '" value="' + esc(val) + '" placeholder="' + esc(opt || "") + '"' + req + (type === "number" ? ' min="1"' : "") + ">";
    }
    return '<div class="field' + (full ? " full" : "") + '">' + lab + inner + "</div>";
  }
  var CONTACT_FIELDS = [["name", "Full name", "text", "Your name"], ["email", "Email", "email", "you@example.com"], ["phone", "WhatsApp / phone", "tel", "+233 …"], ["country", "Country you live in", "text", "e.g. Ghana, UK, USA", false, true]];

  function quoteForm(kind, title, fields, q, opts) {
    opts = opts || {};
    var basketHtml = "";
    if (opts.withBasket && basket.length) {
      basketHtml = '<div class="field full"><div class="basket-in-form"><strong>Items in your trip basket</strong><ul>' +
        basket.map(function (k) { var it = itemFor(k); return it ? "<li>" + esc(it.title) + "</li>" : ""; }).join("") + "</ul></div></div>";
    }
    return '<form class="form-card reveal" id="form" data-quote="' + esc(kind) + '" data-title="' + esc(title) + '"' + (opts.withBasket ? ' data-basket="1"' : "") + ">" +
      (opts.heading ? "<h3>" + opts.heading + "</h3>" + (opts.sub ? '<p class="muted">' + opts.sub + "</p>" : "") : "") +
      '<div class="form-grid">' + basketHtml + fields.map(function (f) { return field(f, q); }).join("") + CONTACT_FIELDS.map(function (f) { return field(f, q); }).join("") +
      field(["notes", "Anything else we should know?", "textarea", "Special requests, budget, accessibility needs…", true, true], q) + "</div>" +
      '<div class="form-actions"><button class="btn" type="submit">' + (opts.button || "Request my free quote") + " " + ic("arrow") + '</button><span class="pill-note">' + ic("shield") + "Nothing to pay until you accept a quote</span></div>" +
      '<p class="form-fine">By sending this request you agree that we may contact you about your trip. See our <a href="#/policy/privacy" style="text-decoration:underline">privacy policy</a>.</p></form>';
  }

  function handleQuote(form) {
    var fd = new FormData(form), lines = [], data = {};
    fd.forEach(function (v, k) { if (!v) return; data[k] = data[k] ? data[k] + ", " + v : v; });
    var labels = {};
    $$(".field", form).forEach(function (f) { var l = $("label", f), inp = $('[name]:not([name="currency"])', f); if (l && inp) labels[inp.name] = l.childNodes[0].textContent.trim(); });
    // Budget is sent as "GHS 15,000"; the currency on its own is not listed
    if (data.budget && data.currency) data.budget = data.currency + " " + data.budget + " (" + curInfo(data.currency)[1] + ")";
    delete data.currency;
    var title = form.getAttribute("data-title");
    lines.push("Hello Club Alpha Voyage! I'd like a quote: " + title);
    lines.push("");
    Object.keys(data).forEach(function (k) { lines.push((labels[k] || k) + ": " + data[k]); });
    if (form.getAttribute("data-basket") && basket.length) {
      lines.push(""); lines.push("Trip basket:");
      basket.forEach(function (k) { var it = itemFor(k); if (it) lines.push("• " + it.title); });
    }
    var text = lines.join("\n");
    var ref = "CAV-" + Date.now().toString(36).toUpperCase().slice(-6);
    requests.unshift({ ref: ref, title: title, date: new Date().toISOString(), text: text });
    requests = requests.slice(0, 30); save("requests", requests);
    modal('<div class="seal">' + logo() + "</div><h3>Almost done!</h3>" +
      '<p class="muted">Your request <strong>' + ref + "</strong> is ready. Send it to us on WhatsApp for the fastest reply, or by email. We usually respond within a few hours during business hours.</p>" +
      "<pre>" + esc(text) + "</pre>" +
      '<div class="actions"><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink("[" + ref + "] " + text) + '">' + WA_ICON + " Send on WhatsApp</a>" +
      PHONES.slice(1).map(function (p) { return '<a class="btn btn-ghost" target="_blank" rel="noopener" href="' + waLink("[" + ref + "] " + text, p.whatsapp) + '">' + WA_ICON + " Or WhatsApp our other line " + esc(p.display) + "</a>"; }).join("") +
      '<a class="btn btn-ghost" href="' + mailLink("Quote request " + ref + ": " + title, text) + '">' + ic("mail") + " Send by email</a>" +
      '<button class="btn btn-ghost" data-copy>' + ic("copy") + " Copy message</button></div>");
    $("[data-copy]").addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast("Message copied"); }); });
  }

  /* ---------------- Pages ---------------- */
  var tourDests = [["", "Anywhere in Ghana"]].concat(D.destinations.map(function (d) { return [d.id, d.name]; }));
  var SEARCH_TABS = [
    { id: "tours", label: "Tours", icon: "compass", cols: 3, fields: [["dest", "Destination", "selectKV", tourDests], ["date", "Date", "date"], ["people", "Travellers", "number", "2"]], go: "#/tours", btn: "Search" },
    { id: "stays", label: "Stays", icon: "bed", cols: 4, fields: [["area", "Where", "text", "Accra, Cape Coast…"], ["checkin", "Check in", "date"], ["checkout", "Check out", "date"], ["guests", "Guests", "number", "2"]], go: "#/stays", btn: "Search" },
    { id: "pickup", label: "Airport Pickup", icon: "landing", cols: 4, fields: [["airport", "Airport", "selectKV", D.airports.map(function (a) { return [a.code + " · " + a.city, a.code + " · " + a.city]; })], ["flight", "Flight no.", "text", "e.g. KL 589"], ["arrival", "Arrival date", "date"], ["passengers", "Passengers", "number", "2"]], go: "#/airport-pickup", btn: "Get a quote" },
    { id: "car", label: "Car Rental", icon: "car", cols: 4, fields: [["pickupPlace", "Pick-up location", "text", "Hotel or address"], ["start", "Start date", "date"], ["end", "End date", "date"], ["vehicle", "Vehicle", "selectKV", D.vehicles.map(function (v) { return [v.id, v.name]; })]], go: "#/car-rentals", btn: "Get a quote" },
    { id: "flights", label: "Flights", icon: "plane", cols: 4, fields: [["from", "From", "text", "Accra (ACC)"], ["to", "To", "text", "Dubai, London…"], ["depart", "Depart", "date"], ["travellers", "Travellers", "number", "1"]], go: "#/flights", btn: "Get fares" },
    { id: "visa", label: "Visa", icon: "passport", cols: 3, fields: [["visaCountry", "Country you're applying to", "text", "UK, Canada, Schengen…"], ["purpose", "Purpose", "selectKV", [["Tourism / visit", "Tourism / visit"], ["Study", "Study"], ["Business", "Business"], ["Family visit", "Family visit"]]], ["travelDate", "Planned travel date", "date"]], go: "#/visa", btn: "Get help" }
  ];
  function searchWidget(active) {
    var tab = find(SEARCH_TABS, active) || SEARCH_TABS[0];
    return '<div class="search-card reveal"><div class="search-tabs" role="tablist">' + SEARCH_TABS.map(function (t) {
      return '<button type="button" role="tab" class="search-tab' + (t.id === tab.id ? " on" : "") + '" aria-selected="' + (t.id === tab.id) + '" data-stab="' + t.id + '">' + ic(t.icon) + t.label + "</button>";
    }).join("") + '</div><form class="search-form" data-sform="' + tab.id + '" style="--cols:' + tab.cols + '">' + tab.fields.map(function (f) {
      var inp;
      if (f[2] === "selectKV") inp = '<select name="' + f[0] + '" id="s-' + f[0] + '">' + f[3].map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; }).join("") + "</select>";
      else inp = '<input name="' + f[0] + '" id="s-' + f[0] + '" type="' + f[2] + '" placeholder="' + esc(f[3] || "") + '"' + (f[2] === "number" ? ' min="1" value="' + esc(f[3]) + '"' : "") + ">";
      return '<div class="sf"><label for="s-' + f[0] + '">' + f[1] + "</label>" + inp + "</div>";
    }).join("") + '<div class="sf-btn"><button class="btn" type="submit">' + ic("search") + tab.btn + "</button></div></form>" +
      '<div class="search-note">' + ic("info") + "Free, itemised quotes. Nothing to pay until you accept.</div></div>";
  }

  var heroTimer;
  function pageHome() {
    var slides = D.heroSlides;
    var html =
      '<section class="hero" data-hero><div class="hero-slides">' + slides.map(function (s, i) {
        return '<div class="hero-slide' + (i === 0 ? " on" : "") + '" style="background-image:url(\'' + IMG(s.img, 2000) + '\')"></div>';
      }).join("") + "</div>" +
      '<div class="hero-caption"><span data-hero-cap>' + esc(slides[0].caption) + '</span><span class="hero-dots">' + slides.map(function (s, i) { return '<button aria-label="Show photo ' + (i + 1) + '" data-hero-dot="' + i + '"' + (i === 0 ? ' class="on"' : "") + "></button>"; }).join("") + "</span></div>" +
      '<div class="wrap hero-inner"><div class="eyebrow reveal">Akwaaba · Welcome to Ghana &amp; beyond</div>' +
      '<h1 class="reveal d1">Discover Ghana.<br><em>Travel the world.</em></h1>' +
      '<p class="lead reveal d2">Curated tours, hand-picked stays, airport pickups, flights and visa support, all arranged by one trusted Ghanaian team before you even pack.</p>' +
      '<div class="hero-actions reveal d2"><a class="btn btn-gold" href="#/plan">Plan My Trip ' + ic("arrow") + '</a><a class="btn btn-light" href="#/destinations">Explore Ghana</a></div>' +
      searchWidget("tours") + "</div></section>" +

      '<section class="trust"><div class="kente"></div><div class="wrap trust-grid">' +
      [["handshake", "Trusted local partners", "Hotels, drivers and guides we work with directly"], ["receipt", "Free, itemised quotes", "Nothing to pay until you accept"], ["chat", "Real people on WhatsApp", "Before and throughout your trip"], ["shield", "Clear cancellation terms", "Set out in every quote before you pay"]]
        .map(function (t) { return '<div class="trust-item">' + ic(t[0]) + "<div><strong>" + t[1] + "</strong><span>" + t[2] + "</span></div></div>"; }).join("") + "</div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head center" style="justify-content:center"><div><div class="eyebrow">What we do</div><h2>Everything for your journey, <em class="gold-text">beautifully arranged</em></h2><p class="lead">Coming home for December, visiting Ghana for the first time, or flying out to see the world: one team takes care of the details.</p></div></div>' +
      '<div class="grid g4">' + D.services.map(function (s, i) {
        return '<a class="service reveal d' + (i % 4) + '" href="' + s.route + '"><span class="ico">' + ic(s.icon) + "</span><h3>" + s.title + "</h3><p>" + s.text + '</p><span class="link-arrow">Learn more ' + ic("arrow") + "</span></a>";
      }).join("") + "</div></div></section>" +

      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">Airport pickup · ACC · KMS · TML</div><h2>Landing in Ghana? <em class="gold-text">We\'ll meet you.</em></h2>' +
      '<p class="lead">Arrange your driver before you fly and walk out of arrivals to a friendly face holding your name.</p>' +
      '<ol class="steps"><li><div><strong>Send your flight details</strong><span>Your flight number and where you\'re staying.</span></div></li><li><div><strong>Get a fixed price</strong><span>We confirm a vetted driver and send you a quote.</span></div></li><li><div><strong>Meet at arrivals</strong><span>Your driver\'s name and number arrive on WhatsApp before you land.</span></div></li></ol>' +
      '<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="#/airport-pickup#form">Request Airport Pickup</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="' + waLink("Hello! I'd like to book an airport pickup.") + '">' + ic("chat") + " Ask on WhatsApp</a></div></div>" +
      '<div class="frame-wrap reveal d1"><div class="frame"><img loading="lazy" src="' + IMG("1527605158555-853f200063e9", 1000) + '" alt="View of a plane wing through the window"></div>' +
      '<div class="floating-note">' + ic("landing") + "<div><strong>Flight tracked</strong><span>Delayed? Your driver adjusts to your real landing time.</span></div></div></div></div>" +
      '<div class="wrap" style="margin-top:56px"><div class="vehicles swipe">' + D.vehicles.slice(0, 3).map(function (v) { return vehicleCard(v, "#/airport-pickup"); }).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Featured tours</div><h2>Guided days out with people who know the story</h2></div><a class="link-arrow" href="#/tours">View all tours ' + ic("arrow") + "</a></div>" +
      '<div class="grid g3 swipe">' + D.tours.slice(0, 6).map(tourCard).join("") + "</div></div></section>" +

      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Popular destinations</div><h2>Explore Ghana, region by region</h2><p class="lead">From the castles of the Central coast to the waterfalls of the Volta and the savannah of the north.</p></div><a class="link-arrow" href="#/destinations">All destinations ' + ic("arrow") + "</a></div>" +
      '<div class="mosaic swipe">' + D.destinations.map(destTile).join("") + "</div></div></section>" +

      '<section class="section dark"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Flights &amp; holidays abroad</div><h2>Flying out of Accra? <em class="gold-text">We\'ll take you there.</em></h2><p class="lead">Flights, hotels, insurance and visa support for holidays, family visits, study and business, in one quote.</p></div><a class="link-arrow" href="#/flights">Request fares ' + ic("arrow") + "</a></div>" +
      '<div class="outbound swipe">' + D.outbound.map(function (o, i) {
        return '<a class="ob reveal d' + (i % 4) + '" href="#/flights?to=' + encodeURIComponent(o.id === "anywhere" ? "" : o.name) + '#form"><img loading="lazy" src="' + IMG(o.img, 700) + '" alt="' + esc(o.name) + '"><div><small>' + esc(o.country) + "</small><h3>" + esc(o.name) + "</h3><p>" + esc(o.text) + "</p></div></a>";
      }).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Book early for peak season</div><h2>Coming home for December or Emancipation Day?</h2><p class="lead">Drivers, hotels and tours in Accra and Cape Coast book up months ahead in these seasons. Start planning before you buy your flights.</p></div></div>' +
      '<div class="season-grid swipe"><div class="season feature reveal"><small>Mid-December to early January</small><h3>December in Ghana</h3><p>Beach parties, concerts, weddings and family reunions across Accra. The most exciting (and busiest) time of the year.</p><a class="btn btn-gold btn-sm" href="#/plan?when=December">Plan a December trip</a></div>' +
      '<div class="season reveal d1"><small>Late July to early August</small><h4>Emancipation Day &amp; PANAFEST</h4><p>Heritage events at Cape Coast and Assin Manso around 1 August.</p><a class="link-arrow" href="#/events">See the events calendar ' + ic("arrow") + "</a></div>" +
      '<div class="season reveal d2"><small>Families, weddings, reunions</small><h4>Travelling as a group?</h4><p>One quote covering pickups, rooms and transport for everyone.</p><a class="link-arrow" href="#/groups">Group travel ' + ic("arrow") + "</a></div></div></div></section>" +

      '<section class="section alt"><div class="wrap split rev"><div class="frame-wrap reveal"><div class="frame"><img loading="lazy" src="' + IMG("1581553673739-c4906b5d0de8", 1000) + '" alt="An open passport with visa stamps"></div>' +
      '<div class="floating-note">' + ic("checkCircle") + "<div><strong>File checked before you submit</strong><span>Complete, accurate and well-organised.</span></div></div></div>" +
      '<div class="reveal d1"><div class="eyebrow">Visa &amp; travel documents</div><h2>Visa applications, <em class="gold-text">made less stressful</em></h2><p class="lead">We guide you through checklists, forms, appointments, travel insurance and supporting documents for the UK, Schengen, US, Canada, UAE and more.</p>' +
      '<ul class="ticks" style="margin:24px 0 30px">' + ["Tourist, family-visit, business and student visas", "Document review before you submit", "Flight and hotel reservations for your application", "Travel insurance that meets embassy requirements"].map(function (t) { return "<li>" + ic("checkCircle") + "<span>" + t + "</span></li>"; }).join("") + "</ul>" +
      '<a class="btn" href="#/visa">Explore visa services ' + ic("arrow") + "</a></div></div></section>" +

      '<section class="section"><div class="wrap"><div class="section-head center" style="justify-content:center"><div><div class="eyebrow">How it works</div><h2>From first message to touchdown, in four steps</h2></div></div>' + processBlock() + "</div></section>" +

      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Ghana travel guide</div><h2>Useful reading before you fly</h2></div><a class="link-arrow" href="#/guide">All guides ' + ic("arrow") + "</a></div>" +
      '<div class="grid g3 swipe">' + D.guides.slice(0, 3).map(guideCard).join("") + "</div></div></section>" +

      '<section class="section"><div class="wrap faq-wrap"><div class="reveal"><div class="eyebrow">Questions before you book</div><h2>Good to know</h2><p class="lead" style="margin-bottom:26px">Can\'t find your answer? See all FAQs or message us.</p>' +
      '<div class="contact-card"><h3>Talk to a real person</h3><p>Call, text or WhatsApp either of our numbers. We usually reply within a few hours.</p>' + phoneCards("Hello Club Alpha Voyage, I have a question.") + '<a class="btn btn-light btn-block" style="margin-top:14px" href="#/faq">See all FAQs</a></div></div>' +
      '<div class="reveal d1">' + faqList(D.faqs.slice(0, 5)) + "</div></div></section>" +

      '<section class="section tight"><div class="wrap"><div class="partner reveal"><span class="ico">' + ic("store") + '</span><div><div class="eyebrow" style="margin-bottom:6px">For hotels, drivers and tour operators</div><h3>Partner with Club Alpha Voyage</h3><p>Reach travellers planning their Ghana trip from home and abroad. We bring you confirmed bookings and handle the planning with the customer.</p></div><a class="btn btn-ghost" href="#/list-your-business">List your business ' + ic("arrow") + "</a></div></div></section>" +
      ctaBand();
    return { html: html, hero: true, after: startHero };
  }

  function startHero() {
    var slides = $$(".hero-slide"), dots = $$("[data-hero-dot]"), cap = $("[data-hero-cap]"), i = 0;
    function show(n) {
      slides[i].classList.remove("on"); dots[i].classList.remove("on");
      i = n % slides.length; slides[i].classList.add("on"); dots[i].classList.add("on");
      cap.textContent = D.heroSlides[i].caption;
    }
    clearInterval(heroTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroTimer = setInterval(function () { if ($("[data-hero]")) show(i + 1); else clearInterval(heroTimer); }, 6500);
    dots.forEach(function (d) { d.addEventListener("click", function () { show(+d.getAttribute("data-hero-dot")); }); });
  }

  function pageTours(q) {
    var tags = ["All"]; D.tours.forEach(function (t) { t.tags.forEach(function (g) { if (tags.indexOf(g) < 0) tags.push(g); }); });
    var html = pageHero({ img: "1776153381006-043d50ab44eb", crumb: "Tours", eyebrow: "Tours in Ghana", title: "Guided journeys through <em class=\"gold-text\">Ghana's story</em>", lead: "Day trips from Accra and multi-day adventures, private and with local guides. Choose a tour and get a free quote." }) +
      '<section class="section"><div class="wrap"><div class="toolbar"><div class="chips" data-chips>' + tags.map(function (t) { return '<button class="chip' + (t === "All" ? " on" : "") + '" data-tag="' + t + '">' + t + "</button>"; }).join("") + "</div>" +
      '<label class="search-input">' + ic("search") + '<input type="search" placeholder="Search tours" data-tour-search aria-label="Search tours"></label></div>' +
      '<div class="grid g3" data-tour-grid></div><div data-tour-empty></div></div></section>' + ctaBand("Can't see the tour you want?", "Tell us what you'd love to see and we'll design a private tour around your dates.");
    return {
      html: html, hero: true, after: function () {
        var tag = "All", term = "", dest = q.dest || "";
        function draw() {
          var list = D.tours.filter(function (t) {
            return (tag === "All" || t.tags.indexOf(tag) > -1) && (!dest || t.destination === dest) &&
              (!term || (t.title + " " + t.summary + " " + t.region).toLowerCase().indexOf(term) > -1);
          });
          $("[data-tour-grid]").innerHTML = list.map(tourCard).join("");
          $("[data-tour-empty]").innerHTML = list.length ? "" : '<div class="empty">' + ic("compass") + "<h3>No tours match yet</h3><p>Try another filter, or ask us for a private tour.</p>" + (dest ? '<button class="btn btn-ghost btn-sm" data-clear-dest>Show all regions</button>' : "") + "</div>";
          observe();
        }
        $("[data-chips]").addEventListener("click", function (e) { var b = e.target.closest("[data-tag]"); if (!b) return; tag = b.getAttribute("data-tag"); $$(".chip").forEach(function (c) { c.classList.toggle("on", c === b); }); draw(); });
        $("[data-tour-search]").addEventListener("input", function (e) { term = e.target.value.toLowerCase().trim(); draw(); });
        $("[data-tour-empty]").addEventListener("click", function (e) { if (e.target.closest("[data-clear-dest]")) { dest = ""; draw(); } });
        draw();
      }
    };
  }

  function pageTour(id) {
    var t = find(D.tours, id); if (!t) return page404();
    var inBasket = basket.indexOf("tour:" + id) > -1;
    var html = pageHero({ img: t.img, crumb: '<a href="#/tours">Tours</a><span>/</span>' + esc(t.title), eyebrow: esc(t.region), title: esc(t.title),
      extra: '<div class="meta-row"><span>' + ic("clock") + esc(t.duration) + "</span><span>" + ic("pin") + esc(t.region) + "</span><span>" + ic("star") + esc(t.tags.join(" · ")) + "</span></div>" }) +
      '<section class="section"><div class="wrap detail"><div>' +
      '<p class="lead" style="max-width:none;color:var(--ink)">' + esc(t.summary) + "</p>" +
      "<h2>Highlights</h2><ul class=\"ticks\">" + t.highlights.map(function (h) { return "<li>" + ic("checkCircle") + "<span>" + esc(h) + "</span></li>"; }).join("") + "</ul>" +
      "<h2>Itinerary</h2><div class=\"timeline\">" + t.itinerary.map(function (s) { return "<div><strong>" + esc(s[0]) + "</strong>" + esc(s[1]) + "</div>"; }).join("") + "</div>" +
      '<div class="inc-grid" style="margin-top:2.4em"><div><h3>Included</h3><ul class="ticks">' + t.includes.map(function (h) { return "<li>" + ic("check") + "<span>" + esc(h) + "</span></li>"; }).join("") + '</ul></div><div><h3>Not included</h3><ul class="ticks x">' + t.excludes.map(function (h) { return "<li>" + ic("xCircle") + "<span>" + esc(h) + "</span></li>"; }).join("") + "</ul></div></div>" +
      "<h2>Request this tour</h2>" + quoteForm("tour", t.title, [["date", "Preferred date", "date"], ["people", "Number of travellers", "number", "2"], ["pickupFrom", "Pickup location", "text", "Hotel name or area", false, true], ["style", "Tour style", "select", ["Private tour", "Small group (if available)"]]], {}) +
      "</div><aside><div class=\"side-card\"><span class=\"eyebrow\" style=\"margin-bottom:8px\">Free quote</span><h3>Price on request</h3><p class=\"muted\" style=\"font-size:14.5px\">We confirm availability with our guides and send a clear, itemised price for your group size and date.</p>" +
      '<div class="actions"><a class="btn" href="#form">Request a quote</a>' +
      '<button class="btn btn-ghost" data-add="tour:' + t.id + '">' + ic(inBasket ? "check" : "luggage") + (inBasket ? "In your trip" : "Add to trip basket") + "</button>" +
      '<button class="btn btn-ghost" data-fav="tour:' + t.id + '">' + ic("heart") + (saved.indexOf("tour:" + t.id) > -1 ? "Saved" : "Save for later") + "</button>" +
      '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink("Hello! I'm interested in the tour: " + t.title) + '">' + WA_ICON + " Ask on WhatsApp</a></div>" +
      '<div class="note">' + ic("shield") + "<span>No payment until you accept your quote. Cancellation terms are set out before you pay.</span></div></div></aside></div></section>" +
      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">You may also like</div><h2>More tours</h2></div></div><div class="grid g3 swipe">' +
      D.tours.filter(function (x) { return x.id !== id; }).slice(0, 3).map(tourCard).join("") + "</div></div></section>";
    var actionbar = '<button class="icon-btn' + (saved.indexOf("tour:" + t.id) > -1 ? " on" : "") + '" data-fav="tour:' + t.id + '" aria-label="Save">' + ic("heart") + "</button>" +
      '<a class="btn btn-wa ab-wa" target="_blank" rel="noopener" aria-label="Ask on WhatsApp" href="' + waLink("Hello! I'm interested in the tour: " + t.title) + '">' + WA_ICON + "</a>" +
      '<a class="btn ab-main" href="#form">Request free quote</a>';
    return { html: html, hero: true, actionbar: actionbar };
  }

  function pageDestinations() {
    var html = pageHero({ img: "1568025848823-86404cd04ad1", crumb: "Explore Ghana", eyebrow: "Explore Ghana", title: "Sixteen regions. <em class=\"gold-text\">Endless stories.</em>", lead: "Golden beaches, rainforest canopies, royal palaces and savannah wildlife. Here's where to begin." }) +
      '<section class="section"><div class="wrap"><div class="mosaic">' + D.destinations.map(destTile).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Festivals &amp; events</div><h2>Time your visit</h2></div><a class="link-arrow" href="#/events">Full calendar ' + ic("arrow") + "</a></div>" + eventsList(D.events.slice(0, 4)) + "</div></section>" + ctaBand();
    return { html: html, hero: true };
  }
  function pageDestination(id) {
    var d = find(D.destinations, id); if (!d) return page404();
    var tours = D.tours.filter(function (t) { return t.destination === id; });
    var html = pageHero({ img: d.img, crumb: '<a href="#/destinations">Explore Ghana</a><span>/</span>' + esc(d.name), eyebrow: esc(d.tags), title: esc(d.name), lead: esc(d.text),
      extra: '<div class="hero-actions" style="margin:26px 0 0"><a class="btn btn-gold" href="#/plan?destinations=' + encodeURIComponent(d.name) + '">Plan a trip here</a><button class="btn btn-light" data-fav="dest:' + d.id + '">' + ic("heart") + "Save</button></div>" }) +
      '<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Tours</div><h2>Things to do in ' + esc(d.name) + "</h2></div></div>" +
      (tours.length ? '<div class="grid g3">' + tours.map(tourCard).join("") + "</div>" : '<div class="empty">' + ic("compass") + "<h3>Private tours on request</h3><p>Tell us what you'd like to see and we'll put a plan together.</p><a class=\"btn btn-sm\" href=\"#/plan\">Plan my trip</a></div>") +
      "</div></section>" +
      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Stays</div><h2>Where to stay</h2></div><a class="link-arrow" href="#/stays">All stays ' + ic("arrow") + '</a></div><div class="grid g3">' + D.stays.slice(0, 3).map(stayCard).join("") + "</div></div></section>" +
      '<section class="section tight"><div class="wrap"><div class="section-head"><div><h2>More destinations</h2></div></div><div class="grid g3">' +
      D.destinations.filter(function (x) { return x.id !== id; }).slice(0, 3).map(function (x) { return '<div style="height:260px;display:grid">' + destTile(x) + "</div>"; }).join("") + "</div></div></section>";
    return { html: html, hero: true };
  }

  function pageStays(q) {
    var html = pageHero({ img: "1561501900-3701fa6a0864", crumb: "Stays", eyebrow: "Hand-picked stays", title: "Places to stay that <em class=\"gold-text\">feel right</em>", lead: "We work with hotels, lodges, villas and apartments we know personally. Tell us your dates and budget, and we'll send options with clear prices." }) +
      '<section class="section"><div class="wrap"><div class="grid g3">' + D.stays.map(stayCard).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">Request a stay</div><h2>Tell us what you\'re looking for</h2><p class="lead">We\'ll reply with two or three options to suit your budget, each with photos, location and an itemised price.</p>' +
      '<ul class="ticks" style="margin-top:24px">' + ["Secure, well-reviewed properties", "Airport pickup can be added to the same quote", "Long stays and family groups welcome"].map(function (t) { return "<li>" + ic("checkCircle") + "<span>" + t + "</span></li>"; }).join("") + "</ul></div>" +
      quoteForm("stay", "Accommodation", [["area", "Where", "text", "Accra, Cape Coast, Kumasi…"], ["type", "Type of stay", "select", ["Any", "Hotel", "Beach resort", "Villa", "Apartment", "Lodge", "Guesthouse"]], ["checkin", "Check in", "date"], ["checkout", "Check out", "date"], ["guests", "Guests", "number", "2"], ["budget", "Budget per night", "money", "e.g. 1,500 (or leave blank)", false, true]], q) +
      "</div></section>";
    return { html: html, hero: true };
  }

  function pagePickup(q) {
    var html = pageHero({ img: "1527605158555-853f200063e9", crumb: "Airport Pickup", eyebrow: "Airport pickup", title: "Walk out of arrivals to <em class=\"gold-text\">someone holding your name</em>", lead: "Vetted drivers at Kotoka International (Accra), Kumasi, Tamale and Takoradi airports. Fixed prices, flight tracking and a WhatsApp introduction before you land." }) +
      '<section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Choose your vehicle</div><h2>Comfortable rides for every group size</h2></div></div><div class="vehicles swipe">' + D.vehicles.map(function (v) { return vehicleCard(v, "#/airport-pickup"); }).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">How it works</div><h2>Three simple steps</h2><ol class="steps"><li><div><strong>Send your flight details</strong><span>Flight number, arrival date and where you\'re staying.</span></div></li><li><div><strong>Get your quote</strong><span>We confirm a driver and send you a fixed price.</span></div></li><li><div><strong>Meet at arrivals</strong><span>Your driver\'s name, photo and number arrive on WhatsApp before you land.</span></div></li></ol>' +
      '<div class="notice">' + ic("info") + "<span>Flight delayed? We track your flight and your driver adjusts to your actual landing time.</span></div></div>" +
      quoteForm("pickup", "Airport pickup", [["airport", "Airport", "select", D.airports.map(function (a) { return a.code + " · " + a.city; })], ["direction", "Service", "select", ["Arrival pickup", "Departure drop-off", "Both (return)"]], ["flight", "Flight number", "text", "e.g. KL 589"], ["arrival", "Arrival date", "date"], ["passengers", "Passengers", "number", "2"], ["vehicle", "Vehicle", "select", D.vehicles.map(function (v) { return v.name; })], ["dropoff", "Drop-off address / hotel", "text", "Where are you staying?", true]], vehicleQ(q)) +
      "</div></section>" + faqSection([D.faqs[3], D.faqs[0], D.faqs[2]]);
    return { html: html, hero: true };
  }
  function vehicleQ(q) { var o = {}; for (var k in q) o[k] = q[k]; if (q.vehicle) { var v = find(D.vehicles, q.vehicle); if (v) o.vehicle = v.name; } return o; }

  function pageCars(q) {
    var html = pageHero({ img: "1563382454-400a632d7c4e", crumb: "Car Rentals", eyebrow: "Car rentals & transfers", title: "Your own car and driver, <em class=\"gold-text\">wherever you go</em>", lead: "Daily hire with a professional driver, intercity transfers, wedding cars and self-drive options for experienced drivers." }) +
      '<section class="section"><div class="wrap"><div class="vehicles swipe">' + D.vehicles.map(function (v) { return vehicleCard(v, "#/car-rentals"); }).join("") + "</div>" +
      '<div class="grid g3" style="margin-top:40px">' + [["users", "With a driver", "Our most popular option. Drivers know the roads, the traffic and the best places to eat."], ["car", "Self-drive", "For experienced drivers with a valid licence. Insurance options explained in your quote."], ["pin", "Intercity transfers", "Accra to Cape Coast, Kumasi, Volta, Takoradi and beyond, one-way or return."]].map(function (s, i) {
        return '<div class="service reveal d' + i + '"><span class="ico">' + ic(s[0]) + "</span><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>";
      }).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">Request a car</div><h2>Get a quote for your dates</h2><p class="lead">Tell us when and where, and we\'ll confirm a vehicle and driver with a clear daily rate including fuel options.</p></div>' +
      quoteForm("car", "Car rental", [["pickupPlace", "Pick-up location", "text", "Hotel, airport or address"], ["vehicle", "Vehicle", "select", D.vehicles.map(function (v) { return v.name; })], ["start", "Start date", "date"], ["end", "End date", "date"], ["driver", "Driver", "select", ["With driver", "Self-drive"]], ["route", "Where will you travel?", "text", "e.g. Accra and Cape Coast", false, true]], vehicleQ(q)) + "</div></section>";
    return { html: html, hero: true };
  }

  function pageFlights(q) {
    var html = pageHero({ img: "1639616347414-b7904572cb49", crumb: "Flights & Holidays", eyebrow: "Flights & holidays abroad", title: "From Accra <em class=\"gold-text\">to the world</em>", lead: "Flights, hotels, holiday packages, travel insurance and visa support, all in one quote from a team you can call." }) +
      '<section class="section"><div class="wrap"><div class="outbound">' + D.outbound.map(function (o, i) {
        return '<a class="ob reveal d' + i + '" href="#/flights?to=' + encodeURIComponent(o.id === "anywhere" ? "" : o.name) + '#form"><img loading="lazy" src="' + IMG(o.img, 700) + '" alt="' + esc(o.name) + '"><div><small>' + esc(o.country) + "</small><h3>" + esc(o.name) + "</h3><p>" + esc(o.text) + "</p></div></a>";
      }).join("") + "</div>" +
      '<div class="grid g4" style="margin-top:40px">' + [["plane", "Flights", "Economy to business class, one-way, return and multi-city."], ["bed", "Hotels abroad", "City breaks, resorts and family stays."], ["shield", "Travel insurance", "Medical and trip cover, including embassy-ready policies."], ["passport", "Visa support", "We help you prepare your application."]].map(function (s, i) {
        return '<div class="service reveal d' + i + '"><span class="ico">' + ic(s[0]) + "</span><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>";
      }).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">Request fares</div><h2>Where would you like to go?</h2><p class="lead">We\'ll compare routes and airlines and send you the best options for your dates and budget. Fares change quickly, so prices are confirmed at the time of booking.</p></div>' +
      quoteForm("flight", "Flights / holiday abroad", [["from", "From", "text", "Accra (ACC)"], ["to", "To", "text", "City or country"], ["depart", "Departure date", "date"], ["return", "Return date", "date", "", false, true], ["travellers", "Travellers", "number", "1"], ["cabin", "Cabin", "select", ["Economy", "Premium economy", "Business", "First"]], ["budget", "Total budget", "money", "Optional", true, true],["extras", "Also include", "checks", ["Hotel", "Travel insurance", "Visa support", "Airport transfer"], true, true]], q) + "</div></section>";
    return { html: html, hero: true };
  }

  function pageVisa(q) {
    var html = pageHero({ img: "1655722725332-9925c96dd627", crumb: "Visa Services", eyebrow: "Visa & travel documents", title: "Prepare your visa application <em class=\"gold-text\">with confidence</em>", lead: "Clear checklists, careful document review and appointment support for tourist, family-visit, business and student visas." }) +
      '<section class="section"><div class="wrap"><div class="grid g3">' + D.visaServices.map(function (s, i) {
        return '<div class="service reveal d' + (i % 3) + '"><span class="ico">' + ic(s.icon) + "</span><h3>" + s.title + "</h3><p>" + s.text + "</p></div>";
      }).join("") + "</div>" +
      '<div class="notice" style="margin-top:32px">' + ic("info") + "<span><strong>Please note:</strong> visa decisions are made only by the embassy or consulate. We help you prepare a complete, accurate application but cannot guarantee approval. Embassy fees are paid directly to the embassy or its visa centre.</span></div></div></section>" +
      '<section class="section dark"><div class="wrap"><div class="section-head center" style="justify-content:center"><div><div class="eyebrow">Our process</div><h2>How we help</h2></div></div>' +
      '<div class="process">' + [["chat", "Consultation", "We discuss your trip and tell you exactly which documents you need."], ["doc", "Prepare", "We help complete forms and organise your supporting documents."], ["checkCircle", "Review", "We check everything for gaps and mistakes before you submit."], ["calendar", "Appointment", "We help you book your biometrics or interview appointment."]].map(function (s, i) {
        return '<div class="pstep reveal d' + i + '"><div class="ico">' + ic(s[0]) + "</div><small>Step " + (i + 1) + "</small><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>";
      }).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">Get started</div><h2>Book a visa consultation</h2><p class="lead">Tell us where you\'re going and why. We\'ll reply with a checklist and our service fee.</p></div>' +
      quoteForm("visa", "Visa assistance", [["visaCountry", "Country you're applying to", "text", "UK, Canada, Schengen…"], ["purpose", "Purpose of travel", "select", ["Tourism / visit", "Family visit", "Study", "Business", "Conference / event", "Other"]], ["travelDate", "Planned travel date", "date"], ["applicants", "Number of applicants", "number", "1"], ["previous", "Have you travelled abroad before?", "select", ["Yes", "No"]], ["refused", "Any previous visa refusals?", "select", ["No", "Yes"]]], q, { button: "Request a consultation" }) + "</div></section>" +
      faqSection([D.faqs[5], D.faqs[4], D.faqs[0]]);
    return { html: html, hero: true };
  }

  function pageGroups(q) {
    var html = pageHero({ img: "1758810411287-a362740f269e", crumb: "Group & Event Travel", eyebrow: "Group & event travel", title: "One plan for <em class=\"gold-text\">everyone you love</em>", lead: "Weddings, reunions, funerals, church and school trips, corporate retreats. One team, one quote, every guest looked after." }) +
      '<section class="section"><div class="wrap"><div class="grid g3">' + D.groupTypes.map(function (s, i) {
        return '<div class="service reveal d' + (i % 3) + '"><span class="ico">' + ic(s.icon) + "</span><h3>" + s.title + "</h3><p>" + s.text + "</p></div>";
      }).join("") + "</div></div></section>" +
      '<section class="section alt"><div class="wrap split"><div class="reveal"><div class="eyebrow">What we coordinate</div><h2>We handle the logistics, you enjoy the moment</h2>' +
      '<ul class="ticks" style="margin:24px 0">' + ["Airport pickups for guests arriving on different flights", "Hotel room blocks near your venue", "Coaches and minibuses between venues", "Tours and day trips for guests", "Flights for guests travelling from Ghana", "A single point of contact on WhatsApp"].map(function (t) { return "<li>" + ic("checkCircle") + "<span>" + t + "</span></li>"; }).join("") + "</ul></div>" +
      quoteForm("group", "Group / event travel", [["eventType", "Type of trip or event", "select", ["Wedding", "Family reunion", "Funeral / memorial", "Church trip", "School trip", "Corporate retreat", "Festival / concert", "Other"]], ["groupSize", "Group size", "number", "20"], ["eventDate", "Main event date", "date"], ["location", "Location in Ghana", "text", "City or venue"], ["budget", "Overall budget", "money", "Optional", true, true],["needs", "What do you need?", "checks", ["Airport pickups", "Accommodation", "Group transport", "Tours", "Flights", "Event venue"], true]], q) + "</div></section>" + ctaBand();
    return { html: html, hero: true };
  }

  function eventsList(list) {
    return '<div class="events-list">' + list.map(function (e) {
      return '<div class="event-row reveal"><div class="m">' + esc(e.month) + '</div><div><div class="place">' + esc(e.place) + "</div><h3>" + esc(e.name) + "</h3><p>" + esc(e.text) + '</p></div><a class="btn btn-ghost btn-sm" href="#/plan?when=' + encodeURIComponent(e.name) + '">Plan around this</a></div>';
    }).join("") + "</div>";
  }
  function pageEvents() {
    var html = pageHero({ img: "1634074967416-dd24d702c93c", crumb: "Festivals & Events", eyebrow: "Festivals & events", title: "Ghana's year of <em class=\"gold-text\">celebration</em>", lead: "Festival dates often follow traditional calendars and can change from year to year. We confirm exact dates when we send your quote." }) +
      '<section class="section"><div class="wrap">' + eventsList(D.events) + "</div></section>" + ctaBand("Want to experience a festival?", "Tell us which event and we'll arrange your stay, transport and a local guide.");
    return { html: html, hero: true };
  }

  function pageGuide() {
    var html = pageHero({ img: "1624832040555-d9f92f7be672", crumb: "Travel Guide", eyebrow: "Travel guide", title: "Know before <em class=\"gold-text\">you go</em>", lead: "Practical advice for visiting Ghana and travelling abroad from Ghana." }) +
      '<section class="section"><div class="wrap"><div class="grid g3">' + D.guides.map(guideCard).join("") + "</div></div></section>";
    return { html: html, hero: true };
  }
  function pageGuideItem(id) {
    var g = find(D.guides, id); if (!g) return page404();
    var html = pageHero({ img: g.img, crumb: '<a href="#/guide">Travel Guide</a><span>/</span>' + esc(g.cat), eyebrow: esc(g.cat) + " · " + g.mins + " min read", title: esc(g.title), lead: esc(g.intro) }) +
      '<section class="section"><div class="wrap detail"><article class="prose">' + g.body.map(function (b) { return "<h2>" + esc(b[0]) + "</h2><p>" + esc(b[1]) + "</p>"; }).join("") + "</article>" +
      '<aside><div class="side-card"><h3>Need a hand?</h3><p class="muted" style="font-size:14.5px">Ask us anything about your trip. A real person replies.</p><div class="actions"><a class="btn" href="#/plan">Plan my trip</a><a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink("Hello! I read your guide \"" + g.title + "\" and have a question.") + '">' + WA_ICON + " WhatsApp us</a></div></div></aside></div></section>" +
      '<section class="section alt"><div class="wrap"><div class="section-head"><div><h2>More guides</h2></div></div><div class="grid g3 swipe">' + D.guides.filter(function (x) { return x.id !== id; }).slice(0, 3).map(guideCard).join("") + "</div></div></section>";
    return { html: html, hero: true };
  }

  function pagePlan(q) {
    var html = pageHero({ crumb: "Plan My Trip", eyebrow: "Plan my trip", title: "Tell us your dream trip. <em class=\"gold-text\">We'll plan the rest.</em>", lead: "Share your dates and interests. We'll reply with a tailored plan and a clear, itemised quote, free and with no obligation." }) +
      '<section class="section"><div class="wrap detail"><div>' +
      quoteForm("plan", "Custom trip plan", [
        ["tripType", "What kind of trip?", "select", ["Visiting Ghana", "Coming home to Ghana", "Travelling abroad from Ghana", "Group or event trip"]],
        ["when", "When?", "text", "Dates or month"],
        ["arrival", "Arrival date", "date", "", false, true], ["departure", "Departure date", "date", "", false, true],
        ["adults", "Adults", "number", "2"], ["children", "Children", "number", "0", false, true],
        ["destinations", "Places you'd like to visit", "text", "e.g. Accra, Cape Coast, Volta", true, true],
        ["services", "What can we arrange?", "checks", ["Airport pickup", "Accommodation", "Tours", "Car & driver", "Flights", "Visa support", "Event tickets"], true, true],
        ["interests", "Interests", "checks", ["History & heritage", "Beaches", "Nature & hiking", "Wildlife", "Food", "Nightlife", "Culture & crafts", "Relaxation"], true, true],
        ["budget", "Budget per person (excluding international flights)", "money", "e.g. 15,000 (or leave blank if flexible)", true, true]
      ], q, { withBasket: true, heading: "Your trip", sub: "The more you tell us, the better your plan." }) +
      '</div><aside><div class="side-card"><span class="eyebrow" style="margin-bottom:8px">What happens next</span><ol class="steps" style="margin:10px 0 0">' +
      "<li><div><strong>We read your request</strong><span>A real person, not a bot.</span></div></li><li><div><strong>We check with our partners</strong><span>Availability for your dates.</span></div></li><li><div><strong>You get your plan</strong><span>Itemised, with clear cancellation terms.</span></div></li></ol>" +
      '<div class="actions"><a class="btn btn-ghost" href="#/estimator">' + ic("calc") + " Estimate costs first</a></div></div></aside></div></section>";
    return { html: html, hero: true };
  }

  function pageEstimator() {
    var E = D.estimator;
    function seg(name, opts, def) { return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '"' + (o[0] === def ? ' class="on"' : "") + ">" + o[1] + "</button>"; }).join("") + "</div>"; }
    var html = pageHero({ crumb: "Trip Cost Estimator", eyebrow: "Trip cost estimator", title: "How much will my <em class=\"gold-text\">Ghana trip</em> cost?", lead: "Move the sliders for a rough idea of your budget in Ghana. Your quote will confirm the exact price." }) +
      '<section class="section"><div class="wrap est"><div class="form-card"><div class="form-grid">' +
      '<div class="field full"><label for="est-cur">Show prices in</label><select id="est-cur" data-currency data-est-cur>' + currencyOptions(currency) + "</select></div>" +
      '<div class="field full"><label>Days in Ghana: <span data-out="days">7</span></label><input class="range" type="range" min="1" max="30" value="7" data-in="days"></div>' +
      '<div class="field full"><label>Travellers: <span data-out="people">2</span></label><input class="range" type="range" min="1" max="20" value="2" data-in="people"></div>' +
      '<div class="field full"><label>Accommodation</label>' + seg("stay", [["budget", "Budget"], ["comfort", "Comfort"], ["luxury", "Luxury"]], "comfort") + "</div>" +
      '<div class="field full"><label>Getting around</label>' + seg("transport", [["none", "On my own"], ["shared", "Shared rides"], ["private", "Private car & driver"]], "private") + "</div>" +
      '<div class="field full"><label>Tours &amp; activities</label>' + seg("tours", [["light", "A few"], ["moderate", "Some"], ["packed", "Lots"]], "moderate") + "</div>" +
      '<div class="field full"><label>Food &amp; dining</label>' + seg("food", [["budget", "Local spots"], ["comfort", "Mix"], ["luxury", "Fine dining"]], "comfort") + "</div>" +
      '<div class="field full"><label class="check" style="text-transform:none;letter-spacing:0"><input type="checkbox" data-in="pickup" checked><span>Airport pickup &amp; drop-off</span></label></div>' +
      '</div></div><aside class="est-total" aria-live="polite"><div class="eyebrow">Estimated total</div><div class="big" data-total>$0</div><div data-pp style="color:rgba(249,245,236,.8)"></div><table data-breakdown></table>' +
      '<p style="font-size:12.5px;color:rgba(249,245,236,.65)">A rough guide, excluding international flights and visas. It is not a quote: prices depend on season, availability and your exact plans. <span data-rate-note></span></p>' +
      '<a class="btn btn-gold btn-block" data-est-plan href="#/plan">Get an exact quote ' + ic("arrow") + "</a></aside></div></section>";
    return {
      actionbar: '<div class="ab-total"><small>Estimated total</small><strong data-mini-total></strong></div><a class="btn btn-gold ab-main" data-est-plan href="#/plan">Get exact quote</a>',
      html: html, hero: true, after: function () {
        var st = { stay: "comfort", transport: "private", tours: "moderate", food: "comfort" };
        var money = function (usd) { return moneyFrom(usd); };
        function calc() {
          var days = +$("[data-in=days]").value, people = +$("[data-in=people]").value, nights = Math.max(days - 1, 1);
          $("[data-out=days]").textContent = days; $("[data-out=people]").textContent = people;
          var stay = E.stayPerNight[st.stay] * nights * people,
            transport = E.transportPerDay[st.transport] * days * (st.transport === "private" ? Math.ceil(people / 4) : people),
            tours = E.toursPerDay[st.tours] * days * people,
            food = E.foodPerDay[st.food] * days * people,
            pickup = $("[data-in=pickup]").checked ? E.pickupPerTrip * 2 * Math.ceil(people / 4) : 0;
          var total = stay + transport + tours + food + pickup;
          $("[data-total]").textContent = money(total * 0.85) + " – " + money(total * 1.15);
          $("[data-pp]").textContent = "About " + money(total / people) + " per person";
          $("[data-breakdown]").innerHTML = [["Accommodation", stay], ["Transport", transport], ["Tours & activities", tours], ["Food & dining", food], ["Airport transfers", pickup]]
            .map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + money(r[1]) + "</td></tr>"; }).join("");
          var mini = $("[data-mini-total]"); if (mini) mini.textContent = money(total * 0.85) + " – " + money(total * 1.15);
          var note = $("[data-rate-note]");
          if (note) note.textContent = currency === "USD" ? "" : (ratesLive ? "Converted at today's exchange rate." : "Converted at an approximate exchange rate.");
          var planHref = "#/plan?adults=" + people + "&when=" + encodeURIComponent(days + " days") +
            "&currency=" + currency + "&budget=" + encodeURIComponent(convertNice(total / people).toLocaleString("en-US")) + "&notes=" + encodeURIComponent("Estimator: " + days + " days, " + people + " travellers, " + st.stay + " stays, " + st.transport + " transport");
          $$("[data-est-plan]").forEach(function (a) { a.href = planHref; });
        }
        $$("[data-seg]").forEach(function (s) {
          s.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; st[s.getAttribute("data-seg")] = b.getAttribute("data-v"); $$("button", s).forEach(function (x) { x.classList.toggle("on", x === b); }); calc(); });
        });
        $$("[data-in]").forEach(function (i) { i.addEventListener("input", calc); });
        $("[data-est-cur]").addEventListener("change", function (e) { setCurrency(e.target.value); calc(); });
        calc();
        getRates(calc); // refresh with live exchange rates once they arrive
      }
    };
  }

  function listItems(keys, kind) {
    var items = keys.map(itemFor).filter(Boolean);
    if (!items.length) return '<div class="empty">' + ic(kind === "saved" ? "heart" : "luggage") + "<h3>" + (kind === "saved" ? "Nothing saved yet" : "Your trip basket is empty") + "</h3><p>" + (kind === "saved" ? "Tap the heart on any tour, stay or destination to save it here." : "Add tours and stays, then send them to us in one request.") + '</p><a class="btn btn-sm" href="#/tours">Browse tours</a></div>';
    return '<div style="display:grid;gap:14px">' + items.map(function (it) {
      return '<div class="list-item reveal"><a href="' + it.href + '"><img src="' + IMG(it.img, 300) + '" alt=""></a><div><h3><a href="' + it.href + '">' + esc(it.title) + "</a></h3><p>" + esc(it.meta) + '</p></div><div style="display:flex;gap:8px">' +
        (kind === "saved" && basket.indexOf(it.key) < 0 && it.key.indexOf("dest:") !== 0 && it.key.indexOf("out:") !== 0 ? '<button class="btn btn-ghost btn-sm" data-add="' + it.key + '">' + ic("plus") + "Add to trip</button>" : "") +
        '<button class="icon-btn" data-remove="' + kind + ":" + it.key + '" aria-label="Remove">' + ic("trash") + "</button></div></div>";
    }).join("") + "</div>";
  }
  function pageSaved() {
    return { html: pageHero({ crumb: "Saved", eyebrow: "Your favourites", title: "Saved for later" }) + '<section class="section"><div class="wrap" style="max-width:900px">' + listItems(saved, "saved") + "</div></section>", hero: true };
  }
  function pageTrip() {
    return {
      html: pageHero({ crumb: "Trip Basket", eyebrow: "Trip basket", title: "Your trip, <em class=\"gold-text\">in one request</em>", lead: "Collect the tours and stays you like, then send them to us together. We'll reply with one itemised quote." }) +
        '<section class="section"><div class="wrap" style="max-width:900px">' + listItems(basket, "basket") +
        (basket.length ? '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px"><a class="btn" href="#/plan">Request a quote for my trip ' + ic("arrow") + '</a><a class="btn btn-ghost" href="#/tours">Add more tours</a></div>' : "") + "</div></section>", hero: true
    };
  }
  function pageMyTrips() {
    var body = requests.length ? '<div style="display:grid;gap:14px">' + requests.map(function (r) {
      return '<details class="form-card" style="padding:22px 26px"><summary style="cursor:pointer;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap"><strong style="font-family:var(--serif);font-size:22px">' + esc(r.title) + '</strong><span class="muted" style="font-size:13px">' + esc(r.ref) + " · " + new Date(r.date).toLocaleDateString() + "</span></summary>" +
        '<pre style="white-space:pre-wrap;font-family:var(--sans);font-size:13.5px;color:var(--muted);margin:16px 0">' + esc(r.text) + '</pre><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink("[" + r.ref + "] " + r.text) + '">' + WA_ICON + " Send again on WhatsApp</a></details>";
    }).join("") + "</div>" : '<div class="empty">' + ic("doc") + '<h3>No requests yet</h3><p>Requests you send from this device appear here.</p><a class="btn btn-sm" href="#/plan">Plan my trip</a></div>';
    return { html: pageHero({ crumb: "My Requests", eyebrow: "My requests", title: "Your quote requests", lead: "Saved on this device only, so you can find and resend them." }) + '<section class="section"><div class="wrap" style="max-width:900px">' + body + "</div></section>", hero: true };
  }

  function faqSection(list) {
    return '<section class="section"><div class="wrap faq-wrap"><div class="reveal"><div class="eyebrow">FAQ</div><h2>Questions</h2><a class="link-arrow" href="#/faq">See all FAQs ' + ic("arrow") + '</a></div><div class="reveal d1">' + faqList(list) + "</div></div></section>";
  }
  function pageFaq() {
    return { html: pageHero({ crumb: "FAQ", eyebrow: "Help centre", title: "Frequently asked questions" }) + '<section class="section"><div class="wrap faq-wrap"><div class="reveal"><div class="contact-card"><h3>Still have a question?</h3><p>Call, text or WhatsApp us and a real person will reply.</p>' + phoneCards("Hello Club Alpha Voyage, I have a question.") + '<a class="btn btn-light btn-block" style="margin-top:14px" href="#/contact">Contact page</a></div></div><div class="reveal d1">' + faqList(D.faqs) + "</div></div></section>", hero: true };
  }
  function pageHow() {
    return { html: pageHero({ img: "1787913585741-fc36987613b7", crumb: "How It Works", eyebrow: "How it works", title: "Simple, transparent, <em class=\"gold-text\">personal</em>", lead: "No accounts, no hidden fees, no payment until you're happy with your quote." }) +
      '<section class="section"><div class="wrap">' + processBlock() + "</div></section>" + faqSection(D.faqs.slice(0, 4)) + ctaBand(), hero: true };
  }
  function pageAbout() {
    var html = pageHero({ img: "1660675133902-acd1b057f75d", crumb: "About Us", eyebrow: "About Club Alpha Voyage", title: "Ghanaian hospitality, <em class=\"gold-text\">world-class care</em>" }) +
      '<section class="section"><div class="wrap split"><div class="reveal"><div class="eyebrow">Our story</div><h2>Travel, arranged by people who care</h2>' +
      '<p class="lead">Club Alpha Voyage Ghana helps visitors discover Ghana and helps Ghanaians explore the world. We combine local knowledge with careful planning, so every journey feels effortless from the first message to the trip home.</p>' +
      "<p>We work directly with hotels, drivers and guides we know and trust. Every quote is itemised, every term is explained before you pay, and a real person is on WhatsApp throughout your trip.</p>" +
      '<div class="stats"><div class="stat"><strong>16</strong><span>regions of Ghana to explore</span></div><div class="stat"><strong>4</strong><span>airports covered for pickups</span></div><div class="stat"><strong>₵0</strong><span>to request a quote</span></div><div class="stat"><strong>1</strong><span>team for your whole trip</span></div></div></div>' +
      '<div class="frame-wrap reveal d1"><div class="frame"><img loading="lazy" src="' + IMG("1630386226447-af0a955c1009", 1000) + '" alt="Black Star Gate, Accra"></div></div></div></section>' +
      '<section class="section dark"><div class="wrap"><div class="section-head center" style="justify-content:center"><div><div class="eyebrow">Our values</div><h2>What you can count on</h2></div></div><div class="grid g3">' +
      [["shield", "Honesty", "Clear, itemised prices and no promises we can't keep."], ["handshake", "Trusted partners", "We only work with people we would send our own families to."], ["sun", "Warm welcome", "Akwaaba: the spirit of Ghanaian hospitality in everything we do."]].map(function (v, i) {
        return '<div class="reveal d' + i + '" style="border-top:1px solid var(--gold);padding-top:24px">' + ic(v[0], ' width="34" height="34" style="color:var(--gold-light);margin-bottom:14px"') + "<h3>" + v[1] + '</h3><p class="muted">' + v[2] + "</p></div>";
      }).join("") + "</div></div></section>" + ctaBand();
    return { html: html, hero: true };
  }
  function pageContact(q) {
    var html = pageHero({ crumb: "Contact", eyebrow: "Contact us", title: "We'd love to <em class=\"gold-text\">hear from you</em>", lead: "WhatsApp is the fastest way to reach us. You can also email or send the form below." }) +
      '<section class="section"><div class="wrap detail"><div>' + quoteForm("contact", "General enquiry", [["topic", "Topic", "select", ["Trip planning", "Tours", "Airport pickup", "Car rental", "Flights", "Visa", "Group travel", "Partnership", "Other"]]], q, { button: "Send message" }) + "</div>" +
      '<aside><div class="side-card"><h3>Get in touch</h3><div class="foot-contact" style="margin:18px 0;color:var(--ink)">' + contactLines() + "</div>" +
      '<div class="socials contact-socials">' + socialLinks() + "</div>" +
      phoneCards("Hello Club Alpha Voyage!") +
      '<div class="actions"><a class="btn btn-ghost" href="mailto:' + esc(S.email) + '">' + ic("mail") + " Email us</a></div></div></aside></div></section>" +
      '<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Visit us</div><h2>Find our office in Accra</h2><p class="lead">' + esc(S.address) + " · " + esc(S.hours) + '</p></div><a class="btn" target="_blank" rel="noopener" href="' + mapLink() + '">' + ic("pin") + " Get directions</a></div>" +
      '<div class="map-frame reveal"><iframe title="Map showing the Club Alpha Voyage office in Accra" src="' + mapEmbed() + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div></section>';
    return { html: html, hero: true };
  }
  function pagePartner(q) {
    var html = pageHero({ img: "1520250497591-112f2f40a3f4", crumb: "List Your Business", eyebrow: "For hotels, drivers & tour operators", title: "Partner with <em class=\"gold-text\">Club Alpha Voyage</em>", lead: "Reach travellers planning trips to Ghana from home and abroad. We bring you confirmed bookings and handle the planning with the customer." }) +
      '<section class="section"><div class="wrap split"><div class="reveal"><h2>Why partner with us</h2><ul class="ticks" style="margin-top:20px">' +
      ["Confirmed requests from travellers ready to book", "We handle questions and planning with the customer", "Clear commission or net-rate arrangements", "Featured on our website and social media"].map(function (t) { return "<li>" + ic("checkCircle") + "<span>" + t + "</span></li>"; }).join("") + "</ul></div>" +
      quoteForm("partner", "Partnership application", [["business", "Business name", "text", ""], ["bizType", "Business type", "select", ["Hotel / guesthouse", "Villa / apartment", "Driver / transport", "Tour guide / operator", "Restaurant", "Event venue", "Other"]], ["location", "Location", "text", "City or region"], ["website", "Website or social link", "text", "", false, true]], q, { button: "Apply to partner" }) + "</div></section>";
    return { html: html, hero: true };
  }

  var POLICIES = {
    booking: ["Booking, Cancellation & Refund Policy", [
      ["Requests and quotes", "Sending a request is free and does not commit you to anything. We send a written, itemised quote that sets out the services, the price, what is included and the cancellation terms."],
      ["Confirming a booking", "Your booking is confirmed once you accept the quote and we receive the payment or deposit stated in it. We then send a written confirmation."],
      ["Cancellations", "Cancellation terms depend on the hotel, driver, tour or airline and on how close to the date you cancel. The terms that apply to your booking are always stated in your quote before you pay."],
      ["Refunds", "Where a refund is due under the terms in your quote, we process it to the original payment method. Third-party fees (for example embassy or airline fees) may not be refundable."],
      ["Changes", "We'll do our best to accommodate changes to dates or numbers. Changes may affect the price, and we'll confirm any difference before making them."]]],
    terms: ["Terms and Conditions", [
      ["Who we are", "Club Alpha Voyage Ghana arranges travel services, including tours, accommodation, transport, flights and visa assistance, working with independent local partners."],
      ["Our role", "We act as your travel organiser and agent. Services are provided by our partners, and their own terms may also apply. We choose partners carefully and remain your point of contact throughout."],
      ["Prices", "Prices are confirmed in your written quote. Flight fares and some rates can change until they are booked and paid for."],
      ["Visa assistance", "We help you prepare visa applications. Decisions are made solely by the relevant embassy or consulate, and we cannot guarantee any outcome."],
      ["Travel documents and insurance", "You are responsible for holding a valid passport, visas and any required vaccination certificates. We strongly recommend travel insurance."]]],
    privacy: ["Privacy Policy", [
      ["What we collect", "The details you send us in a request: your name, contact details, travel dates and preferences, and any information needed to arrange your trip or visa application."],
      ["How we use it", "Only to respond to your request, arrange your bookings and keep you informed about your trip. We share details with partners only when needed to provide the service you asked for."],
      ["Newsletter", "If you subscribe, we'll send occasional travel updates. You can unsubscribe at any time."],
      ["On this website", "Saved items, your trip basket and your request history are stored in your own browser, not on our servers. Clearing your browser data removes them."],
      ["Your rights", "You can ask us to see, correct or delete the personal data we hold about you by contacting us."]]]
  };
  function pagePolicy(id) {
    var p = POLICIES[id]; if (!p) return page404();
    return { html: pageHero({ crumb: esc(p[0]), eyebrow: "Policies", title: esc(p[0]) }) + '<section class="section"><div class="wrap"><article class="prose">' + p[1].map(function (b) { return "<h2>" + esc(b[0]) + "</h2><p>" + esc(b[1]) + "</p>"; }).join("") + '<p class="muted" style="font-size:14px;margin-top:2em">Questions about this policy? <a href="#/contact" style="text-decoration:underline">Contact us</a>.</p></article></div></section>', hero: true };
  }

  function pageSearch(q) {
    var html = pageHero({ crumb: "Search", eyebrow: "Search", title: "What are you looking for?", extra: '<label class="search-input" style="max-width:620px;margin-top:24px;padding:14px 22px">' + ic("search") + '<input type="search" data-site-search placeholder="Try “Cape Coast”, “visa” or “beach”" value="' + esc(q.q || "") + '" aria-label="Search the site" style="color:var(--ink)"></label>' }) +
      '<section class="section"><div class="wrap" data-search-results></div></section>';
    return {
      html: html, hero: true, after: function () {
        var inp = $("[data-site-search]");
        function run() {
          var t = inp.value.toLowerCase().trim(), out = "";
          if (!t) { $("[data-search-results]").innerHTML = '<div class="grid g4">' + D.services.map(function (s) { return '<a class="service" href="' + s.route + '"><span class="ico">' + ic(s.icon) + "</span><h3>" + s.title + "</h3><p>" + s.text + "</p></a>"; }).join("") + "</div>"; return; }
          var m = function (s) { return s.toLowerCase().indexOf(t) > -1; };
          var tours = D.tours.filter(function (x) { return m(x.title + x.summary + x.region + x.tags.join(" ")); });
          var dests = D.destinations.filter(function (x) { return m(x.name + x.tags + x.text); });
          var guides = D.guides.filter(function (x) { return m(x.title + x.intro + x.cat); });
          var svc = D.services.filter(function (x) { return m(x.title + x.text); });
          if (svc.length) out += "<h2>Services</h2><div class=\"grid g4\" style=\"margin-bottom:48px\">" + svc.map(function (s) { return '<a class="service" href="' + s.route + '"><span class="ico">' + ic(s.icon) + "</span><h3>" + s.title + "</h3><p>" + s.text + "</p></a>"; }).join("") + "</div>";
          if (tours.length) out += "<h2>Tours</h2><div class=\"grid g3\" style=\"margin-bottom:48px\">" + tours.map(tourCard).join("") + "</div>";
          if (dests.length) out += "<h2>Destinations</h2><div class=\"grid g3\" style=\"margin-bottom:48px\">" + dests.map(function (d) { return '<div style="height:260px;display:grid">' + destTile(d) + "</div>"; }).join("") + "</div>";
          if (guides.length) out += "<h2>Guides</h2><div class=\"grid g3\">" + guides.map(guideCard).join("") + "</div>";
          $("[data-search-results]").innerHTML = out || '<div class="empty">' + ic("search") + "<h3>No results for “" + esc(t) + "”</h3><p>Ask us directly and we'll help.</p><a class=\"btn btn-sm\" href=\"#/plan\">Plan my trip</a></div>";
          observe();
        }
        inp.addEventListener("input", run); run(); inp.focus();
      }
    };
  }

  function page404() {
    return { html: pageHero({ crumb: "Not found", title: "This page has wandered off", lead: "Let's get you back on the road.", extra: '<div class="hero-actions" style="margin-top:26px"><a class="btn btn-gold" href="#/">Go home</a></div>' }), hero: true };
  }

  /* ---------------- Router ---------------- */
  var ROUTES = {
    "": pageHome, tours: pageTours, tour: pageTour, destinations: pageDestinations, destination: pageDestination, stays: pageStays,
    "airport-pickup": pagePickup, "car-rentals": pageCars, flights: pageFlights, visa: pageVisa, groups: pageGroups, events: pageEvents,
    guide: function (q, id) { return id ? pageGuideItem(id) : pageGuide(); }, plan: pagePlan, estimator: pageEstimator, saved: pageSaved, trip: pageTrip,
    "my-trips": pageMyTrips, faq: pageFaq, "how-it-works": pageHow, about: pageAbout, contact: pageContact, "list-your-business": pagePartner,
    policy: function (q, id) { return pagePolicy(id); }, search: pageSearch
  };
  function parse() {
    var h = location.hash.replace(/^#\/?/, ""), anchor = "";
    var ai = h.indexOf("#"); if (ai > -1) { anchor = h.slice(ai + 1); h = h.slice(0, ai); }
    var qi = h.indexOf("?"), qs = qi > -1 ? h.slice(qi + 1) : ""; if (qi > -1) h = h.slice(0, qi);
    var parts = h.split("/").filter(Boolean), q = {};
    qs.split("&").forEach(function (p) { if (!p) return; var kv = p.split("="); q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " ")); });
    return { name: parts[0] || "", id: parts[1], q: q, anchor: anchor };
  }
  function render() {
    var r = parse(), fn = ROUTES[r.name], res;
    if (!fn) res = page404();
    else if (r.name === "tour" || r.name === "destination") res = fn(r.id);
    else res = fn(r.q, r.id);
    clearInterval(heroTimer);
    var main = $("#main"); main.innerHTML = res.html;
    $("#header").classList.toggle("over-hero", !!res.hero);
    $$(".nav-links a").forEach(function (a) { var n = a.getAttribute("href").replace("#/", ""); a.classList.toggle("active", !!n && (r.name === n || (n === "destinations" && r.name === "destination") || (n === "tours" && r.name === "tour"))); });
    $$("#mnav [data-m]").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-m").split(" ").indexOf(r.name) > -1); });
    $("#actionbar").innerHTML = res.actionbar || "";
    document.body.classList.toggle("has-actionbar", !!res.actionbar);
    closeDrawer(); closeModal();
    if (res.after) res.after();
    updateBadges(); observe(); onScroll();
    var tgt = r.anchor && document.getElementById(r.anchor);
    if (tgt) setTimeout(function () { window.scrollTo({ top: tgt.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" }); }, 60);
    else window.scrollTo(0, 0);
    var h1 = $("h1", main); document.title = (r.name ? (h1 ? h1.textContent : "") + " · " : "") + "Club Alpha Voyage Ghana";
  }

  /* ---------------- Interactions ---------------- */
  var io;
  function observe() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    $$(".reveal:not(.in)").forEach(function (e) { io.observe(e); });
  }
  function onScroll() { $("#header").classList.toggle("scrolled", window.scrollY > 40); }
  function openDrawer() { var d = $("#drawer"); d.classList.add("open"); d.setAttribute("aria-hidden", "false"); }
  function closeDrawer() { var d = $("#drawer"); d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); }

  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("[data-fav]"))) {
      e.preventDefault();
      var k = t.getAttribute("data-fav"), i = saved.indexOf(k);
      if (i > -1) { saved.splice(i, 1); toast("Removed from saved", "heart"); } else { saved.push(k); toast("Saved: find it under the heart icon", "heart"); }
      save("saved", saved); updateBadges();
      $$('[data-fav="' + k + '"]').forEach(function (b) { var on = saved.indexOf(k) > -1; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); if (!b.classList.contains("fav") && !b.classList.contains("icon-btn")) b.innerHTML = ic("heart") + (on ? "Saved" : (b.closest(".page-hero") ? "Save" : "Save for later")); });
      return;
    }
    if ((t = e.target.closest("[data-add]"))) {
      e.preventDefault();
      var a = t.getAttribute("data-add");
      if (basket.indexOf(a) < 0) { basket.push(a); save("basket", basket); toast("Added to your trip basket", "luggage"); } else toast("Already in your trip basket", "luggage");
      updateBadges(); t.innerHTML = ic("check") + "In your trip"; return;
    }
    if ((t = e.target.closest("[data-remove]"))) {
      var parts = t.getAttribute("data-remove").split(":"), list = parts[0] === "saved" ? saved : basket, key = parts[1] + ":" + parts[2];
      var j = list.indexOf(key); if (j > -1) list.splice(j, 1);
      save(parts[0] === "saved" ? "saved" : "basket", list); render(); return;
    }
    if ((t = e.target.closest("[data-stab]"))) {
      var card = t.closest(".search-card"), html = searchWidget(t.getAttribute("data-stab"));
      var tmp = document.createElement("div"); tmp.innerHTML = html; var nw = tmp.firstChild; nw.classList.add("in");
      card.parentNode.replaceChild(nw, card); var b = $('[data-stab="' + t.getAttribute("data-stab") + '"]'); if (b) b.focus(); return;
    }
    if (e.target.closest("[data-open-drawer]")) { openDrawer(); return; }
    if (e.target.closest("[data-close-drawer]")) { closeDrawer(); return; }
    if (e.target.closest("[data-close-modal]")) { closeModal(); return; }
    // same-page anchors like #form inside a route
    if ((t = e.target.closest('a[href^="#"]'))) {
      var href = t.getAttribute("href");
      if (href.charAt(1) !== "/" && href.length > 1) { e.preventDefault(); var el = document.getElementById(href.slice(1)); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 100, behavior: "smooth" }); }
      else if (href === location.hash) { render(); }
    }
  });

  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.hasAttribute("data-quote")) { e.preventDefault(); handleQuote(f); return; }
    if (f.hasAttribute("data-newsletter")) {
      e.preventDefault(); var em = $("input", f).value;
      modal('<div class="seal">' + logo() + '</div><h3>Thank you!</h3><p class="muted">Send your subscription to us to confirm. We\'ll add <strong>' + esc(em) + "</strong> to our monthly travel newsletter.</p>" +
        '<div class="actions"><a class="btn" href="' + mailLink("Newsletter subscription", "Please subscribe " + em + " to the Club Alpha Voyage newsletter.") + '">' + ic("mail") + " Confirm by email</a></div>");
      f.reset(); return;
    }
    if (f.hasAttribute("data-sform")) {
      e.preventDefault();
      var tab = find(SEARCH_TABS, f.getAttribute("data-sform")), fd = new FormData(f), qs = [];
      fd.forEach(function (v, k) { if (v) qs.push(encodeURIComponent(k) + "=" + encodeURIComponent(v)); });
      location.hash = tab.go + (qs.length ? "?" + qs.join("&") : "") + (tab.id === "tours" ? "" : "#form");
    }
  });
  // Remember the client's currency choice for every budget field and the estimator
  document.addEventListener("change", function (e) { if (e.target.matches && e.target.matches("[data-currency]")) setCurrency(e.target.value); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeModal(); closeDrawer(); } });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", render);

  renderChrome();
  render();
})();
