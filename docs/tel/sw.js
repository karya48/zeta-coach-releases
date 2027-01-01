// Ana ekrana eklenebilmesi için; hiçbir şeyi önbelleğe almaz (sayfa hep güncel gelir).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
