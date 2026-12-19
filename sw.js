// Mode hors-ligne : l'application garde une copie d'elle-même sur le téléphone.
// Changer le numéro de version à chaque mise à jour du site.
const CACHE = 'ckd-factures-v5';
const FICHIERS = ['./', './index.html', './manifest.webmanifest', './apple-touch-icon.png',
  './icone-192.png', './icone-512.png', './icone-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Page : d'abord internet (pour avoir la dernière version), sinon la copie
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request)
      .then(r => { const copie = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copie)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Icônes, etc. : d'abord la copie
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
