/* KFM Accounts service worker
   - App shell is cached so the app opens offline.
   - HTML is network-first (you always get the newest version when online).
   - Firebase / other sites are never touched. */
const VERSION = 'kfm2-v11';
const SHELL = ['./', './index.html', './legal.html', './manifest.webmanifest?v=7', './icon-v3-192.png', './icon-v3-512.png', './kfm-user-logo.png?v=7'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('kfm2-') && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;               // Firebase, fonts, etc. go straight to the network
  if (/kfm-ctl-|googlec06a/.test(url.pathname)) return;          // admin & verification pages: never cached

  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isPage) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(/legal\.html$/.test(url.pathname) ? req : './index.html', copy)); }
          return res;
        })
        .catch(() => caches.match(/legal\.html$/.test(url.pathname) ? './legal.html' : './index.html').then((r) => r || caches.match('./')))
    );
    return;
  }
  // images / manifest: cache first, refresh in background
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
