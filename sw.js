// Works offline: the whole app is cached on first visit.
// Change VERSION whenever any file changes, so installed copies update.
const VERSION = 'nazm-10';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest',
  'fonts/Vazirmatn-Regular.woff', 'fonts/Vazirmatn-Bold.woff',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-180.png'];

// On a weak connection one failed file must not cancel the update: try each again, and keep the finished ones for the next attempt.
async function get(c, f) {
  for (let i = 0; ; i++) {
    if (await c.match(f)) return;
    try {
      const r = await fetch(new Request(f, { cache: 'reload' })); if (!r.ok) throw new Error(f + ' ' + r.status);
      return await c.put(f, r);
    } catch (e) { if (i === 5) throw e; await new Promise(ok => setTimeout(ok, 500 * 2 ** i)); }
  }
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => get(c, f)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => keys.filter(k => k.startsWith('nazm-') && k !== VERSION))
    .then(old => Promise.all(old.map(k => caches.delete(k))).then(() => self.clients.claim()).then(() => old.length && self.clients.matchAll({ type: 'window' })))
    // After an update, show the new version at once. Not awaited: the reload itself waits for this step to finish.
    .then(pages => { for (const p of pages || []) p.navigate(p.url.split('#')[0]).catch(() => {}); }));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c =>
    c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))));
});
