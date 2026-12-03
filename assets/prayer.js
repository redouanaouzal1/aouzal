/* ============================================================
   AW9AT SALAT — 7isab f navigateur (bla API khariji).

   Tari9a dyal l Maghrib: Fajr 19°, 3icha 17°, 3asr b dell wa7ed.
   L aw9at ta9ribiya: l marje3 howa Wizarat l Aw9af.

   Bach tzid mdina: zid ster f CITIES l-te7t (lat, lng).
   ============================================================ */
(function () {
  "use strict";

  var TZ = "Africa/Casablanca";
  var FAJR_ANGLE = 19, ISHA_ANGLE = 17, HORIZON = 0.833;
  /* D9aye9 dyal i7tiyat (b7al taw9it rasmi): dhuhr o maghrib kay t2akhrou chwiya. */
  var OFFSETS = { fajr: 0, sunrise: 0, dhuhr: 5, asr: 0, maghrib: 5, isha: 0 };

  var CITIES = [
    { id: "rabat",       ar: "الرباط",        fr: "Rabat",        lat: 34.0209, lng: -6.8416 },
    { id: "sale",        ar: "سلا",           fr: "Salé",         lat: 34.0531, lng: -6.7985 },
    { id: "casablanca",  ar: "الدار البيضاء", fr: "Casablanca",   lat: 33.5731, lng: -7.5898 },
    { id: "mohammedia",  ar: "المحمدية",      fr: "Mohammedia",   lat: 33.6861, lng: -7.3830 },
    { id: "fes",         ar: "فاس",           fr: "Fès",          lat: 34.0331, lng: -5.0003 },
    { id: "meknes",      ar: "مكناس",         fr: "Meknès",       lat: 33.8935, lng: -5.5473 },
    { id: "marrakech",   ar: "مراكش",         fr: "Marrakech",    lat: 31.6295, lng: -7.9811 },
    { id: "tanger",      ar: "طنجة",          fr: "Tanger",       lat: 35.7595, lng: -5.8340 },
    { id: "tetouan",     ar: "تطوان",         fr: "Tétouan",      lat: 35.5889, lng: -5.3626 },
    { id: "agadir",      ar: "أكادير",        fr: "Agadir",       lat: 30.4278, lng: -9.5981 },
    { id: "oujda",       ar: "وجدة",          fr: "Oujda",        lat: 34.6814, lng: -1.9086 },
    { id: "kenitra",     ar: "القنيطرة",      fr: "Kénitra",      lat: 34.2610, lng: -6.5802 },
    { id: "khemisset",   ar: "الخميسات",      fr: "Khémisset",    lat: 33.8240, lng: -6.0663 },
    { id: "larache",     ar: "العرائش",       fr: "Larache",      lat: 35.1932, lng: -6.1557 },
    { id: "alhoceima",   ar: "الحسيمة",       fr: "Al Hoceïma",   lat: 35.2517, lng: -3.9372 },
    { id: "nador",       ar: "الناظور",       fr: "Nador",        lat: 35.1681, lng: -2.9335 },
    { id: "taza",        ar: "تازة",          fr: "Taza",         lat: 34.2100, lng: -4.0100 },
    { id: "settat",      ar: "سطات",          fr: "Settat",       lat: 33.0010, lng: -7.6166 },
    { id: "khouribga",   ar: "خريبكة",        fr: "Khouribga",    lat: 32.8811, lng: -6.9063 },
    { id: "benimellal",  ar: "بني ملال",      fr: "Béni Mellal",  lat: 32.3373, lng: -6.3498 },
    { id: "eljadida",    ar: "الجديدة",       fr: "El Jadida",    lat: 33.2316, lng: -8.5007 },
    { id: "safi",        ar: "آسفي",          fr: "Safi",         lat: 32.2994, lng: -9.2372 },
    { id: "essaouira",   ar: "الصويرة",       fr: "Essaouira",    lat: 31.5085, lng: -9.7595 },
    { id: "errachidia",  ar: "الرشيدية",      fr: "Errachidia",   lat: 31.9314, lng: -4.4244 },
    { id: "ouarzazate",  ar: "ورزازات",       fr: "Ouarzazate",   lat: 30.9189, lng: -6.8934 },
    { id: "taroudant",   ar: "تارودانت",      fr: "Taroudant",    lat: 30.4703, lng: -8.8770 },
    { id: "tiznit",      ar: "تزنيت",         fr: "Tiznit",       lat: 29.6974, lng: -9.7316 },
    { id: "guelmim",     ar: "كلميم",         fr: "Guelmim",      lat: 28.9870, lng: -10.0574 },
    { id: "laayoune",    ar: "العيون",        fr: "Laâyoune",     lat: 27.1253, lng: -13.1625 },
    { id: "dakhla",      ar: "الداخلة",       fr: "Dakhla",       lat: 23.6848, lng: -15.9570 }
  ];

  var NAMES = ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"];
  var T = {
    ar: { title: "أوقات الصلاة", city: "المدينة", locate: "موقعي", next: "الصلاة القادمة", inT: "بعد {t}",
          fajr: "الفجر", sunrise: "الشروق", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء",
          note: "أوقات تقريبية محسوبة فلكيا، والمرجع هو توقيت وزارة الأوقاف والشؤون الإسلامية.",
          geoErr: "تعذّر تحديد موقعك.", myPos: "موقعي الحالي", h: "س", m: "د" },
    fr: { title: "Horaires de prière", city: "Ville", locate: "Ma position", next: "Prochaine prière", inT: "dans {t}",
          fajr: "Fajr", sunrise: "Chourouq", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Icha",
          note: "Horaires approximatifs, calculés astronomiquement. La référence reste le ministère des Habous et des Affaires islamiques.",
          geoErr: "Impossible de déterminer votre position.", myPos: "Ma position", h: "h", m: "min" },
    en: { title: "Prayer times", city: "City", locate: "My location", next: "Next prayer", inT: "in {t}",
          fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha",
          note: "Approximate times, calculated astronomically. The reference remains the Ministry of Habous and Islamic Affairs.",
          geoErr: "Could not determine your location.", myPos: "My location", h: "h", m: "min" }
  };

  /* ---------- 7isab falaki ---------- */
  var RAD = Math.PI / 180;
  function sin(d) { return Math.sin(d * RAD); }
  function cos(d) { return Math.cos(d * RAD); }
  function tan(d) { return Math.tan(d * RAD); }
  function acos(x) { return Math.acos(Math.max(-1, Math.min(1, x))) / RAD; }
  function fix(a, n) { a = a % n; return a < 0 ? a + n : a; }

  /* Mawqi3 chems: mayl (decl) o mo3adalat zaman (eqt, b sa3at) l wa9t UTC mo3ayan. */
  function sun(ms) {
    var d = ms / 86400000 + 2440587.5 - 2451545.0;
    var g = fix(357.529 + 0.98560028 * d, 360);
    var q = fix(280.459 + 0.98564736 * d, 360);
    var Lm = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
    var e = 23.439 - 0.00000036 * d;
    var ra = Math.atan2(cos(e) * sin(Lm), cos(Lm)) / RAD / 15;
    return { decl: Math.asin(sin(e) * sin(Lm)) / RAD, eqt: q / 15 - fix(ra, 24) };
  }
  function eqtNorm(x) { return x > 12 ? x - 24 : (x < -12 ? x + 24 : x); }

  /* Kayrje3 aw9at b milliseconds UTC l nhar (y, m, d) f (lat, lng). */
  function compute(y, m, d, lat, lng) {
    var day0 = Date.UTC(y, m - 1, d);
    function at(hoursUTC) { return day0 + hoursUTC * 3600000; }
    function noon(guess) { return 12 - lng / 15 - eqtNorm(sun(at(guess)).eqt); }
    function hourAngle(angle, guess) {
      var D = sun(at(guess)).decl;
      return acos((-sin(angle) - sin(lat) * sin(D)) / (cos(lat) * cos(D))) / 15;
    }
    function asrAngle(guess) {
      var D = sun(at(guess)).decl;
      var A = Math.atan(1 / (1 + tan(Math.abs(lat - D)))) / RAD;
      return acos((sin(A) - sin(lat) * sin(D)) / (cos(lat) * cos(D))) / 15;
    }
    var n = 12 - lng / 15, h = { fajr: n - 6, sunrise: n - 6, dhuhr: n, asr: n + 3, maghrib: n + 6, isha: n + 7 };
    for (var i = 0; i < 3; i++) {
      h = {
        fajr: noon(h.fajr) - hourAngle(FAJR_ANGLE, h.fajr),
        sunrise: noon(h.sunrise) - hourAngle(HORIZON, h.sunrise),
        dhuhr: noon(h.dhuhr),
        asr: noon(h.asr) + asrAngle(h.asr),
        maghrib: noon(h.maghrib) + hourAngle(HORIZON, h.maghrib),
        isha: noon(h.isha) + hourAngle(ISHA_ANGLE, h.isha)
      };
    }
    var out = {};
    NAMES.forEach(function (k) { out[k] = Math.round((at(h[k]) + OFFSETS[k] * 60000) / 60000) * 60000; });
    return out;
  }

  window.AouzalPrayer = { compute: compute, CITIES: CITIES };
  if (typeof document === "undefined") return;

  /* ---------- 3ard ---------- */
  var root = document.getElementById("prayer");
  if (!root) return;

  var state = { city: "rabat", geo: null };
  try {
    var saved = JSON.parse(localStorage.getItem("aouzal-prayer") || "null");
    if (saved && saved.geo && isFinite(saved.geo.lat) && isFinite(saved.geo.lng)) state.geo = saved.geo;
    else if (saved && cityById(saved.city)) state.city = saved.city;
  } catch (e) {}
  function save() { try { localStorage.setItem("aouzal-prayer", JSON.stringify(state)); } catch (e) {} }
  function cityById(id) { for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i]; return null; }
  function lang() { var l = document.documentElement.lang; return T[l] ? l : "ar"; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Mdina mn la liste: sa3a dyal l Maghrib. Mawqi3 GPS: sa3a dyal l jihaz. */
  function zone() { return state.geo ? undefined : TZ; }
  function ymd(ms) {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: zone(), year: "numeric", month: "numeric", day: "numeric" })
      .formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = +x.value; });
    return p;
  }
  function clock(ms) {
    return new Intl.DateTimeFormat("en-GB", { timeZone: zone(), hour: "2-digit", minute: "2-digit", hour12: false })
      .format(new Date(ms));
  }
  function longDate(ms) {
    var loc = { ar: "ar-MA-u-nu-latn", fr: "fr-FR", en: "en-GB" }[lang()];
    return new Intl.DateTimeFormat(loc, { timeZone: zone(), weekday: "long", day: "numeric", month: "long", year: "numeric" })
      .format(new Date(ms));
  }
  function place() { return state.geo || cityById(state.city) || CITIES[0]; }

  function render() {
    var L = T[lang()], p = place(), now = Date.now();
    var d = ymd(now), today = compute(d.year, d.month, d.day, p.lat, p.lng);
    var next = null, nextAt = 0;
    NAMES.forEach(function (k) { if (k !== "sunrise" && !next && today[k] > now) { next = k; nextAt = today[k]; } });
    var tomorrow = false;
    if (!next) {
      var t2 = ymd(now + 86400000);
      next = "fajr"; nextAt = compute(t2.year, t2.month, t2.day, p.lat, p.lng).fajr; tomorrow = true;
    }
    var mins = Math.max(0, Math.round((nextAt - now) / 60000));
    var left = (mins >= 60 ? Math.floor(mins / 60) + " " + L.h + " " : "") + (mins % 60) + " " + L.m;

    var opts = CITIES.map(function (c) {
      return '<option value="' + c.id + '"' + (!state.geo && c.id === state.city ? " selected" : "") + ">" +
        esc(lang() === "ar" ? c.ar : c.fr) + "</option>";
    }).join("");
    if (state.geo) opts = '<option value="" selected>' + esc(L.myPos) + "</option>" + opts;

    root.innerHTML =
      '<div class="wrap">' +
        '<div class="prayer-head">' +
          '<div><h2>' + esc(L.title) + '</h2><p class="prayer-date">' + esc(longDate(now)) + "</p></div>" +
          '<div class="prayer-controls">' +
            '<label class="prayer-city"><span>' + esc(L.city) + '</span><select id="prayer-city">' + opts + "</select></label>" +
            (navigator.geolocation ? '<button type="button" class="chip" id="prayer-geo">' + esc(L.locate) + "</button>" : "") +
          "</div>" +
        "</div>" +
        '<ol class="prayer-grid">' + NAMES.map(function (k) {
          var isNext = k === next && !tomorrow;
          return '<li class="prayer-item' + (isNext ? " is-next" : "") + (k === "sunrise" ? " is-minor" : "") + '">' +
            '<span class="prayer-name">' + esc(L[k]) + "</span>" +
            '<time class="prayer-time">' + clock(today[k]) + "</time>" +
            (isNext ? '<span class="prayer-left">' + esc(L.inT.replace("{t}", left)) + "</span>" : "") + "</li>";
        }).join("") + "</ol>" +
        '<p class="prayer-next" aria-live="polite">' + esc(L.next) + " : <b>" + esc(L[next]) + "</b> " +
          clock(nextAt) + " — " + esc(L.inT.replace("{t}", left)) + "</p>" +
        '<p class="prayer-note" id="prayer-msg">' + esc(L.note) + "</p>" +
      "</div>";

    document.getElementById("prayer-city").addEventListener("change", function (e) {
      if (!e.target.value) return;
      state = { city: e.target.value, geo: null }; save(); render();
    });
    var geoBtn = document.getElementById("prayer-geo");
    if (geoBtn) geoBtn.addEventListener("click", function () {
      navigator.geolocation.getCurrentPosition(function (pos) {
        state.geo = { lat: +pos.coords.latitude.toFixed(3), lng: +pos.coords.longitude.toFixed(3) };
        save(); render();
      }, function () {
        document.getElementById("prayer-msg").textContent = T[lang()].geoErr;
      }, { timeout: 10000, maximumAge: 3600000 });
    });
  }

  render();
  setInterval(render, 30000);
  /* Melli tbeddel lugha (app.js kaybeddel <html lang>), n3awdo rasm. */
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
