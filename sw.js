/* Service worker dyal Aouzal.
   - Chabaka hiya lowla (network-first): zayir dima kaychouf akhir version.
   - Ila ma kaynach internet: kayrje3 l nouskha li t7efdat (safhat, CSS, JS, ikonat).
   - Lktob PDF (books/) ma kayt7efdouch hna: kbar bzaf. */
var CACHE = "aouzal-v2";
var SHELL = ["./", "index.html", "library.html", "adhkar.html", "about.html",
  "assets/style.css", "assets/config.js", "assets/books.js", "assets/app.js",
  "assets/prayer.js", "assets/adhkar.js", "assets/favicon.svg", "assets/icon-192.png", "assets/adhan-alert.mp3"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.indexOf("/books/") !== -1 || req.headers.has("range")) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match("index.html"); });
    })
  );
});

/* Melli zayir ydghet 3la ich3ar dyal adan (ola 3la bouton "رأيته"): kan3elmo safhat belli chafo
   bach ma yt3awedch, o kanrje3o l safha (ola kan7elloha ila ma mftou7ach). Ila sedd l ich3ar b X: ma kayt7sebch ta2kid. */
self.addEventListener("notificationclick", function (e) {
  var key = e.notification.data && e.notification.data.key;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    if (key) list.forEach(function (c) { c.postMessage({ type: "adhan-ack", key: key }); });
    if (e.action === "ack" && list.length) return;
    for (var i = 0; i < list.length; i++) if ("focus" in list[i]) return list[i].focus();
    return self.clients.openWindow("./");
  }));
});
