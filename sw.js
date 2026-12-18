// Offline copy of the field tools. Saves every tool page + the files they need
// the first time someone opens the site online, then serves them with no internet.
const V = 'tools-2026-12-18a';
const PAGES = ['/', '/700/', '/800/', '/uhf/', '/vhf/', '/700-800/', '/uhf-vhf/', '/commission/', '/split/', '/split-dual/', '/anritsu/', '/report/', '/pretest/', '/calc/', '/practice/', '/bda/'];
const FILES = ['/offline.js', '/guides.js', '/report/banner.png', '/pretest/banner.png',
  '/report/ocr/tesseract.min.js', '/report/ocr/worker.min.js', '/report/ocr/eng.traineddata.gz','/report/pdf/pdf.min.mjs','/report/pdf/pdf.worker.min.mjs',
  '/report/ocr/tesseract-core-lstm.wasm.js', '/report/ocr/tesseract-core-simd-lstm.wasm.js', '/report/ocr/tesseract-core-relaxedsimd-lstm.wasm.js'];
const FONTS = ['https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap',
  'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=JetBrains+Mono:wght@500;600;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=IBM+Plex+Sans:wght@400;600&family=IBM+Plex+Mono:wght@500&display=swap'];
const C = 'tools-' + V;

self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('tools-') && k !== C) await caches.delete(k);
    await self.clients.claim();
  })());
});

const key = u => { const x = new URL(u, self.location.origin); return x.origin === self.location.origin ? x.pathname : x.href; };
async function grab(url, cache) {
  const same = url.startsWith('/');
  const res = await fetch(url, same ? { cache: 'reload', credentials: 'same-origin', redirect: 'manual' } : { mode: 'cors', cache: 'reload' });
  if (res.type === 'opaqueredirect' || res.status === 302 || res.status === 301) return 'login';
  if (!res.ok) return 'fail';
  await cache.put(key(url), res.clone());
  if (url.startsWith('https://fonts.googleapis.com')) {          // pull the font files the CSS points at
    const css = await res.text();
    for (const m of css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)) {
      try { const f = await fetch(m[1], { mode: 'cors' }); if (f.ok) await cache.put(m[1], f); } catch (_) {}
    }
  }
  return 'ok';
}
async function precache(client) {
  const cache = await caches.open(C);
  const all = [...PAGES, ...FILES, ...FONTS];
  let done = 0, login = 0, fail = 0;
  for (const u of all) {
    let r = 'fail'; try { r = await grab(u, cache); } catch (_) {}
    if (r === 'login') login++; else if (r === 'fail' && u.startsWith('/')) fail++;   // a missed web font isn't worth retrying over
    done++; client && client.postMessage({ type: 'progress', done, total: all.length });
  }
  client && client.postMessage({ type: 'done', v: V, login, fail });
}
self.addEventListener('message', e => {
  const d = e.data || {};
  if (d.type === 'status') e.source.postMessage({ type: 'status', v: V });
  if (d.type === 'precache') e.waitUntil(precache(e.source));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (same && url.pathname === '/sw.js') return;
  if (req.mode === 'navigate') {                                   // pages: fresh copy when online, saved copy when not
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok && res.type === 'basic' && same) { const c = await caches.open(C); c.put(url.pathname, res.clone()); }
        return res;
      } catch (_) {
        const c = await caches.open(C);
        let p = url.pathname; if (!p.endsWith('/') && !p.includes('.')) p += '/';
        return (await c.match(p)) || (await c.match('/')) ||
          new Response('<h1 style="font-family:sans-serif">You\'re offline</h1><p style="font-family:sans-serif">This page wasn\'t saved yet. Open the site once with internet so it can save the tools.</p>', { headers: { 'Content-Type': 'text/html' } });
      }
    })());
    return;
  }
  if (same || url.hostname.endsWith('gstatic.com') || url.hostname === 'fonts.googleapis.com') {   // files: saved copy first, then network
    e.respondWith((async () => {
      const c = await caches.open(C);
      const hit = await c.match(same ? url.pathname : req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok && (res.type === 'basic' || res.type === 'cors')) c.put(same ? url.pathname : req.url, res.clone());
        return res;
      } catch (_) { return new Response('', { status: 504 }); }
    })());
  }
});
