/* 온도차 스튜디오 · greenhouse — 오프라인 앱 셸 서비스 워커 */
const CACHE = 'ondocha-greenhouse-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL).catch(function () { /* 일부 실패해도 설치는 계속 */ });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* 매주 새 손님이 추가되는 guests.json - 반드시 network-first (오프라인 때만 캐시) */
async function networkFirstGuests(request) {
  const cache = await caches.open(CACHE);
  const key = new URL('./guests.json', self.registration.scope).href;
  try {
    const res = await fetch(request.url, { cache: 'no-store' });
    if (res && res.ok) cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key);
    if (hit) return hit;
    return new Response(JSON.stringify({ guests: [] }), {
      status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
}

/* 나머지 앱 셸 - 캐시 먼저 주고, 뒤에서 조용히 새 버전으로 갱신 */
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  const network = fetch(request).then(function (res) {
    if (res && res.ok && res.type === 'basic') cache.put(request, res.clone());
    return res;
  }).catch(function () { return null; });
  if (hit) return hit;
  const fresh = await network;
  if (fresh) return fresh;
  const shell = await cache.match(new URL('./index.html', self.registration.scope).href);
  if (shell) return shell;
  return new Response('오프라인 상태예요. 인터넷에 연결한 뒤 다시 열어 주세요.', {
    status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/guests.json')) {
    event.respondWith(networkFirstGuests(req));
    return;
  }
  event.respondWith(staleWhileRevalidate(req));
});
