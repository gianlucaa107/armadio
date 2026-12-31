const CACHE = "armadio-v25";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(["./", "index.html", "manifest.json"].map(u => new Request(u, { cache: "reload" })));
    // L'icona non blocca l'installazione se manca
    await cache.add(new Request("icon.png", { cache: "reload" })).catch(() => {});
    await cache.add(new Request("./playwrite.ttf", { cache: "reload" })).catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const nomi = await caches.keys();
    await Promise.all(nomi.filter(n => n.startsWith("armadio-") && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const salvato = await cache.match(req, { ignoreSearch: true });
    if (salvato) return salvato;
    try {
      return await fetch(req);
    } catch (errore) {
      if (req.mode === "navigate") return cache.match("index.html");
      throw errore;
    }
  })());
});
