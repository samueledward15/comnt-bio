// Comnt أحياء 3 ث service worker: network-first (every update shows up at once), cache as the offline fallback. Fonts are cache-first.
// Bump V when files change.
const V = 'comnt-bio-v25';
const SHELL = ['./', 'index.html', 'v1/', 'manifest.webmanifest', 'comnt/comnt-lesson.css', 'comnt/comnt-lesson.js', 'comnt/comnt-nav.css', 'comnt/comnt-nav.js', 'comnt/comnt-bidi.js', 'comnt/comnt-icons.js',
  'v1/comnt-nav/comnt-nav.css', 'v1/comnt-nav/comnt-nav.js', 'v1/comnt-bidi.js', 'v1/comnt-nav/comnt-icons.js', 'labs/auxin-engine.js', 'labs/bio-kit.js', 'labs/bio-kit.css', 'labs/organ-art.js', 'labs/real/orchid.jpg', 'labs/real/hands.jpg', 'labs/real/goiter.jpg', 'labs/real/follicles.jpg', 'labs/real/adrenal.jpg', 'labs/real/islet.jpg', 'labs/real/ovary.jpg', 'labs/hormone-engine.js', 'labs/hormone-kit.js', 'labs/pituitary-engine.js', 'labs/pituitary-kit.js', 'labs/thyroid-engine.js', 'labs/thyroid-kit.js', 'labs/adrenal-engine.js', 'labs/adrenal-kit.js', 'labs/pancreas-engine.js', 'labs/pancreas-kit.js', 'labs/chapter2-engine.js', 'labs/chapter2-kit.js', 'labs/support-engine.js', 'labs/support-kit.js', 'labs/real/stem.jpg', 'labs/real/pear.jpg', 'labs/bone-art.js', 'labs/skeleton-engine.js', 'labs/axial-kit.js', 'labs/real/chest.jpg', 'labs/real/scoliosis.jpg', 'labs/bone-art-limbs.js', 'labs/limbs-kit.js', 'labs/real/hip.jpg', 'labs/real/hand.jpg', 'labs/joints-engine.js', 'labs/bone-art-joints.js', 'labs/joints-kit.js', 'labs/plantmove-engine.js', 'labs/plantmove-kit.js', 'labs/bone-art-muscles.js', 'labs/sarcomere-engine.js', 'labs/muscle-kit.js', 'labs/nmj-engine.js', 'labs/nmj-kit.js', 'labs/contract-engine.js', 'labs/contract-kit.js', 'labs/real/links.jpg', 'labs/real/glycogen.jpg', 'labs/real/nmj.jpg', 'labs/real/vesicles.jpg', 'labs/real/fibers.jpg', 'labs/real/sarcomere.jpg', 'labs/real/tendril.jpg', 'labs/real/egeria.jpg', 'labs/real/knee.jpg', 'labs/real/suture.jpg', 'labs/exam-ch2.js', 'labs/exam-kit.js',
  'comnt/logo.svg', 'comnt/logo-reverse.svg', 'comnt/mint/wave.svg', 'comnt/mint/explain.svg', 'comnt/mint/tea.svg', 'comnt/mint/think.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  if (font) { e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); return res; }))); return; }
  e.respondWith(fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(u.pathname.startsWith('/v1') ? 'v1/' : 'index.html'))));
});
