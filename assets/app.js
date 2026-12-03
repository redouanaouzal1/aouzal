(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var BOOKS = window.BOOKS || [];
  var CATS = window.CATEGORIES || [];
  var PAGE = document.body.dataset.page;

  /* ---------- Textes (AR / FR) ---------- */
  var T = {
    ar: {
      "nav.home": "الرئيسية", "nav.library": "المكتبة",
      "lang.switch": "Français",
      "hero.eyebrow": "مكتبة الكتب الدينية",
      "hero.lead": "كتب في التفسير والحديث والفقه والسيرة، مرتّبة وسهلة البحث، مفتوحة للجميع.",
      "search.placeholder": "ابحث عن كتاب أو مؤلف…", "search.button": "بحث",
      "stats.books": "كتابا", "stats.cats": "أقسام", "stats.authors": "مؤلفا",
      "home.categories": "تصفّح حسب القسم", "home.featured": "كتب مختارة", "home.viewAll": "عرض كل الكتب ←",
      "lib.title": "المكتبة", "lib.lead": "ابحث بعنوان الكتاب أو اسم المؤلف، أو اختر قسما.",
      "lib.all": "الكل", "lib.empty": "لم نجد أي كتاب يطابق بحثك.", "lib.reset": "عرض كل الكتب",
      "lib.count": "{n} كتاب",
      "book.read": "قراءة الكتاب", "book.download": "تحميل PDF", "book.soon": "قريبا", "book.close": "إغلاق",
      "book.soonLong": "هذا الكتاب سيتوفر قريبا", "book.vol": "الجزء {n}", "book.online": "قراءة على الموقع الأصلي ↗",
      "nav.about": "من نحن",
      "nav.adhkar": "أذكار يومية", "adhkar.title": "أذكار يومية",
      "adhkar.lead": "جميع أذكار اليوم والليلة مقسّمة حسب المناسبة، مع عدّاد لكل ذكر.",
      "about.title": "من نحن", "about.lead": "مكتبة رقمية مجانية للكتب الدينية، بالعربية والفرنسية والإنجليزية.",
      "about.missionTitle": "هدفنا",
      "about.missionText": "نحن عبادٌ لله، نسعى إلى إحياء ثقافة القراءة بعد أن تراجعت، وتيسير الوصول إلى كتب العلم لكل قارئ. نسأل الله القبول، ونرجو منكم صالح الدعاء.",
      "about.findTitle": "ماذا تجد في أَوْزَالْ؟",
      "about.find1": "القرآن الكريم بروايتي حفص وورش، مع ترجمة معانيه إلى الفرنسية والإنجليزية.",
      "about.find2": "كتب في التفسير والحديث والفقه والعقيدة والسيرة والأذكار واللغة العربية.",
      "about.find3": "بحث بعنوان الكتاب أو اسم المؤلف، بالعربية أو بالحروف اللاتينية.",
      "about.sourcesTitle": "مصادر الكتب",
      "about.sourcesText": "الكتب مأخوذة من مكتبات رقمية متاحة للعموم. إذا لاحظت خطأ في ملف، أو كان لك حق في كتاب وتريد حذفه، راسلنا وسنصحح أو نحذف في أقرب وقت.",
      "about.contactTitle": "تواصل معنا",
      "about.contactText": "ملاحظاتكم واقتراحاتكم لكتب جديدة مرحب بها.",
      "about.contactSoon": "ستُضاف معلومات التواصل قريبا.",
      "foot.rights": "جميع الحقوق محفوظة", "foot.contact": "تواصل معنا"
    },
    fr: {
      "nav.home": "Accueil", "nav.library": "Bibliothèque",
      "lang.switch": "العربية",
      "hero.eyebrow": "Bibliothèque de livres religieux",
      "hero.lead": "Tafsir, hadith, fiqh, sira : des ouvrages classés, faciles à chercher, ouverts à tous.",
      "search.placeholder": "Chercher un livre ou un auteur…", "search.button": "Chercher",
      "stats.books": "livres", "stats.cats": "catégories", "stats.authors": "auteurs",
      "home.categories": "Parcourir par catégorie", "home.featured": "Livres à la une", "home.viewAll": "Voir tous les livres →",
      "lib.title": "Bibliothèque", "lib.lead": "Cherchez par titre ou par auteur, ou choisissez une catégorie.",
      "lib.all": "Tout", "lib.empty": "Aucun livre ne correspond à votre recherche.", "lib.reset": "Voir tous les livres",
      "lib.count": "{n} livre(s)",
      "book.read": "Lire le livre", "book.download": "Télécharger le PDF", "book.soon": "Bientôt", "book.close": "Fermer",
      "book.soonLong": "Ce livre sera bientôt disponible", "book.vol": "Partie {n}", "book.online": "Lire sur le site d'origine ↗",
      "nav.about": "À propos",
      "nav.adhkar": "Adhkar du quotidien", "adhkar.title": "Adhkar du quotidien",
      "adhkar.lead": "Toutes les invocations du jour et de la nuit, classées par occasion, avec un compteur pour chacune.",
      "about.title": "À propos", "about.lead": "Une bibliothèque numérique gratuite de livres religieux, en arabe, en français et en anglais.",
      "about.missionTitle": "Notre objectif",
      "about.missionText": "Serviteurs d'Allah, nous œuvrons à faire revivre la culture de la lecture, qui a reculé, et à rendre les livres de science accessibles à chaque lecteur. Nous demandons à Allah d'agréer cet effort, et nous comptons sur vos invocations.",
      "about.findTitle": "Que trouve-t-on sur Aouzal ?",
      "about.find1": "Le Coran selon les lectures Hafs et Warch, avec la traduction de ses sens en français et en anglais.",
      "about.find2": "Des livres de tafsir, de hadith, de fiqh, de croyance, de sira, d'invocations et de langue arabe.",
      "about.find3": "Une recherche par titre ou par auteur, en arabe ou en caractères latins.",
      "about.sourcesTitle": "Origine des livres",
      "about.sourcesText": "Les livres proviennent de bibliothèques numériques accessibles au public. Si vous remarquez une erreur dans un fichier, ou si vous détenez des droits sur un livre et souhaitez son retrait, écrivez-nous : nous corrigerons ou retirerons le fichier au plus vite.",
      "about.contactTitle": "Nous contacter",
      "about.contactText": "Vos remarques et vos suggestions de nouveaux livres sont les bienvenues.",
      "about.contactSoon": "Les coordonnées seront ajoutées bientôt.",
      "foot.rights": "Tous droits réservés", "foot.contact": "Nous contacter"
    },
    en: {
      "nav.home": "Home", "nav.library": "Library",
      "hero.eyebrow": "A library of religious books",
      "hero.lead": "Tafsir, hadith, fiqh and sira: books that are organised, easy to search and open to everyone.",
      "search.placeholder": "Search for a book or an author…", "search.button": "Search",
      "stats.books": "books", "stats.cats": "categories", "stats.authors": "authors",
      "home.categories": "Browse by category", "home.featured": "Featured books", "home.viewAll": "View all books →",
      "lib.title": "Library", "lib.lead": "Search by title or author, or pick a category.",
      "lib.all": "All", "lib.empty": "No book matches your search.", "lib.reset": "View all books",
      "lib.count": "{n} book(s)",
      "book.read": "Read the book", "book.download": "Download PDF", "book.soon": "Soon", "book.close": "Close",
      "book.soonLong": "This book will be available soon", "book.vol": "Part {n}", "book.online": "Read on the original site ↗",
      "nav.about": "About",
      "nav.adhkar": "Daily adhkar", "adhkar.title": "Daily adhkar",
      "adhkar.lead": "All the adhkar of the day and night, sorted by occasion, with a counter for each one.",
      "about.title": "About", "about.lead": "A free digital library of religious books, in Arabic, French and English.",
      "about.missionTitle": "Our aim",
      "about.missionText": "As servants of Allah, we work to revive the culture of reading, which has declined, and to make books of knowledge accessible to every reader. We ask Allah to accept this effort, and we ask you to keep us in your prayers.",
      "about.findTitle": "What is on Aouzal?",
      "about.find1": "The Quran in the Hafs and Warsh readings, with translations of its meanings into French and English.",
      "about.find2": "Books of tafsir, hadith, fiqh, creed, sira, supplications and Arabic language.",
      "about.find3": "Search by title or author, in Arabic or in Latin letters.",
      "about.sourcesTitle": "Where the books come from",
      "about.sourcesText": "The books come from publicly available digital libraries. If you notice an error in a file, or you hold rights to a book and want it removed, write to us and we will correct or remove it as soon as we can.",
      "about.contactTitle": "Contact us",
      "about.contactText": "Your remarks and suggestions for new books are welcome.",
      "about.contactSoon": "Contact details will be added soon.",
      "foot.rights": "All rights reserved", "foot.contact": "Contact us"
    }
  };
  var LANGS = [["ar", "ع"], ["fr", "FR"], ["en", "EN"]];

  var lang = "ar";
  try { var saved = localStorage.getItem("aouzal-lang"); if (T[saved]) lang = saved; } catch (e) {}

  function t(key) { return T[lang][key] != null ? T[lang][key] : key; }
  /* Ila ma kaynach tarjama b englais, kayrje3 l français (7rouf latiniya). */
  function L(obj) {
    if (!obj) return "";
    return obj[lang] || (lang === "en" && obj.fr) || obj.ar || obj.fr || "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  /* Chi3ar mektoub (wordmark): b latiniya, l7arf "O" kaywelli njma mtemmna b7al li f logo. */
  var wmCount = 0;
  function wmStar() {
    var id = "wm-m" + (++wmCount);
    return '<svg class="wm-star" viewBox="0 0 24 24" aria-hidden="true">' +
      '<mask id="' + id + '"><rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="3.6" fill="#000"/></mask>' +
      '<g fill="currentColor" mask="url(#' + id + ')"><rect x="4.6" y="4.6" width="14.8" height="14.8" rx="1.2"/>' +
      '<rect x="4.6" y="4.6" width="14.8" height="14.8" rx="1.2" transform="rotate(45 12 12)"/></g></svg>';
  }
  /* Tachkil r9i9: fat7a = khatt ma2il, soukoun = dwira mfrougha. */
  function wmMarks(m) {
    var o = "";
    if (m.indexOf("َ") >= 0) o += '<svg class="wm-mk wm-fatha" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 18.4C3.1 17.2 4 16.1 5.3 15.6 9.8 13.6 14.6 10.4 20.4 5.5 20.9 5.1 21.5 5.6 21.1 6.2 17.2 11.6 12 15.9 6.4 18.8 5.3 19.4 4.1 19.5 3.6 18.4Z"/></svg>';
    if (m.indexOf("ْ") >= 0) o += '<svg class="wm-mk wm-sukun" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 4.6C16.3 4.6 19.4 7.6 19.4 11.6 19.4 15.7 16 18.9 11.6 18.9 7.4 18.9 4.6 16 4.6 12.2 4.6 7.9 7.8 4.6 12 4.6ZM12.4 8.2C10.1 8.1 8.6 9.8 8.7 12 8.8 14 10.1 15.4 12 15.4 14.1 15.4 15.6 13.8 15.5 11.6 15.4 9.6 14.2 8.3 12.4 8.2Z"/><path d="M17.6 7.2C18.9 5.6 20.3 4.4 21.6 3.9 22.1 3.7 22.4 4.2 22.1 4.6 21 5.9 19.8 7.4 18.8 8.9Z"/></svg>';
    return o;
  }
  function wordmark() {
    var n = L(CFG.name), i;
    if (lang === "ar") {
      /* B l3arbiya: kol 7arf m3a tachkil dyalo f span; tachkil mrsoum b SVG r9i9 (machi b l khatt l ghlid).
         Zay: bla no9ta (ra2) + njma f blast no9ta, o l fat7a fo9 njma.
         Hadchi s7i7 ghir l 7rouf li ma kayttasslouch b li mor-hom (ا و ز ر د ذ) ola akhir 7arf. */
      var out = "", k = 0;
      while (k < n.length) {
        var ch = n[k], marks = "";
        k++;
        while (k < n.length && /[ً-ْ]/.test(n[k])) { marks += n[k]; k++; }
        var zay = ch === "ز";
        if (!marks && !zay) { out += esc(ch); continue; }
        var tall = "الأإآكطظ".indexOf(ch) >= 0;
        out += '<span class="wm-l' + (zay ? " wm-zay" : "") + (tall ? " is-tall" : "") + '">' + esc(zay ? "ر" : ch) +
          (zay ? wmStar() : "") + wmMarks(marks) + "</span>";
      }
      return out;
    }
    i = n.toLowerCase().indexOf("o");
    if (i < 0) return esc(n);
    return esc(n.slice(0, i)) + wmStar() + esc(n.slice(i + 1));
  }

  function catById(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i]; return null; }

  /* Recherche : ignore tashkil, formes de alif, accents, majuscules */
  function norm(s) {
    return String(s).toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }
  BOOKS.forEach(function (b) {
    var c = catById(b.cat) || {};
    b._files = ((b.files && b.files.length) ? b.files : (b.file ? [b.file] : [])).map(function (x) {
      return typeof x === "string" ? { file: x } : x;
    });
    b._hay = norm([b.title.ar, b.title.fr, b.title.en, b.author.ar, b.author.fr, b.author.en, c.ar, c.fr, c.en]
      .filter(Boolean).join(" "));
  });

  /* ---------- Header / Footer ---------- */
  function renderChrome() {
    var links = [["home", "index.html"], ["library", "library.html"], ["adhkar", "adhkar.html"], ["about", "about.html"]];
    $("site-header").innerHTML =
      '<header class="site-header"><div class="wrap bar">' +
      '<a class="brand" href="index.html"><img class="brand-mark" src="assets/favicon.svg" alt="" width="40" height="40">' +
      '<span class="brand-name" aria-label="' + esc(L(CFG.name)) + '">' + wordmark() + '</span></a>' +
      '<nav class="nav">' + links.map(function (l) {
        return '<a href="' + l[1] + '"' + (PAGE === l[0] ? ' aria-current="page"' : "") + ">" + esc(t("nav." + l[0])) + "</a>";
      }).join("") + "</nav>" +
      '<div class="lang-switch" role="group" aria-label="Language">' + LANGS.map(function (l) {
        return '<button type="button" class="lang-btn" data-lang="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (lang === l[0]) + '">' + l[1] + "</button>";
      }).join("") + "</div>" +
      "</div></header>";
    $("site-header").querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        lang = btn.dataset.lang;
        try { localStorage.setItem("aouzal-lang", lang); } catch (e) {}
        render();
      });
    });

    var contact = CFG.contactEmail
      ? '<a href="mailto:' + esc(CFG.contactEmail) + '">' + esc(t("foot.contact")) + "</a>" : "";
    $("site-footer").innerHTML =
      '<footer class="site-footer"><div class="wrap foot">' +
      "<span>© " + new Date().getFullYear() + " " + esc(L(CFG.name)) + " — " + esc(t("foot.rights")) + "</span>" +
      "<span>" + contact + "</span></div></footer>";
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-site-name]").forEach(function (el) { el.innerHTML = wordmark(); el.setAttribute("aria-label", L(CFG.name)); });
    var titles = { home: L(CFG.name), library: t("nav.library") + " — " + L(CFG.name), about: t("nav.about") + " — " + L(CFG.name), adhkar: t("nav.adhkar") + " — " + L(CFG.name) };
    document.title = titles[PAGE] || L(CFG.name);
  }

  /* ---------- Livres ---------- */
  function coverHTML(b) {
    var c = catById(b.cat) || {};
    return '<div class="cover" style="--c:' + esc(c.color || "") + '">' +
      (b._files.length ? "" : '<span class="badge">' + esc(t("book.soon")) + "</span>") +
      '<span class="cover-title">' + esc(L(b.title)) + "</span>" +
      '<span class="cover-author">' + esc(L(b.author)) + "</span></div>";
  }
  function bookCard(b) {
    return '<button type="button" class="book" data-book="' + esc(b.id) + '">' + coverHTML(b) +
      '<span class="book-meta"><span class="book-title">' + esc(L(b.title)) + "</span>" +
      '<span class="book-author">' + esc(L(b.author)) + "</span></span></button>";
  }
  function bindCards(root) {
    root.querySelectorAll("[data-book]").forEach(function (el) {
      el.addEventListener("click", function () { openBook(el.dataset.book); });
    });
  }
  function openBook(id) {
    var b = BOOKS.filter(function (x) { return x.id === id; })[0];
    var dlg = $("book-dialog");
    if (!b || !dlg) return;
    var c = catById(b.cat);
    var f = b._files, actions;
    if (!f.length) {
      actions = '<span class="btn" aria-disabled="true">' + esc(t("book.soonLong")) + "</span>";
    } else if (f.length === 1 && /^https?:\/\//.test(f[0].file)) {
      actions = '<a class="btn btn-primary" href="' + esc(f[0].file) + '" target="_blank" rel="noopener">' + esc(t("book.online")) + "</a>";
    } else if (f.length === 1) {
      actions ='<a class="btn btn-primary" href="' + esc(f[0].file) + '" target="_blank" rel="noopener">' + esc(t("book.read")) + "</a>" +
        '<a class="btn btn-outline" href="' + esc(f[0].file) + '" download>' + esc(t("book.download")) + "</a>";
    } else {
      actions = f.map(function (x, i) {
        return '<a class="btn btn-primary" href="' + esc(x.file) + '" target="_blank" rel="noopener">' +
          esc(x.label ? L(x.label) : t("book.vol").replace("{n}", i + 1)) + "</a>";
      }).join("");
    }
    dlg.innerHTML = '<div class="dialog-body">' + coverHTML(b) +
      '<div class="dialog-info">' +
      (c ? '<span class="tag">' + esc(L(c)) + "</span>" : "") +
      "<h2>" + esc(L(b.title)) + "</h2>" +
      '<p class="book-author">' + esc(L(b.author)) + "</p>" +
      "<p>" + esc(L(b.desc)) + "</p>" +
      '<div class="dialog-actions">' + actions +
      '<button type="button" class="btn btn-outline" id="dlg-close">' + esc(t("book.close")) + "</button></div>" +
      "</div></div>";
    $("dlg-close").addEventListener("click", function () { dlg.close(); });
    if (!dlg.open) dlg.showModal();
  }
  var dlgEl = $("book-dialog");
  if (dlgEl) dlgEl.addEventListener("click", function (e) { if (e.target === dlgEl) dlgEl.close(); });

  /* ---------- Accueil ---------- */
  function renderHome() {
    var authors = {};
    BOOKS.forEach(function (b) { authors[b.author.ar || b.author.fr] = 1; });
    $("stats").innerHTML = [
      [BOOKS.length, "stats.books"], [CATS.length, "stats.cats"], [Object.keys(authors).length, "stats.authors"]
    ].map(function (s) { return "<li><strong>" + s[0] + "</strong><span>" + esc(t(s[1])) + "</span></li>"; }).join("");

    $("cat-grid").innerHTML = CATS.map(function (c) {
      var n = BOOKS.filter(function (b) { return b.cat === c.id; }).length;
      return '<a class="cat-card" style="--c:' + esc(c.color) + '" href="library.html?cat=' + encodeURIComponent(c.id) + '">' +
        "<b>" + esc(L(c)) + "</b><span>" + esc(t("lib.count").replace("{n}", n)) + "</span></a>";
    }).join("");

    var feat = BOOKS.filter(function (b) { return b.featured; });
    if (!feat.length) feat = BOOKS.slice(0, 6);
    var grid = $("featured-grid");
    grid.innerHTML = feat.map(bookCard).join("");
    bindCards(grid);
  }

  /* ---------- Bibliothèque ---------- */
  var state = { q: "", cat: "" };
  function syncURL() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.cat) p.set("cat", state.cat);
    var s = p.toString();
    try { history.replaceState(null, "", location.pathname + (s ? "?" + s : "")); } catch (e) {}
  }
  function renderLibrary() {
    $("chips").innerHTML = [{ id: "", ar: t("lib.all"), fr: t("lib.all"), en: t("lib.all") }].concat(CATS).map(function (c) {
      return '<button type="button" class="chip" data-cat="' + esc(c.id) + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(L(c)) + "</button>";
    }).join("");
    $("chips").querySelectorAll("[data-cat]").forEach(function (el) {
      el.addEventListener("click", function () { state.cat = el.dataset.cat; syncURL(); renderLibrary(); });
    });

    var words = norm(state.q).split(" ").filter(Boolean);
    var list = BOOKS.filter(function (b) {
      if (state.cat && b.cat !== state.cat) return false;
      return words.every(function (w) { return b._hay.indexOf(w) !== -1; });
    });
    var grid = $("book-grid");
    grid.innerHTML = list.map(bookCard).join("");
    bindCards(grid);
    $("result-count").textContent = list.length ? t("lib.count").replace("{n}", list.length) : "";
    $("empty").hidden = list.length > 0;
  }
  function initLibrary() {
    var p = new URLSearchParams(location.search);
    state.q = p.get("q") || "";
    state.cat = catById(p.get("cat")) ? p.get("cat") : "";
    var input = $("q");
    input.value = state.q;
    input.addEventListener("input", function () { state.q = input.value; syncURL(); renderLibrary(); });
    $("lib-search").addEventListener("submit", function (e) { e.preventDefault(); });
    $("reset").addEventListener("click", function () {
      state.q = ""; state.cat = ""; input.value = ""; syncURL(); renderLibrary(); input.focus();
    });
  }

  /* ---------- À propos ---------- */
  function renderAbout() {
    $("about-contact").innerHTML = CFG.contactEmail
      ? '<a href="mailto:' + esc(CFG.contactEmail) + '" dir="ltr">' + esc(CFG.contactEmail) + "</a>"
      : '<span class="muted">' + esc(t("about.contactSoon")) + "</span>";
  }

  /* ---------- Rendu ---------- */
  function render() {
    renderChrome();
    applyStatic();
    if (PAGE === "home") renderHome();
    if (PAGE === "library") renderLibrary();
    if (PAGE === "about") renderAbout();
    var dlg = $("book-dialog");
    if (dlg && dlg.open) dlg.close();
  }

  if (PAGE === "library") initLibrary();
  render();

  /* Tatbi9 (PWA): kaykhelli site ytsetta f telephone o ykhdem bla internet. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }
})();
