/* r56→r229：頁面先抓網路最新版（3 秒沒回應才用手機存的版本）；圖片字型快取跨版本保留 */
const V = 'v2026-10-13-450b458923-r512';
const P = self.registration.scope + '|';
const CORE = ['./', './index.html', './img/brand/hero.webp', './icon-192.png', './kb-lazy.json?v=d481c72517'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(P + 'core|' + V).then(c => c.addAll(CORE.map(x => new Request(x, {cache: 'reload'})))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(P) && k !== P + 'rt' && !k.endsWith(V)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const LAST = new Map();
function notify(){ self.clients.matchAll({type:'window'}).then(cs => cs.forEach(c => c.postMessage({t:'r20-new'}))); }
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (r.headers.has('range') || /\.(mp4|webm|m4a|mp3)$/i.test(new URL(r.url).pathname)) return; /*r264media*/
  const u = new URL(r.url);
  const scope = new URL(self.registration.scope);
  if (r.mode === 'navigate') {
    /* r229：先抓網路（有改才下載，沒改只回 304），3 秒內沒回應或離線才用手機存的版本 */
    const key = u.origin + u.pathname + (u.pathname.endsWith('/') ? 'index.html' : '');
    e.respondWith(caches.open(P + 'core|' + V).then(c => c.match(key).then(m => {
      const net = fetch(new Request(u.origin + u.pathname + u.search, {cache: 'no-cache', credentials: 'same-origin'})).then(res => {
        if (res.ok && res.type === 'basic') c.put(key, res.clone()).catch(() => {});
        return res;
      });
      if (!m) return net.catch(() => caches.match('./index.html').then(x => x || caches.match('./')));
      e.waitUntil(net.catch(() => {}));
      const late = new Promise(ok => setTimeout(() => ok(null), 3000));
      return Promise.race([net.catch(() => null), late]).then(res => (res && res.ok) ? res : m.clone());
    })));
    return;
  }
  if (/\/(xwdata\.js|xwkb\.json)$/.test(u.pathname) && u.searchParams.get('v')) { /*r274data*/
    /* r274：拆出去的商品資料與知識庫，網址帶版本 ?v=，有存就直接用（不在背景重抓 4MB）；存新版時刪掉同檔名的舊版 */
    e.respondWith(caches.open(P + 'rt').then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok) c.put(r, res.clone()).then(() => c.keys()).then(ks => ks.forEach(k => { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) c.delete(k); })).catch(() => {});
      return res;
    }))));
    return;
  }
  if (u.origin === scope.origin && /\.(js|json|css)$/.test(u.pathname) && !u.searchParams.get('v')) { /*r512fresh*/
    e.respondWith(caches.open(P + 'rt').then(c => c.match(r).then(m => {
      const net = fetch(new Request(r.url, {cache: 'no-cache', credentials: 'same-origin'})).then(res => { if (res.ok) c.put(r, res.clone()).catch(() => {}); return res; });
      if (!m) return net;
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => null), new Promise(ok => setTimeout(() => ok(null), 2500))]).then(res => (res && res.ok) ? res : m);
    })));
    return;
  }
  const same = u.origin === scope.origin;
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return;
  e.respondWith(caches.open(P + 'rt').then(c => c.match(r).then(m => {
    const f = fetch(r).catch(() => new Promise(ok => setTimeout(ok, 800)).then(() => fetch(r))).then(res => { if (res.ok && res.type !== 'opaque') c.put(r, res.clone()); return res; }).catch(() => m);
    if (m) { e.waitUntil(f.catch(() => {})); return m; }
    return f;
  })));
});
