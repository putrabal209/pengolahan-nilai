/* Service Worker - Pengolahan Nilai Rapor. Hanya menyimpan berkas aplikasi, tidak menyentuh data pengguna. */
const SHELL = 'pnr-shell-v1', NEXT = 'pnr-next';
const FILES = ['index.html', 'manifest.json', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  'assets/icons/icon-maskable-512.png', 'assets/icons/apple-touch-icon.png'];
const url = f => new URL(f, self.registration.scope).href;
const buildOf = t => (t.match(/<meta name="pnr-build" content="([^"]*)"/) || [])[1];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES.map(f => new Request(url(f), { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  /* Hanya hapus cache milik aplikasi ini, bukan milik aplikasi lain di domain yang sama. */
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pnr-') && k !== SHELL && k !== NEXT)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  u.search = ''; u.hash = '';
  const isPage = r.mode === 'navigate' && (u.href === self.registration.scope || u.href === url('index.html'));
  if (!isPage && !FILES.some(f => url(f) === u.href)) return;
  const key = isPage ? url('index.html') : u.href;
  e.respondWith(caches.open(SHELL).then(c => c.match(key)).then(hit => hit || fetch(r)));
});
self.addEventListener('message', e => {
  const d = e.data || {}, src = e.source;
  const reply = type => src && src.postMessage({ type });
  if (d.type === 'check') {
    e.waitUntil((async () => {
      try {
        const res = await fetch(url('index.html'), { cache: 'no-store' });
        const b = res.ok ? buildOf(await res.clone().text()) : null;
        if (!b) return reply('offline');
        if (b === d.build) return reply('same');
        await (await caches.open(NEXT)).put(url('index.html'), res);
        reply('update');
      } catch (err) { reply('offline'); }
    })());
  }
  if (d.type === 'apply') {
    e.waitUntil((async () => {
      const n = await (await caches.open(NEXT)).match(url('index.html'));
      if (n) await (await caches.open(SHELL)).put(url('index.html'), n);
      await caches.delete(NEXT);
      reply('applied');
    })());
  }
});
