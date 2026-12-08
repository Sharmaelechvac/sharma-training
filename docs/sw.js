/*! Sharma design kit v1.3 service worker. Copy to the app as /sw.js and call SK.registerSW("/sw.js").
   What it does:
   - App shell ("/") : network first (so a locked or expired phone goes to the lock screen), saved copy if
     there is no signal or the network takes over 2.5 s. Only a real unlocked page is saved.
   - Kit files (css, js, logo): served from the phone at once, refreshed in the background.
   - Never touches: /login, /logout (it wipes saved data first), /api/* (the app's SK.data handles
     last-data-first in the page), POSTs, or anything else.
   Holds no data, passcodes or keys. */
var VERSION = "sk-shell-v1.6";
var DATA = "sk-data-v1";
/* App shell under this SW's scope (Mike Holt round-2 fix A2, 2026-12-06):
   the kit shell logic keyed on the domain root "/", but this app lives at
   /sharma-training/ — its index, app.js, app.css and i18n.js were never
   cached, so offline failed even after the data precache. The shell files
   are precached at install and every navigation under the scope falls back
   to the cached index when the network is gone. */
var SCOPE_PATH = new URL(self.location.href).pathname.replace(/[^/]*$/, "");
var INDEX_URL = new URL("index.html", self.location.href).href;
var SHELL_URLS = ["index.html", "app.js", "app.css", "i18n.js"].map(function (u) { return new URL(u, self.location.href).href; });
/* Field Book offline data (Mike Holt fix F22, 2026-12-06): the book JSON, the
   search indexes and the calculator tables are precached at install; every
   other /data/ file (chapter companions, figures) is runtime-cached
   stale-while-revalidate, so the Field Book keeps working without signal
   after the first load. */
var NECDATA = "nec-data-v1";
var DATA_FILES = ["data/nec/book-index.json", "data/nec/book-index.es.json", "data/ask-index.json", "data/ask-index.es.json", "data/nec/calc-tables.json", "data/nec/calc-tables.es.json"];
for (var di = 1; di <= 9; di++) { DATA_FILES.push("data/nec/book/c" + di + ".json", "data/nec/book/c" + di + ".es.json"); }
DATA_FILES = DATA_FILES.map(function (u) { return new URL(u, self.location.href).href; });
var KIT = new URL((new URL(self.location.href).searchParams.get("kit") || "https://sharma-kit.sharma-crew.workers.dev").replace(/\/$/, ""), self.location.href).href.replace(/\/$/, "");
var KIT_FILES = [KIT + "/sharma-kit.css", KIT + "/sharma-kit.js", KIT + "/assets/logo-white-header.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    var page = Promise.all(SHELL_URLS.map(function (u) {
      return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
    }));
    var data = caches.open(NECDATA).then(function (dc) {
      return Promise.all(DATA_FILES.map(function (u) {
        return fetch(u, { cache: "no-cache" }).then(function (r) { if (r.ok) return dc.put(u, r); }).catch(function () {});
      }));
    });
    return Promise.all([page, data].concat(KIT_FILES.map(function (u) {
      return fetch(u, { mode: "cors", cache: "no-cache" }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () {});
    })));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return (k.indexOf("sk-shell-") === 0 && k !== VERSION) || (k.indexOf("nec-data-") === 0 && k !== NECDATA); }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function wipe() { return Promise.all([caches.delete(DATA), caches.open(VERSION).then(function (c) { return c.delete(INDEX_URL); })]); }

function shell(req) {
  var net = fetch(req).then(function (r) {
    if (r.ok && (r.headers.get("content-type") || "").indexOf("text/html") === 0) {
      var copy = r.clone(); caches.open(VERSION).then(function (c) { return c.put(INDEX_URL, copy); });
    }
    return r;
  });
  var saved = caches.open(VERSION).then(function (c) { return c.match(INDEX_URL); });
  return new Promise(function (resolve, reject) {
    var done = false;
    function give(r) { if (!done && r) { done = true; resolve(r); } }
    net.then(give, function () { saved.then(function (s) { if (s) give(s); else if (!done) { done = true; reject(new Error("offline")); } }); });
    setTimeout(function () { saved.then(give); }, 2500);
  });
}

function shellAsset(e) {
  var req = e.request;
  return caches.open(VERSION).then(function (c) {
    return c.match(req.url, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(req).then(function (r) { if (r.ok) c.put(req.url, r.clone()); return r; });
      if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; }
      return fresh;
    });
  });
}

function kitFile(e) {
  var req = e.request;
  return caches.open(VERSION).then(function (c) {
    return c.match(req.url).then(function (hit) {
      var fresh = fetch(req.url, { mode: "cors", cache: "no-cache" }).then(function (r) { if (r.ok) c.put(req.url, r.clone()); return r; });
      if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; }
      return fresh.catch(function () { return fetch(req); });
    });
  });
}

function necData(e) {
  var req = e.request;
  return caches.open(NECDATA).then(function (c) {
    return c.match(req.url, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(req).then(function (r) { if (r.ok) c.put(req.url, r.clone()); return r; });
      if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; }
      return fresh;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (req.url.indexOf(KIT + "/") === 0 && /\.(css|js|png|svg)$/.test(url.pathname)) { e.respondWith(kitFile(e)); return; }
  if (url.origin === self.location.origin && url.pathname.indexOf("/data/") >= 0) { e.respondWith(necData(e)); return; }
  if (url.origin === self.location.origin) {
    if (url.pathname === "/logout" || url.pathname === SCOPE_PATH + "logout") { e.respondWith(wipe().then(function () { return fetch(req); })); return; }
    if (req.mode === "navigate" && url.pathname.indexOf(SCOPE_PATH) === 0) { e.respondWith(shell(req)); return; }
    if (SHELL_URLS.indexOf(url.href.split("?")[0]) >= 0) { e.respondWith(shellAsset(e)); return; }
    return; /* /api/* and everything else: straight to the network, never saved here */
  }
});
