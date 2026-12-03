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
          geoErr: "تعذّر تحديد موقعك.", myPos: "موقعي الحالي", h: "س", m: "د",
          alert: "تنبيه الأذان", alertOn: "التنبيه مفعّل: أبقِ الصفحة مفتوحة ليصلك التنبيه عند دخول الوقت.",
          nTitle: "حان وقت صلاة {p}", nBody: "{c} — {t}",
          tTitle: "تنبيه الأذان مفعّل", tBody: "سيظهر إشعار كهذا عند دخول وقت كل صلاة.",
          denied: "الإشعارات محظورة في المتصفح. اسمح بها لهذا الموقع من إعدادات المتصفح (أيقونة القفل بجانب العنوان).",
          noNotif: "هذا المتصفح لا يدعم الإشعارات: سيُسمع التنبيه الصوتي فقط." },
    fr: { title: "Horaires de prière", city: "Ville", locate: "Ma position", next: "Prochaine prière", inT: "dans {t}",
          fajr: "Fajr", sunrise: "Chourouq", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Icha",
          note: "Horaires approximatifs, calculés astronomiquement. La référence reste le ministère des Habous et des Affaires islamiques.",
          geoErr: "Impossible de déterminer votre position.", myPos: "Ma position", h: "h", m: "min",
          alert: "Alerte adhan", alertOn: "Alerte activée : gardez la page ouverte pour être prévenu à l'heure de la prière.",
          nTitle: "C'est l'heure de la prière de {p}", nBody: "{c} — {t}",
          tTitle: "Alerte adhan activée", tBody: "Une notification comme celle-ci apparaîtra à l'heure de chaque prière.",
          denied: "Les notifications sont bloquées dans le navigateur. Autorisez-les pour ce site (icône cadenas à côté de l'adresse).",
          noNotif: "Ce navigateur ne gère pas les notifications : seule l'alerte sonore sera jouée." },
    en: { title: "Prayer times", city: "City", locate: "My location", next: "Next prayer", inT: "in {t}",
          fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha",
          note: "Approximate times, calculated astronomically. The reference remains the Ministry of Habous and Islamic Affairs.",
          geoErr: "Could not determine your location.", myPos: "My location", h: "h", m: "min",
          alert: "Adhan alert", alertOn: "Alert on: keep the page open to be notified when the prayer time comes.",
          nTitle: "It is time for {p} prayer", nBody: "{c} — {t}",
          tTitle: "Adhan alert is on", tBody: "A notification like this one will appear at each prayer time.",
          denied: "Notifications are blocked in the browser. Allow them for this site (padlock icon next to the address).",
          noNotif: "This browser does not support notifications: only the sound alert will play." }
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

  var state = { city: "rabat", geo: null, alert: false };
  try {
    var saved = JSON.parse(localStorage.getItem("aouzal-prayer") || "null");
    if (saved && saved.geo && isFinite(saved.geo.lat) && isFinite(saved.geo.lng)) state.geo = saved.geo;
    else if (saved && cityById(saved.city)) state.city = saved.city;
    if (saved && saved.alert) state.alert = true;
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
            '<button type="button" class="chip" id="prayer-alert" aria-pressed="' + state.alert + '">🔔 ' + esc(L.alert) + "</button>" +
            (state.alert ? '<button type="button" class="chip" id="prayer-test">' + esc(A[lang()].test) + "</button>" : "") +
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
        '<p class="prayer-note" id="prayer-msg">' + esc(alertMsg(L)) + "</p>" +
      "</div>";

    document.getElementById("prayer-city").addEventListener("change", function (e) {
      if (!e.target.value) return;
      state = { city: e.target.value, geo: null, alert: state.alert }; save(); render();
    });
    bindAlert();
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

  /* ---------- Tanbih dyal adan ----------
     Kaykhdem melli site mftou7 f onglet wla f tatbi9 mtsetti (wakha ykoun msghar wla f l khalfiya).
     L ich3ar kay douz 3la service worker bach yban f bureau (Windows / Mac) o f telephone. */
  var audioCtx = null;
  /* Sawt tanbih: jaras wade7 o ghlid (3 d-marrat), kaydouz men compressor bach ytsme3 mezyan. */
  function chime() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t0 = audioCtx.currentTime + 0.05;
      var comp = audioCtx.createDynamicsCompressor(), master = audioCtx.createGain();
      comp.threshold.value = -18; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.25;
      master.gain.value = 1.6;
      master.connect(comp); comp.connect(audioCtx.destination);
      var notes = [587.33, 783.99, 880, 1174.66], step = 0.42, phrase = 3.4;
      function bell(f, at, vol) {
        [[1, 1, "triangle"], [2, 0.45, "sine"], [3.01, 0.2, "sine"]].forEach(function (h) {
          var o = audioCtx.createOscillator(), g = audioCtx.createGain();
          o.type = h[2]; o.frequency.value = f * h[0];
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(vol * h[1], at + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, at + 2.2 / h[0] + 0.4);
          o.connect(g); g.connect(master);
          o.start(at); o.stop(at + 2.8);
        });
      }
      for (var r = 0; r < 3; r++) {
        notes.forEach(function (f, i) { bell(f, t0 + r * phrase + i * step, 0.7); });
      }
    } catch (e) {}
  }
  /* Sawt lowel: takbir dyal adan (assets/adhan-alert.mp3, tasjil CC0 mn Wikimedia Commons: "Beautiful adhan.ogg"). Ila ma khdemch (navigateur 7bes sawt): jaras. */
  var voice = null;
  function speak() {
    try {
      if (!voice) { voice = new Audio("assets/adhan-alert.mp3"); voice.preload = "auto"; }
      voice.pause(); voice.currentTime = 0; voice.volume = 1;
      var pr = voice.play();
      if (pr && pr.catch) pr.catch(chime);
    } catch (e) { chime(); }
  }
  function hush() { try { if (voice) voice.pause(); } catch (e) {} }
  function perm() { return window.Notification ? Notification.permission : "unsupported"; }
  function alertMsg(L) {
    if (!state.alert) return L.note;
    if (perm() === "denied") return L.denied;
    if (perm() === "unsupported") return L.noNotif;
    if (perm() === "default") return A[lang()].needPerm;
    return L.alertOn;
  }
  var lastNote = "";
  function noteMsg(txt) { lastNote = txt; var m = document.getElementById("prayer-msg"); if (m) m.textContent = txt; }
  function notify(title, body, tag, key) {
    if (perm() !== "granted") return;
    var opts = { body: body, icon: "assets/icon-192.png", badge: "assets/icon-192.png", tag: tag,
                 renotify: true, requireInteraction: true, lang: lang(), dir: lang() === "ar" ? "rtl" : "ltr" };
    if (key) { opts.data = { key: key }; opts.actions = [{ action: "ack", title: A[lang()].ack }]; }
    function plain() {
      try {
        delete opts.actions;
        var n = new Notification(title, opts);
        if (key) n.onclick = function () { n.close(); window.focus(); ack(key); };
        n.onerror = function () { noteMsg(A[lang()].failed); };
      } catch (e) { noteMsg(A[lang()].failed + " (" + (e && e.message || e) + ")"); }
    }
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.showNotification) return reg.showNotification(title, opts);
        plain();
      }).catch(plain);
    } else plain();
  }
  /* ---------- Ta2kid o t3awid ----------
     Melli kay7in l adan: sawt + ich3ar fih smiyt salat, lwe9t o bouton "رأيته".
     Ila zayir ma 2ekkedch: kayt3awed mn be3d 5 o 10 d9aye9, o kaygoul ch7al daz 3la l adan. */
  var A = {
    ar: { title: "حان وقت صلاة {p}", first: "{p} · {t} — {c}", again: "{p} · {t} — مضى على الأذان {n} د",
          ack: "رأيته ✓", ago: "مضى على الأذان {n} د", now: "الآن", say: "الله أكبر، الله أكبر",
          test: "تجربة التنبيه", needPerm: "الإشعارات غير مفعّلة بعد: اضغط «تجربة التنبيه» ثم اختر «السماح».",
          sent: "أُرسل إشعار تجريبي. إن لم يظهر في زاوية الشاشة فراجع إعدادات الإشعارات في ويندوز والمتصفح.", failed: "تعذّر إرسال الإشعار" },
    fr: { title: "C'est l'heure de {p}", first: "{p} · {t} — {c}", again: "{p} · {t} — adhan il y a {n} min",
          ack: "J'ai vu ✓", ago: "Adhan il y a {n} min", now: "Maintenant", say: "Allahou akbar, Allahou akbar",
          test: "Tester l\u2019alerte", needPerm: "Notifications pas encore autorisées : cliquez sur « Tester l\u2019alerte » puis « Autoriser ».",
          sent: "Notification de test envoyée. Si elle n\u2019apparaît pas, vérifiez les réglages de notifications de Windows et du navigateur.", failed: "Envoi de la notification impossible" },
    en: { title: "It is time for {p}", first: "{p} · {t} — {c}", again: "{p} · {t} — adhan {n} min ago",
          ack: "Got it ✓", ago: "Adhan {n} min ago", now: "Now", say: "Allahu akbar, Allahu akbar",
          test: "Test the alert", needPerm: "Notifications are not allowed yet: press \u201cTest the alert\u201d then \u201cAllow\u201d.",
          sent: "Test notification sent. If it does not show up, check the notification settings of Windows and the browser.", failed: "Could not send the notification" }
  };
  var STEP_MS = 5 * 60000, REPEATS = 2, PEND = "aouzal-adhan-pending";
  function getPend() { try { return JSON.parse(localStorage.getItem(PEND) || "null"); } catch (e) { return null; } }
  function setPend(o) { try { localStorage.setItem(PEND, JSON.stringify(o)); } catch (e) {} }
  function current() {
    /* Salat li 7an we9tha f had (REPEATS+1) x 5 d9aye9 lakhrin, ila kanet. */
    var pl = place(), now = Date.now(), d = ymd(now), times = compute(d.year, d.month, d.day, pl.lat, pl.lng), hit = null;
    NAMES.forEach(function (k) {
      if (k === "sunrise") return;
      var el = now - times[k];
      if (el >= 0 && el < STEP_MS * (REPEATS + 1)) hit = { k: k, at: times[k], el: el, key: d.year + "-" + d.month + "-" + d.day + "-" + k };
    });
    return hit;
  }
  function ack(key) {
    var pd = getPend();
    if (pd && pd.key === key) { pd.ack = true; setPend(pd); }
    hush(); popup();
    try {
      navigator.serviceWorker.getRegistration().then(function (reg) {
        if (reg && reg.getNotifications) reg.getNotifications({ tag: "aouzal-adhan" }).then(function (l) { l.forEach(function (n) { n.close(); }); });
      });
    } catch (e) {}
  }
  /* Pop-up f wst safha: nefs l ma3loumat + bouton ta2kid (kaykhdem wakha l ich3arat mbloquyin). */
  function popup() {
    var box = document.getElementById("adhan-pop"), c = state.alert ? current() : null, pd = getPend();
    if (!c || !pd || pd.key !== c.key || pd.ack) { if (box) box.remove(); return; }
    var lg = lang(), L = T[lg], a = A[lg], mins = Math.floor(c.el / 60000);
    if (!box) {
      box = document.createElement("div");
      box.id = "adhan-pop"; box.className = "adhan-pop"; box.setAttribute("role", "alertdialog");
      document.body.appendChild(box);
    }
    box.dir = lg === "ar" ? "rtl" : "ltr";
    box.innerHTML = '<div class="adhan-pop-ico" aria-hidden="true">🕌</div>' +
      '<div class="adhan-pop-txt"><b>' + esc(a.title.replace("{p}", L[c.k])) + "</b>" +
      '<span class="adhan-pop-say">' + esc(a.say) + "</span>" +
      '<span><time>' + clock(c.at) + "</time> · " + esc(mins < 1 ? a.now : a.ago.replace("{n}", mins)) + "</span></div>" +
      '<button type="button" class="btn btn-gold" id="adhan-ack">' + esc(a.ack) + "</button>";
    document.getElementById("adhan-ack").addEventListener("click", function () { ack(c.key); });
  }
  function checkAlert() {
    if (!state.alert) { popup(); return; }
    var c = current();
    if (c) {
      var pd = getPend();
      if (!pd || pd.key !== c.key) pd = { key: c.key, sent: 0, ack: false };
      var stage = Math.min(REPEATS, Math.floor(c.el / STEP_MS));
      if (!pd.ack && pd.sent <= stage) {
        /* localStorage mchtarek bin l onglets: wa7ed bo7do kay nebbeh. */
        pd.sent = stage + 1; setPend(pd);
        var lg = lang(), L = T[lg], a = A[lg], pl = place();
        var cityName = state.geo ? L.myPos : (lg === "ar" ? pl.ar : pl.fr), mins = Math.floor(c.el / 60000);
        var body = (stage === 0 ? a.first : a.again).replace("{p}", L[c.k]).replace("{t}", clock(c.at)).replace("{c}", cityName).replace("{n}", mins);
        speak();
        notify(a.title.replace("{p}", L[c.k]), body, "aouzal-adhan", c.key);
        render();
      }
    }
    popup();
  }
  if (navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e.data && e.data.type === "adhan-ack" && e.data.key) ack(e.data.key);
    });
  }
  window.addEventListener("storage", function (e) { if (e.key === PEND) { var pd = getPend(); if (pd && pd.ack) hush(); popup(); } });
  /* Tajriba: sawt + ich3ar dyal tajriba, o talab l idn ila mazal ma t3tach. */
  function runTest() {
    speak();
    function go() {
      var L = T[lang()], a = A[lang()];
      render();
      if (perm() !== "granted") return;
      notify(L.tTitle, L.tBody, "aouzal-adhan-test");
      noteMsg(a.sent);
    }
    if (perm() === "default") {
      try {
        var r = Notification.requestPermission(function () { go(); });
        if (r && r.then) r.then(go);
      } catch (e) { render(); }
    } else go();
  }
  function bindAlert() {
    var tb = document.getElementById("prayer-test");
    if (tb) tb.addEventListener("click", runTest);
    var b = document.getElementById("prayer-alert");
    if (!b) return;
    b.addEventListener("click", function () {
      state.alert = !state.alert; save();
      if (!state.alert) { hush(); render(); popup(); return; }
      render(); runTest();
    });
  }

  render();
  setInterval(render, 30000);
  setInterval(checkAlert, 10000);
  checkAlert();
  /* Melli tbeddel lugha (app.js kaybeddel <html lang>), n3awdo rasm. */
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
