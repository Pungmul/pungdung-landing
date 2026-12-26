const PREFIX = 'pungdung-landing-';
const CACHE = PREFIX + '9a225aa70bf0f2fe';
const FILES = [
  "app.js",
  "assets/00aed8d4c98b13d1.svg",
  "assets/0840ea5257fedb62.svg",
  "assets/16786a987ec15998.svg",
  "assets/169ad3bfffca34a0.png",
  "assets/16f046137b0d2e60.svg",
  "assets/17455ce03e34736d.svg",
  "assets/180b519bc0581fd8.svg",
  "assets/183a91df9f313e4f.png",
  "assets/192d623a79bc80ca.svg",
  "assets/1cac99881adc7d54.png",
  "assets/1db319095c3d6345.svg",
  "assets/1f038836d21bbcbe.svg",
  "assets/1f13b1f299e7267b.svg",
  "assets/31be27280ceb57ed.svg",
  "assets/34af3c915ed1198d.svg",
  "assets/3706eacaafe6d9de.svg",
  "assets/4753fc00244bbb46.png",
  "assets/4839352a84755995.svg",
  "assets/4a791ea521bf0990.png",
  "assets/4cc2784a8eed86e4.svg",
  "assets/53d0a6db6e86e4e7.svg",
  "assets/58dd6e74ea95a87f.png",
  "assets/59218d2fe79d68f6.png",
  "assets/5b53e5e1dec09fbc.png",
  "assets/5cf151a6854ed10f.svg",
  "assets/5d4f4a2c6239747b.svg",
  "assets/62dcc3e3ac9d8b6a.svg",
  "assets/678158f7aa380c84.png",
  "assets/692b1e0d18d455f2.png",
  "assets/6e0fa7c97331f96f.png",
  "assets/764035dabbec0157.svg",
  "assets/769eecf23c5ee442.png",
  "assets/78657e8bba1dc2a0.svg",
  "assets/7b891ed2d5cda7dd.svg",
  "assets/7fc199b1de3b83fb.svg",
  "assets/8019d7b1823213e6.png",
  "assets/86aa2fc17a383987.svg",
  "assets/888fa53dc32b5be1.png",
  "assets/89bada22e6c7a9fb.svg",
  "assets/89cd33fd9daea9a4.png",
  "assets/8bd895290812a03e.png",
  "assets/8c7e8bf087f06609.svg",
  "assets/906cb59e247e5e9f.png",
  "assets/PungdungWebNeo.woff2",
  "assets/a11923a570b5ba62.png",
  "assets/a44f1050d6b89539.svg",
  "assets/a94ddd067fbcfbbf.png",
  "assets/b18d04818721cff1.svg",
  "assets/b3d72c4ccb1ce6ba.svg",
  "assets/b783701a7564b9c7.png",
  "assets/b9ff9d3a0e4d4191.png",
  "assets/be68308c759aa4b1.svg",
  "assets/c2dbc0aabf9f6ec5.png",
  "assets/c886fd6f7f6f6d46.png",
  "assets/c8f31c9a696b5d91.png",
  "assets/d47a596257db7594.svg",
  "assets/d7dd4bbc6e5d36b2.svg",
  "assets/de7ec6819fa0a353.svg",
  "assets/eb4c34264b0ee500.svg",
  "assets/ec87c9eeb14239e9.svg",
  "assets/ed74bcb16442c3b4.png",
  "assets/ef5b2d914499696c.svg",
  "assets/ef827de5fb4c2b27.svg",
  "assets/f3189db39efb71ba.svg",
  "assets/fb4f2b01979af51b.png",
  "assets/fc55ae5d79a4477a.svg",
  "assets/fe815ec186f697f1.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/maskable-512.png",
  "index.html",
  "manifest.webmanifest",
  "style.css"
];
const ROOT = self.registration.scope;
const assets = new Set(FILES.map(path => new URL(path, ROOT).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Switch versions only once the complete page and both invite codes are saved.
    await cache.addAll([...assets].map(url => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(PREFIX) && key !== CACHE);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(ROOT)) return;
  const url = new URL(req.url);
  url.hash = '';
  url.search = '';
  const key = url.href === ROOT ? ROOT + 'index.html' : url.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(key);
    if (hit) return hit;
    const response = await fetch(req);
    if (response.ok) await cache.put(key, response.clone()).catch(() => {});
    return response;
  })());
});
