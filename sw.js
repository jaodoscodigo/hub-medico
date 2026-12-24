// Rede primeiro: atualizações aparecem na hora; o cache só entra sem internet.
const CACHE = "hub-medico-v1";
const ARQUIVOS = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "qrcode-pix.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // Só apaga caches antigos do hub: os outros sites dividem o mesmo domínio.
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith("hub-medico-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copia = res.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copia)));
        }
        return res;
      })
      .catch(async () => (await caches.match(req, { ignoreSearch: true })) || Response.error())
  );
});
