// Saves the tools for offline use and shows a small status pill.
(function () {
  if (!('serviceWorker' in navigator)) return;
  const pill = document.createElement('div');
  pill.id = 'offpill'; pill.setAttribute('role', 'status'); pill.setAttribute('aria-live', 'polite');
  const css = document.createElement('style');
  css.textContent = '#offpill{position:fixed;right:12px;bottom:12px;z-index:60;font:600 12px/1.3 system-ui,sans-serif;background:#1f2933;color:#fff;border-radius:999px;padding:7px 12px;box-shadow:0 2px 10px rgba(0,0,0,.25);max-width:80vw;transition:opacity .3s}#offpill.ok{background:#1e7d3a}#offpill.warn{background:#9a6700}#offpill.hide{opacity:0;pointer-events:none}@media print{#offpill{display:none}}';
  const show = (t, cls, hideAfter) => { pill.textContent = t; pill.className = cls || ''; if (!pill.isConnected) { document.head.appendChild(css); document.body.appendChild(pill); } if (hideAfter) setTimeout(() => pill.classList.add('hide'), hideAfter); };
  const offline = () => show('Offline: using the saved copy', 'warn');
  window.addEventListener('offline', offline);
  window.addEventListener('online', () => show('Back online', 'ok', 2500));
  window.addEventListener('load', async () => {
    if (!navigator.onLine) offline();
    let reg; try { reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' }); } catch (_) { return; }
    await navigator.serviceWorker.ready;
    const sw = () => navigator.serviceWorker.controller || (reg.active);
    navigator.serviceWorker.addEventListener('message', e => {
      const d = e.data || {};
      if (d.type === 'status') {
        if (localStorage.getItem('offline-saved') !== d.v && navigator.onLine) { show('Saving the tools for offline…', ''); sw().postMessage({ type: 'precache' }); }
      }
      if (d.type === 'progress') show(`Saving for offline… ${d.done}/${d.total}`, '');
      if (d.type === 'done') {
        if (d.login) show('Log in to the tools once while online so they can be saved for offline', 'warn', 9000);
        else if (d.fail) show(`Saved for offline, ${d.fail} file${d.fail > 1 ? 's' : ''} missed. It'll retry next time you're online.`, 'warn', 7000);
        else { localStorage.setItem('offline-saved', d.v); show('Ready to use offline ✓', 'ok', 4000); }
      }
    });
    const ask = () => { const w = sw(); if (w) w.postMessage({ type: 'status' }); };
    if (navigator.serviceWorker.controller) ask(); else navigator.serviceWorker.addEventListener('controllerchange', ask, { once: true }), setTimeout(ask, 1500);
  });
})();
