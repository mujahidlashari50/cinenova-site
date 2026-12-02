// CineNova image proxy:  /img?url=<encoded image url>&w=300
// Posters apne hi domain se aate hain (wsrv.nl / i.ibb.co ISP ya browser me block ho to bhi chalega).
// Cloudflare edge par 30 din cache hota hai.

const BAD_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.|\[)/i;
const OK_REFERER = /(^|\.)cinenova\.site$/i;

const tmdbSize = (w) => (w <= 185 ? 'w185' : w <= 342 ? 'w342' : w <= 500 ? 'w500' : 'w780');

export async function onRequest({ request }) {
  const u = new URL(request.url);

  // sirf apni site se use ho (hotlink / open-proxy se bachav)
  const ref = request.headers.get('Referer');
  if (ref) {
    try { if (!OK_REFERER.test(new URL(ref).hostname)) return new Response('Forbidden', { status: 403 }); } catch (e) {}
  }

  let target = u.searchParams.get('url') || '';
  const w = Math.min(parseInt(u.searchParams.get('w') || '300', 10) || 300, 1000);
  if (target.startsWith('//')) target = 'https:' + target;

  let t;
  try { t = new URL(target); } catch (e) { return new Response('Bad url', { status: 400 }); }
  if (!/^https?:$/.test(t.protocol) || BAD_HOST.test(t.hostname) || /^\d+\.\d+\.\d+\.\d+$/.test(t.hostname))
    return new Response('Bad url', { status: 400 });
  if (t.hostname.endsWith('wsrv.nl')) { const inner = t.searchParams.get('url'); if (inner) { try { t = new URL(inner); } catch (e) {} } }

  // TMDB: sahi size ki image seedha mangwao
  if (t.hostname === 'image.tmdb.org') t.pathname = t.pathname.replace(/\/t\/p\/(original|w\d+|h\d+)\//, '/t/p/' + tmdbSize(w) + '/');

  const headers = { 'User-Agent': 'Mozilla/5.0 (compatible; CineNovaImg/1.0)', Accept: 'image/avif,image/webp,image/*,*/*' };
  const base = { headers, cf: { cacheEverything: true, cacheTtl: 2592000 }, redirect: 'follow' };

  let r;
  try {
    // resize + webp try karo (Cloudflare Images/Transformations on ho to), warna original
    r = await fetch(t.toString(), { ...base, cf: { ...base.cf, image: { width: w, fit: 'scale-down', format: 'webp', quality: 80 } } });
    if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) throw 0;
  } catch (e) {
    try { r = await fetch(t.toString(), base); } catch (e2) { return new Response('Upstream error', { status: 502 }); }
  }
  const ct = r.headers.get('content-type') || '';
  if (!r.ok || !ct.startsWith('image/')) return new Response('Not an image', { status: 404 });

  return new Response(r.body, {
    status: 200,
    headers: {
      'Content-Type': ct,
      'Cache-Control': 'public, max-age=2592000, immutable',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
