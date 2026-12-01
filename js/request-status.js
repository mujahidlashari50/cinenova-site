/* CineNova — "My Requests" status tracker (user ko pata chale request accept hui ya nahi)
   Load AFTER /js/main.js:  <script defer src="/js/request-status.js"></script> */
(function () {
  var DB = 'https://cinenova-8987c-default-rtdb.firebaseio.com';
  var LS = 'cv_my_requests', POLL_MS = 90000, KEEP_DAYS = 14;
  var pending = null;

  function load() { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(LS, JSON.stringify(a.slice(0, 30))); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function val(id) { var e = document.getElementById(id); return e ? (e.value || '').trim() : ''; }
  function get(path, q) {
    return fetch(DB + '/' + path + '.json' + (q ? '?' + q : '')).then(function (r) { if (!r.ok) throw 0; return r.json(); });
  }

  /* ── 1) capture the request when user submits ── */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.cv-req-btn')) return;
    var t = val('cv-req-title');
    if (!t) return;
    pending = { title: t, year: val('cv-req-year'), ts: Date.now() };
    setTimeout(scanForKey, 3000);
  }, true);

  function add(key) {
    if (!pending) return;
    var a = load();
    if (key && a.some(function (x) { return x.key === key; })) { pending = null; return; }
    a.unshift({ key: key || null, title: pending.title, year: pending.year, ts: pending.ts, st: 'pending', seen: true });
    save(a); pending = null; render(); setTimeout(check, 4000);
  }

  // strategy A: REST push
  var of = window.fetch;
  if (of) window.fetch = function (u, o) {
    var p = of.apply(this, arguments);
    try {
      var url = String((u && u.url) || u);
      if (pending && /\/requests\.json/.test(url) && o && /POST/i.test(o.method || ''))
        p.then(function (r) { return r.clone().json(); }).then(function (d) { if (d && d.name) add(d.name); }).catch(function () {});
    } catch (e) {}
    return p;
  };
  // strategy B: Firebase SDK push()
  var tries = 0, iv = setInterval(function () {
    if (++tries > 40) clearInterval(iv);
    try {
      var R = firebase.database.Reference;
      if (R.prototype.__cv) { clearInterval(iv); return; }
      var op = R.prototype.push;
      R.prototype.push = function () {
        var ref = op.apply(this, arguments);
        try { if (pending && /\/requests\/?$/.test(this.toString())) add(ref.key); } catch (e) {}
        return ref;
      };
      R.prototype.__cv = 1; clearInterval(iv);
    } catch (e) {}
  }, 500);
  // strategy C: look it up by title
  function scanForKey() {
    if (!pending) return;
    get('requests', 'orderBy=%22%24key%22&limitToLast=12').then(function (d) {
      var hit = null;
      Object.keys(d || {}).forEach(function (k) {
        var r = d[k] || {};
        if (String(r.title || r.name || '').toLowerCase() === pending.title.toLowerCase()) hit = k;
      });
      add(hit);   // no key found -> still saved, shown as "sent"
    }).catch(function () { add(null); });
  }

  /* ── 2) status check ── */
  function slugLink(r) {
    if (!r.matchedKey) return Promise.resolve(null);
    return get('movies/' + encodeURIComponent(r.matchedKey) + '/seoSlug').then(function (s) {
      return '/?m=' + encodeURIComponent(s || r.matchedKey);
    }).catch(function () { return '/?m=' + encodeURIComponent(r.matchedKey); });
  }
  function check() {
    var a = load(), changed = false, jobs = [];
    var cutoff = Date.now() - KEEP_DAYS * 864e5;
    a = a.filter(function (x) { return !(x.final && x.ts < cutoff); });
    a.forEach(function (x) {
      if (!x.key || x.final) return;
      jobs.push(get('requests/' + encodeURIComponent(x.key)).then(function (r) {
        if (!r) return;
        var st = r.status || 'pending';
        if (st !== x.st) {
          x.st = st; changed = true;
          if (st === 'fulfilled' || st === 'rejected') { x.final = true; x.seen = false; x.note = r.rejectNote || ''; x.matchedKey = r.matchedKey || ''; }
        }
        if (st === 'fulfilled' && !x.link) return slugLink({ matchedKey: r.matchedKey }).then(function (l) { if (l) { x.link = l; changed = true; } });
      }).catch(function () {}));
    });
    Promise.all(jobs).then(function () {
      save(a);
      if (changed) render();
      var n = a.filter(function (x) { return x.final && !x.seen; })[0];
      if (n) snack(n);
    });
  }

  /* ── 3) UI ── */
  var LABEL = {
    pending: ['⏳', 'Pending', '#fbbf24'], importing: ['⚙️', 'Add ho rahi hai', '#60a5fa'],
    fulfilled: ['✅', 'Add ho gayi', '#4ade80'], rejected: ['❌', 'Available nahi', '#f87171']
  };
  function box() {
    var b = document.getElementById('cv-my-requests');
    if (b) return b;
    var host = document.getElementById('cv-req-msg');
    if (!host || !host.parentNode) return null;
    b = document.createElement('div'); b.id = 'cv-my-requests';
    b.style.cssText = 'margin-top:14px;text-align:left';
    host.parentNode.insertBefore(b, host.nextSibling);
    return b;
  }
  function render() {
    var b = box(); if (!b) return;
    var a = load();
    if (!a.length) { b.innerHTML = ''; return; }
    b.innerHTML = '<div style="font-weight:800;font-size:.9rem;margin-bottom:8px">📋 Meri Requests</div>' +
      a.slice(0, 10).map(function (x) {
        var L = LABEL[x.st] || (x.key ? LABEL.pending : ['📨', 'Bhej di gayi', '#9ca3af']);
        var extra = '';
        if (x.st === 'fulfilled') extra = x.link ? ' <a href="' + esc(x.link) + '" style="color:#4ade80;font-weight:700;text-decoration:underline">Dekho →</a>' : ' <span style="color:#888">(search karke dekho)</span>';
        if (x.st === 'rejected' && x.note) extra = '<div style="color:#888;font-size:.76rem;margin-top:2px">' + esc(x.note) + '</div>';
        return '<div style="padding:9px 11px;margin-bottom:6px;border:1px solid rgba(255,255,255,.08);border-radius:10px;background:rgba(255,255,255,.03)">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><span style="font-size:.88rem">' + esc(x.title) + (x.year ? ' (' + esc(x.year) + ')' : '') + '</span>' +
          '<span style="font-size:.78rem;color:' + L[2] + ';white-space:nowrap">' + L[0] + ' ' + L[1] + '</span></div>' + extra + '</div>';
      }).join('');
  }
  function snack(x) {
    var old = document.getElementById('cv-req-snack'); if (old) old.remove();
    var ok = x.st === 'fulfilled';
    var s = document.createElement('div'); s.id = 'cv-req-snack';
    s.style.cssText = 'position:fixed;left:12px;right:12px;bottom:16px;max-width:460px;margin:0 auto;z-index:9000;background:#1a1a1a;border:1px solid ' + (ok ? '#4ade80' : '#f87171') + ';color:#fff;padding:12px 14px;border-radius:12px;font-size:.88rem;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:0 8px 30px rgba(0,0,0,.6)';
    s.innerHTML = '<span>' + (ok ? '✅ Aapki request <b>' + esc(x.title) + '</b> add ho gayi!' : '❌ <b>' + esc(x.title) + '</b> abhi available nahi hai.') + '</span>' +
      '<span style="display:flex;gap:10px;align-items:center">' + (ok && x.link ? '<a href="' + esc(x.link) + '" style="color:#4ade80;font-weight:800">Dekho</a>' : '') + '<b id="cv-req-snack-x" style="cursor:pointer;padding:2px 6px">✕</b></span>';
    document.body.appendChild(s);
    function done() { var a = load(); a.forEach(function (y) { if (y.key === x.key && y.title === x.title) y.seen = true; }); save(a); s.remove(); }
    document.getElementById('cv-req-snack-x').onclick = done;
    setTimeout(done, 12000);
  }

  /* direct hook — main.js submitRequest() calls this with the new request key */
  window.cvTrackRequest = function (key, title, year) {
    if (!key) return;
    var a = load();
    if (a.some(function (x) { return x.key === key; })) return;
    a.unshift({ key: key, title: title, year: year || '', ts: Date.now(), st: 'pending', seen: true });
    save(a); pending = null; render(); setTimeout(check, 4000);
  };

  function init() {
    render(); setTimeout(check, 2500);
    setInterval(function () { if (!document.hidden) check(); }, POLL_MS);
    // request form main.js se baad me show hota hai — box dobara ensure karo
    setInterval(render, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
