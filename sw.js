// BATISFERA: funcionamento offline. Rede primeiro (para receber atualizações), cache como reserva.
const CACHE = "batisfera-v4";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll(SHELL);
    await fetch(LIB, { mode: "cors" }).then(res => res.ok && cache.put(LIB, res)).catch(() => {});
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("batisfera-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  // chamadas à API do Supabase nunca passam pelo cache
  if (req.method !== "GET" || (url.origin !== location.origin && req.url !== LIB)) return;
  event.respondWith(
    fetch(req).then(res => {
      if (res.ok) { // nunca trocar uma cópia boa por um erro
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
