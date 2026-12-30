// Copia de la app en el dispositivo, para poder abrirla sin conexión.
//
// - La página se pide siempre a la red, así que con conexión se abre la última versión. Si la red
//   falla o tarda más de ESPERA, se abre la copia guardada.
// - Las fuentes y los iconos salen de la copia. Si cambia uno SIN cambiar de nombre, o se añade
//   alguno a ARCHIVOS, hay que subir VERSION para que se vuelvan a descargar.
const VERSION = 1;
const ESPERA = 2000;   // ms
const PREFIJO = 'supercollage-';
const CACHE = PREFIJO + VERSION;
const PAGINA = new URL('./', self.location).href;
const ARCHIVOS = [
  './',
  'favicon.svg',
  'favicon-32.png',
  'apple-touch-icon.png',
  // Las mismas que en FONTS, en index.html
  'fonts/abril-fatface-400.woff2',
  'fonts/anton-400.woff2',
  'fonts/bebas-neue-400.woff2',
  'fonts/caveat-700.woff2',
  'fonts/dancing-script-700.woff2',
  'fonts/lobster-400.woff2',
  'fonts/montserrat-700.woff2',
  'fonts/oswald-600.woff2',
  'fonts/pacifico-400.woff2',
  'fonts/permanent-marker-400.woff2',
  'fonts/playfair-display-700.woff2',
  'fonts/poppins-600.woff2',
].map(f => new URL(f, self.location).href);

self.addEventListener('install', e => {
  self.skipWaiting();
  // O se guarda todo o nada: si falla algún archivo, el navegador lo reintenta en la próxima visita
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFIJO) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  url.search = url.hash = '';
  if (e.request.mode === 'navigate') {
    if (url.href === PAGINA || url.href === PAGINA + 'index.html') abrirPagina(e);
  } else if (ARCHIVOS.includes(url.href)) {
    e.respondWith(caches.match(url.href).then(copia => copia || fetch(e.request)));
  }
});

function abrirPagina(e) {
  const red = fetch(e.request);
  // Aunque ya se haya abierto la copia, si la red acaba respondiendo se guarda para la próxima vez
  e.waitUntil(red.then(async r => {
    if (!r.ok || r.redirected) return;
    const nueva = r.clone();
    await (await caches.open(CACHE)).put(PAGINA, nueva);
  }).catch(() => {}));
  e.respondWith((async () => {
    const copia = await caches.match(PAGINA);
    if (!copia) return red;
    const tarde = new Promise(res => setTimeout(res, ESPERA, copia));
    // Un error del servidor (5xx) también abre la copia
    return Promise.race([red.then(r => r.status >= 500 ? copia : r, () => copia), tarde]);
  })());
}
