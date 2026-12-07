// Service worker: permite a instalacao da app e guarda os ficheiros para abrir mais depressa
const CACHE = "lugares-v1";
const ARQUIVOS = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(self.clients.claim());
});

// Primeiro tenta a rede (para ver sempre a versao mais recente); se nao houver, usa a cache
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
