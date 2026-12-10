/* === script === */
/* Sort time: admin edit pe updatedAt set hota hai => edited movie top par aati hai.
   addedAt (NEW badge / Today stats) change nahi hota. */
function cvSortTs(m){ var a = (m && m.addedAt) || 0, u = (m && m.updatedAt) || 0; return u > a ? u : a; }
document.documentElement.style.background='#141414';
document.documentElement.style.color='#e5e5e5';
try{document.body.classList.add('cv-booting');}catch(e){}

/* Anti-scrape / anti-AI surface (best-effort — public HTML fully lock nahi hota) */
(function cvAntiScrapeInit(){
  try {
    document.documentElement.setAttribute('data-nosnippet', 'true');
  } catch(e){}
  // Disable drag on posters (casual scrape)
  try {
    document.addEventListener('dragstart', function(e) {
      if (e.target && e.target.tagName === 'IMG') e.preventDefault();
    }, true);
  } catch(e2){}
  // Block common headless bot UAs from heavy UI (soft)
  try {
    var ua = navigator.userAgent || '';
    if (/GPTBot|ClaudeBot|CCBot|Google-Extended|Bytespider|PetalBot|DataForSeo|Scrapy/i.test(ua)) {
      document.documentElement.classList.add('cv-bot-ua');
    }
  } catch(e3){}
})();


/* === script === */
window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  // CWV: delay GA until idle so LCP / INP improve on mobile
  function _cvBootGtag(){
    try {
      gtag('js', new Date());
      gtag('config', 'G-N67Y5B8T2Z', { send_page_view: true, transport_type: 'beacon' });
    } catch (e) {}
  }
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(_cvBootGtag, { timeout: 4000 });
  } else {
    setTimeout(_cvBootGtag, 2500);
  }

function cvTrackEvent(name, params) {
  try {
    params = params || {};
    if (typeof gtag === 'function') gtag('event', name, params);
    if (typeof db !== 'undefined' && db) {
      var day = new Date().toISOString().slice(0, 10);
      db.ref('analytics/events/' + day + '/' + name).transaction(function(c){ return (c||0)+1; });
    }
  } catch (e) {}
}
function cvTrackVirtualPage(path, title) {
  try {
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_path: path || location.pathname,
        page_title: title || document.title
      });
    }
  } catch (e) {}
}
function cvCopyShareLink(url, movieId) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function() {
        if (typeof showStatus === 'function') showStatus('Link copied', '#46d369');
        else alert('Link copied');
      });
    } else {
      var i = document.createElement('input');
      i.value = url; document.body.appendChild(i); i.select();
      document.execCommand('copy'); i.remove();
      if (typeof showStatus === 'function') showStatus('Link copied', '#46d369');
    }
    cvTrackEvent('share', { method: 'copy', movie_id: movieId || '' });
  } catch (e) {}
}

/* === script === */
(function() {
  try {
    var ua = navigator.userAgent || '';
    var isIab = /FBAN|FBAV|FB_IAB|Instagram|Line\//i.test(ua);
    if (!isIab) return;
    if (sessionStorage.getItem('cv_iab_dismissed') === '1') return;
    document.addEventListener('DOMContentLoaded', function() {
      var b = document.getElementById('cv-iab-banner');
      if (b) b.style.display = 'flex';
    });
  } catch (e) {}
})();
function cvDismissIabBanner() {
  var b = document.getElementById('cv-iab-banner');
  if (b) b.style.display = 'none';
  try { sessionStorage.setItem('cv_iab_dismissed', '1'); } catch (e) {}
}
function cvOpenInBrowser() {
  var url = location.href;
  var ua = navigator.userAgent || '';
  var copied = false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { navigator.clipboard.writeText(url); copied = true; } catch (e) {}
  }
  if (/android/i.test(ua)) {
    // Android — Chrome mein force-open karne ka reliable tareeka
    var scheme = url.replace(/^https?:\/\//, '');
    location.href = 'intent://' + scheme + '#Intent;scheme=https;package=com.android.chrome;end';
    // Fallback agar Chrome install nahi hai
    setTimeout(function() {
      alert(copied ? 'Link copy ho gaya hai — apne browser app mein paste karke kholein.' : 'Apne browser app mein ye link paste karein:\n' + url);
    }, 1200);
  } else {
    // iOS mein reliable force-open possible nahi — link copy karke instructions dikhao
    alert('Upar right corner mein " ⋮ " ya "..." pe tap karke "Open in Safari/Browser" chunein.' + (copied ? '\n\nLink bhi copy ho gaya hai agar zarurat pade.' : '\n\nLink: ' + url));
  }
}

/* === script === */
(function(){
  function openSubcatDrawer(){
    var d=document.getElementById('cv-subcat-drawer');
    var o=document.getElementById('cv-subcat-overlay');
    if(d){d.classList.add('open');d.setAttribute('aria-hidden','false');}
    if(o) o.classList.add('open');
    try{cvScrollLock();}catch(e){}
  }
  function closeSubcatDrawer(){
    var d=document.getElementById('cv-subcat-drawer');
    var o=document.getElementById('cv-subcat-overlay');
    if(d){d.classList.remove('open');d.setAttribute('aria-hidden','true');}
    if(o) o.classList.remove('open');
    try{cvScrollUnlock();}catch(e){}
  }
  function bind(){
    var tog=document.getElementById('cv-subcat-toggle');
    var clo=document.getElementById('cv-subcat-close');
    var ov=document.getElementById('cv-subcat-overlay');
    if(tog) tog.addEventListener('click', openSubcatDrawer);
    if(clo) clo.addEventListener('click', closeSubcatDrawer);
    if(ov) ov.addEventListener('click', closeSubcatDrawer);
    document.querySelectorAll('.cv-subcat-item').forEach(function(btn){
      btn.addEventListener('click', function(){
        var cat=btn.getAttribute('data-cat');
        document.querySelectorAll('.cv-subcat-item').forEach(function(b){b.classList.remove('active');});
        btn.classList.add('active');
        document.querySelectorAll('#cv-subcats .cv-pill').forEach(function(p){
          p.classList.toggle('active', (p.getAttribute('data-cat')||'')===cat);
        });
        closeSubcatDrawer();
        if(typeof cvApplyFilter==='function'){
          cvApplyFilter(cat, false, btn);
        } else {
          var pill=document.querySelector('.cv-pill[data-cat="'+cat+'"]');
          if(pill) pill.click();
        }
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();

/* === script === */
(function(){try{
    var p=new URLSearchParams(location.search);
    if(p.get('cat')||p.get('genre')){
      ['cv-featured-wrap','cv-motd-outer','cv-ts-wrap','cv-trending-wrap','cv-ns-hero','cv-trailers-wrap','tmdb-slider-wrap'].forEach(function(id){
        var el=document.getElementById(id); if(el) el.style.display='none';
      });
      try{document.body.classList.add('cv-cat-view');document.body.classList.remove('cv-on-home');}catch(e2){}
      return;
    }
    if(localStorage.getItem('cv_fb_off')==='1'){document.getElementById('cv-featured-wrap').style.display='none';}
  }catch(e){}})();

/* === script === */
(function(){try{var p=new URLSearchParams(location.search);if(p.get('cat')||p.get('genre')){document.getElementById('cv-ns-hero').style.display='none';}}catch(e){}})();

/* === script === */
//<![CDATA[

// ══════════════════════════════════
// FIREBASE CONFIG (loaded dynamically - non-blocking)
// ══════════════════════════════════
var CV_SCHEMA_VERSION = '2026.09.14-panel-sync';
var firebaseConfig = {
  apiKey: "AIzaSyACX5MktMm99R2ThEbfrtwrh5ZAzT5tCM0",
  authDomain: "cinenova-8987c.firebaseapp.com",
  databaseURL: "https://cinenova-8987c-default-rtdb.firebaseio.com",
  projectId: "cinenova-8987c",
  storageBucket: "cinenova-8987c.firebasestorage.app",
  messagingSenderId: "387796185004",
  appId: "1:387796185004:web:080b4544e1fb53a1cd9409",
  measurementId: "G-N67Y5B8T2Z"
};

// db will be set after Firebase loads dynamically
var db = null;
var _cvFirebaseLoaded = false;

// ══════════════════════════════════
// 🐞 ERROR LOGGING SYSTEM
// Har JS error ya unhandled promise rejection Firebase 'errorLogs' me
// khud-ba-khud log ho jata hai — admin panel se dekha ja sakta hai.
// ══════════════════════════════════
window._cvErrorQueue = [];
window._cvErrorCount = 0;
var CV_MAX_ERRORS_PER_SESSION = 15;
var _cvSeenErrorMsgs = {};

function cvLogError(info) {
  try {
    var msgKey = (info.message || '') + '|' + (info.line || '');
    if (_cvSeenErrorMsgs[msgKey]) return; // same error dobara log na ho isi session me
    _cvSeenErrorMsgs[msgKey] = true;

    if (window._cvErrorCount >= CV_MAX_ERRORS_PER_SESSION) return;
    window._cvErrorCount++;

    var payload = {
      message: String(info.message || '').substring(0, 500),
      source: String(info.source || '').substring(0, 300),
      line: info.line || 0,
      col: info.col || 0,
      stack: String(info.stack || '').substring(0, 1500),
      url: String(location.href || '').substring(0, 300),
      ua: String(navigator.userAgent || '').substring(0, 300),
      ts: Date.now()
    };

    if (db) {
      db.ref('errorLogs').push(payload);
    } else {
      window._cvErrorQueue.push(payload);
    }
  } catch (e) {}
}

window.addEventListener('error', function(e) {
  // Cross-origin/ad scripts se aane wali generic "Script error." (koi useful
  // detail nahi hoti) ko skip karo — sirf noise hoti hai, kabhi trace nahi ho sakti.
  if (e.message === 'Script error.' || e.message === 'Script error') return;

  // Facebook/Instagram in-app browser (iabjs://) apna internal performance
  // logger crash karta hai jab tab background/foreground hota hai — yeh
  // uss app ka apna bug hai, humari site se koi lena dena nahi, user ko
  // kuch dikhta bhi nahi. Sirf Error Logs mein noise banata tha, ab skip.
  if (e.filename && e.filename.indexOf('iabjs://') === 0) return;
  if (e.message && e.message.indexOf('postMessage: Java object is gone') > -1) return;

  // Slow/flaky network (2G/3G/interrupted connection) par kabhi kabhi
  // poora page load hone se pehle hi ruk jata hai — beech mein kata hua
  // <script> tag milta hai jo genuinely invalid JS hota hai. Ye humari
  // coding ki galti nahi, client ke network ka side-effect hai. Koi
  // stack trace nahi hoti asli bug ke ulat — isliye safely skip.
  var isTruncationNoise = !(e.error && e.error.stack) && (
    e.message === 'Uncaught SyntaxError: Unexpected end of input' ||
    e.message === 'Uncaught SyntaxError: Invalid or unexpected token' ||
    e.message === 'SyntaxError: Unexpected end of input' ||
    e.message === 'SyntaxError: Invalid or unexpected token'
  );
  if (isTruncationNoise) return;

  var isOwnSite = e.filename && e.filename.indexOf(location.hostname) > -1;
  cvLogError({
    message: (isOwnSite || !e.filename ? '' : '[3rd-party script] ') + e.message,
    source: e.filename || '(no source — inline handler ya external script)',
    line: e.lineno,
    col: e.colno,
    stack: e.error && e.error.stack
  });
});

window.addEventListener('unhandledrejection', function(e) {
  var reason = e.reason;
  cvLogError({
    message: 'UnhandledRejection: ' + (reason && reason.message ? reason.message : String(reason)),
    stack: reason && reason.stack
  });
});

function cvFlushErrorQueue() {
  if (!db || !window._cvErrorQueue.length) return;
  window._cvErrorQueue.forEach(function(payload) {
    db.ref('errorLogs').push(payload);
  });
  window._cvErrorQueue = [];
}

// ══════════════════════════════════
// 🛟 STUCK-ON-LOADING FIX
// Agar Firebase SDK hi load na ho (blocked/slow network, corporate/mobile
// firewall jo gstatic.com aur jsdelivr.net dono block kar de) to pehle
// _cvOnFirebaseReady() KABHI call hi nahi hoti thi — matlab poori site
// skeleton (grey boxes) pe hamesha ke liye atki reh jati thi, koi error
// ya Reload option kabhi nahi dikhta tha. Ab agar 12 second ke andar
// Firebase load na ho, ya CDN attempts pehle hi fail ho jayein, to turant
// user ko clear "Reload" message dikha dete hain — skeleton par atakna
// band.
// ══════════════════════════════════
window._cvLoadFailureShown = false;
function cvShowLoadFailure() {
  if (window._cvLoadFailureShown) return;
  if (window._cvFirebaseLoaded) return; // load ho chuka, kuch mat karo
  window._cvLoadFailureShown = true;
  var msg = '<div class="cv-empty"><p>⚡</p><p>Site load nahi ho saka<br/><small style="color:#7d7d7d">Apna internet connection check karein — <a href="javascript:location.reload()" style="color:#e50914">Reload karein</a></small></p></div>';
  try {
    var grid = document.getElementById('cv-grid');
    if (grid && !grid.children.length) grid.innerHTML = msg;
  } catch(e) {}
  try {
    var uhSkel = document.querySelector('.cv-uh-skel');
    if (uhSkel && uhSkel.parentElement) uhSkel.parentElement.innerHTML = '<div style="padding:16px;color:#777;font-size:0.8rem;text-align:center;width:100%">Load nahi hua — <a href="javascript:location.reload()" style="color:#e50914">Reload</a></div>';
  } catch(e) {}
  try { var nsHero = document.getElementById('cv-ns-hero'); if (nsHero) nsHero.style.display = 'none'; } catch(e) {}
  try { var featuredWrap = document.getElementById('cv-featured-wrap'); if (featuredWrap) featuredWrap.style.display = 'none'; } catch(e) {}
}
setTimeout(function() {
  if (!window._cvFirebaseLoaded) cvShowLoadFailure();
}, 12000);

// Load Firebase scripts dynamically (non-render-blocking)
(function() {
  function _cvLoadScript(src, cb) {
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = cb;
    s.onerror = cb; // continue even if error
    document.head.appendChild(s);
  }
  // International region fallback: try gstatic first, then jsDelivr CDN
  var _fbCDN1 = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js';
  var _fbCDN2 = 'https://cdn.jsdelivr.net/npm/firebase@10.14.1/firebase-app-compat.min.js';
  function _cvLoadFirebaseWithFallback(url, fallback, cb) {
    var done = false;
    var s = document.createElement('script');
    s.src = url;
    s.async = false;
    var timer = setTimeout(function() {
      if (done) return;
      done = true;
      document.head.removeChild(s);
      var s2 = document.createElement('script');
      s2.src = fallback;
      s2.async = false;
      s2.onload = cb; s2.onerror = cb;
      document.head.appendChild(s2);
    }, 5000);
    s.onload = function() { if (done) return; done = true; clearTimeout(timer); cb(); };
    s.onerror = function() { if (done) return; done = true; clearTimeout(timer);
      var s2 = document.createElement('script');
      s2.src = fallback; s2.async = false;
      s2.onload = cb; s2.onerror = cb;
      document.head.appendChild(s2);
    };
    document.head.appendChild(s);
  }
  _cvLoadFirebaseWithFallback(_fbCDN1, _fbCDN2, function() {
    try {
      if (typeof firebase !== 'undefined' && !firebase.apps.length) firebase.initializeApp(firebaseConfig);
    } catch(e) {}
    if (typeof firebase === 'undefined') { cvShowLoadFailure(); return; } // dono CDN fail — turant bata do
    // Database SDK only — earning/auth system removed
    _cvLoadFirebaseWithFallback('https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js','https://cdn.jsdelivr.net/npm/firebase@10.14.1/firebase-database-compat.min.js', function() {
      try {
        if (typeof firebase !== 'undefined' && typeof firebase.database === 'function') {
          db = firebase.database();
          _cvFirebaseLoaded = true;
          cvFlushErrorQueue();
          if (typeof _cvOnFirebaseReady === 'function') _cvOnFirebaseReady();
        } else {
          cvShowLoadFailure();
        }
      } catch(e) { cvShowLoadFailure(); }
    });
  });
})();

// ── STATUS (only show if not empty) ──
function showStatus(msg, color) {
  var el = document.getElementById('cv-status-bar');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cv-status-bar';
    el.style.cssText = 'position:fixed;bottom:calc(var(--bottom-nav-h,0px) + 18px);left:50%;transform:translateX(-50%);z-index:979;padding:10px 18px;border-radius:999px;font-size:0.78rem;font-weight:650;transition:opacity 0.25s ease,transform 0.25s ease;pointer-events:none;background:rgba(18,18,18,0.94);box-shadow:0 8px 28px rgba(0,0,0,0.5);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);max-width:90vw;text-align:center;opacity:0;';
    document.body.appendChild(el);
  }
  if (!msg) { el.style.opacity = '0'; return; }
  var c = color || '#e5e5e5';
  el.style.border = '1px solid ' + c;
  el.style.color = c;
  el.style.opacity = '1';
  el.textContent = msg;
  clearTimeout(el._t);
  el._t = setTimeout(function() { el.style.opacity = '0'; }, 2800);
}

// ══════════════════════════════════
// STATE
// ══════════════════════════════════
var allData = [];

// Category pretty-URL: body class ASAP (featured/coming-soon hide before paint)
(function(){
  try {
    var p = (location.pathname || '/').toLowerCase();
    if (p.indexOf('/category/') === 0 || p.indexOf('/genre/') === 0) {
      document.documentElement.classList.add('cv-cat-view');
      if (document.body) {
        document.body.classList.add('cv-cat-view');
        document.body.classList.remove('cv-on-home');
      } else {
        document.addEventListener('DOMContentLoaded', function(){
          document.body.classList.add('cv-cat-view');
          document.body.classList.remove('cv-on-home');
        });
      }
    }
  } catch (e) {}
})();


// ══ Mobile scroll lock helpers (modal/player only) ══
function cvScrollLock() {
  try {
    if (document.documentElement.classList.contains('cv-scroll-lock')) return;
    var sb = window.innerWidth - document.documentElement.clientWidth;
    if (sb < 0) sb = 0;
    document.documentElement.classList.add('cv-scroll-lock');
    document.documentElement.style.setProperty('--cv-sbw', sb + 'px');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = sb ? (sb + 'px') : '';
    // prevent iOS/Android body bounce shift
    document.body.style.touchAction = 'none';
  } catch (e) {}
}
function cvScrollUnlock() {
  try {
    var modal = document.getElementById('cv-modal');
    var player = document.getElementById('cv-player');
    var dl = document.getElementById('cv-dl-popup');
    var search = document.getElementById('cv-search-overlay');
    var still =
      (modal && modal.classList.contains('open')) ||
      (player && player.classList.contains('open')) ||
      (dl && dl.classList.contains('open')) ||
      (search && search.classList.contains('open') && getComputedStyle(search).display !== 'none');
    if (still) return;
    document.documentElement.classList.remove('cv-scroll-lock');
    document.documentElement.style.removeProperty('--cv-sbw');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.touchAction = '';
  } catch (e) {}
}
// Safety: page load + har 3s soft check (stuck lock hatao)
(function(){
  function safeUnlock(){ try { cvScrollUnlock(); } catch(e){} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', safeUnlock);
  else safeUnlock();
  setTimeout(safeUnlock, 800);
  setTimeout(safeUnlock, 2500);
  try {
    document.addEventListener('visibilitychange', function(){
      if (!document.hidden) safeUnlock();
    });
  } catch(e){}
})();

var selCat = 'all';
var selGenre = ''; // genre filter: '' means no genre filter
var selLang = '';  // language badge filter: '' = off, 'english' ya 'hindi' — sirf badge-grid se set hota hai, koi alag UI nahi
var selYear = '';  // year filter: '' = all years, '2026' etc.
var searchQ = '';
// EMPTY-STATE FLASH FIX: Firebase se pehla response aane se pehle agar
// koi category/genre select ho jaye (jaise direct ?cat=xyz URL open karne
// par), to allData abhi khaali hoti hai — pehle isse "No movies found /
// Add data in Firebase" wala galat error dikh jata tha 2-3 second ke liye,
// phir data aate hi sahi movies show hoti thin. Ab jab tak pehla Firebase
// response nahi aata (ya category ki saari pages load nahi ho jatin),
// error ki jagah skeleton (loading) dikhega.
var cvFirstResponseReceived = false;

// ══════════════════════════════════
// Year / Quality filter bar (professional)
// ══════════════════════════════════
var _cvAdvQuality = '';
function cvMovieYear(m) {
  if (!m) return '';
  var y = String(m.year || m.releaseYear || m.release_date || '').replace(/\D/g, '').substring(0, 4);
  if (/^(19|20)\d{2}$/.test(y)) return y;
  var t = String(m.title || m.name || '');
  var tm = t.match(/\b((?:19|20)\d{2})\b/);
  return tm ? tm[1] : '';
}
function cvRefreshAdvanceFilterOptions() {
  var ySel = document.getElementById('cv-filter-year');
  var qSel = document.getElementById('cv-filter-quality');
  if (!ySel || !qSel) return;
  var data = (typeof allData !== 'undefined' && allData) ? allData : [];
  var years = {};
  data.forEach(function(m) {
    if (!m) return;
    var y = cvMovieYear(m);
    if (y) years[y] = (years[y] || 0) + 1;
  });
  var prevY = ySel.value || '';
  var prevQ = qSel.value || '';
  ySel.innerHTML = '<option value="">Year — All</option>';
  Object.keys(years).sort().reverse().forEach(function(y) {
    var o = document.createElement('option');
    o.value = y;
    o.textContent = y + ' (' + years[y] + ')';
    ySel.appendChild(o);
  });
  // Site pe mostly 1080p — sirf 1080p option
  qSel.innerHTML = '<option value="">Quality — All</option>'
    + '<option value="1080p">1080p</option>';
  if (prevY && years[prevY]) ySel.value = prevY;
  else { ySel.value = ''; if (typeof selYear !== 'undefined') selYear = ''; }
  if (prevQ === '1080p') qSel.value = '1080p';
  else { qSel.value = ''; _cvAdvQuality = ''; }
}
function cvStyleAdvFilters(bar) {
  if (!bar) return;
  var w = (typeof window !== 'undefined') ? window.innerWidth : 900;
  var mobile = w < 600;
  var desk = w >= 900;
  // padding = movie grid jaisa (cards ke left edge se align)
  var padL = mobile ? '10px' : (desk ? '20px' : '14px');
  var padR = padL;
  try {
    var grid = document.getElementById('cv-grid');
    if (grid) {
      var cs = window.getComputedStyle(grid);
      if (cs.paddingLeft) padL = cs.paddingLeft;
      if (cs.paddingRight) padR = cs.paddingRight;
    }
  } catch (eP) {}
  bar.style.cssText = [
    'display:flex',
    'flex-direction:row',
    'flex-wrap:nowrap',
    'align-items:center',
    'justify-content:' + (desk ? 'center' : 'flex-start'),
    'gap:' + (mobile ? '6px' : '12px'),
    'width:100%',
    'max-width:100%',
    'box-sizing:border-box',
    'padding:10px ' + padR + ' 8px ' + padL,
    'margin:0',
    'background:transparent',
    'overflow-x:auto',
    '-webkit-overflow-scrolling:touch'
  ].join(';');
  var selCss = [
    'flex:0 0 auto',
    'width:' + (mobile ? 'auto' : (desk ? '150px' : '130px')),
    'min-width:' + (mobile ? '88px' : '120px'),
    'max-width:' + (mobile ? '130px' : '160px'),
    'background:#161616',
    'color:#eee',
    'border:1px solid #2a2a2a',
    'border-radius:999px',
    'padding:' + (mobile ? '8px 24px 8px 10px' : '10px 32px 10px 14px'),
    'font-size:' + (mobile ? '0.72rem' : '0.85rem'),
    'font-weight:600',
    'cursor:pointer',
    'appearance:none',
    '-webkit-appearance:none'
  ].join(';');
  var btnCss = [
    'flex:0 0 auto',
    'background:#161616',
    'color:#999',
    'border:1px solid #2a2a2a',
    'border-radius:999px',
    'padding:' + (mobile ? '8px 12px' : '10px 16px'),
    'font-size:' + (mobile ? '0.72rem' : '0.82rem'),
    'font-weight:700',
    'cursor:pointer',
    'white-space:nowrap'
  ].join(';');
  bar.querySelectorAll('select.cv-adv-select').forEach(function(el) {
    el.style.cssText = selCss;
  });
  bar.querySelectorAll('button.cv-adv-reset').forEach(function(el) {
    el.style.cssText = btnCss;
  });
}
function cvInitAdvanceFilters() {
  var host = document.getElementById('cv-grid');
  if (!host || !host.parentNode) return;
  var bar = document.getElementById('cv-adv-filters');
  if (bar) {
    try {
      bar.querySelectorAll('.cv-adv-label').forEach(function(n){ n.remove(); });
      var inner = bar.querySelector('.cv-adv-filters-inner');
      if (inner) {
        while (inner.firstChild) bar.insertBefore(inner.firstChild, inner);
        inner.remove();
      }
    } catch (eClr) {}
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'cv-adv-filters';
    bar.className = 'cv-adv-filters';
    bar.innerHTML =
      '<select id="cv-filter-year" class="cv-adv-select" aria-label="Year"><option value="">Year — All</option></select>' +
      '<select id="cv-filter-quality" class="cv-adv-select" aria-label="Quality"><option value="">Quality — All</option></select>' +
      '<button type="button" class="cv-adv-reset" id="cv-filter-reset">Reset</button>';
    host.parentNode.insertBefore(bar, host);
    var ySel = document.getElementById('cv-filter-year');
    var qSel = document.getElementById('cv-filter-quality');
    ySel.onchange = function() {
      if (typeof selYear !== 'undefined') selYear = ySel.value || '';
      cvApplyAdvanceFilters();
    };
    qSel.onchange = function() {
      _cvAdvQuality = this.value || '';
      cvApplyAdvanceFilters();
    };
    document.getElementById('cv-filter-reset').onclick = function() {
      if (typeof selYear !== 'undefined') selYear = '';
      _cvAdvQuality = '';
      ySel.value = '';
      qSel.value = '';
      cvApplyAdvanceFilters();
    };
  }
  // Ensure bar is directly above grid (not stuck elsewhere)
  try {
    if (bar.parentNode !== host.parentNode || bar.nextElementSibling !== host) {
      host.parentNode.insertBefore(bar, host);
    }
  } catch (eMove) {}
  cvStyleAdvFilters(bar);
  cvRefreshAdvanceFilterOptions();
  try { cvUpdateAdvFiltersVisibility(); } catch (eV) {}
}
function cvUpdateAdvFiltersVisibility() {
  try {
    var bar = document.getElementById('cv-adv-filters');
    if (!bar) return;
    var onHome = (!selCat || selCat === 'all') && !selGenre;
    try {
      var path = (location.pathname || '/').toLowerCase();
      if (path.indexOf('/category/') === 0 || path.indexOf('/genre/') === 0) onHome = false;
    } catch (e) {}
    if (onHome) {
      bar.style.display = 'none';
      bar.setAttribute('hidden', 'hidden');
    } else {
      bar.style.display = 'flex';
      bar.removeAttribute('hidden');
    }
  } catch (e2) {}
}

function cvApplyAdvanceFilters() {
  try {
    if (typeof cvTrackEvent === 'function') {
      cvTrackEvent('filter_use', { year: (typeof selYear!=='undefined'?selYear:'') || 'all', quality: _cvAdvQuality || 'all' });
    }
    if (typeof renderGrid === 'function') renderGrid(true);
    else if (typeof applyFilters === 'function') applyFilters();
    // visual fallback on current cards
    var grid = document.getElementById('cv-grid');
    if (!grid) return;
    grid.querySelectorAll('.cv-card').forEach(function(card) {
      var key = card.getAttribute('data-key');
      if (!key) return;
      var m = (allData || []).find(function(x){ return x._key === key; });
      if (!m) return;
      var show = true;
      if (typeof selYear !== 'undefined' && selYear) {
        var y = (typeof cvMovieYear === 'function') ? cvMovieYear(m) : String(m.year || '').replace(/\D/g,'').substring(0,4);
        if (y !== selYear) show = false;
      }
      if (show && _cvAdvQuality) {
        var blob = (String(m.quality||'') + ' ' + String(m.title||'') + ' ' +
          (m.download1080p ? '1080p ' : '') + (m.download720p ? '720p ' : '') +
          (m.download480p ? '480p ' : '') + (m.download4k ? '4k ' : '')).toLowerCase();
        if (_cvAdvQuality === '4k') { if (!/4k|2160/.test(blob)) show = false; }
        else if (blob.indexOf(_cvAdvQuality) < 0) show = false;
      }
      card.style.display = show ? '' : 'none';
    });
  } catch (e) {}
}
try {
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(cvInitAdvanceFilters, 800);
    setTimeout(cvInitAdvanceFilters, 2500);
    setTimeout(cvRefreshAdvanceFilterOptions, 6000);
  });
} catch (e) {}



// ══════════════════════════════════
// ADULT 18+ AGE-GATE
// ══════════════════════════════════
// ── CATEGORY NORMALIZE ──
// Admin panel kabhi display name save karta hai ("Philippines Movies"),
// kabhi slug ("philippines"). Theme pills hamesha slug use karti hain.
// Is function se dono forms ek standard slug ban jati hain taake filter
// + group match sahi chale aur 291 posts sirf 2 na dikhein.
function cvNormalizeCategory(raw) {
  if (!raw) return '';
  var c = String(raw).toLowerCase().trim()
    .replace(/[–—−]/g, '-')
    .replace(/[_\/|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  var slug = c.replace(/\s+/g, '_');
  var compact = c.replace(/\s+/g, '');

  // Adult family (panel labels + slugs + common variants)
  if (compact.indexOf('philippines') === 0 || compact.indexOf('philipine') === 0 ||
      c === 'philippines' || c === 'philippines movies' || c === 'philippine movies' ||
      slug === 'philippines_movies' || slug === 'philippines') {
    return 'philippines';
  }
  if (compact.indexOf('hotshort') === 0 || c.indexOf('hot short') === 0 ||
      slug === 'hot_short_hindi' || slug === 'hot_short_movies_hindi_dubbed' ||
      slug === 'hot_short_movies' || c === 'hot short movies hindi dubbed') {
    return 'hot_short_hindi';
  }
  if (c === 'short films' || c === 'adult short film' || c === 'adult short films' ||
      slug === 'short_films' || compact === 'shortfilms') {
    return 'short_films';
  }
  if (c === 'adult hindi' || slug === 'adult_hindi' || compact === 'adulthindi') return 'adult_hindi';
  if (c === 'adult english' || slug === 'adult_english' || compact === 'adultenglish') return 'adult_english';
  if (c === 'hot series' || slug === 'hot_series' || compact === 'hotseries') return 'hot_series';
  if (c === 'vivamax' || slug === 'vivamax') return 'vivamax';
  if (c === 'adult' || c === 'adult movies' || c === '18+' || compact === 'adultmovies' || slug === 'adult_movies') {
    return 'adult';
  }

  // Non-adult common aliases (panel display name → theme slug)
  if (c === 'hollywood dubbed' || slug === 'hollywood_dubbed') return 'hindi_dubbed';
  if (c === 'english movies' || slug === 'english_movies' || compact === 'englishmovies') return 'english_movies';
  if (c === 'hindi dubbed' || slug === 'hindi_dubbed' || compact === 'hindidubbed') return 'hindi_dubbed';
  if (c === 'dual audio' || slug === 'dual_audio' || compact === 'dualaudio') return 'dual_audio';
  if (c === 'south hindi' || c === 'south hindi dubbed' || slug === 'south_hindi') return 'south_hindi';
  // Panel in sab ko South Hindi Dubbed me ginta hai — site bhi wahi kare (warna 671 posts gayab thin)
  if (c === 'tamil/telugu' || c === 'tamil telugu' || slug === 'tamil_telugu' ||
      slug === 'south' || slug === 'south_indian' || c === 'south indian' ||
      slug === 'tamil' || slug === 'telugu' || slug === 'tollywood') return 'south_hindi';
  if (c === 'bollywood hindi' || slug === 'bollywood_hindi') return 'bollywood_hindi';
  if (c === 'anime hindi' || c === 'anime hindi dubbed' || slug === 'anime_hindi') return 'anime_hindi';
  if (c === 'web series' || c === 'web-series' || slug === 'webseries' || slug === 'web_series') return 'webseries';
  if (c === 'web series hindi' || c === 'web-series hindi dubbed' || slug === 'webseries_hindi') return 'webseries_hindi';
  // K-Drama family → always kdrama_hindi (panel + theme same slug)
  if (c === 'k drama' || c === 'k-drama' || slug === 'kdrama' || slug === 'k_drama' ||
      c === 'k drama hindi' || c === 'k-drama hindi dubbed' || slug === 'kdrama_hindi' ||
      c === 'k-drama hindi' || compact === 'kdramahindi' || compact === 'kdrama' ||
      c.indexOf('k-drama') >= 0 || c.indexOf('k drama') >= 0 || slug.indexOf('kdrama') >= 0) {
    return 'kdrama_hindi';
  }

  // Already a clean slug (underscores) → return as-is
  return slug;
}


function cvAllowAdultContent() {
  // Section OFF → kabhi adult mat dikhao (verified ho to bhi)
  if (window._cvAdultSectionEnabled === false) return false;
  try { return localStorage.getItem('cv_adult_verified') === '1'; } catch (e) { return false; }
}
function cvIsAdultSectionEnabled() {
  return window._cvAdultSectionEnabled !== false;
}
function cvApplyAdultSectionVisibility() {
  var on = cvIsAdultSectionEnabled();
  try {
    document.documentElement.classList.toggle('cv-adult-off', !on);
    document.body.classList.toggle('cv-adult-off', !on);
  } catch (e) {}
  // Hide every adult nav / pill / mobile drawer / dropdown
  try {
    var sel = [
      '.cv-pill[data-cat="adult"]',
      '.cv-pill[data-cat="group:adult"]',
      '.cv-pill[data-cat="philippines"]',
      '.cv-pill[data-cat="hot_short_hindi"]',
      '.cv-pill[data-cat="adult_hindi"]',
      '.cv-pill[data-cat="adult_english"]',
      '.cv-pill[data-cat="hot_series"]',
      '.cv-pill[data-cat="vivamax"]',
      '.cv-pill[data-cat="short_films"]',
      '.cv-subcat-adult',
      '.cv-subcat-item.cv-subcat-adult',
      '.cv-subcat-item[data-cat="group:adult"]',
      '.cv-subcat-item[data-cat="philippines"]',
      '.cv-subcat-item[data-cat="hot_short_hindi"]',
      '.cv-cat-sub-item[data-cat="group:adult"]',
      '.cv-cat-parent-adult',
      '.cv-cat-parent[data-group="adult"]',
      '[data-group="adult"]',
      '#cv-nav-adult',
      '.cv-adult-nav',
      'a[href*="category/adult"]',
      'a[href*="category/philippines"]',
      'a[href*="category/hot-short"]',
      'a[href*="category/vivamax"]'
    ].join(',');
    document.querySelectorAll(sel).forEach(function(el) {
      el.style.display = on ? '' : 'none';
      if (!on) el.setAttribute('hidden', 'hidden');
      else el.removeAttribute('hidden');
    });
    // Mobile drawer group header "🔞 ADULT"
    document.querySelectorAll('.cv-subcat-group').forEach(function(g) {
      var tx = (g.textContent || '').toLowerCase();
      if (tx.indexOf('adult') >= 0 || tx.indexOf('18+') >= 0) {
        g.style.display = on ? '' : 'none';
        if (!on) g.setAttribute('hidden', 'hidden');
        else g.removeAttribute('hidden');
      }
    });
  } catch (e2) {}
  // Footer adult links
  try {
    document.querySelectorAll('a[href*="/category/adult"], a[href*="philippines"], a[href*="hot-short"], a[href*="vivamax"]').forEach(function(a) {
      if (!on) { a.style.display = 'none'; a.setAttribute('hidden','hidden'); }
      else { a.style.display = ''; a.removeAttribute('hidden'); }
    });
  } catch (e3) {}
  // If currently viewing adult cat while OFF → force home
  if (!on) {
    var adultCats = {adult:1,'group:adult':1,philippines:1,hot_short_hindi:1,short_films:1,adult_hindi:1,adult_english:1,hot_series:1,vivamax:1};
    if (adultCats[selCat]) {
      try {
        if (typeof cvApplyFilter === 'function') cvApplyFilter('all');
        else if (typeof applyFilter === 'function') applyFilter('all');
        else { selCat = 'all'; if (typeof renderGrid === 'function') renderGrid(true); }
      } catch (e4) {}
    }
    try { hideAdultGate(); } catch (e5) {}
  }
  // Re-render grid without adult
  try {
    if (typeof renderGrid === 'function') renderGrid(true, true);
    if (typeof buildFeatured === 'function') buildFeatured();
    if (typeof cvBuildMotd === 'function' && window._cvMotdEnabled) cvBuildMotd();
  } catch (e6) {}
}

function cvIsAdultItem(m) {
  if (!m) return false;
  var cat = typeof cvNormalizeCategory === 'function' ? cvNormalizeCategory(m.category) : String(m.category || '').toLowerCase();
  if (['adult','short_films','philippines','hot_short_hindi','adult_hindi','adult_english','hot_series','vivamax'].indexOf(cat) >= 0) return true;
  try {
    if (m.isAdult === true || m.adult === true || m.nsfw === true) return true;
    var tt = String(m.title || '').toLowerCase();
    if (/(18\+|xxx|nsfw|erotic|sex\s*(and|&)?\s*games|seriously\s*single|vivamax|hot\s*short)/i.test(tt)) return true;
  } catch (e) {}
  return false;
}
function cvIsAdultVerified() {
  try { return localStorage.getItem('cv_adult_verified') === '1'; } catch (e) { return false; }
}
function cvSetAdultVerified(uid, email) {
  try {
    localStorage.setItem('cv_adult_verified', '1');
    localStorage.setItem('cv_adult_verified_meta', JSON.stringify({ uid: uid || '', email: email || '', ts: Date.now() }));
  } catch (e) {}
  // Audit trail — Firebase mein bhi log karo (best-effort, silently fail ho sakta hai)
  try {
    if (db && uid) {
      db.ref('adultVerifications/' + uid).set({ email: email || '', ts: Date.now(), ua: navigator.userAgent || '' }).catch(function(){});
    }
  } catch (e) {}
  cvUpdateAdultBadge();
}
// ✅ Header mein "18+ Verified" badge dikhata/chhupata hai — user ko pata
// chalta hai ke wo verified hai, aur wahin se logout bhi kar sakta hai.
function cvUpdateAdultBadge() {
  var badge = document.getElementById('cv-adult-verified-badge');
  if (!badge) return;
  // Always hide — keeps mobile nav clean (adult gate still works)
  badge.style.display = 'none';
}
function cvAdultLogoutPrompt() {
  if (!confirm('18+ verification hata di jaye? Dobara Adult section kholne ke liye verify karna padega.')) return;
  try {
    localStorage.removeItem('cv_adult_verified');
    localStorage.removeItem('cv_adult_verified_meta');
  } catch (e) {}
  cvUpdateAdultBadge();
  // Agar user abhi Adult category dekh raha hai, wapis Home bhej do
  var _adultLogoutCats = {adult:1,'group:adult':1,philippines:1,hot_short_hindi:1,short_films:1,adult_hindi:1,adult_english:1,hot_series:1,vivamax:1};
  if (_adultLogoutCats[selCat]) {
    var homePill = document.querySelector('.cv-pill[data-cat="all"]');
    if (homePill) homePill.click();
    else if (typeof cvApplyFilter === 'function') cvApplyFilter('all', false, null);
  }
}

var _cvAdultGateOnSuccess = null; // gate pass hone ke baad kya karna hai (e.g. openModal wapis try karo)
var _cvFirebaseAuthLoaded = false;

function showAdultGate(onSuccess) {
  _cvAdultGateOnSuccess = (typeof onSuccess === 'function') ? onSuccess : null;
  var gate = document.getElementById('cv-adult-gate');
  if (!gate) return;
  var errEl = document.getElementById('cv-adult-gate-error');
  if (errEl) errEl.textContent = '';
  var cb = document.getElementById('cv-adult-gate-checkbox');
  if (cb) cb.checked = false;
  var checkrow = document.getElementById('cv-adult-gate-checkrow');
  if (checkrow) checkrow.classList.remove('checked');
  gate.classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
}

function hideAdultGate() {
  var gate = document.getElementById('cv-adult-gate');
  if (gate) gate.classList.remove('open');
  try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
  _cvAdultGateOnSuccess = null;

  // Agar user gate cancel kar de aur wo Adult section se aaya tha, wapis
  // "Home" pe le aao — warna active state Adult par atka reh jaata hai.
  if (!cvIsAdultVerified()) {
    var _stuckAdult = false;
    var _ap = document.querySelector('.cv-pill[data-cat="adult"], .cv-pill[data-cat="group:adult"], .cv-subcat-item.active.cv-subcat-adult, .cv-cat-sub-item.active[data-cat="group:adult"]');
    if (_ap && _ap.classList.contains('active')) _stuckAdult = true;
    if (!_stuckAdult && (selCat === 'adult' || selCat === 'group:adult' || selCat === 'philippines' || selCat === 'hot_short_hindi')) _stuckAdult = true;
    if (_stuckAdult) {
      var homePill = document.querySelector('.cv-pill[data-cat="all"]');
      if (homePill) homePill.click();
      else if (typeof cvApplyFilter === 'function') cvApplyFilter('all', false, null);
    }
  }
}

document.getElementById('cv-adult-gate-checkbox').addEventListener('change', function() {
  var checkrow = document.getElementById('cv-adult-gate-checkrow');
  var btn = document.getElementById('cv-adult-gate-google-btn');
  if (this.checked) {
    if (checkrow) checkrow.classList.add('checked');
    if (btn) btn.classList.add('enabled');
  } else {
    if (checkrow) checkrow.classList.remove('checked');
    if (btn) btn.classList.remove('enabled');
  }
});
document.getElementById('cv-adult-gate').addEventListener('click', function(e) {
  if (e.target === this) hideAdultGate();
});
document.getElementById('cv-mylist-modal').addEventListener('click', function(e) {
  if (e.target === this) closeMyListModal();
});
document.getElementById('cv-report-modal').addEventListener('click', function(e) {
  if (e.target === this) closeReportModal();
});

function _cvLoadFirebaseAuth(cb) {
  if (_cvFirebaseAuthLoaded && typeof firebase !== 'undefined' && firebase.auth) { cb(); return; }
  var s = document.createElement('script');
  s.src = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js';
  s.async = true;
  var fallbackTimer = setTimeout(function() {
    var s2 = document.createElement('script');
    s2.src = 'https://cdn.jsdelivr.net/npm/firebase@10.14.1/firebase-auth-compat.min.js';
    s2.async = true;
    s2.onload = function() { _cvFirebaseAuthLoaded = true; cb(); };
    s2.onerror = function() { cb(new Error('Auth SDK load failed')); };
    document.head.appendChild(s2);
  }, 6000);
  s.onload = function() { clearTimeout(fallbackTimer); _cvFirebaseAuthLoaded = true; cb(); };
  s.onerror = function() { clearTimeout(fallbackTimer); };
  document.head.appendChild(s);
}

function cvAdultGoogleVerify() {
  var cb = document.getElementById('cv-adult-gate-checkbox');
  var errEl = document.getElementById('cv-adult-gate-error');
  var btn = document.getElementById('cv-adult-gate-google-btn');
  if (!cb || !cb.checked) {
    if (errEl) errEl.textContent = 'Please confirm you are 18+ first (tick the checkbox).';
    return;
  }
  if (errEl) errEl.textContent = '';
  if (btn) btn.classList.add('loading');

  _cvLoadFirebaseAuth(function(loadErr) {
    if (loadErr || typeof firebase === 'undefined' || !firebase.auth) {
      if (btn) btn.classList.remove('loading');
      if (errEl) errEl.textContent = 'Verification service failed to load. Please try again.';
      return;
    }
    try {
      if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    } catch (e) {}

    var provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).then(function(result) {
      if (btn) btn.classList.remove('loading');
      var user = result && result.user;
      cvSetAdultVerified(user ? user.uid : '', user ? user.email : '');
      hideAdultGate();

      // All Adult (group:adult) activate — saari adult family load + show
      document.querySelectorAll('.cv-pill').forEach(function(p) { p.classList.remove('active'); });
      document.querySelectorAll('.cv-subcat-item, .cv-cat-sub-item').forEach(function(p) { p.classList.remove('active'); });
      var adultPill = document.querySelector('.cv-pill[data-cat="group:adult"], .cv-pill[data-cat="adult"], .cv-subcat-item[data-cat="group:adult"], .cv-cat-sub-item[data-cat="group:adult"]');
      if (adultPill) adultPill.classList.add('active');
      // parent Adult button ko has-value do
      var adultParent = document.querySelector('.cv-cat-parent[data-group="adult"]');
      if (adultParent) adultParent.classList.add('has-value');
      selCat = 'group:adult'; selGenre = '';
      renderGrid();
      updateSlidersVisibility('group:adult');
      cvLoadCategoryData('group:adult', false);
      try { history.replaceState(null, '', (typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl('group:adult', false) : '/category/adult-all'); } catch (e) {}

      if (typeof _cvAdultGateOnSuccess === 'function') {
        var fn = _cvAdultGateOnSuccess;
        _cvAdultGateOnSuccess = null;
        setTimeout(fn, 50);
      }
    }).catch(function(err) {
      if (btn) btn.classList.remove('loading');
      if (errEl) errEl.textContent = (err && err.code === 'auth/popup-closed-by-user')
        ? 'Sign-in was cancelled — please try again.'
        : 'Verification failed. Please try again.';
    });
  });
}


// ══════════════════════════════════
// LOAD SETTINGS, ADS, DATA
// ══════════════════════════════════

// Firebase-dependent init — runs after Firebase loads dynamically
// ⚡ FAST MODAL OPEN — Facebook/WhatsApp/Google se seedha kisi movie link
// (/movie/slug ya ?m=key) pe click hone par pehle poori homepage list
// (40-80 movies) load hone ka wait NAHI karna — sirf us EK movie ko
// Firebase se seoSlug-index (ya direct key) se turant fetch karke modal
// khol dete hain. Homepage grid apni normal speed se background mein
// load hoti rehti hai, alag se. cvRestoreFromUrl() (jo homepage load ke
// baad chalta hai) is flag ko dekh kar dobara wahi kaam repeat nahi karta.
window._cvFastMovieHandled = false;
function cvFastOpenMovieFromUrl() {
  if (!db) return;
  try {
    var pathMatch = location.pathname.match(/^\/movie\/([^\/]+)\/?$/);
    var movieKey = pathMatch ? decodeURIComponent(pathMatch[1]) : new URLSearchParams(location.search).get('m');
    if (!movieKey) return;
    var decoded = decodeURIComponent(movieKey);

    cvEnsureHomeCushion();
    cvInitialUrlLoadDone = true;

    function _cvFastResolve(mv, key) {
      if (!mv || window._cvFastMovieHandled) return;
      window._cvFastMovieHandled = true;
      mv._key = key;
      var already = allData.some(function(x) { return x._key === key; });
      if (!already) allData.unshift(mv);
      openModal(key);
    }

    db.ref('movies').orderByChild('seoSlug').equalTo(decoded).limitToFirst(1)
      .once('value', function(snap) {
        if (window._cvFastMovieHandled || !snap.exists()) return;
        var mv = null, key = null;
        snap.forEach(function(c) { mv = c.val(); key = c.key; });
        _cvFastResolve(mv, key);
      });
    // Direct key se bhi parallel try (agar URL mein slug ki jagah seedha key ho)
    db.ref('movies/' + decoded).once('value', function(snap2) {
      if (window._cvFastMovieHandled || !snap2.exists()) return;
      _cvFastResolve(snap2.val(), decoded);
    });
  } catch (e) {}
}

function _cvOnFirebaseReady() {
  if (!db) return;

  // ⚡ Sabse pehle — shared movie link ho to turant modal open karne ki
  // koshish shuru karo, baaki sab (settings, homepage list waghera) parallel
  // mein apni normal raftar se chalta rahega.
  cvFastOpenMovieFromUrl();

  // ── CONNECTIVITY TEST ──
  // Firebase connection background mein hoti rehti hai, lekin ab user ko
  // koi bhi "Connecting..." badge/message kabhi nahi dikhaya jayega —
  // site turant apni normal UI dikhata hai, connection status silently
  // background mein hi track hoti hai.
  db.ref('.info/connected').on('value', function(snap) {
    // Intentionally no UI shown — sirf internal tracking.
  });

  // Website Settings — Featured Banner + Custom Banner Images
  // ✅ LIVE LISTENER — pehle .once() tha jo sirf page-load par ek baar
  // settings padhta tha. Ab .on() se panel me toggle badalte hi (ON/OFF)
  // site turant update ho jayega, refresh ki zaroorat nahi.
  db.ref('settings').on('value', function(snap) {
    if (!snap.exists()) return;
    var s = snap.val();
    var sl = s.sliders || {};

    // Custom Banner Images — pehle check karo
    var hasCustomImages = (s.bannerImages && Array.isArray(s.bannerImages) && s.bannerImages.length > 0);
    if (hasCustomImages) {
      window._customBannerImages = s.bannerImages;
    } else {
      window._customBannerImages = null;
    }

    // Featured Banner toggle — robust check (true/"true"/1 sab enabled maane)
    var fbVal = sl.featuredBanner;
    var fbEnabled = false; // PERMANENT OFF — featured banner removed
    var featuredWrap = document.getElementById('cv-featured-wrap');
    if (featuredWrap) {
      featuredWrap._adminEnabled = false;
      featuredWrap.style.display = 'none';
    }
    try { localStorage.setItem('cv_fb_off', fbEnabled ? '0' : '1'); } catch (e) {}

    // Movie of the Day toggle — default ON agar admin ne kabhi set nahi kiya (undefined)
    window._cvMotdEnabled = (sl.movieOfTheDay !== false && sl.movieOfTheDay !== 'false' && sl.movieOfTheDay !== 0);
    if (!window._cvMotdEnabled) {
      if (typeof cvMotdHide === 'function') cvMotdHide();
      var motdOuterEl = document.getElementById('cv-motd-outer');
      if (motdOuterEl) motdOuterEl.style.display = 'none';
    } else if (typeof cvBuildMotd === 'function') {
      cvBuildMotd();
      // data late load ho to 1–2 retry
      setTimeout(function(){ try { cvBuildMotd(); } catch(e){} }, 1500);
      setTimeout(function(){ try { cvBuildMotd(); } catch(e){} }, 4000);
    }

    // Adult Section master switch — panel OFF = website se ZERO adult leak
    window._cvAdultSectionEnabled = (sl.adultSection !== false && sl.adultSection !== 'false' && sl.adultSection !== 0);
    try { cvApplyAdultSectionVisibility(); } catch (eAd) {}


    // Now Showing (hero poster stack) toggle — default ON agar admin ne set nahi kiya
    window._cvNsHeroEnabled = false; // PERMANENT OFF — Now Showing removed
    if (!window._cvNsHeroEnabled) {
      var nsHeroEl = document.getElementById('cv-ns-hero');
      if (nsHeroEl) nsHeroEl.style.display = 'none';
      if (_cvNsTimer) { clearInterval(_cvNsTimer); _cvNsTimer = null; }
    } else {
      var nsHeroElOn = document.getElementById('cv-ns-hero');
      try {
        var pNs = new URLSearchParams(location.search);
        if (nsHeroElOn && !(pNs.get('cat') || pNs.get('genre'))) nsHeroElOn.style.display = '';
      } catch(e) { if (nsHeroElOn) nsHeroElOn.style.display = ''; }
      if (typeof buildNsHero === 'function' && allData && allData.length && selCat === 'all' && selGenre === '') {
        buildNsHero();
      }
    }

    // Rebuild featured banner (ON hone par turant content ke saath show hoga,
    // OFF hone par upar wali line already hide kar chuki hai)
    buildFeatured();
  });

  // ── LOAD MOVIES DATA (main fix) ──
  loadMoviesFirstPage();
  // ✅ Agar pehle se 18+ verified session hai to header badge turant dikhao
  cvUpdateAdultBadge();
  // ── URL RESTORE: shared link pe movie/category open karo ──
  window._cvUrlRestorePending = true;
  setupInfiniteScroll();
  watchNewMovies();

  // ── PUSH UPDATES — Real-time listener ──
  cvWatchPushUpdates();
}

// ═══════════════════════════════════════════════════════════════
// 📢 PUSH UPDATES — Real-time Firebase Listener (Theme Side)
// ═══════════════════════════════════════════════════════════════

function cvWatchPushUpdates() {
  if (!db) return;
  // Push updates (announcement, new content, maintenance)
  db.ref('pushUpdates').on('value', function(snap) {
    var d = snap.val() || {};

    // 0. MAINTENANCE MODE — full site lock (panel ON/OFF real-time)
    cvHandleMaintenance(d.maintenance || {});

    // 1. ANNOUNCEMENT BAR
    cvHandleAnnouncement(d.announcement || {});

    // 3. NEW CONTENT POPUP
    cvHandleNewContent(d.newContent || {});
  });
  // Backup path (panel dual-write) — same lock
  try {
    db.ref('settings/siteMaintenance').on('value', function(snap) {
      var m = snap.val();
      if (m && (m.active === true || m.active === 'true' || m.active === 1)) {
        cvHandleMaintenance(m);
      }
    });
  } catch (e) {}
}

// ═══════════════════════════════════════════════════════════════
// 🔧 MAINTENANCE MODE — stylish full-page lock (refresh se bypass nahi)
// Panel OFF → foran hide (user ko problem nahi)
// ═══════════════════════════════════════════════════════════════
var _cvMaintActive = false;
var _cvMaintLast = null;

function cvHandleMaintenance(m) {
  m = m || {};
  var on = (m.active === true || m.active === 'true' || m.active === 1);
  if (on) {
    _cvMaintLast = m;
    cvShowMaintenance(m);
  } else {
    cvHideMaintenance();
  }
}

function cvShowMaintenance(m) {
  m = m || _cvMaintLast || {};
  _cvMaintActive = true;
  document.documentElement.classList.add('cv-maint-lock');
  if (document.body) document.body.classList.add('cv-maint-lock');

  var root = document.getElementById('cv-maint-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'cv-maint-root';
    root.setAttribute('role', 'alertdialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Site under maintenance');
    (document.body || document.documentElement).appendChild(root);
  }

  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  var title = esc(m.title || "We'll be back soon");
  var msg = esc(m.message || 'We are performing maintenance. Please check back shortly.');
  var back = m.backTime
    ? '<div class="cv-m-time">⏰ Expected back: <strong>' + esc(m.backTime) + '</strong></div>'
    : '';

  root.innerHTML =
    '<div class="cv-m-glow"></div>' +
    '<div class="cv-m-card">' +
      '<div class="cv-m-logo">CINENOVA</div>' +
      '<div class="cv-m-badge"><i></i> Maintenance Mode</div>' +
      '<div class="cv-m-icon">🛠️</div>' +
      '<h1>' + title + '</h1>' +
      '<p class="cv-m-msg">' + msg + '</p>' +
      back +
      '<div class="cv-m-bar"><span></span></div>' +
      '<div class="cv-m-foot">Site temporarily unavailable · Restored automatically when maintenance ends</div>' +
    '</div>';
  root.style.display = 'flex';

  // Hide rest of page so nothing peeks through
  try {
    Array.prototype.forEach.call(document.body.children, function(el) {
      if (!el || el.id === 'cv-maint-root') return;
      if (!el.hasAttribute('data-cv-maint-hidden')) {
        el.setAttribute('data-cv-maint-hidden', el.style.display || '');
      }
      el.style.display = 'none';
    });
  } catch (e) {}
}

function cvHideMaintenance() {
  if (!_cvMaintActive && !document.getElementById('cv-maint-root')) return;
  _cvMaintActive = false;
  document.documentElement.classList.remove('cv-maint-lock');
  if (document.body) document.body.classList.remove('cv-maint-lock');
  var root = document.getElementById('cv-maint-root');
  if (root) root.remove();
  try {
    Array.prototype.forEach.call(document.body.children, function(el) {
      if (!el || !el.hasAttribute('data-cv-maint-hidden')) return;
      var prev = el.getAttribute('data-cv-maint-hidden');
      el.style.display = prev || '';
      el.removeAttribute('data-cv-maint-hidden');
    });
  } catch (e) {}
  _cvMaintLast = null;
}

// Refresh / back-button pe bhi lock hold
window.addEventListener('popstate', function() {
  if (_cvMaintActive) cvShowMaintenance(_cvMaintLast);
});


// ── Announcement Bar Handler ──
var _cvAnnBarDismissed = false;
function cvHandleAnnouncement(an) {
  var bar = document.getElementById('cv-ann-bar');
  if (!bar) return;

  if (an.showAnnouncement && an.title && !_cvAnnBarDismissed) {
    // Remove all type classes
    bar.classList.remove('type-info','type-success','type-warning','type-error','type-new');
    bar.classList.add('type-' + (an.type || 'info'));
    bar.classList.add('active');
    // Shift nav below ann-bar
    var nav = document.getElementById('cv-nav');
    if (nav) { setTimeout(function(){ nav.style.top = bar.offsetHeight + 'px'; }, 50); }

    var iconEl  = document.getElementById('cv-ann-icon');
    var titleEl = document.getElementById('cv-ann-title');
    var msgEl   = document.getElementById('cv-ann-msg');
    var linkEl  = document.getElementById('cv-ann-link');

    var typeIcons = {info:'\u2139\ufe0f', success:'\u2705', warning:'\u26a0\ufe0f', error:'\ud83d\udea8', new:'\ud83c\udd95'};
    if (iconEl) iconEl.textContent = typeIcons[an.type || 'info'] || '\ud83d\udce2';

    if (titleEl) titleEl.textContent = an.title || '';
    if (msgEl)   msgEl.textContent   = an.message ? ' — ' + an.message : '';
    if (linkEl) {
      if (an.url) {
        linkEl.href = an.url;
        linkEl.style.display = 'inline';
      } else {
        linkEl.style.display = 'none';
      }
    }
  } else {
    bar.classList.remove('active');
    var nav2 = document.getElementById('cv-nav');
    if (nav2) nav2.style.top = '0';
  }
}

function cvCloseAnnBar() {
  _cvAnnBarDismissed = true;
  var bar = document.getElementById('cv-ann-bar');
  if (bar) bar.classList.remove('active');
  var nav3 = document.getElementById('cv-nav');
  if (nav3) nav3.style.top = '0';
}

// ── New Content Popup Handler ──
var _cvNcPopupKey = '';
function cvHandleNewContent(nc) {
  // Disabled — was causing bounce (full-screen popup after 3s)
  return;

  var overlay = document.getElementById('cv-newcontent-overlay');
  if (!overlay) return;

  var key = nc.title + '|' + (nc.updatedAt || '');
  if (nc.showNewContent && nc.title && key !== _cvNcPopupKey) {
    _cvNcPopupKey = key;
    overlay.classList.remove('active');

    var posterEl = document.getElementById('cv-nc-poster');
    var catEl    = document.getElementById('cv-nc-cat');
    var titleEl  = document.getElementById('cv-nc-title');
    var descEl   = document.getElementById('cv-nc-desc');
    var btnEl    = document.getElementById('cv-nc-btn');

    var backdropEl = document.getElementById('cv-nc-backdrop');
    if (posterEl) {
      posterEl.src = nc.poster || '';
      posterEl.style.opacity = nc.poster ? '1' : '0';
    }
    if (backdropEl) {
      backdropEl.style.backgroundImage = nc.poster ? 'url(' + nc.poster + ')' : 'none';
    }
    if (catEl)   catEl.textContent  = nc.category    || 'New Release';
    if (titleEl) titleEl.textContent = nc.title       || '';
    if (descEl)  descEl.textContent  = nc.description || 'Now available! Watch it now.';

    if (btnEl) {
      btnEl.onclick = function(e) {
        e.preventDefault();
        cvCloseNcPopup();
        // Play worker / VLC — movie key ho to worker, warna pixeldrain/vlcUrl
        if (nc.movieKey && typeof cnGoToWatchWorker === 'function') {
          cnGoToWatchWorker(nc.movieKey, '');
        } else if (nc.vlcUrl && typeof cnOpenInVlc === 'function') {
          var pd = (typeof cnPixeldrainApiUrl === 'function') ? cnPixeldrainApiUrl(nc.vlcUrl) : null;
          cnOpenInVlc(pd || nc.vlcUrl);
        } else if (nc.link && nc.link !== '#') {
          window.location.href = nc.link;
        }
      };
    }

    // Full-screen overlay 3 seconds baad
    setTimeout(function() { overlay.classList.add('active'); }, 3000);

  } else if (!nc.showNewContent) {
    overlay.classList.remove('active');
  }
}

function cvCloseNcPopup() {
  var overlay = document.getElementById('cv-newcontent-overlay');
  if (overlay) overlay.classList.remove('active');
}

function cvNcOverlayClick(e) {
  if (e.target === document.getElementById('cv-newcontent-overlay')) {
    cvCloseNcPopup();
  }
}

// Show request form after grid loads (independent of Firebase)
setTimeout(function() {
  var rw = document.getElementById('cv-request-wrap');
  if (rw) rw.style.display = 'block';
}, 2000);

// ══════════════════════════════════
// OPTIMIZED DATA LOADING — IndexedDB Cache + Firebase Pagination
// ══════════════════════════════════
var PAGE_SIZE = 100;        // pehli paint ke liye
var PAGE_SIZE_BULK = 4000;  // ~2880 movies — ek hi request mein baqi sab
var CACHE_NAME = 'cv_movies_v1';
var CACHE_TTL = 30 * 60 * 1000; // 30 min — deleted/merged posts jaldi site se hatain
var lastFirebaseKey = null; // Firebase pagination cursor
var allLoaded = false;      // All loaded?
var isLoadingMore = false;  // Loading in progress?

// ══════════════════════════════════
// CATEGORY/GENRE INDEXED QUERY — direct Firebase query by category/genre
// (orderByChild+equalTo) taake poora dataset download kiye bina, seedha
// us category ki movies mil jayein. NOTE: Firebase console mein Realtime
// Database > Rules mein ye index add karna zaroori hai warna slow warning
// aayegi bade dataset par:
//   "movies": { ".indexOn": ["category", "genre"] }
// ══════════════════════════════════
var cvCategoryCache = {}; // { "category:hollywood": [...], "genre:action": [...] }

function cvFetchByIndex(field, value, cb) {
  var cacheKey = field + ':' + value;
  if (cvCategoryCache[cacheKey]) { cb(cvCategoryCache[cacheKey]); return; }
  if (!db) { setTimeout(function() { cvFetchByIndex(field, value, cb); }, 400); return; }
  db.ref('movies').orderByChild(field).equalTo(value).once('value', function(snap) {
    var items = [];
    if (snap.exists()) {
      snap.forEach(function(child) {
        var item = child.val();
        item._key = child.key;
        items.push(item);
      });
      items.sort(function(a, b) { return cvSortTs(b) - cvSortTs(a); });
    }
    cvCategoryCache[cacheKey] = items;
    cb(items);
  }, function() {
    // Index missing ya query fail ho gayi — purane (poora dataset load
    // karne wale) tareeqe pe khamoshi se fallback kar do, taake site kabhi
    // na tootay chahe Firebase Rules mein index add kiya ho ya nahi.
    cb(null);
  });
}

// Category ya genre select hote hi direct indexed query se sirf uske
// movies mangwao — is se allData mein turant merge ho jaate hain aur
// user ko poora dataset load hone ka wait nahi karna padta.
// Panel display-name variants jo Firebase mein save ho sakte hain
// (slug ke alawa). Indexed query in par bhi chalao taake jaldi mile.

// ═══ Pretty category URLs: /category/south-hindi  (not ?cat=south_hindi)
var CV_CAT_URL_SLUG = {
  english_movies: 'english-movies',
  hindi_dubbed: 'hindi-dubbed',
  dual_audio: 'dual-audio',
  south_hindi: 'south-hindi',
  bollywood_hindi: 'bollywood',
  anime_hindi: 'anime-hindi',
  animation_hindi_dubbed: 'animation',
  webseries_hindi: 'web-series',
  kdrama_hindi: 'k-drama',
  philippines: 'philippines',
  hot_short_hindi: 'hot-short',
  adult: 'adult',
  short_films: 'short-films',
  'group:hollywood': 'hollywood',
  'group:tollywood': 'tollywood',
  'group:bollywood': 'bollywood-all',
  'group:animation': 'animation-all',
  'group:webseries': 'web-series-all',
  'group:kdrama': 'k-drama-all',
  'group:adult': 'adult-all',
  hollywood: 'hollywood',
  bollywood: 'bollywood',
  tollywood: 'tollywood',
  animation: 'animation',
  webseries: 'web-series',
  kdrama: 'k-drama',
  punjabi: 'punjabi',
  bengali: 'bengali',
  tamil_telugu: 'tamil-telugu'
};
var CV_URL_SLUG_TO_CAT = {};
(function() {
  Object.keys(CV_CAT_URL_SLUG).forEach(function(k) {
    CV_URL_SLUG_TO_CAT[CV_CAT_URL_SLUG[k]] = k;
    CV_URL_SLUG_TO_CAT[String(k).replace(/_/g, '-')] = k;
  });
})();

function cvCategoryLabel(c) {
  var k = String(c || '').toLowerCase().replace(/[\s\-]+/g, '_');
  var map = {
    english_movies: 'Hollywood', hollywood: 'Hollywood',
    hindi_dubbed: 'Hindi Dub', dual_audio: 'Dual Audio',
    south_hindi: 'South Hindi', tollywood: 'South Hindi',
    bollywood_hindi: 'Bollywood', bollywood: 'Bollywood',
    anime_hindi: 'Anime', animation_hindi_dubbed: 'Animation', animation: 'Animation',
    webseries_hindi: 'Web Series', webseries: 'Web Series',
    kdrama_hindi: 'K-Drama', kdrama: 'K-Drama',
    philippines: 'Philippines', hot_short_hindi: 'Hot Short', adult: 'Adult'
  };
  return map[k] || String(c || '').replace(/_/g, ' ');
}
/** Short badge text for poster corner */
function cvCategoryShort(c) {
  var k = String(c || '').toLowerCase().replace(/[\s\-]+/g, '_');
  var map = {
    english_movies: 'ENG', hollywood: 'ENG',
    hindi_dubbed: 'DUB', dual_audio: 'DUAL',
    south_hindi: 'SOUTH', tollywood: 'SOUTH',
    bollywood_hindi: 'BOLLY', bollywood: 'BOLLY',
    anime_hindi: 'ANIME', animation_hindi_dubbed: 'ANIM', animation: 'ANIM',
    webseries_hindi: 'SERIES', webseries: 'SERIES',
    kdrama_hindi: 'KDRAMA', kdrama: 'KDRAMA',
    philippines: 'ADULT', hot_short_hindi: 'HOT', adult: 'ADULT'
  };
  return map[k] || '';
}
function cvCatToUrlSlug(cat) {
  if (!cat || cat === 'all' || cat === 'watchlist') return '';
  if (CV_CAT_URL_SLUG[cat]) return CV_CAT_URL_SLUG[cat];
  return String(cat).toLowerCase().replace(/^group:/, '').replace(/_/g, '-').replace(/:/g, '-');
}
function cvUrlSlugToCat(slug) {
  if (!slug) return 'all';
  slug = decodeURIComponent(String(slug)).toLowerCase().replace(/^\/+|\/+$/g, '');
  if (CV_URL_SLUG_TO_CAT[slug]) return CV_URL_SLUG_TO_CAT[slug];
  var gmap = { hollywood: 'group:hollywood', tollywood: 'group:tollywood', bollywood: 'group:bollywood',
    animation: 'group:animation', 'web-series': 'group:webseries', 'k-drama': 'group:kdrama', adult: 'group:adult',
    'bollywood-all': 'group:bollywood', 'animation-all': 'group:animation', 'web-series-all': 'group:webseries',
    'k-drama-all': 'group:kdrama', 'adult-all': 'group:adult' };
  if (gmap[slug]) return gmap[slug];
  return slug.replace(/-/g, '_');
}
function cvBuildFilterUrl(cat, isGenre) {
  if (isGenre && cat) {
    return '/genre/' + encodeURIComponent(String(cat).toLowerCase().replace(/_/g, '-').replace(/\s+/g, '-'));
  }
  if (!cat || cat === 'all') return '/';
  if (cat === 'watchlist') return '/?cat=watchlist';
  return '/category/' + encodeURIComponent(cvCatToUrlSlug(cat));
}

var CV_CAT_ALIASES = {
  /* SYNC with Admin Panel category slugs — v2026.09.14 */
  english_movies: ['English Movies', 'English-Movies', 'english movies', 'english', 'hollywood'],
  hindi_dubbed: ['Hindi Dubbed', 'hollywood_dubbed', 'Hollywood Dubbed', 'hindi-dubbed'],
  dual_audio: ['Dual Audio', 'dual-audio', 'dual audio'],
  south_hindi: ['South Hindi Dubbed', 'South Hindi', 'south indian', 'tollywood'],
  bollywood_hindi: ['Bollywood Hindi', 'Bollywood'],
  anime_hindi: ['Anime series Hindi Dubbed', 'Anime Hindi Dubbed', 'Anime'],
  animation_hindi_dubbed: ['Animation Hindi Dubbed', 'Animation'],
  webseries_hindi: ['Web-Series Hindi Dubbed', 'Web Series Hindi', 'Web Series'],
  kdrama_hindi: ['K-Drama Hindi Dubbed', 'K Drama Hindi', 'kdrama hindi', 'K-Drama'],
  philippines: ['Philippines Movies', 'Philippines', 'philippines movies', 'PHILIPPINES', 'Philippine Movies', 'VivaMax'],
  hot_short_hindi: ['Hot Short Movies Hindi dubbed', 'Hot Short Movies', 'hot short movies hindi dubbed', 'Hot Short Hindi', 'Hot Web Series'],
  adult: ['Adult', 'Adult Movies', 'adult movies', 'ADULT'],
  short_films: ['Short Films', 'Adult Short Film', 'short films']
};

function cvLoadCategoryData(val, isGenre) {
  if (!val || val === 'all' || val === 'watchlist') return;
  if (!isGenre && String(val).indexOf('group:') === 0) {
    var g = String(val).slice(6);
    var keys = (window.CV_CAT_GROUPS && window.CV_CAT_GROUPS[g]) || [];
    keys.forEach(function(k){ cvLoadCategoryData(k, false); });
    return;
  }
  var field = isGenre ? 'genre' : 'category';

  function mergeItems(items) {
    if (!items || !items.length) return false;
    var existingKeys = {};
    allData.forEach(function(m) { existingKeys[m._key] = true; });
    var added = false;
    items.forEach(function(m) {
      if (!existingKeys[m._key]) { allData.push(m); added = true; }
    });
    if (added) { _cvCatIndex = null; _cvCatIndexLen = -1; }
    return added;
  }

  // Local scan first (normalized) — kdrama_hindi / dual_audio turant
  if (!isGenre && typeof cvNormalizeCategory === 'function') {
    var want = cvNormalizeCategory(val);
    var localHit = [];
    (allData || []).forEach(function(m) {
      if (cvNormalizeCategory(m.category) === want) localHit.push(m);
      // kdrama family
      if (want === 'kdrama_hindi') {
        var mc = cvNormalizeCategory(m.category);
        if (mc === 'kdrama' || mc === 'kdrama_hindi') localHit.push(m);
      }
    });
    if (localHit.length && mergeItems(localHit)) {
      if (typeof cvScheduleRender === 'function') cvScheduleRender(false);
      else if (typeof renderGrid === 'function') renderGrid(false);
    }
  }

  // 1) Primary slug query
  cvFetchByIndex(field, val, function(items) {
    if (items === null) {
      _cvLoadAllForCategory();
      return;
    }
    var added = mergeItems(items);
    cvFirstResponseReceived = true;
    if (added || !cvFilteredList.length) {
      if (typeof cvScheduleRender === 'function') cvScheduleRender(false);
      else renderGrid(false);
    }

    // 2) Alias queries — debounced render (har alias pe full re-render mat)
    if (!isGenre && CV_CAT_ALIASES[val]) {
      CV_CAT_ALIASES[val].forEach(function(alias) {
        cvFetchByIndex(field, alias, function(aliasItems) {
          if (aliasItems && aliasItems.length && mergeItems(aliasItems)) {
            if (typeof cvScheduleRender === 'function') cvScheduleRender(false);
            else renderGrid(false);
          }
        });
      });
    }

    // 2b) CN-FIX: DB mein category/genre kabhi "south hindi", "South-Hindi",
    // "SOUTH HINDI" jaisi spelling mein save hoti hai — exact match index query
    // unhe miss kar deti thi (khaas kar purani posts jo bulk window se bahar hain).
    try {
      var _seenV = {};
      _seenV[String(val)] = 1;
      (!isGenre && CV_CAT_ALIASES[val] ? CV_CAT_ALIASES[val] : []).forEach(function(a) { _seenV[a] = 1; });
      var _base = String(val);
      var _sp = _base.replace(/_/g, ' ');
      var _hy = _base.replace(/_/g, '-');
      var _tc = function(x) { return x.replace(/\b[a-z]/g, function(c) { return c.toUpperCase(); }); };
      [_sp, _hy, _tc(_sp), _tc(_hy), _base.toUpperCase(), _sp.toUpperCase()].forEach(function(v) {
        if (!v || _seenV[v]) return;
        _seenV[v] = 1;
        cvFetchByIndex(field, v, function(vItems) {
          if (vItems && vItems.length && mergeItems(vItems)) {
            if (typeof cvScheduleRender === 'function') cvScheduleRender(false);
            else renderGrid(false);
          }
        });
      });
    } catch (eVar) {}

    // CN-FIX2: Panel CAT_ALIASES wali saari spellings bhi query karo
    // (jaise South Hindi ke liye 'south', 'tamil', 'telugu', 'tamil_telugu' — pehle sirf 4 posts aati thin)
    try {
      if (!isGenre) {
        var _EXTRA = {
          south_hindi: ['south','South','south_indian','South Indian','south indian','tamil_telugu','Tamil/Telugu','tamil/telugu','tamil telugu','tamil','Tamil','telugu','Telugu','tollywood','Tollywood'],
          english_movies: ['hollywood','Hollywood','english','English'],
          hindi_dubbed: ['hollywood_dubbed','Hollywood Dubbed','hollywood_hindi'],
          bollywood_hindi: ['bollywood','Bollywood'],
          anime_hindi: ['animation','Animation','animated','Animated','anime','Anime'],
          animation_hindi_dubbed: ['animation','Animation'],
          webseries_hindi: ['webseries','Webseries','web_series','web series','Web Series','web-series','Web-Series','series','Series'],
          kdrama_hindi: ['kdrama','Kdrama','k-drama','K-Drama','k drama','K Drama']
        };
        var _seenX = {};
        _seenX[String(val)] = 1;
        (CV_CAT_ALIASES[val] || []).forEach(function(a) { _seenX[a] = 1; });
        (_EXTRA[val] || []).forEach(function(v) {
          if (_seenX[v]) return;
          _seenX[v] = 1;
          cvFetchByIndex(field, v, function(xItems) {
            if (xItems && xItems.length && mergeItems(xItems)) {
              if (typeof cvScheduleRender === 'function') cvScheduleRender(false);
              else renderGrid(false);
            }
          });
        });
      }
    } catch (eX) {}

    // 3) PERF: category click pe poori library load NA karo (ye hang ka main cause tha).
    // Indexed query + aliases kaafi hain. Full load sirf search / last-page pe.
  });
}

// IndexedDB helpers
var _idbInstance = null;
function idbOpen(cb) {
  if (_idbInstance) { cb(null, _idbInstance); return; }
  try {
    var req = indexedDB.open('CineNovaDB', 1);
    req.onupgradeneeded = function(e) {
      var db2 = e.target.result;
      if (!db2.objectStoreNames.contains('movies')) db2.createObjectStore('movies', {keyPath:'_key'});
      if (!db2.objectStoreNames.contains('meta')) db2.createObjectStore('meta', {keyPath:'k'});
    };
    req.onsuccess = function(e) { _idbInstance = e.target.result; cb(null, _idbInstance); };
    req.onerror = function() { cb('idb_error'); };
  } catch(e) { cb('idb_unavailable'); }
}

function idbGetAll(cb) {
  idbOpen(function(err, idb) {
    if (err) return cb(null);
    try {
      var tx = idb.transaction(['movies','meta'], 'readonly');
      var metaReq = tx.objectStore('meta').get('ts');
      metaReq.onsuccess = function() {
        var ts = metaReq.result ? metaReq.result.v : 0;
        if (Date.now() - ts > CACHE_TTL) return cb(null); // Cache stale
        var movReq = tx.objectStore('movies').getAll();
        movReq.onsuccess = function() { cb(movReq.result || []); };
        movReq.onerror = function() { cb(null); };
      };
      metaReq.onerror = function() { cb(null); };
    } catch(e) { cb(null); }
  });
}

var _idbSaveTimer = null;
var _idbSavePending = null;
var _idbLastFullSave = 0;

// Full save — throttled (har page pe 500+ put mat karo = hang)
function idbSaveAll(movies) {
  if (!movies || !movies.length) return;
  _idbSavePending = movies;
  if (_idbSaveTimer) return;
  _idbSaveTimer = setTimeout(function() {
    _idbSaveTimer = null;
    var list = _idbSavePending;
    _idbSavePending = null;
    if (!list || !list.length) return;
    // Max ~2 min mein ek full save; warna skip (RAM pe data pehle se hai)
    var now = Date.now();
    if (now - _idbLastFullSave < 90000 && list.length > 120) return;
    _idbLastFullSave = now;
    idbOpen(function(err, idb) {
      if (err) return;
      try {
        var tx = idb.transaction(['movies','meta'], 'readwrite');
        var store = tx.objectStore('movies');
        // Sirf pehle 150 cache (home fast start) — poori 17k IDB mein mat thelo
        var maxCache = 800; // return visit pe zyada cache = faster
        var slice = list.length > maxCache ? list.slice(0, maxCache) : list;
        slice.forEach(function(m) { try { store.put(m); } catch(e){} });
        tx.objectStore('meta').put({k:'ts', v: Date.now()});
        tx.objectStore('meta').put({k:'count', v: slice.length});
      } catch(e) {}
    });
  }, 1200);
}

// Sirf nayi items — pagination pe yeh use karo
function idbSaveNewItems(items) {
  if (!items || !items.length) return;
  idbOpen(function(err, idb) {
    if (err) return;
    try {
      var tx = idb.transaction(['movies'], 'readwrite');
      var store = tx.objectStore('movies');
      // Cap: cache chhota rakho
      items.slice(0, 40).forEach(function(m) { try { store.put(m); } catch(e){} });
    } catch(e) {}
  });
}

function idbClear() {
  idbOpen(function(err, idb) {
    if (err) return;
    try {
      var tx = idb.transaction(['movies','meta'], 'readwrite');
      tx.objectStore('movies').clear();
      tx.objectStore('meta').clear();
    } catch(e) {}
  });
}

// Load first page from Firebase with optional cache
function loadMoviesFirstPage() {
  // Try cache first for instant render
  idbGetAll(function(cached) {
    if (cached && cached.length > 0) {
      allData = cached.sort(function(a,b){ return cvSortTs(b)-cvSortTs(a); });
      renderGrid();
      buildTrending();
      buildTsSlider();
      buildFeatured();
      showStatus('', '');
      // Attach realtime watchers immediately with cached keys as baseline
      watchNewMovies();
      // Cache se data mila — URL restore abhi karo (Firebase se pehle)
      if (window._cvUrlRestorePending) {
        window._cvUrlRestorePending = false;
        cvRestoreFromUrl();
      }
    }
    // Always fetch fresh from Firebase (background if cache hit)
    fetchFirebasePage(true);
  });
}


// ══ FAST FULL LOAD (~2880 movies, ek request) ══
var _cvBulkStarted = false;
function cvBulkLoadAllMovies() {
  if (_cvBulkStarted || allLoaded || !db) return;
  _cvBulkStarted = true;
  var n = typeof PAGE_SIZE_BULK !== 'undefined' ? PAGE_SIZE_BULK : 4000;
  try {
    if (typeof showLoadingMore === 'function') showLoadingMore(true);
  } catch (e) {}
  db.ref('movies').orderByKey().limitToLast(n).once('value', function(snap) {
    try { if (typeof showLoadingMore === 'function') showLoadingMore(false); } catch (e) {}
    if (!snap || !snap.exists()) {
      allLoaded = true;
      return;
    }
    var items = [];
    var _bulkOldestKey = null; // CN-FIX: snapshot key order mein pehla = sabse purana
    snap.forEach(function(child) {
      var item = child.val();
      if (!item) return;
      if (_bulkOldestKey === null) _bulkOldestKey = child.key;
      item._key = child.key;
      items.push(item);
    });
    var _bulkRawCount = items.length;
    // Newest first (push keys chronological)
    items.sort(function(a, b) {
      var ta = cvSortTs(a), tb = cvSortTs(b);
      if (tb !== ta) return tb - ta;
      return (a._key < b._key) ? 1 : -1;
    });
    // CN-FIX: pehle yahan allData = items se category query wali purani
    // posts (jo last-4000 window se bahar thin) overwrite ho jati thin aur
    // category mein posts kam dikhti thin. Ab pehle se load posts + category
    // cache bhi merge hote hain.
    try {
      var _bk = {};
      items.forEach(function(m) { _bk[m._key] = true; });
      var _extra = [];
      (allData || []).forEach(function(m) {
        if (m && m._key && !_bk[m._key]) { _bk[m._key] = true; _extra.push(m); }
      });
      Object.keys(cvCategoryCache || {}).forEach(function(ck) {
        (cvCategoryCache[ck] || []).forEach(function(m) {
          if (m && m._key && !_bk[m._key]) { _bk[m._key] = true; _extra.push(m); }
        });
      });
      if (_extra.length) {
        items = items.concat(_extra);
        items.sort(function(a, b) {
          var ta = cvSortTs(a), tb = cvSortTs(b);
          if (tb !== ta) return tb - ta;
          return (a._key < b._key) ? 1 : -1;
        });
      }
    } catch (eMerge) {}
    allData = items;
    // Agar bulk window poori bhar gayi (library is se badi hai) to allLoaded
    // true mat karo — warna baqi purani posts kabhi load nahi hoti thin.
    allLoaded = !(_bulkRawCount >= (typeof PAGE_SIZE_BULK !== 'undefined' ? PAGE_SIZE_BULK : 4000));
    lastFirebaseKey = _bulkOldestKey || (items.length ? items[items.length - 1]._key : null);
    _cvCatIndex = null;
    _cvCatIndexLen = -1;
    try { if (typeof idbClear === 'function') idbClear(); } catch (eIdb) {}
    // Grid pehle (user ko content dikhao) — heavy widgets idle pe
    try {
      if (typeof renderGrid === 'function') renderGrid(false, true);
    } catch (e) {}
    function _cvIdle(fn, delay) {
      try {
        if ('requestIdleCallback' in window) {
          requestIdleCallback(function(){ try { fn(); } catch(e){} }, { timeout: delay || 2000 });
        } else {
          setTimeout(function(){ try { fn(); } catch(e){} }, Math.min(delay || 200, 400));
        }
      } catch (eI) { setTimeout(function(){ try { fn(); } catch(e){} }, 300); }
    }
    _cvIdle(function() {
      try { if (typeof buildFeatured === 'function') buildFeatured(); } catch (e) {}
    }, 400);
    _cvIdle(function() {
      try { if (typeof buildTrending === 'function') buildTrending(); } catch (e) {}
      try { if (typeof buildTsSlider === 'function') buildTsSlider(); } catch (e) {}
      try { if (typeof buildNsHero === 'function') buildNsHero(); } catch (e) {}
    }, 900);
    _cvIdle(function() {
      try { if (typeof idbSaveAll === 'function') idbSaveAll(allData); } catch (e) {}
    }, 2500);
    try { if (typeof watchNewMovies === 'function') watchNewMovies(); } catch (e4) {}
    try {
      if (typeof searchQ === 'string' && searchQ.trim() && typeof cvRefreshSearchUI === 'function') {
        _cvIdle(function(){ cvRefreshSearchUI(); }, 600);
      }
    } catch (e7) {}
  }, function(err) {
    _cvBulkStarted = false;
    try { if (typeof showLoadingMore === 'function') showLoadingMore(false); } catch (e) {}
    // fallback: continue pagination
    if (!allLoaded && typeof fetchFirebasePage === 'function') {
      setTimeout(function(){ fetchFirebasePage(false); }, 400);
    }
  });
}


function fetchFirebasePage(isFirst, _retryCount) {
  if (isLoadingMore || (allLoaded && !isFirst)) return;
  // PERF/CRASH FIX: agar Firebase abhi load hi nahi hui (slow/blocked
  // network — bilkul wahi users jinke liye site "nahi chalti" thi), to
  // db.ref() call karne se seedha crash ho jata tha (TypeError: Cannot
  // read properties of null). Ab bas thodi der wait karke khud retry
  // karta hai jab tak Firebase ready na ho jaye — koi crash nahi.
  _retryCount = _retryCount || 0;
  if (!db) {
    if (_retryCount > 25) { // ~faster fail
      isLoadingMore = false;
      if (isFirst && (!allData || !allData.length) && typeof cvShowLoadFailure === 'function') {
        cvShowLoadFailure();
      }
      return;
    }
    setTimeout(function() { fetchFirebasePage(isFirst, _retryCount + 1); }, 200);
    return;
  }
  isLoadingMore = true;

  // Search mode: badi page size — 17k library jaldi scan ho
  var pageSz = (window._cvSearchMode ? 150 : PAGE_SIZE);
  var query = db.ref('movies').orderByKey().limitToLast(pageSz);
  if (!isFirst && lastFirebaseKey) {
    query = db.ref('movies').orderByKey().endAt(lastFirebaseKey).limitToLast(pageSz + 1);
  }

  // Connection timeout — 10 seconds (pehle 6s tha, jo normal connections pe bhi
  // bohat jaldi trigger ho jata tha). Ab pehli baar timeout hone par khud hi ek
  // baar background mein retry karte hain — sirf dusri baar bhi fail ho to hi
  // user ko manual "Reload" wala dead-end dikhate hain.
  var fetchTimeout = null;
  var didRespond = false;
  if (isFirst) {
    fetchTimeout = setTimeout(function() {
      if (didRespond) return;
      isLoadingMore = false;
      var hasCachedContent = allData && allData.length > 0;
      if (_retryCount < 1) {
        // Cache se content pehle se dikh raha ho to grid ko touch hi mat karo —
        // sirf background mein khamoshi se retry karo.
        if (!hasCachedContent) {
          var gridRetry = document.getElementById('cv-grid');
          if (gridRetry) gridRetry.innerHTML = '<div class="cv-empty"><p>🔄</p><p>Taking longer than usual, retrying...<br/><small style="color:#7d7d7d">Please wait a moment</small></p></div>';
        }
        fetchFirebasePage(true, _retryCount + 1);
      } else if (!hasCachedContent) {
        var grid = document.getElementById('cv-grid');
        if (grid) grid.innerHTML = '<div class="cv-empty"><p>⚡</p><p>Connection is slow<br/><small style="color:#7d7d7d">Check your internet connection — <a href="javascript:location.reload()" style="color:#e50914">Reload</a></small></p></div>';
      }
    }, 10000);
  }

  query.once('value', function(snap) {
    didRespond = true;
    if (fetchTimeout) clearTimeout(fetchTimeout);
    isLoadingMore = false;
    showLoadingMore(false);
    if (isFirst) cvFirstResponseReceived = true; // ab pata chal gaya DB mein kya hai
    if (!snap.exists()) {
      allLoaded = true;
      if (isFirst && allData.length === 0) {
        document.getElementById('cv-grid').innerHTML =
          '<div class="cv-empty"><p>🎬</p><p>No movies found<br/><small style="color:#7d7d7d">Add data in Firebase or check your connection</small></p></div>';
      } else {
        renderGrid(false); // category select thi lekin DB mein aur kuch nahi bacha — ab sahi "no results" dikhao
      }
      return;
    }

    var newItems = [];
    snap.forEach(function(child) {
      var item = child.val();
      item._key = child.key;
      newItems.push(item);
    });

    if (!isFirst && newItems.length > 0) {
      // Remove the overlapping key (endAt includes it)
      newItems = newItems.filter(function(m) { return m._key !== lastFirebaseKey; });
    }

    if (newItems.length < pageSz) {
      allLoaded = true;
    }

    if (newItems.length > 0) {
      lastFirebaseKey = newItems[0]._key; // Oldest key for next page
      newItems.reverse(); // Newest first
    }

    if (isFirst) {
      allData = newItems;
      idbClear();
      // Turant baqi saari movies ek request mein (2880 ke liye best)
      setTimeout(function() {
        if (typeof cvBulkLoadAllMovies === 'function') cvBulkLoadAllMovies();
      }, 50);
    } else {
      // Append, dedupe
      var existingKeys = {};
      allData.forEach(function(m) { existingKeys[m._key] = true; });
      newItems.forEach(function(m) {
        if (!existingKeys[m._key]) allData.push(m);
      });
    }

    // IDB: pehli load pe limited cache; pagination pe sirf naye items (hang fix)
    if (isFirst) {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(function(){ idbSaveAll(allData); });
      } else {
        setTimeout(function(){ idbSaveAll(allData); }, 100);
      }
    } else if (newItems && newItems.length) {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(function(){ idbSaveNewItems(newItems); });
      } else {
        setTimeout(function(){ idbSaveNewItems(newItems); }, 100);
      }
    }
    renderGrid(isFirst);
    showLoadingMore(false);
    // Search chal rahi ho to har page ke baad results refresh (progressive)
    if (window._cvSearchMode || (typeof searchQ === 'string' && searchQ.trim())) {
      try { cvRefreshSearchUI(); } catch (e) {}
    }
    if (!isFirst && cvPendingGoToPage) {
      var _cvTargetPage = cvPendingGoToPage;
      cvPendingGoToPage = null;
      cvGoPage(_cvTargetPage);
    }
    if (isFirst) {
      buildTrending();
      buildTsSlider();
      buildFeatured();
      buildNsHero();
      // Attach realtime watchers now that allData is populated from Firebase
      watchNewMovies();
      // URL restore — shared link pe movie/category open karo
      if (window._cvUrlRestorePending) {
        window._cvUrlRestorePending = false;
        cvRestoreFromUrl();
      }
    }

  }, function(err) {
    didRespond = true;
    if (fetchTimeout) clearTimeout(fetchTimeout);
    isLoadingMore = false;
    showLoadingMore(false);
    if (isFirst) {
      if (_retryCount < 3) {
        setTimeout(function() {
          isLoadingMore = false;
          fetchFirebasePage(true, _retryCount + 1);
        }, 2500);
        if (!allData || allData.length === 0) {
          var gridErr = document.getElementById('cv-grid');
          if (gridErr) gridErr.innerHTML = '<div class="cv-empty"><p>🔄</p><p>Connection issue — retrying...<br/><small style="color:#7d7d7d">' + (err.message||'Firebase error') + '</small></p></div>';
        }
      } else if (!allData || allData.length === 0) {
        var gridFail = document.getElementById('cv-grid');
        if (gridFail) gridFail.innerHTML = '<div class="cv-empty"><p>⚡</p><p>Site load nahi ho saka<br/><small style="color:#7d7d7d">Internet check karein — <a href="javascript:location.reload()" style="color:#e50914">Reload</a></small></p></div>';
      }
    } else {
      showStatus('❌ Load error: ' + (err.message||''), '#e50914');
    }
  });
}

// Realtime listeners — no delay, catch all changes instantly
var newestKey = null;
var _cvRenderDebounce = null;
var _cvWatchersAttached = false;

function _cvDebouncedRefresh(forceHomeTop) {
  clearTimeout(_cvRenderDebounce);
  _cvRenderDebounce = setTimeout(function() {
    // Re-sort by addedAt before saving/rendering
    allData.sort(function(a, b) { return cvSortTs(b) - cvSortTs(a); });
    try { if (typeof idbSaveAll === 'function') idbSaveAll(allData); } catch (eIdb) {}
    // Nayi movie aayi ho to Home page 1 refresh (top pe NEW)
    var resetPage = false;
    try {
      if (forceHomeTop && (!selCat || selCat === 'all') && !selGenre) {
        cvCurrentPage = 1;
        resetPage = true;
      }
    } catch (eR) {}
    // silent=false jab naya post top pe dikhana ho, warna anti-blink silent
    renderGrid(resetPage, !forceHomeTop);
    try {
      if (typeof buildTrending === 'function') buildTrending();
      if (typeof buildTsSlider === 'function') buildTsSlider();
      if (typeof buildFeatured === 'function') buildFeatured();
      if (typeof buildNsHero === 'function') buildNsHero();
      if (typeof cvBuildMovieBoxHome === 'function') cvBuildMovieBoxHome();
    } catch (eB) {}
  }, 300);
}

function watchNewMovies() {
  if (_cvWatchersAttached) return;
  _cvWatchersAttached = true;

  // ── PERF FIX: pehle yahan `db.ref('movies').on(...)` — bina kisi limit ke
  // — laga hua tha. Iska matlab tha: har visitor ke browser mein, poore
  // 'movies' node (aapki SAARI movies, chahe kitni bhi sau/hazar hon) ka
  // real-time sync automatically shuru ho jata tha, sirf naye add/edit
  // detect karne ke liye — jabke grid pe sirf 20-30 paginated movies dikhti
  // hain. Jitni catalog badhi, utna hi zyada data/CPU/RAM har tab par
  // consume hota gaya — isi se site "ruk ruk ke" chalti thi aur waqt ke
  // saath aur slow hoti jati. Ab sirf recent-most movies (jo Firebase push
  // keys ki wajah se chronological order mein hain) ke limited window par
  // hi listen hota hai — catalog jitni bhi badi ho, sync hamesha halka
  // rehta hai.
  var CV_WATCH_WINDOW = 60;
  var watchQuery = db.ref('movies').orderByKey().limitToLast(CV_WATCH_WINDOW);

  // We track by key so initial data events are skipped
  var initialKeys = {};
  allData.forEach(function(m) { initialKeys[m._key] = true; });

  watchQuery.on('child_added', function(snap) {
    var item = snap.val();
    if (!item) return;
    item._key = snap.key;
    if (initialKeys[item._key]) return; // Skip already-loaded items
    var exists = allData.some(function(m) { return m._key === item._key; });
    if (!exists) {
      if (!item.addedAt) item.addedAt = Date.now();
      allData.unshift(item);
      try {
        _cvCatIndex = null;
        _cvCatIndexLen = -1;
      } catch (eIx) {}
      try {
        if ((!selCat || selCat === 'all') && !selGenre && typeof cvCurrentPage !== 'undefined') {
          cvCurrentPage = 1;
        }
      } catch (ePg) {}
      _cvDebouncedRefresh(true);
    }
  });

  // ── MOVIE EDITED ──
  // PERF FIX: pehle yeh har single child_changed event par (chahe sirf
  // downloadCount ka +1 hi kyun na ho — jo HAR download click par site
  // ke HAR khule tab mein fire hota hai) poori list reorder + poora grid/
  // trending/slider/featured re-render kar deta tha. Isse busy site par
  // scroll/UI baar baar "jump"/jank karti thi bina kisi asal content edit
  // ke. Ab sirf tab hi reorder+re-render hota hai jab koi asal content
  // field (title, thumbnail, category, links wagera) badle — sirf
  // counter-type fields (downloadCount/views/rating) badalne par list
  // ka wahi item silently in-place update ho jata hai, koi visible
  // re-render/reflow trigger nahi hota.
  var CV_COUNTER_ONLY_FIELDS = { downloadCount: true, views: true, rating: true, ratingCount: true };
  watchQuery.on('child_changed', function(snap) {
    var updated = snap.val();
    updated._key = snap.key;

    var idx = -1;
    for (var i = 0; i < allData.length; i++) {
      if (allData[i]._key === updated._key) { idx = i; break; }
    }
    if (idx === -1) {
      allData.unshift(updated);
      _cvDebouncedRefresh();
      return;
    }

    var oldItem = allData[idx];
    var onlyCountersChanged = true;
    var seenKeys = {};
    Object.keys(oldItem).forEach(function(k) { seenKeys[k] = true; });
    Object.keys(updated).forEach(function(k) { seenKeys[k] = true; });
    for (var k in seenKeys) {
      if (k === '_key') continue;
      if (JSON.stringify(oldItem[k]) !== JSON.stringify(updated[k])) {
        if (!CV_COUNTER_ONLY_FIELDS[k]) { onlyCountersChanged = false; break; }
      }
    }

    if (onlyCountersChanged) {
      allData[idx] = updated; // in-place, no reorder, no re-render
      return;
    }

    // Asal content edit — purani jagah se hatao, top pe le aao (addedAt
    // edit ke waqt refresh hota hai isliye)
    allData.splice(idx, 1);
    allData.unshift(updated);
    _cvDebouncedRefresh();
  });

  // ── MOVIE DELETED ──
  watchQuery.on('child_removed', function(snap) {
    var removedKey = snap.key;
    allData = allData.filter(function(m) { return m._key !== removedKey; });
    try {
      idbOpen(function(err, idb) {
        if (err || !idb) return;
        try {
          var tx = idb.transaction(['movies'], 'readwrite');
          tx.objectStore('movies').delete(removedKey);
        } catch (e2) {}
      });
    } catch (e3) {}
    _cvDebouncedRefresh();
  });
}

// Infinite scroll disabled — pagination use ho rahi hai
function showLoadingMore(show) {
  var el = document.getElementById('cv-load-bar');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cv-load-bar';
    el.setAttribute('aria-live', 'polite');
    el.innerHTML = '<span class="cv-load-spin" aria-hidden="true"></span><span class="cv-load-txt">Loading…</span>';
    document.body.appendChild(el);
  }
  if (show) {
    el.classList.add('show');
    // Status toast hide — double popup mat dikhao
    try {
      var sb = document.getElementById('cv-status-bar');
      if (sb) sb.style.opacity = '0';
    } catch (e) {}
  } else {
    el.classList.remove('show');
  }
}

function setupInfiniteScroll() {
  // Disabled — pagination replaces infinite scroll
}

// ══════════════════════════════════
// STATIC PAGE ROUTER
// ══════════════════════════════════
(function() {
  var path = window.location.pathname.toLowerCase();
  var isStaticPage = false;
  var pageContent = '';

  // ── ABOUT US ──
  if (path.indexOf('/p/about-us') !== -1) {
    isStaticPage = true;
    pageContent = '<div class="page-hero" style="text-align:center;padding:50px 20px 40px;position:relative;overflow:hidden"><div style="content:\'\';position:absolute;inset:0;background:radial-gradient(ellipse at center top,rgba(229,9,20,0.12) 0%,transparent 70%);pointer-events:none"></div><span style="font-size:3.5rem;margin-bottom:16px;display:block">🎬</span><h1 style="font-size:2rem;font-weight:900;letter-spacing:-0.5px;margin-bottom:10px">About <span style="color:var(--red)">CineNova</span></h1><p style="font-size:0.95rem;color:var(--grey);line-height:1.7;max-width:520px;margin:0 auto">Your ultimate destination for movies, web series, and entertainment — free, fast, and always updated.</p></div>'
    + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px"><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:18px 12px;text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--red);margin-bottom:4px">5K+</div><div style="font-size:0.72rem;color:var(--grey);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Movies</div></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:18px 12px;text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--red);margin-bottom:4px">500+</div><div style="font-size:0.72rem;color:var(--grey);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Web Series</div></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:18px 12px;text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--red);margin-bottom:4px">Daily</div><div style="font-size:0.72rem;color:var(--grey);font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Updates</div></div></div>'
    + + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:22px;margin-bottom:14px"><h2 style="font-size:1rem;font-weight:800;margin-bottom:10px">▶ How to Watch</h2><p style="font-size:0.88rem;color:#bbb;line-height:1.7">1) Open any movie poster.<br>2) Tap <b style="color:#fff">Watch Now</b>.<br>3) Play full screen on-site — no extra apps.</p></div>'+ '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:22px;margin-bottom:14px"><h2 style="font-size:1rem;font-weight:800;margin-bottom:10px">⬇ Fast Download (1080p)</h2><p style="font-size:0.88rem;color:#bbb;line-height:1.7">Every title has a direct <b style="color:#fff">1080p Fast Download</b> link — secure, no fake buttons, no redirect spam.</p></div>'+ '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:22px;margin-bottom:14px"><h2 style="font-size:1rem;font-weight:800;margin-bottom:10px">📬 Request a Movie</h2><p style="font-size:0.88rem;color:#bbb;line-height:1.7">Title missing? Request from home or Contact page — we upload regularly based on user requests.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.25);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🎯</div><h2 style="font-size:1rem;font-weight:800">Who We Are</h2></div><p style="font-size:0.88rem;color:#bbb;line-height:1.8;margin-bottom:10px">CineNova is a free entertainment platform dedicated to bringing you the latest and greatest in movies, web series, and digital content. We are passionate cinephiles who believe great entertainment should be accessible to everyone.</p><p style="font-size:0.88rem;color:#bbb;line-height:1.8;margin-bottom:10px">Our team works around the clock to curate, organize, and update our library with fresh content — from Hollywood blockbusters and Bollywood hits to Korean dramas and animated gems.</p><div style="display:inline-flex;align-items:center;gap:8px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.25);border-radius:20px;padding:8px 16px;font-size:0.82rem;font-weight:700;color:#ff6b6b;margin-top:10px">❤️ Built with passion by the CineNova Team</div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.25);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">⚡</div><h2 style="font-size:1rem;font-weight:800">What Makes Us Different</h2></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:10px;padding:14px;display:flex;align-items:flex-start;gap:10px"><span style="font-size:1.2rem;flex-shrink:0">🌟</span><div><h4 style="font-size:0.82rem;font-weight:700;margin-bottom:3px">HD Quality</h4><p style="font-size:0.76rem;color:var(--grey);line-height:1.5;margin:0">480p, 720p & 1080p</p></div></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:10px;padding:14px;display:flex;align-items:flex-start;gap:10px"><span style="font-size:1.2rem;flex-shrink:0">🔄</span><div><h4 style="font-size:0.82rem;font-weight:700;margin-bottom:3px">Daily Updates</h4><p style="font-size:0.76rem;color:var(--grey);line-height:1.5;margin:0">New content every day</p></div></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:10px;padding:14px;display:flex;align-items:flex-start;gap:10px"><span style="font-size:1.2rem;flex-shrink:0">📱</span><div><h4 style="font-size:0.82rem;font-weight:700;margin-bottom:3px">Mobile Friendly</h4><p style="font-size:0.76rem;color:var(--grey);line-height:1.5;margin:0">All devices supported</p></div></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:10px;padding:14px;display:flex;align-items:flex-start;gap:10px"><span style="font-size:1.2rem;flex-shrink:0">🆓</span><div><h4 style="font-size:0.82rem;font-weight:700;margin-bottom:3px">100% Free</h4><p style="font-size:0.76rem;color:var(--grey);line-height:1.5;margin:0">No subscriptions, always free</p></div></div></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.25);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🚀</div><h2 style="font-size:1rem;font-weight:800">Our Mission</h2></div><p style="font-size:0.88rem;color:#bbb;line-height:1.8;margin-bottom:10px">Our mission is simple — to be the most comprehensive, user-friendly, and up-to-date entertainment hub on the internet. We believe that language, geography, or budget should never be a barrier to enjoying great cinema.</p><p style="font-size:0.88rem;color:#bbb;line-height:1.8">We are constantly improving our platform, adding new features, and listening to our community\'s feedback to deliver the best possible experience.</p></div>'
    + '<div style="background:linear-gradient(135deg,#1a0a0a,#111);border:1px solid rgba(229,9,20,0.2);border-radius:16px;padding:28px;text-align:center;margin-bottom:16px"><span style="font-size:2rem;display:block;margin-bottom:12px">📬</span><h2 style="font-size:1.1rem;font-weight:900;margin-bottom:8px">Have Questions or Suggestions?</h2><p style="font-size:0.86rem;color:#888;line-height:1.7;margin-bottom:20px">We love hearing from our community. Reach out to us anytime!</p><a href="/p/contact-us.html" style="display:inline-flex;align-items:center;gap:8px;background:var(--red);color:#fff;padding:11px 24px;border-radius:10px;font-size:0.9rem;font-weight:700">📩 Contact Us</a></div>';
  }

  // ── CONTACT US ──
  else if (path.indexOf('/p/contact-us') !== -1) {
    isStaticPage = true;
    pageContent = '<div style="text-align:center;padding:50px 20px 40px"><span style="font-size:3.5rem;display:block;margin-bottom:16px">📩</span><h1 style="font-size:2rem;font-weight:900;margin-bottom:10px">Contact <span style="color:var(--red)">Us</span></h1><p style="font-size:0.9rem;color:var(--grey);line-height:1.7;max-width:500px;margin:0 auto">Have a question, suggestion, or movie request? We\'d love to hear from you.</p></div>'
    + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px"><div style="background:var(--card);border:1px solid #1e1e1e;border-radius:14px;padding:22px;text-align:center"><span style="font-size:2rem;margin-bottom:12px;display:block">📧</span><h3 style="font-size:0.9rem;font-weight:800;margin-bottom:6px">Email Us</h3><p style="font-size:0.8rem;color:var(--grey);line-height:1.5;margin-bottom:12px">Reply within 24–48 hours</p><a href="mailto:contact@cinenova.site" style="display:inline-flex;align-items:center;gap:6px;background:var(--card2);border:1px solid #2a2a2a;color:#ccc;padding:8px 16px;border-radius:8px;font-size:0.8rem;font-weight:600">✉️ Send Email</a></div><div style="background:var(--card);border:1px solid #1e1e1e;border-radius:14px;padding:22px;text-align:center"><span style="font-size:2rem;margin-bottom:12px;display:block">🎬</span><h3 style="font-size:0.9rem;font-weight:800;margin-bottom:6px">Movie Request</h3><p style="font-size:0.8rem;color:var(--grey);line-height:1.5;margin-bottom:12px">Can\'t find a movie? Request it!</p><a href="/" style="display:inline-flex;align-items:center;gap:6px;background:var(--card2);border:1px solid #2a2a2a;color:#ccc;padding:8px 16px;border-radius:8px;font-size:0.8rem;font-weight:600">📤 Request Now</a></div></div>'
    + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px"><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px;text-align:center"><span style="font-size:1.4rem;margin-bottom:8px;display:block">⏱️</span><h4 style="font-size:0.78rem;font-weight:700;margin-bottom:4px">Response Time</h4><p style="font-size:0.72rem;color:var(--grey)">24–48 hours</p></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px;text-align:center"><span style="font-size:1.4rem;margin-bottom:8px;display:block">🌐</span><h4 style="font-size:0.78rem;font-weight:700;margin-bottom:4px">Languages</h4><p style="font-size:0.72rem;color:var(--grey)">English & Urdu</p></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px;text-align:center"><span style="font-size:1.4rem;margin-bottom:8px;display:block">📅</span><h4 style="font-size:0.78rem;font-weight:700;margin-bottom:4px">Support Days</h4><p style="font-size:0.72rem;color:var(--grey)">Mon – Sat</p></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:16px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:20px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.12);border:1px solid rgba(229,9,20,0.25);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">✍️</div><h2 style="font-size:1rem;font-weight:800">Send Us a Message</h2></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px"><div><label style="display:block;font-size:0.8rem;font-weight:700;color:#ccc;margin-bottom:6px">Your Name</label><input id="sp-name" placeholder="Enter your name" type="text" style="width:100%;padding:11px 14px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:10px;color:#fff;font-size:0.88rem;outline:none;font-family:inherit"/></div><div><label style="display:block;font-size:0.8rem;font-weight:700;color:#ccc;margin-bottom:6px">Email Address</label><input id="sp-email" placeholder="your@email.com" type="email" style="width:100%;padding:11px 14px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:10px;color:#fff;font-size:0.88rem;outline:none;font-family:inherit"/></div></div><div style="margin-bottom:14px"><label style="display:block;font-size:0.8rem;font-weight:700;color:#ccc;margin-bottom:6px">Subject</label><select id="sp-subject" style="width:100%;padding:11px 14px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:10px;color:#aaa;font-size:0.88rem;outline:none;font-family:inherit"><option value="">Select a topic...</option><option>🎬 Movie Request</option><option>🐛 Report a Bug</option><option>⚖️ DMCA / Copyright Issue</option><option>💡 Suggestion / Feedback</option><option>❓ General Question</option><option>🤝 Business / Collaboration</option></select></div><div style="margin-bottom:14px"><label style="display:block;font-size:0.8rem;font-weight:700;color:#ccc;margin-bottom:6px">Message</label><textarea id="sp-message" placeholder="Write your message here..." style="width:100%;padding:11px 14px;background:#0d0d0d;border:1px solid #2a2a2a;border-radius:10px;color:#fff;font-size:0.88rem;outline:none;font-family:inherit;resize:vertical;min-height:110px;line-height:1.6"></textarea></div><button onclick="cvSendContact()" style="width:100%;padding:13px;background:var(--red);color:#fff;border:none;border-radius:10px;font-size:0.92rem;font-weight:700;cursor:pointer">📨 Send Message</button><div id="sp-msg" style="text-align:center;font-size:0.8rem;margin-top:10px;min-height:16px"></div></div>'
    + '<div style="background:linear-gradient(135deg,#0d0d0d,#111);border:1px solid rgba(229,9,20,0.15);border-radius:16px;padding:20px;text-align:center"><p style="font-size:0.82rem;color:#888;line-height:1.7">⚠️ For <strong style="color:#ccc">DMCA / copyright</strong> requests, please use the <a href="/p/dmca.html" style="color:var(--red)">DMCA page</a> for faster processing.</p></div>';
  }

  // ── PRIVACY POLICY ──
  else if (path.indexOf('/p/privacy-policy') !== -1) {
    isStaticPage = true;
    pageContent = '<div style="text-align:center;padding:50px 20px 36px"><span style="font-size:3.5rem;display:block;margin-bottom:16px">🔒</span><h1 style="font-size:2rem;font-weight:900;margin-bottom:10px">Privacy <span style="color:var(--red)">Policy</span></h1><p style="font-size:0.88rem;color:var(--grey);line-height:1.7;max-width:520px;margin:0 auto">We value your privacy. This policy explains what data we collect, how we use it, and your rights as a user of CineNova.</p></div>'
    + '<div style="text-align:center;margin-bottom:24px"><div style="display:inline-flex;align-items:center;gap:8px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);border-radius:20px;padding:7px 16px;font-size:0.78rem;color:#ff6b6b">📅 Last Updated: January 1, 2025</div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:12px">Welcome to <strong style="color:#fff">CineNova</strong>. By accessing our website, you agree to the terms described in this Privacy Policy.</p><div style="background:rgba(229,9,20,0.06);border:1px solid rgba(229,9,20,0.18);border-radius:10px;padding:14px 16px;font-size:0.84rem;color:#ddd;line-height:1.7"><strong style="color:#ff6b6b">📌 Summary:</strong> We collect minimal data, we don\'t sell your personal information, and we use industry-standard practices to keep your data safe.</div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">📊</div><h2 style="font-size:1rem;font-weight:800">1. Information We Collect</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:10px">We collect information you provide (name, email, contact form messages, Google Sign-In for age verification) and information collected automatically (IP address, browser type, pages visited, cookies).</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🎯</div><h2 style="font-size:1rem;font-weight:800">2. How We Use Your Information</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:10px">We use your information to respond to inquiries, improve website performance, analyze usage, prevent fraud, and serve relevant advertisements. We do <strong style="color:#fff">not</strong> sell or rent your personal information.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🍪</div><h2 style="font-size:1rem;font-weight:800">3. Cookies & Tracking</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">We use essential, analytics, advertising, and preference cookies. You can disable cookies in your browser settings, though some features may not function correctly without them.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🔗</div><h2 style="font-size:1rem;font-weight:800">4. Third-Party Services</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">We use Google Analytics, Google AdSense, Firebase, TMDB API, and Blogger. Each has their own privacy policies governing their data collection practices.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">👶</div><h2 style="font-size:1rem;font-weight:800">5. Children\'s Privacy</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">CineNova is not intended for children under 13. We do not knowingly collect personal information from children. Adult content section requires 18+ age verification via Google Sign-In.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">⚖️</div><h2 style="font-size:1rem;font-weight:800">6. Your Rights</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:10px">You have rights to access, correct, delete, object to, and receive a portable copy of your personal data. To exercise these rights, contact us via the <a href="/p/contact-us.html" style="color:var(--red)">Contact Us</a> page.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">📬</div><h2 style="font-size:1rem;font-weight:800">7. Contact Us</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">Questions about this Privacy Policy? Reach out via our <a href="/p/contact-us.html" style="color:var(--red)">Contact Page</a> or email <strong style="color:#ddd">contact@cinenova.site</strong>.</p></div>';
  }

  // ── DMCA ──
  else if (path.indexOf('/p/dmca') !== -1) {
    isStaticPage = true;
    pageContent = '<div style="text-align:center;padding:50px 20px 36px"><span style="font-size:3.5rem;display:block;margin-bottom:16px">⚖️</span><h1 style="font-size:2rem;font-weight:900;margin-bottom:10px">DMCA <span style="color:var(--red)">Policy</span></h1><p style="font-size:0.88rem;color:var(--grey);line-height:1.7;max-width:520px;margin:0 auto">CineNova respects intellectual property rights. If you are a copyright holder, please follow the process below.</p></div>'
    + '<div style="text-align:center;margin-bottom:24px"><div style="display:inline-flex;align-items:center;gap:8px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);border-radius:20px;padding:7px 16px;font-size:0.78rem;color:#ff6b6b">📅 Last Updated: January 1, 2025</div></div>'
    + '<div style="background:linear-gradient(135deg,#1a0a00,#130d00);border:1px solid rgba(245,197,24,0.25);border-radius:14px;padding:20px;margin-bottom:20px;display:flex;gap:14px;align-items:flex-start"><div style="font-size:1.6rem;flex-shrink:0;margin-top:2px">⚠️</div><div><h3 style="font-size:0.9rem;font-weight:800;color:#f5c518;margin-bottom:6px">Important Notice</h3><p style="font-size:0.84rem;color:#c8a84b;line-height:1.7">CineNova operates under the <strong>Digital Millennium Copyright Act (DMCA)</strong>. We respond to legitimate takedown requests within <strong>24–72 hours</strong>.</p></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">📖</div><h2 style="font-size:1rem;font-weight:800">About Our DMCA Policy</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:10px">CineNova is a content aggregation and indexing platform. We do not host any media files directly on our servers. All content is linked from third-party servers and streaming providers.</p><p style="font-size:0.87rem;color:#bbb;line-height:1.85">We fully respect the rights of copyright holders and comply with the DMCA. If you believe any content on our platform infringes your copyright, please submit a formal takedown notice.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">📝</div><h2 style="font-size:1rem;font-weight:800">How to Submit a DMCA Notice</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:14px">Your notice must include:</p><div style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;gap:14px;align-items:flex-start"><div style="width:32px;height:32px;border-radius:50%;background:rgba(229,9,20,0.15);border:1px solid rgba(229,9,20,0.3);display:flex;align-items:center;justify-content:center;font-size:0.78rem;font-weight:900;color:var(--red);flex-shrink:0">1</div><div><h4 style="font-size:0.87rem;font-weight:700;margin-bottom:4px">Identify Yourself</h4><p style="font-size:0.83rem;color:#aaa;line-height:1.6">Your full legal name, address, phone, and email as the copyright owner or representative.</p></div></div><div style="display:flex;gap:14px;align-items:flex-start"><div style="width:32px;height:32px;border-radius:50%;background:rgba(229,9,20,0.15);border:1px solid rgba(229,9,20,0.3);display:flex;align-items:center;justify-content:center;font-size:0.78rem;font-weight:900;color:var(--red);flex-shrink:0">2</div><div><h4 style="font-size:0.87rem;font-weight:700;margin-bottom:4px">Identify the Copyrighted Work</h4><p style="font-size:0.83rem;color:#aaa;line-height:1.6">A clear description or link to the original copyrighted work you claim has been infringed.</p></div></div><div style="display:flex;gap:14px;align-items:flex-start"><div style="width:32px;height:32px;border-radius:50%;background:rgba(229,9,20,0.15);border:1px solid rgba(229,9,20,0.3);display:flex;align-items:center;justify-content:center;font-size:0.78rem;font-weight:900;color:var(--red);flex-shrink:0">3</div><div><h4 style="font-size:0.87rem;font-weight:700;margin-bottom:4px">Identify the Infringing Content</h4><p style="font-size:0.83rem;color:#aaa;line-height:1.6">The exact URL(s) on our website where the allegedly infringing content appears.</p></div></div><div style="display:flex;gap:14px;align-items:flex-start"><div style="width:32px;height:32px;border-radius:50%;background:rgba(229,9,20,0.15);border:1px solid rgba(229,9,20,0.3);display:flex;align-items:center;justify-content:center;font-size:0.78rem;font-weight:900;color:var(--red);flex-shrink:0">4</div><div><h4 style="font-size:0.87rem;font-weight:700;margin-bottom:4px">Good Faith & Accuracy Statements</h4><p style="font-size:0.83rem;color:#aaa;line-height:1.6">Statements of good faith belief and accuracy under penalty of perjury, plus your electronic signature.</p></div></div></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🔄</div><h2 style="font-size:1rem;font-weight:800">Counter-Notification</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">If you believe content was removed by mistake, you may submit a counter-notification with your contact info, identification of removed content, statement that removal was in error, and your signature.</p></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🚫</div><h2 style="font-size:1rem;font-weight:800">Repeat Infringer Policy</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">CineNova has a zero-tolerance policy for repeat copyright infringers. We will terminate accounts and access for users found to be repeat infringers.</p></div>'
    + '<div style="background:linear-gradient(135deg,#1a0a0a,#111);border:1px solid rgba(229,9,20,0.2);border-radius:16px;padding:28px;text-align:center;margin-bottom:14px"><h2 style="font-size:1.2rem;font-weight:900;margin-bottom:8px">Submit a DMCA Takedown Request</h2><p style="font-size:0.86rem;color:#888;line-height:1.7;margin-bottom:20px;max-width:480px;margin-left:auto;margin-right:auto">Send all required information through our contact page and we\'ll process it within 24–72 hours.</p><a href="/p/contact-us.html" style="display:inline-flex;align-items:center;gap:8px;background:var(--red);color:#fff;padding:12px 28px;border-radius:10px;font-size:0.92rem;font-weight:700">⚖️ Submit DMCA Request</a></div>';
  }

  // ── DISCLAIMER ──
  else if (path.indexOf('/p/disclaimer') !== -1) {
    isStaticPage = true;
    pageContent = '<div style="text-align:center;padding:50px 20px 36px"><span style="font-size:3.5rem;display:block;margin-bottom:16px">📋</span><h1 style="font-size:2rem;font-weight:900;margin-bottom:10px">Dis<span style="color:var(--red)">claimer</span></h1><p style="font-size:0.88rem;color:var(--grey);line-height:1.7;max-width:520px;margin:0 auto">Please read this disclaimer carefully before using CineNova. By accessing our website, you acknowledge and agree to the terms outlined below.</p></div>'
    + '<div style="text-align:center;margin-bottom:24px"><div style="display:inline-flex;align-items:center;gap:8px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);border-radius:20px;padding:7px 16px;font-size:0.78rem;color:#ff6b6b">📅 Last Updated: January 1, 2025</div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">📌</div><h2 style="font-size:1rem;font-weight:800">General Disclaimer</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:12px">The information on <strong style="color:#fff">CineNova</strong> (cinenova.site) is provided strictly for <strong style="color:#fff">entertainment and informational purposes only</strong>. We make no warranties regarding accuracy, completeness, or reliability.</p><div style="background:linear-gradient(135deg,#0d0a00,#111008);border:1px solid rgba(245,197,24,0.2);border-radius:12px;padding:16px 18px;display:flex;gap:12px;align-items:flex-start"><span style="font-size:1.3rem;flex-shrink:0">⚠️</span><p style="font-size:0.84rem;color:#c8a84b;line-height:1.7;margin:0">CineNova reserves the right to modify, update, or remove any content at any time without prior notice.</p></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🛡️</div><h2 style="font-size:1rem;font-weight:800">Key Disclaimers</h2></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px"><span style="font-size:1.4rem;margin-bottom:8px;display:block">🔗</span><h4 style="font-size:0.82rem;font-weight:800;margin-bottom:6px">No Direct Hosting</h4><p style="font-size:0.78rem;color:var(--grey);line-height:1.5;margin:0">We do not host, upload, or store any media files. All content is linked from third-party sources.</p></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px"><span style="font-size:1.4rem;margin-bottom:8px;display:block">©️</span><h4 style="font-size:0.82rem;font-weight:800;margin-bottom:6px">Copyright Respect</h4><p style="font-size:0.78rem;color:var(--grey);line-height:1.5;margin:0">All trademarks, movie titles, posters, and media belong to their respective owners.</p></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px"><span style="font-size:1.4rem;margin-bottom:8px;display:block">🌐</span><h4 style="font-size:0.82rem;font-weight:800;margin-bottom:6px">External Links</h4><p style="font-size:0.78rem;color:var(--grey);line-height:1.5;margin:0">We are not responsible for content or accuracy of external websites we link to.</p></div><div style="background:var(--card2);border:1px solid #1e1e1e;border-radius:12px;padding:16px"><span style="font-size:1.4rem;margin-bottom:8px;display:block">📡</span><h4 style="font-size:0.82rem;font-weight:800;margin-bottom:6px">Third-Party Content</h4><p style="font-size:0.78rem;color:var(--grey);line-height:1.5;margin:0">Content from TMDB and streaming servers is provided by those services and subject to their terms.</p></div></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🚫</div><h2 style="font-size:1rem;font-weight:800">No Hosting of Copyrighted Content</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85;margin-bottom:12px">CineNova is an <strong style="color:#fff">index and aggregator</strong>. We do not upload, store, or transmit any copyrighted media. All links point to files hosted on independent third-party servers over which we have no control.</p><div style="background:rgba(229,9,20,0.06);border:1px solid rgba(229,9,20,0.15);border-radius:12px;padding:16px 18px"><p style="font-size:0.84rem;color:#ddd;line-height:1.7;margin:0"><strong style="color:#ff6b6b">📢 Copyright Holders:</strong> Submit formal requests through our <a href="/p/dmca.html" style="color:var(--red)">DMCA page</a> and we will take prompt action.</p></div></div>'
    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">⚖️</div><h2 style="font-size:1rem;font-weight:800">Limitation of Liability</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">CineNova and its operators shall not be liable for any damages arising from your access to or use of the website, any content obtained through the website, unauthorized access to your data, viruses from third-party links, or errors/inaccuracies in any content.</p></div>'

    + '<div style="background:var(--card);border:1px solid #1e1e1e;border-radius:16px;padding:24px;margin-bottom:14px"><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px"><div style="width:42px;height:42px;border-radius:12px;background:rgba(229,9,20,0.1);border:1px solid rgba(229,9,20,0.2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0">🔄</div><h2 style="font-size:1rem;font-weight:800">Changes to This Disclaimer</h2></div><p style="font-size:0.87rem;color:#bbb;line-height:1.85">CineNova reserves the right to update this Disclaimer at any time. Continued use of the website constitutes acceptance of new terms. Questions? Visit our <a href="/p/contact-us.html" style="color:var(--red)">Contact Page</a>.</p></div>';
  }

  // Apply the page routing
  if (isStaticPage) {
    // Hide main site content
    var mainContent = document.getElementById('cv-main-content');
    if (mainContent) mainContent.style.display = 'none';
    // Show static page
    var staticEl = document.getElementById('cv-static-page');
    if (staticEl) {
      staticEl.innerHTML = pageContent;
      staticEl.style.display = 'block';
    }
    // Update nav links active state
    document.querySelectorAll('.cv-pill').forEach(function(p){ p.style.display='none'; });
    var cats = document.getElementById('cv-cats');
    if (cats) cats.style.display = 'none';
  }
  // Note: loadMoviesFirstPage(), watchNewMovies(), setupInfiniteScroll()
  // are called inside _cvOnFirebaseReady() after Firebase loads.
})();

// Banner intro removed — content shows immediately

// ══════════════════════════════════
// FEATURED BANNER — AUTO SLIDER (10 sec)
// ══════════════════════════════════
var featuredList = [];
var featuredIdx = 0;
var featuredTimer = null;

// ══ NOW SHOWING HERO — auto-rotating poster showcase from latest Firebase movies ══
var _cvNsPool = [];
var _cvNsOffset = 0;
var _cvNsTimer = null;

function buildNsHero() {
  // PERMANENT OFF — Now Showing removed
  try {
    var hero = document.getElementById('cv-ns-hero');
    if (hero) {
      hero.style.display = 'none';
      hero.innerHTML = '';
    }
    if (typeof _cvNsTimer !== 'undefined' && _cvNsTimer) {
      clearInterval(_cvNsTimer);
      _cvNsTimer = null;
    }
  } catch (e) {}
  return;
}
function _cvNsPick() { return []; }
function _cvNsRender() {}
function _cvNsRotate() {}


function buildFeatured() {
  // "This Week's" auto-slider — replaces old featured banner
  var wrap = document.getElementById('cv-featured-wrap');
  if (!wrap) return;

  // Home only
  var isHome = (typeof selCat === 'undefined' || !selCat || selCat === 'all')
    && !(typeof selGenre !== 'undefined' && selGenre);
  try {
    var path = (location.pathname || '/').toLowerCase();
    if (path.indexOf('/category/') === 0 || path.indexOf('/genre/') === 0 || path.indexOf('/movie/') === 0) isHome = false;
  } catch (eP) {}

  if (!isHome) {
    wrap.style.display = 'none';
    if (window._cvTwTimer) { try { clearInterval(window._cvTwTimer); } catch (e) {} window._cvTwTimer = null; }
    return;
  }

  var weekMs = 7 * 24 * 60 * 60 * 1000;
  var now = Date.now();
  var week = [], fallback = [];
  for (var i = 0; i < (allData || []).length; i++) {
    var m = allData[i];
    if (!m || !m.thumbnail) continue;
    if (typeof cvIsAdultItem === 'function' && cvIsAdultItem(m)) continue;
    if (m.published === false) continue;
    var ts = Number(m.addedAt || m.createdAt || 0);
    if (ts && (now - ts) <= weekMs) week.push(m);
    else fallback.push(m);
    if (week.length >= 20) break;
  }
  function byNew(a, b) {
    return Number(b.addedAt || b.createdAt || 0) - Number(a.addedAt || a.createdAt || 0);
  }
  week.sort(byNew);
  fallback.sort(byNew);
  var pool = (week.length ? week : fallback).slice(0, 16);
  if (!pool.length) {
    wrap.style.display = 'none';
    return;
  }

  wrap._adminEnabled = true;
  wrap._customMode = false;
  wrap.classList.add('cv-tw-wrap');
  wrap.style.display = 'block';

  var html = ''
    + '<div class="cv-tw-viewport">'
    +   '<div class="cv-tw-track" id="cv-tw-track">';

  for (var j = 0; j < pool.length; j++) {
    var mv = pool[j];
    var key = mv._key || '';
    var thumb = mv.thumbnail || '';
    try {
      if (typeof cvThumb === 'function') thumb = cvThumb(mv.thumbnail) || mv.thumbnail;
    } catch (e3) {}
    var slug = mv.seoSlug || (typeof cvSlug === 'function' ? cvSlug(mv.title) : '') || encodeURIComponent(key);
    var title = mv.title || 'Movie';
    var year = mv.year ? String(mv.year) : '';
    var q = '';
    try {
      var qm = String(mv.quality || '').match(/\d{3,4}\s*p/i);
      if (qm) q = qm[0].replace(/\s+/g, '').toUpperCase();
    } catch (e4) {}
    var isFresh = false;
    try {
      var ats = Number(mv.addedAt || 0);
      isFresh = ats && (now - ats) < 3 * 24 * 60 * 60 * 1000;
    } catch (e5) {}

    html += '<a class="cv-tw-card" href="/movie/' + (typeof escHtml === 'function' ? escHtml(slug) : slug)
      + '" data-key="' + (typeof escHtml === 'function' ? escHtml(key) : key)
      + '" onclick="event.preventDefault();openModal(\'' + (typeof escJs === 'function' ? escJs(key) : key) + '\')">'
      + '<div class="cv-tw-poster-wrap">'
      + (isFresh ? '<span class="cv-tw-badge">NEW</span>' : '')
      + (q ? '<span class="cv-tw-q">' + q + '</span>' : '')
      + '<img class="cv-tw-poster" src="' + (typeof escHtml === 'function' ? escHtml(thumb) : thumb)
      + '" alt="" loading="' + (j < 5 ? 'eager' : 'lazy') + '" decoding="async" onerror="this.style.opacity=.3"/>'
      + '</div>'
      + '</a>';
  }
  html += '</div></div>';
  wrap.innerHTML = html;

  // Finger swipe (native scroll) + buttons + soft auto-slide
  var track = document.getElementById('cv-tw-track');
  var vp = wrap.querySelector('.cv-tw-viewport');
  if (track) {
    track.style.transform = '';
    track.style.willChange = 'auto';
  }
  function cardStep() {
    try {
      var c = track && track.querySelector('.cv-tw-card');
      if (!c) return 130;
      return c.offsetWidth + 10;
    } catch (e) { return 130; }
  }
  function go(dir) {
    if (!vp) return;
    var step = cardStep() * (window.innerWidth >= 700 ? 3 : 2);
    var max = Math.max(0, (track ? track.scrollWidth : 0) - vp.clientWidth);
    var next = Math.min(max, Math.max(0, vp.scrollLeft + dir * step));
    if (dir > 0 && vp.scrollLeft >= max - 4) next = 0;
    if (dir < 0 && vp.scrollLeft <= 4) next = max;
    try {
      vp.scrollTo({ left: next, behavior: 'smooth' });
    } catch (e) { vp.scrollLeft = next; }
  }
  var prev = document.getElementById('cv-tw-prev');
  var nextBtn = document.getElementById('cv-tw-next');
  if (prev) prev.onclick = function(e) { e.preventDefault(); go(-1); restart(); };
  if (nextBtn) nextBtn.onclick = function(e) { e.preventDefault(); go(1); restart(); };

  function restart() {
    if (window._cvTwTimer) clearInterval(window._cvTwTimer);
    window._cvTwTimer = setInterval(function() {
      if (document.hidden) return;
      go(1);
    }, 4500);
  }
  if (window._cvTwTimer) clearInterval(window._cvTwTimer);
  if (pool.length > 3) restart();

  // Pause auto while user swipes / holds
  try {
    if (vp && !vp._twSwipeBound) {
      vp._twSwipeBound = true;
      var _pauseT = null;
      function pauseAuto() {
        if (window._cvTwTimer) clearInterval(window._cvTwTimer);
        if (_pauseT) clearTimeout(_pauseT);
        _pauseT = setTimeout(restart, 5000);
      }
      vp.addEventListener('touchstart', pauseAuto, { passive: true });
      vp.addEventListener('touchmove', pauseAuto, { passive: true });
      vp.addEventListener('mousedown', pauseAuto);
      vp.addEventListener('wheel', pauseAuto, { passive: true });
      vp.addEventListener('scroll', function() {
        if (_pauseT) clearTimeout(_pauseT);
        _pauseT = setTimeout(restart, 5000);
      }, { passive: true });
    }
  } catch (eT) {}
}



function featuredGoTo(idx) {
  var card = document.getElementById('cv-featured-card');
  if (!card) return;
  var wrap = document.getElementById('cv-featured-wrap');
  var isCustom = wrap && wrap._customMode;

  // For custom mode allow same index (restart animation)
  if (!isCustom && idx === featuredIdx && document.getElementById('cv-featured-title') && document.getElementById('cv-featured-title').textContent) return;

  // Reset progress bar immediately
  var pbar = document.getElementById('cv-custom-pbar');
  if (pbar) { pbar.style.transition='none'; pbar.style.width='0%'; }

  // Fade out
  card.classList.add('cv-feat-transitioning');
  setTimeout(function() {
    featuredIdx = idx;
    featuredShowSlide(idx);
    card.classList.remove('cv-feat-transitioning');
    // Update dots
    var dots = document.querySelectorAll('.cv-feat-dot');
    dots.forEach(function(d, i) { d.classList.toggle('active', i === idx); });
    // Reset timer
    if (featuredTimer) { clearInterval(featuredTimer); }
    if (featuredList.length > 1) {
      var interval = isCustom ? 6000 : 10000;
      featuredTimer = setInterval(function() {
        if (document.hidden) return; // tab background ho to CPU/battery bachao
        featuredGoTo((featuredIdx + 1) % featuredList.length);
      }, interval);
    }
  }, 400);
}

function featuredShowSlide(idx) {
  var m = featuredList[idx];
  if (!m) return;

  var wrap = document.getElementById('cv-featured-wrap');
  var isCustom = wrap && wrap._customMode && m._custom;

  var img = document.getElementById('cv-featured-img');
  var bg  = document.getElementById('cv-featured-bg');
  var posterWrap = document.getElementById('cv-featured-poster-wrap');
  var infoEl = document.getElementById('cv-featured-info');
  var actionsEl = document.getElementById('cv-featured-actions');
  var titleEl  = document.getElementById('cv-featured-title');
  var descEl   = document.getElementById('cv-featured-desc');
  var metaEl   = document.getElementById('cv-featured-meta');
  var ageEl    = document.getElementById('cv-featured-age');

  if (isCustom) {
    // ── CUSTOM IMAGE SLIDE MODE ──
    // Hide movie-specific UI
    if (infoEl)    infoEl.style.display = 'none';
    if (actionsEl) actionsEl.style.display = 'none';
    if (ageEl)     ageEl.style.display = 'none';
    document.getElementById('cv-featured-mute') && (document.getElementById('cv-featured-mute').style.display = 'none');
    document.getElementById('cv-featured-badge') && (document.getElementById('cv-featured-badge').style.display = 'none');
    document.getElementById('cv-featured-logo-actions') && (document.getElementById('cv-featured-logo-actions').style.display = 'none');

    // Full bleed image
    if (img) {
      img.src = m.thumbnail;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;position:absolute;inset:0;';
      // Ken Burns animation
      img.style.animation = 'none';
      void img.offsetWidth; // reflow
      img.style.animation = 'cvBannerKenBurns 6s ease-in-out forwards';
    }
    if (bg) {
      bg.style.backgroundImage = 'url(' + m.thumbnail + ')';
      bg.style.opacity = '1';
    }
    if (posterWrap) posterWrap.style.display = 'none';

    // Stylish overlay text (image number / caption)
    var customCap = document.getElementById('cv-custom-caption');
    if (!customCap) {
      customCap = document.createElement('div');
      customCap.id = 'cv-custom-caption';
      customCap.style.cssText = 'position:absolute;bottom:0;left:0;right:0;padding:28px 32px 24px;background:linear-gradient(to top,rgba(0,0,0,0.85) 0%,rgba(0,0,0,0.4) 60%,transparent 100%);z-index:5;pointer-events:none;';
      var card = document.getElementById('cv-featured-card');
      if (card) card.appendChild(customCap);
    }
    customCap.style.display = 'block';
    customCap.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:flex-end;">' +
        '<div style="font-size:0.7rem;color:rgba(255,255,255,0.7);letter-spacing:1px;background:rgba(0,0,0,0.55);padding:3px 9px;border-radius:10px;">' + (idx+1) + ' / ' + featuredList.length + '</div>' +
      '</div>';

    // Animated neon progress bar
    var pbar = document.getElementById('cv-custom-pbar');
    if (!pbar) {
      pbar = document.createElement('div');
      pbar.id = 'cv-custom-pbar';
      pbar.style.cssText = 'position:absolute;bottom:0;left:0;height:3px;background:linear-gradient(to right,#e50914,#ff6b35,#e50914);z-index:10;width:0%;border-radius:0 2px 2px 0;box-shadow:0 0 8px #e50914;';
      var card = document.getElementById('cv-featured-card');
      if (card) card.appendChild(pbar);
    }
    pbar.style.transition = 'none';
    pbar.style.width = '0%';
    void pbar.offsetWidth;
    pbar.style.transition = 'width 6s linear';
    pbar.style.width = '100%';

    return; // done for custom mode
  }

  // ── NORMAL MOVIE SLIDE MODE ──
  // Restore hidden elements
  if (infoEl)    infoEl.style.display = '';
  if (actionsEl) actionsEl.style.display = '';
  if (ageEl)     ageEl.style.display = '';
  document.getElementById('cv-featured-mute') && (document.getElementById('cv-featured-mute').style.display = '');
  if (posterWrap) posterWrap.style.display = '';
  var customCap2 = document.getElementById('cv-custom-caption');
  if (customCap2) customCap2.style.display = 'none';
  var pbar2 = document.getElementById('cv-custom-pbar');
  if (pbar2) { pbar2.style.transition='none'; pbar2.style.width='0%'; }

  if (img) { img.style.cssText = ''; img.style.animation = 'none'; }

  // Poster image (full bleed)
  if (m.thumbnail) {
    img.src = m.thumbnail;
    img.style.display = 'block';
    if (bg) bg.style.backgroundImage = 'url(' + m.thumbnail + ')';
  } else {
    img.style.display = 'none';
    if (bg) bg.style.background = '#111';
  }

  // Title
  if (titleEl) titleEl.textContent = m.title || 'Untitled';

  // Description
  if (descEl) {
    if (m.description) {
      descEl.textContent = m.description;
      descEl.style.display = '-webkit-box';
    } else {
      descEl.style.display = 'none';
    }
  }

  // Meta
  if (metaEl) {
    var metaParts = [];
    if (m.year)     metaParts.push({t:'year',v:m.year});
    if (m.rating)   metaParts.push({t:'rating',v:'★ ' + m.rating});
    if (m.genre)    metaParts.push({t:'genre',v:m.genre.charAt(0).toUpperCase()+m.genre.slice(1)});
    if (m.language) metaParts.push({t:'lang',v:m.language});
    if (m.quality)  metaParts.push({t:'qual',v:m.quality});
    metaEl.innerHTML = metaParts.map(function(p,i) {
      return (i>0?'<span class="cv-feat-meta-dot"></span>':'')+
        '<span class="cv-feat-meta-item">'+escHtml(p.v)+'</span>';
    }).join('');
  }

  // Age rating removed

  // Mute button
  var muteBtn = document.getElementById('cv-featured-mute');
  if (muteBtn && !muteBtn._init) {
    muteBtn._init = true;
    muteBtn._muted = true;
    muteBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      muteBtn._muted = !muteBtn._muted;
      var icon = document.getElementById('cv-mute-icon');
      if (icon) {
        icon.innerHTML = muteBtn._muted
          ? '<polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>'
          : '<polygon points="11,5 6,9 2,9 2,15 6,15 11,19"/><path d="M19.07,4.93a10,10,0,0,1,0,14.14"/><path d="M15.54,8.46a5,5,0,0,1,0,7.07"/>';
      }
    });
  }

  // Buttons
  (function(key) {
    var card = document.getElementById('cv-featured-card');
    card.onclick = null;
    var playBtn = document.getElementById('cv-featured-play');
    if (playBtn) {
      playBtn.onclick = function(e) {
        e.stopPropagation();
        if (m.videoUrl) playVideo(m.videoUrl, m.title || 'Now Playing');
        else openModal(key);
      };
    }
    var infoBtn = document.getElementById('cv-featured-info-btn');
    if (infoBtn) {
      infoBtn.onclick = function(e) {
        e.stopPropagation();
        openModal(key);
      };
    }
  })(m._key);
}



function cvIsPwaApp() {
  try {
    if (window.matchMedia('(display-mode: standalone)').matches) return true;
    if (window.navigator.standalone === true) return true;
    if (document.referrer && document.referrer.indexOf('android-app://') === 0) return true;
  } catch (e) {}
  return false;
}
function cvApplyPwaShell() {
  try {
    if (cvIsPwaApp()) document.body.classList.add('cv-pwa-app');
    else document.body.classList.remove('cv-pwa-app');
  } catch (e) {}
}
cvApplyPwaShell();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', cvApplyPwaShell);
} else {
  setTimeout(cvApplyPwaShell, 0);
}

// ══════════════════════════════════
// MovieBox-style HOME ROWS + BOTTOM NAV
// ══════════════════════════════════
function cvMbIsAdult(m) {
  try { return typeof cvIsAdultItem === 'function' && cvIsAdultItem(m); } catch (e) { return false; }
}
function cvMbMatchCat(m, catKey) {
  if (!m || !catKey) return false;
  var c = String(m.category || '').toLowerCase().replace(/[\s\-]+/g, '_');
  if (c === catKey) return true;
  if (catKey === 'bollywood_hindi' && (c === 'bollywood' || c === 'bollywood_hindi')) return true;
  if (catKey === 'south_hindi' && (c === 'south_hindi' || c === 'tollywood' || c === 'south' || c === 'south_indian' || c === 'tamil' || c === 'telugu' || c === 'tamil_telugu')) return true;
  if (catKey === 'webseries_hindi' && (c === 'webseries' || c === 'webseries_hindi' || c === 'web_series')) return true;
  if (catKey === 'hindi_dubbed' && (c === 'hindi_dubbed' || c === 'hollywood_hindi')) return true;
  if (catKey === 'english_movies' && (c === 'english_movies' || c === 'hollywood' || c === 'english')) return true;
  if (catKey === 'dual_audio' && c === 'dual_audio') return true;
  if (catKey === 'animation_hindi_dubbed' && (c === 'animation' || c === 'animation_hindi_dubbed')) return true;
  if (catKey === 'kdrama_hindi' && (c === 'kdrama' || c === 'kdrama_hindi')) return true;
  return false;
}
function cvMbThumb(m) {
  var t = (m && (m.thumbnail || m.poster)) || '';
  if (!t) return '';
  try {
    if (typeof cvThumb === 'function') return cvThumb(t) || t;
  } catch (e) {}
  return t;
}
function cvMbCardHtml(m) {
  var key = m._key || '';
  var slug = m.seoSlug || (typeof cvSlug === 'function' ? cvSlug(m.title) : '') || encodeURIComponent(key);
  var thumb = cvMbThumb(m);
  var title = (m.title || 'Movie').substring(0, 60);
  var img = thumb
    ? '<img class="cv-mb-poster" src="' + escHtml(thumb) + '" alt="" loading="lazy" decoding="async" width="148" height="222"/>'
    : '<div class="cv-mb-poster" style="display:flex;align-items:center;justify-content:center;font-size:2rem">🎬</div>';
  return '<a class="cv-mb-card" href="/movie/' + escHtml(slug) + '" data-key="' + escHtml(key) + '" onclick="event.preventDefault();openModal(\'' + escJs(key) + '\')">' +
    img + '<div class="cv-mb-card-title">' + escHtml(title) + '</div></a>';
}
function cvMbBuildRow(title, list, moreCat) {
  if (!list || !list.length) return '';
  var moreBtn = '';
  if (moreCat) {
    moreBtn = '<button type="button" class="cv-mb-row-more" onclick="cvMbOpenCat(\'' + escJs(moreCat) + '\')">More ›</button>';
  }
  var cards = list.map(cvMbCardHtml).join('');
  return '<section class="cv-mb-row">' +
    '<div class="cv-mb-row-head"><div class="cv-mb-row-title">' + escHtml(title) + '</div>' + moreBtn + '</div>' +
    '<div class="cv-mb-track-wrap"><div class="cv-mb-track">' + cards + '</div></div></section>';
}
function cvMbOpenCat(cat) {
  try {
    var pill = document.querySelector('.cv-pill[data-cat="' + cat + '"]');
    if (pill) { pill.click(); return; }
  } catch (e) {}
  try {
    if (typeof filterByCat === 'function') { filterByCat(cat); return; }
  } catch (e2) {}
  try {
    selCat = cat; selGenre = '';
    if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility(cat);
    if (typeof renderGrid === 'function') renderGrid(true);
    if (typeof history !== 'undefined' && typeof cvBuildFilterUrl === 'function') {
      history.pushState({}, '', cvBuildFilterUrl(cat, false));
    }
  } catch (e3) {}
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function cvBuildMovieBoxHome() {
  var host = document.getElementById('cv-mb-home');
  if (!host) return;
  function cvMbSetReady(on) {
    try {
      if (on) document.body.classList.add('cv-mb-ready');
      else document.body.classList.remove('cv-mb-ready');
    } catch (e) {}
  }
  // Normal website: never MovieBox rows — only installed PWA app
  if (typeof cvIsPwaApp === 'function' && !cvIsPwaApp()) {
    host.style.display = 'none';
    host.innerHTML = '';
    cvMbSetReady(false);
    return;
  }
  var isHome = (typeof selCat === 'undefined' || selCat === 'all' || !selCat) && !(typeof selGenre !== 'undefined' && selGenre);
  if (!isHome) {
    host.style.display = 'none';
    host.innerHTML = '';
    cvMbSetReady(false);
    return;
  }
  var data = (typeof allData !== 'undefined' && allData) ? allData : [];
  if (!data.length) {
    host.innerHTML = '';
    cvMbSetReady(false); // data nahi — normal grid dikhao
    return;
  }
  function take(filterFn, n) {
    var out = [];
    for (var i = 0; i < data.length && out.length < n; i++) {
      var m = data[i];
      if (!m || cvMbIsAdult(m)) continue;
      if (m.published === false || m.status === 'draft') continue;
      if (filterFn && !filterFn(m)) continue;
      out.push(m);
    }
    return out;
  }
  var recent = take(null, 16);
  var bolly = take(function(m){ return cvMbMatchCat(m, 'bollywood_hindi'); }, 14);
  var south = take(function(m){ return cvMbMatchCat(m, 'south_hindi'); }, 14);
  var dubbed = take(function(m){ return cvMbMatchCat(m, 'hindi_dubbed'); }, 14);
  var dual = take(function(m){ return cvMbMatchCat(m, 'dual_audio'); }, 12);
  var series = take(function(m){ return cvMbMatchCat(m, 'webseries_hindi'); }, 12);
  var english = take(function(m){ return cvMbMatchCat(m, 'english_movies'); }, 12);
  var anim = take(function(m){ return cvMbMatchCat(m, 'animation_hindi_dubbed'); }, 10);
  var kdrama = take(function(m){ return cvMbMatchCat(m, 'kdrama_hindi'); }, 10);
  // Top downloads
  var topDl = data.filter(function(m) {
    return m && !cvMbIsAdult(m) && m.published !== false && m.status !== 'draft' && (m.downloadCount || 0) > 0;
  }).slice().sort(function(a,b){ return (b.downloadCount||0) - (a.downloadCount||0); }).slice(0, 14);

  var html = '';
  html += cvMbBuildRow('Recently Added', recent, null);
  if (topDl.length >= 4) html += cvMbBuildRow('🔥 Top Downloads', topDl, null);
  if (bolly.length) html += cvMbBuildRow('Bollywood', bolly, 'bollywood_hindi');
  if (south.length) html += cvMbBuildRow('South Hindi', south, 'south_hindi');
  if (dubbed.length) html += cvMbBuildRow('Hindi Dubbed', dubbed, 'hindi_dubbed');
  if (dual.length) html += cvMbBuildRow('Dual Audio', dual, 'dual_audio');
  if (english.length) html += cvMbBuildRow('English / Hollywood', english, 'english_movies');
  if (series.length) html += cvMbBuildRow('Web Series', series, 'webseries_hindi');
  if (kdrama.length) html += cvMbBuildRow('K-Drama', kdrama, 'kdrama_hindi');
  if (anim.length) html += cvMbBuildRow('Animation', anim, 'animation_hindi_dubbed');

  host.innerHTML = html;
  cvMbSetReady(!!html && html.length > 40);
  if (!html || html.length < 40) { host.style.display = 'none'; return; }

  host.style.display = '';
}
function cvBottomNav(action) {
  try {
    document.querySelectorAll('.cv-bnav-item').forEach(function(el) {
      el.classList.toggle('active', el.getAttribute('data-bnav') === action);
    });
  } catch (e) {}
  if (action === 'home') {
    try {
      var homePill = document.querySelector('.cv-pill[data-cat="all"]') || document.querySelector('.cv-pill[data-cat=""]');
      if (homePill) homePill.click();
      else {
        selCat = 'all'; selGenre = '';
        if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility('all');
        if (typeof cvBuildMovieBoxHome === 'function') cvBuildMovieBoxHome();
        if (typeof history !== 'undefined') history.pushState({}, '', '/');
      }
    } catch (eH) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (action === 'movies') {
    // open categories strip
    var cats = document.getElementById('cv-cats') || document.getElementById('cv-cats-wrap');
    if (cats) cats.scrollIntoView({ behavior: 'smooth', block: 'center' });
    try {
      var sub = document.getElementById('cv-subcat-toggle');
      if (sub) sub.click();
    } catch (eM) {}
    return;
  }
  if (action === 'search') {
    try {
      var mob = document.getElementById('cv-search-mobile') || document.getElementById('cv-search');
      var ov = document.getElementById('cv-search-overlay');
      if (ov) ov.classList.add('open');
      if (mob) { mob.focus(); }
      else if (document.getElementById('cv-search')) document.getElementById('cv-search').focus();
    } catch (eS) {}
    return;
  }
  if (action === 'list') {
    try {
      var wl = document.getElementById('cv-pill-watchlist') || document.querySelector('.cv-pill[data-cat="watchlist"]');
      if (wl) wl.click();
      else if (typeof filterByCat === 'function') filterByCat('watchlist');
    } catch (eL) {}
    return;
  }
  if (action === 'account') {
    try {
      var btn = document.getElementById('cv-header-mylist-btn') || document.querySelector('[onclick*="login"], .cv-nav-user, #cv-nav-account');
      if (typeof openAuthModal === 'function') openAuthModal();
      else if (typeof showLogin === 'function') showLogin();
      else if (btn) btn.click();
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (eA) {}
  }
}

// ══════════════════════════════════
// SLIDER & TMDB VISIBILITY (category based)
// ══════════════════════════════════
function updateSlidersVisibility(cat) {
  var isHome = (cat === 'all' || !cat) && !(typeof selGenre !== 'undefined' && selGenre);
  var trailersWrap = document.getElementById('cv-trailers-wrap');
  var featuredWrap = document.getElementById('cv-featured-wrap');
  var nsHero = document.getElementById('cv-ns-hero');
  var motdOuter = document.getElementById('cv-motd-outer');
  var tsWrap = document.getElementById('cv-ts-wrap');
  var trendWrap = document.getElementById('cv-trending-wrap');
  var tmdbWrap = document.getElementById('tmdb-slider-wrap');

  try {
    document.body.classList.toggle('cv-on-home', !!isHome);
    document.body.classList.toggle('cv-cat-view', !isHome);
  } catch (eCls) {}
  try { if (typeof cvUpdateAdvFiltersVisibility === 'function') cvUpdateAdvFiltersVisibility(); } catch (eAf) {}

  if (isHome) {
    // Home — Motd + Trending + hero/featured + MovieBox rows
    if (trailersWrap) trailersWrap.style.display = 'none'; // permanent off
    if (nsHero) nsHero.style.display = (window._cvNsHeroEnabled === true) ? '' : 'none';
    if (featuredWrap) {
      buildFeatured();
    }
    if (motdOuter) motdOuter.style.display = '';
    if (tsWrap) tsWrap.style.display = '';
    if (trendWrap) trendWrap.style.display = '';
    if (tmdbWrap) tmdbWrap.style.display = '';
    try {
      if (typeof cvBuildMotd === 'function') cvBuildMotd();
      if (typeof buildTsSlider === 'function') buildTsSlider();
    } catch (eH) {}
    try { if (typeof cvBuildMovieBoxHome === 'function') cvBuildMovieBoxHome(); } catch (eMb) {}
  } else {
    // Category — Motd + Trending hide (sirf grid)
    try {
      var _mbh = document.getElementById('cv-mb-home');
      if (_mbh) { _mbh.style.display = 'none'; _mbh.innerHTML = ''; }
    } catch (eMb2) {}
    if (trailersWrap) trailersWrap.style.display = 'none';
    if (nsHero) nsHero.style.display = 'none';
    if (featuredWrap) {
      if (featuredWrap._adminEnabled === undefined) featuredWrap._adminEnabled = featuredWrap.style.display !== 'none';
      featuredWrap.style.display = 'none';
    }
    if (motdOuter) motdOuter.style.display = 'none';
    if (tsWrap) tsWrap.style.display = 'none';
    if (trendWrap) trendWrap.style.display = 'none';
    if (tmdbWrap) tmdbWrap.style.display = 'none';
    try { if (typeof cvMotdHide === 'function') cvMotdHide(); } catch (eM) {}
  }

  // Category heading update
  var catLabels = {
    hollywood:'🌟 Hollywood', bollywood:'🎭 Bollywood', tollywood:'🎬 Tollywood',
    animation:'🧸 Animation', webseries:'Web Series',
    trending:'🔥 Trending', watchlist:'🔖 My List'
  };
  var heading = document.getElementById('cv-cat-heading');
  if (!heading) {
    heading = document.createElement('div');
    heading.id = 'cv-cat-heading';
    heading.style.cssText = 'padding:14px 16px 4px;font-size:1rem;font-weight:800;color:#fff;letter-spacing:0.5px;text-transform:uppercase;display:flex;align-items:center;gap:8px;';
    var grid = document.getElementById('cv-grid');
    if (grid) grid.parentNode.insertBefore(heading, grid);
  }
  if (!isHome && catLabels[cat]) {
    heading.textContent = catLabels[cat] + (cat === 'watchlist' ? '' : ' Movies');
    heading.style.display = 'block';
  } else {
    heading.style.display = 'none';
  }

  cvUpdateSyncUI();
}

// ══════════════════════════════════
// TRENDING SECTION
// ══════════════════════════════════
// ══ TRENDING AUTO-SLIDER STATE ══
var trendingInterval = null;
var trendingIndex = 0;
var trendingItems = [];
var trendingCardW = 130;
var trendingCloneCount = 0;

// ── TRENDING SLIDER (same card style as main grid) ──
var cvTsIndex = 0;
var cvTsCardW = 130;
var cvTsClones = 0;
var cvTsTotal = 0;
var cvTsInterval = null;

function cvComingSoonTrailerUrl(m) {
  if (!m) return '';
  var u = m.trailerUrl || m.trailer || m.youtube || m.trailerKey || '';
  if (!u) return '';
  u = String(u).trim();
  if (/^[a-zA-Z0-9_-]{6,20}$/.test(u)) return 'https://www.youtube.com/embed/' + u + '?autoplay=1&rel=0';
  if (u.indexOf('youtube.com/watch') > -1) {
    var m1 = u.match(/[?&]v=([a-zA-Z0-9_-]+)/);
    if (m1) return 'https://www.youtube.com/embed/' + m1[1] + '?autoplay=1&rel=0';
  }
  if (u.indexOf('youtu.be/') > -1) {
    var m2 = u.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    if (m2) return 'https://www.youtube.com/embed/' + m2[1] + '?autoplay=1&rel=0';
  }
  if (u.indexOf('youtube.com/embed') > -1) return u.indexOf('autoplay') > -1 ? u : (u + (u.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1');
  return u;
}

function cvPlayComingSoon(m) {
  if (!m) return;
  try { if (typeof cvTrackEvent === 'function') cvTrackEvent('coming_soon_trailer', { title: m.title || '' }); } catch (e) {}

  // Sirf trailer — movie modal KABHI nahi
  var tid = m.tmdbId || m.tmdb_id || m.tmdb || '';
  if (!tid && m._key && String(m._key).indexOf('tmdb_') === 0) tid = String(m._key).replace(/^tmdb_/, '');
  if (!tid && m.movieKey && String(m.movieKey).indexOf('tmdb_') === 0) tid = String(m.movieKey).replace(/^tmdb_/, '');
  tid = tid ? String(tid).replace(/\D/g, '') : '';
  var key = (typeof TMDB_KEY !== 'undefined' && TMDB_KEY) ? TMDB_KEY : 'b28ca4fbe7f15cd17c1df4869ac2d236';

  function playYtKey(ytKey, title) {
    if (!ytKey) return false;
    var embed = 'https://www.youtube.com/embed/' + ytKey + '?autoplay=1&rel=0&modestbranding=1';
    if (typeof playVideo === 'function') {
      playVideo(embed, (title || 'Movie') + ' — Trailer');
      return true;
    }
    // fallback player shell
    try {
      var inner = document.getElementById('cv-player-inner');
      var loading = document.getElementById('cv-player-loading');
      var titleEl = document.getElementById('cv-player-title');
      if (titleEl) titleEl.textContent = 'Trailer: ' + (title || '');
      if (loading) loading.classList.remove('show');
      if (inner) {
        inner.innerHTML = '<iframe src="' + embed + '" allowfullscreen frameborder="0" allow="autoplay;encrypted-media;fullscreen" style="width:100%;height:100%;display:block;border:0"></iframe>';
      }
      var player = document.getElementById('cv-player');
      if (player) player.classList.add('open');
      try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
      if (typeof cvPushState === 'function') cvPushState('player');
      return true;
    } catch (e2) { return false; }
  }

  function fetchTrailerByTmdbId(id, title) {
    if (typeof showStatus === 'function') showStatus('Loading trailer...', '#aaa');
    try {
      var inner = document.getElementById('cv-player-inner');
      var loading = document.getElementById('cv-player-loading');
      var titleEl = document.getElementById('cv-player-title');
      if (inner) inner.innerHTML = '';
      if (titleEl) titleEl.textContent = 'Trailer: ' + (title || '');
      if (loading) loading.classList.add('show');
      var player = document.getElementById('cv-player');
      if (player) player.classList.add('open');
      try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
      if (typeof cvPushState === 'function') cvPushState('player');
    } catch (e0) {}

    fetch('https://api.themoviedb.org/3/movie/' + id + '/videos?api_key=' + key + '&language=en-US')
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var loading = document.getElementById('cv-player-loading');
        if (loading) loading.classList.remove('show');
        var videos = (data && data.results) || [];
        var trailer = null;
        for (var i = 0; i < videos.length; i++) {
          if (videos[i].site === 'YouTube' && videos[i].type === 'Trailer') { trailer = videos[i]; break; }
        }
        if (!trailer) {
          for (var j = 0; j < videos.length; j++) {
            if (videos[j].site === 'YouTube') { trailer = videos[j]; break; }
          }
        }
        if (trailer && trailer.key) {
          playYtKey(trailer.key, title);
        } else {
          var inner = document.getElementById('cv-player-inner');
          if (inner) {
            inner.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#888;gap:12px;padding:20px;text-align:center">'
              + '<div style="font-size:2.5rem">🎬</div>'
              + '<div style="color:#fff;font-weight:700">' + (title || '') + '</div>'
              + '<div>Trailer not available</div>'
              + '<button onclick="cvGoBack()" style="padding:10px 22px;background:#e50914;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer">Back</button></div>';
          }
        }
      })
      .catch(function() {
        var loading = document.getElementById('cv-player-loading');
        if (loading) loading.classList.remove('show');
        if (typeof showStatus === 'function') showStatus('Trailer load failed', '#f66');
      });
  }

  // 1) INSTANT — cached trailerKey / trailerUrl (panel already saved)
  if (m.trailerKey && playYtKey(m.trailerKey, m.title)) return;
  var direct = cvComingSoonTrailerUrl(m);
  if (direct) {
    if (typeof playVideo === 'function') {
      playVideo(direct, (m.title || 'Movie') + ' — Trailer');
      return;
    }
    var mk = direct.match(/embed\/([a-zA-Z0-9_-]+)/);
    if (mk && playYtKey(mk[1], m.title)) return;
  }

  // 2) TMDB id → fetch (slower path)
  if (tid) {
    fetchTrailerByTmdbId(tid, m.title || 'Trailer');
    return;
  }

  // 3) Search TMDB by title
  var title = (m.title || '').replace(/\s*\(\d{4}\)\s*$/, '').trim();
  if (!title) {
    if (typeof showStatus === 'function') showStatus('Trailer not available', '#f5c518');
    return;
  }
  var year = m.year || (m.releaseDate ? String(m.releaseDate).substring(0, 4) : '');
  var searchUrl = 'https://api.themoviedb.org/3/search/movie?api_key=' + key +
    '&query=' + encodeURIComponent(title) + (year ? '&year=' + encodeURIComponent(year) : '') + '&language=en-US';
  if (typeof showStatus === 'function') showStatus('Finding trailer...', '#aaa');
  fetch(searchUrl)
    .then(function(r) { return r.json(); })
    .then(function(data) {
      var results = (data && data.results) || [];
      var hit = results[0];
      if ((!hit || !hit.id) && year) {
        return fetch('https://api.themoviedb.org/3/search/movie?api_key=' + key + '&query=' + encodeURIComponent(title) + '&language=en-US')
          .then(function(r2) { return r2.json(); })
          .then(function(d2) { return ((d2 && d2.results) || [])[0] || null; });
      }
      return hit;
    })
    .then(function(hit) {
      if (!hit || !hit.id) {
        if (typeof showStatus === 'function') showStatus('Trailer not found', '#f5c518');
        return;
      }
      try { m.tmdbId = hit.id; } catch (e1) {}
      fetchTrailerByTmdbId(hit.id, m.title || title);
    })
    .catch(function() {
      if (typeof showStatus === 'function') showStatus('Trailer load failed', '#f66');
    });
}

function buildTsSlider() {
  var wrap = document.getElementById('cv-ts-wrap');
  var track = document.getElementById('cv-ts-track');
  // Sirf Home — Coming Soon
  if ((typeof selCat !== 'undefined' && selCat && selCat !== 'all') || (typeof selGenre !== 'undefined' && selGenre)) {
    if (wrap) wrap.style.display = 'none';
    return;
  }
  if (!wrap || !track) return;

  // Panel master switch: settings/comingSoonEnabled === false → hide forever until ON
  if (window._cvComingSoonSiteOff === true) {
    wrap.style.display = 'none';
    return;
  }
  if (window._cvComingSoonSiteOff === undefined && typeof db !== 'undefined' && db) {
    db.ref('settings/comingSoonEnabled').once('value').then(function(snap) {
      var v = snap.val();
      window._cvComingSoonSiteOff = (v === false || v === 'false' || v === 0);
      if (window._cvComingSoonSiteOff) {
        wrap.style.display = 'none';
        return;
      }
      buildTsSlider();
    }).catch(function() {
      window._cvComingSoonSiteOff = false;
      buildTsSlider();
    });
    return;
  }

  // Title: Trending → Coming Soon
  try {
    var titleSpan = wrap.querySelector('span[style*="font-weight:800"], span[style*="font-weight: 800"]');
    if (titleSpan) titleSpan.textContent = '🎬 Coming Soon';
    var badge = wrap.querySelector('span[style*="border-radius:10px"]');
    if (badge) { badge.textContent = 'NEW'; badge.style.background = '#0071eb'; }
  } catch (eT) {}

  function renderCsItems(tsItems) {
    if (!tsItems.length) { wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';
    var gap = 10;
    cvTsCardW = window.innerWidth >= 900 ? 150 : (window.innerWidth <= 480 ? 110 : 130);
    var cardStep = cvTsCardW + gap;
    cvTsTotal = Math.min(tsItems.length, 24);
    var items = tsItems.slice(0, cvTsTotal);
    cvTsClones = Math.min(4, items.length);

    function makeTsCard(m, idx) {
      var thumb = m.thumbnail || m.poster || '';
      var imgHtml = thumb
        ? '<div class="cv-card-img-wrap"><img alt="Movie Poster" class="cv-card-img" src="' + escHtml(thumb) + '" loading="lazy" decoding="async" width="150" height="225" onerror="this.style.display=\'none\'"><div class="cv-card-no-img" style="display:none;">🎬</div><div class="cv-cs-play">▶</div></div>'
        : '<div class="cv-card-no-img">🎬</div>';
      var dateBadge = (m.releaseDate || m.year)
        ? '<div class="cv-badge cv-cs-date">' + escHtml(String(m.releaseDate || m.year)) + '</div>'
        : '<div class="cv-badge">SOON</div>';
      return '<div class="cv-card cv-cs-card" style="flex-shrink:0;width:' + cvTsCardW + 'px;cursor:pointer" data-cs-idx="' + idx + '">'
        + imgHtml + dateBadge
        + '<div class="cv-card-info"><div class="cv-card-title">' + escHtml(m.title || 'Untitled') + '</div>'
        + '<div class="cv-card-meta">' + escHtml(m.category || 'Coming Soon') + '</div></div>'
        + '</div>';
    }

    var html = '';
    for (var i = items.length - cvTsClones; i < items.length; i++) html += makeTsCard(items[i], i);
    items.forEach(function(m, i) { html += makeTsCard(m, i); });
    for (var j = 0; j < cvTsClones; j++) html += makeTsCard(items[j], j);

    track.innerHTML = html;
    window._cvComingSoonItems = items;
    track.querySelectorAll('.cv-cs-card[data-cs-idx]').forEach(function(el) {
      el.addEventListener('click', function(e) {
        e.preventDefault();
        var ix = parseInt(el.getAttribute('data-cs-idx'), 10);
        var item = (window._cvComingSoonItems || [])[ix];
        if (item) cvPlayComingSoon(item);
      });
    });
    cvTsIndex = cvTsClones;
    track.style.transition = 'none';
    track.style.transform = 'translateX(-' + (cvTsIndex * cardStep) + 'px)';
    cvTsSetupDrag(track, cardStep);
    cvTsAutoPlay(track, cardStep);
  }

  // 1) Panel-selected list from Firebase comingSoon
  if (db) {
    db.ref('comingSoon').once('value').then(function(snap) {
      var items = [];
      if (snap && snap.exists()) {
        snap.forEach(function(ch) {
          var v = ch.val();
          if (!v) return;
          if (v.enabled === false || v.enabled === 'false' || v.hidden === true) return;
          v._key = ch.key;
          if (!v.movieKey) v.movieKey = ch.key;
          if (!v.tmdbId && String(ch.key).indexOf('tmdb_') === 0) v.tmdbId = String(ch.key).replace('tmdb_', '');
          items.push(v);
        });
      }
      items.sort(function(a, b) {
        var oa = parseInt(a.order, 10); if (isNaN(oa)) oa = 9999;
        var ob = parseInt(b.order, 10); if (isNaN(ob)) ob = 9999;
        if (oa !== ob) return oa - ob;
        return String(b.releaseDate || '').localeCompare(String(a.releaseDate || ''));
      });
      if (items.length) {
        renderCsItems(items);
        return;
      }
      // 2) Fallback: movies flagged comingSoon in library
      var local = (allData || []).filter(function(m) {
        var c = m.comingSoon;
        return (c === true || c === 1 || c === '1' || c === 'true') && !cvIsAdultItem(m);
      });
      if (local.length) {
        renderCsItems(local.map(function(m) {
          return {
            title: m.title,
            thumbnail: m.thumbnail,
            category: m.category,
            year: m.year,
            releaseDate: m.releaseDate || m.year,
            trailerUrl: m.trailerUrl || m.trailer || m.youtube,
            movieKey: m._key
          };
        }));
      } else {
        wrap.style.display = 'none';
      }
    }).catch(function() {
      wrap.style.display = 'none';
    });
  } else {
    wrap.style.display = 'none';
  }
}

function cvTsSnap(track, cardStep) {
  track.style.transition = 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)';
  track.style.transform = 'translateX(-' + (cvTsIndex * cardStep) + 'px)';
  if (cvTsIndex >= cvTsTotal + cvTsClones) {
    setTimeout(function() { track.style.transition = 'none'; cvTsIndex = cvTsClones + (cvTsIndex - (cvTsTotal + cvTsClones)); track.style.transform = 'translateX(-' + (cvTsIndex * cardStep) + 'px)'; }, 460);
  }
  if (cvTsIndex < cvTsClones) {
    setTimeout(function() { track.style.transition = 'none'; cvTsIndex = cvTsTotal + cvTsClones - (cvTsClones - cvTsIndex); track.style.transform = 'translateX(-' + (cvTsIndex * cardStep) + 'px)'; }, 460);
  }
}

function cvTsAutoPlay(track, cardStep) {
  clearInterval(cvTsInterval);
  if (cvTsTotal <= 1) return;
  cvTsInterval = setInterval(function() { if (document.hidden) return; cvTsIndex++; cvTsSnap(track, cardStep); }, 3500);
}

function cvTsMove(dir) {
  var track = document.getElementById('cv-ts-track');
  if (!track) return;
  var cardStep = cvTsCardW + 10;
  cvTsIndex += dir;
  cvTsSnap(track, cardStep);
  cvTsAutoPlay(track, cardStep);
}

function cvTsSetupDrag(track, cardStep) {
  // ✅ PERF FIX: same listener-accumulation issue as setupTrendingDrag() —
  // guard against re-attaching on every buildTsSlider() re-render.
  track._cvCardStep = cardStep;
  if (track._cvDragBound) return;
  track._cvDragBound = true;
  var startX = 0, dragging = false, moved = false;
  track.addEventListener('touchstart', function(e) { startX = e.touches[0].clientX; dragging = true; moved = false; clearInterval(cvTsInterval); track.style.transition = 'none'; }, {passive:true});
  track.addEventListener('touchmove', function(e) { if (!dragging) return; var dx = e.touches[0].clientX - startX; if (!moved && Math.abs(dx) < 5) return; moved = true; track.style.transform = 'translateX(-' + ((cvTsIndex * track._cvCardStep) - dx) + 'px)'; }, {passive:true});
  track.addEventListener('touchend', function(e) { if (!dragging) return; dragging = false; var dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) { dx < 0 ? cvTsIndex++ : cvTsIndex--; } cvTsSnap(track, track._cvCardStep); cvTsAutoPlay(track, track._cvCardStep); }, {passive:true});
  track.addEventListener('mousedown', function(e) { startX = e.clientX; dragging = true; moved = false; clearInterval(cvTsInterval); track.style.transition = 'none'; e.preventDefault(); });
  track.addEventListener('mousemove', function(e) { if (!dragging) return; moved = true; track.style.transform = 'translateX(-' + ((cvTsIndex * track._cvCardStep) - (e.clientX - startX)) + 'px)'; });
  track.addEventListener('mouseup', function(e) { if (!dragging) return; dragging = false; var dx = e.clientX - startX; if (Math.abs(dx) > 40) { dx < 0 ? cvTsIndex++ : cvTsIndex--; } cvTsSnap(track, track._cvCardStep); cvTsAutoPlay(track, track._cvCardStep); });
  track.addEventListener('mouseleave', function() { if (!dragging) return; dragging = false; cvTsSnap(track, track._cvCardStep); cvTsAutoPlay(track, track._cvCardStep); });
  track.addEventListener('click', function(e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
}


// Live Coming Soon master switch
(function() {
  try {
    if (typeof db === 'undefined' || !db) return;
    db.ref('settings/comingSoonEnabled').on('value', function(snap) {
      var v = snap.val();
      window._cvComingSoonSiteOff = (v === false || v === 'false' || v === 0);
      var wrap = document.getElementById('cv-ts-wrap');
      if (window._cvComingSoonSiteOff) {
        if (wrap) wrap.style.display = 'none';
      } else if (typeof buildTsSlider === 'function') {
        try { buildTsSlider(); } catch (e) {}
      }
    });
  } catch (eCs) {}
})();

// ══════════════════════════════════
// MOVIE OF THE DAY — Firebase 'motd' node se manual override check karta hai,
// warna sabse zyada downloads wali (non-adult) movie khud pick ho jati hai.
// ══════════════════════════════════
// MOVIE OF THE DAY — supports admin manualKeys (up to 4) + live updates
// + fetch movie by key if not yet in allData (fixes "change nahi ho raha")
var _cvMotdRotateTimer = null;
var _cvMotdListenBound = false;
var _cvMotdKeys = [];
var _cvMotdIdx = 0;
var _cvMotdCache = {}; // key -> movie object

function cvMotdHide() {
  var wrap = document.getElementById('cv-motd-wrap');
  if (wrap) wrap.style.display = 'none';
  var oEl = document.getElementById('cv-motd-outer'); if (oEl) oEl.style.display = 'none';
  var nEl = document.getElementById('cv-nav-motd-btn'); if (nEl) nEl.style.display = 'none';
  if (_cvMotdRotateTimer) { clearInterval(_cvMotdRotateTimer); _cvMotdRotateTimer = null; }
}

function cvMotdFindLocal(key) {
  if (!key) return null;
  if (_cvMotdCache[key]) return _cvMotdCache[key];
  if (typeof allData !== 'undefined' && allData && allData.length) {
    var m = allData.find(function(x) { return x._key === key; });
    if (m) { _cvMotdCache[key] = m; return m; }
  }
  return null;
}

function cvMotdFetchKey(key, cb) {
  var local = cvMotdFindLocal(key);
  if (local) { cb(local); return; }
  if (!db || !key) { cb(null); return; }
  db.ref('movies/' + key).once('value').then(function(snap) {
    if (!snap.exists()) { cb(null); return; }
    var m = snap.val() || {};
    m._key = key;
    _cvMotdCache[key] = m;
    // merge into allData so modal/open works
    try {
      if (typeof allData !== 'undefined') {
        var exists = allData.some(function(x) { return x._key === key; });
        if (!exists) allData.push(m);
      }
    } catch (e) {}
    cb(m);
  }).catch(function() { cb(null); });
}

function cvMotdRenderMovie(m) {
  var wrap = document.getElementById('cv-motd-wrap');
  if (!wrap || !m) return;
  // Sirf Home
  if ((typeof selCat !== 'undefined' && selCat && selCat !== 'all') || (typeof selGenre !== 'undefined' && selGenre)) {
    var oHide = document.getElementById('cv-motd-outer');
    if (oHide) oHide.style.display = 'none';
    return;
  }
  var outerEl = document.getElementById('cv-motd-outer');
  var navBtnEl = document.getElementById('cv-nav-motd-btn');
  // "Pick of the Day" title hatao
  var labelEl = document.getElementById('cv-motd-label');
  if (labelEl) labelEl.style.display = 'none';
  var thumb = m.thumbnail ? escHtml(m.thumbnail) : '';
  var meta = [m.year, m.category].filter(Boolean).map(function(x){ return escHtml(String(x)); }).join(' · ');
  var motdSlug = m.seoSlug || cvSlug(m.title) || encodeURIComponent(m._key);
  wrap.innerHTML =
    '<a id="cv-motd-card" href="/movie/' + escHtml(motdSlug) + '" onclick="event.preventDefault();openModal(\'' + escJs(m._key) + '\')">' +
      (thumb ? '<div id="cv-motd-bg" style="background-image:url(\'' + thumb + '\')"></div>' : '') +
      '<div id="cv-motd-overlay"></div>' +
      '<div id="cv-motd-content">' +
        (thumb ? '<img id="cv-motd-poster" alt="' + escHtml(m.title || '') + '" loading="eager" fetchpriority="high" src="' + thumb + '"/>' : '') +
        '<div style="flex:1;min-width:0">' +
          '<div id="cv-motd-badge">★ Featured</div>' +
          '<div id="cv-motd-title">' + escHtml(m.title || '') + '</div>' +
          (meta ? '<div id="cv-motd-meta">' + meta + '</div>' : '') +
        '</div>' +
        '<div id="cv-motd-btn">▶ Watch</div>' +
      '</div>' +
    '</a>';
  wrap.style.display = 'block';
  if (outerEl) outerEl.style.display = 'block';
  if (navBtnEl) navBtnEl.style.display = 'none';
}

function cvMotdShowKeys(keys, rotateSec) {
  if (_cvMotdRotateTimer) { clearInterval(_cvMotdRotateTimer); _cvMotdRotateTimer = null; }
  _cvMotdKeys = keys || [];
  _cvMotdIdx = 0;
  if (!_cvMotdKeys.length) { cvMotdHide(); return; }

  function showAt(i) {
    var key = _cvMotdKeys[i];
    cvMotdFetchKey(key, function(m) {
      if (!m) {
        // skip missing key
        if (_cvMotdKeys.length > 1) {
          _cvMotdIdx = (_cvMotdIdx + 1) % _cvMotdKeys.length;
          if (_cvMotdIdx !== i) showAt(_cvMotdIdx);
          else cvMotdHide();
        } else {
          cvMotdHide();
        }
        return;
      }
      cvMotdRenderMovie(m);
    });
  }

  showAt(0);
  var sec = parseInt(rotateSec, 10) || 10;
  if (sec < 5) sec = 5;
  if (_cvMotdKeys.length > 1) {
    _cvMotdRotateTimer = setInterval(function() {
      if (document.hidden) return;
      _cvMotdIdx = (_cvMotdIdx + 1) % _cvMotdKeys.length;
      showAt(_cvMotdIdx);
    }, sec * 1000);
  }
}

function cvMotdAutoPickAndShow() {
  var list = (typeof allData !== 'undefined' && allData) ? allData : [];
  function nonAdult(x) {
    return x && x._key && (x.thumbnail || x.poster) && !(typeof cvIsAdultItem === 'function' && cvIsAdultItem(x)) && x.published !== false;
  }
  // Mix pool: downloads + trending + featured + newest
  var seen = {};
  var ranked = [];
  function pushPool(arr, weight) {
    (arr || []).forEach(function(m, i) {
      if (!m || !m._key || seen[m._key]) return;
      seen[m._key] = 1;
      ranked.push({ m: m, score: weight - i });
    });
  }
  var byDl = list.filter(function(x) { return nonAdult(x) && (x.downloadCount || 0) > 0; });
  byDl.sort(function(a, b) { return (b.downloadCount || 0) - (a.downloadCount || 0); });
  pushPool(byDl.slice(0, 12), 1000);

  var byTrend = list.filter(function(x) { return nonAdult(x) && x.trending; });
  pushPool(byTrend.slice(0, 8), 800);

  var byFeat = list.filter(function(x) { return nonAdult(x) && (x.featured || x.isFeatured || x.banner); });
  pushPool(byFeat.slice(0, 6), 700);

  var byNew = list.filter(nonAdult);
  byNew.sort(function(a, b) {
    var ta = cvSortTs(a), tb = cvSortTs(b);
    if (tb !== ta) return tb - ta;
    var ya = parseInt(a.year, 10) || 0, yb = parseInt(b.year, 10) || 0;
    return yb - ya;
  });
  pushPool(byNew.slice(0, 16), 500);

  ranked.sort(function(a, b) { return b.score - a.score; });
  var keys = ranked.slice(0, 8).map(function(x) { return x.m._key; });

  // Cache movies so rotate doesn't wait on fetch
  ranked.slice(0, 8).forEach(function(x) {
    try { _cvMotdCache[x.m._key] = x.m; } catch (e) {}
  });

  if (keys.length >= 2) {
    cvMotdShowKeys(keys, 8); // rotate every 8s
    return;
  }
  if (keys.length === 1) {
    cvMotdRenderMovie(ranked[0].m);
    return;
  }
  cvMotdHide();
}

function cvBuildMotd() {
  var wrap = document.getElementById('cv-motd-wrap');
  if (!wrap || !db) return;
  if ((typeof selCat !== 'undefined' && selCat && selCat !== 'all') || (typeof selGenre !== 'undefined' && selGenre)) {
    cvMotdHide();
    return;
  }
  if (window._cvMotdEnabled === false) {
    cvMotdHide();
    return;
  }

  function applySnap(snap) {
    if ((typeof selCat !== 'undefined' && selCat && selCat !== 'all') || (typeof selGenre !== 'undefined' && selGenre)) {
      cvMotdHide();
      return;
    }
    if (window._cvMotdEnabled === false) { cvMotdHide(); return; }
    var d = snap.val() || {};
    // Panel can disable MOTD entirely
    if (d.enabled === false || d.enabled === 'false' || d.active === false) {
      cvMotdHide();
      return;
    }
    // Local calendar date (not UTC) so PK/IN evening matches panel
    var now = new Date();
    var today = now.getFullYear() + '-' +
      String(now.getMonth() + 1).padStart(2, '0') + '-' +
      String(now.getDate()).padStart(2, '0');
    var keys = [];
    if (Array.isArray(d.manualKeys) && d.manualKeys.length) {
      keys = d.manualKeys.filter(Boolean);
    } else if (d.manualKey) {
      keys = [d.manualKey];
    } else if (d.key) {
      keys = [d.key];
    } else if (d.movieKey) {
      keys = [d.movieKey];
    } else if (d.movieId) {
      keys = [d.movieId];
    }
    // SIRF panel me select ki hui movies dikhao (koi automatic pick nahi)
    if (keys.length) {
      cvMotdShowKeys(keys, d.rotateSec || 10);
      return;
    }
    // Kuch select nahi kiya → section hide
    cvMotdHide();
  }

  // Live listener — admin change turant website pe reflect
  if (!_cvMotdListenBound) {
    _cvMotdListenBound = true;
    db.ref('motd').on('value', function(snap) {
      applySnap(snap);
    }, function() {
      cvMotdHide();
    });
  } else {
    // already listening — one-shot refresh for initial paint
    db.ref('motd').once('value').then(applySnap).catch(function() {
      cvMotdHide();
    });
  }
}

function cvScrollToMotd() {
  var el = document.getElementById('cv-motd-outer');
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  var card = document.getElementById('cv-motd-card');
  if (card) {
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = 'cvMotdFlash 0.9s ease-in-out 2';
  }
}

function buildTrending() {
  try { cvBuildMotd(); } catch (e) {}
  var wrap = document.getElementById('cv-trending-wrap');
  var track = document.getElementById('cv-trending-track');
  if (!wrap || !track) return;
  if ((typeof selCat !== 'undefined' && selCat && selCat !== 'all') || (typeof selGenre !== 'undefined' && selGenre)) {
    wrap.style.display = 'none';
    return;
  }

  function isTrendFlag(m) {
    var t = m && m.trending;
    return t === true || t === 1 || t === '1' || t === 'true' || t === 'yes';
  }
  function dedupe(list) {
    var seen = {}, seenTitle = {}, out = [];
    (list || []).forEach(function(m) {
      if (!m || !m._key || seen[m._key]) return;
      if (typeof cvIsAdultItem === 'function' && cvIsAdultItem(m)) return;
      var tk = String(m.title || '').toLowerCase().replace(/\s+/g, ' ').trim() + '|' + String(m.year || '');
      if (tk.length > 1 && seenTitle[tk]) return;
      seen[m._key] = 1;
      if (tk.length > 1) seenTitle[tk] = 1;
      out.push(m);
    });
    return out;
  }
  function renderTrendList(list) {
    trendingItems = dedupe(list).slice(0, 50);
    if (!trendingItems.length) {
      // data abhi load ho rahi ho to hide mat — baad mein dobara try
      if (!allLoaded && (allData || []).length < 200) {
        wrap.style.display = 'block';
        return;
      }
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';
    trendingCardW = window.innerWidth >= 700 ? 140 : (window.innerWidth <= 500 ? 105 : 120);
    var gap = 10;
    var cardStep = trendingCardW + gap;
    trendingCloneCount = 0; // NO duplicates

    var html = '';
    trendingItems.forEach(function(m, i) {
      var thumb = m.thumbnail || '';
      var imgHtml = thumb
        ? '<img alt="' + escHtml((m.title || 'Movie')) + ' Poster" class="cv-slide-img" src="' + escHtml(thumb) + '" loading="lazy" decoding="async" width="120" height="180" onerror="this.style.display=\'none\';this.nextSibling&&(this.nextSibling.style.display=\'flex\')">' +
          '<div class="cv-slide-no-img" style="display:none">🎬</div>'
        : '<div class="cv-slide-no-img">🎬</div>';
      var slug = m.seoSlug || (typeof cvSlug === 'function' ? cvSlug(m.title) : '') || encodeURIComponent(m._key);
      html += '<a class="cv-slide-card" href="/movie/' + escHtml(slug) + '" style="position:relative;width:' + trendingCardW + 'px;flex-shrink:0" onclick="event.preventDefault();openModal(\'' + escJs(m._key) + '\')">' +
        imgHtml +
        (m.rating ? '<div class="cv-slide-badge">⭐ ' + m.rating + '</div>' : '') +
        '<div class="cv-trend-num">' + (i + 1) + '</div>' +
        '<div class="cv-slide-info">' +
          '<div class="cv-slide-title">' + escHtml(m.title || 'Untitled') + '</div>' +
          '<div class="cv-slide-meta">' + (m.year || '') + (m.quality ? ' · ' + m.quality : '') + '</div>' +
        '</div></a>';
    });
    track.innerHTML = html;
    trendingIndex = 0;
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';
    if (typeof setupTrendingDrag === 'function') setupTrendingDrag(track, cardStep, trendingItems.length);
    if (typeof startTrendingSlider === 'function') startTrendingSlider(track, cardStep, trendingItems.length);
  }

  // Local from allData
  var local = dedupe((allData || []).filter(isTrendFlag));
  if (local.length) renderTrendList(local);

  // Ensure bulk load then rebuild (index-free — 30 trending mil jayein)
  if (!allLoaded && typeof cvBulkLoadAllMovies === 'function') {
    try { cvBulkLoadAllMovies(); } catch (e) {}
  }
  // Retry after bulk / more data
  if (!window._cvTrendRetryN) window._cvTrendRetryN = 0;
  if (window._cvTrendRetryN < 8 && (local.length < 5 || !allLoaded)) {
    window._cvTrendRetryN++;
    setTimeout(function() {
      var again = dedupe((allData || []).filter(isTrendFlag));
      if (again.length > local.length) renderTrendList(again);
      else if (again.length) renderTrendList(again);
    }, 1200 + window._cvTrendRetryN * 400);
  }

  // Optional indexed query (if rules allow)
  if (db && !window._cvTrendFetchBusy) {
    window._cvTrendFetchBusy = true;
    db.ref('movies').orderByChild('trending').equalTo(true).limitToFirst(60).once('value', function(snap) {
      window._cvTrendFetchBusy = false;
      var items = [];
      if (snap && snap.exists()) {
        snap.forEach(function(child) {
          var m = child.val();
          if (!m) return;
          m._key = child.key;
          m.trending = true;
          items.push(m);
        });
      }
      if (items.length) renderTrendList(items);
    }, function() { window._cvTrendFetchBusy = false; });
  }
}

function snapTrending(track, cardStep, total) {
  if (trendingIndex < 0) trendingIndex = 0;
  if (trendingIndex > total + trendingCloneCount * 2 - 1) trendingIndex = total + trendingCloneCount * 2 - 1;

  track.style.transition = 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)';
  track.style.transform = 'translateX(-' + (trendingIndex * cardStep) + 'px)';

  // Seamless loop — end zone
  if (trendingIndex >= total + trendingCloneCount) {
    setTimeout(function() {
      track.style.transition = 'none';
      trendingIndex = trendingCloneCount + (trendingIndex - (total + trendingCloneCount));
      track.style.transform = 'translateX(-' + (trendingIndex * cardStep) + 'px)';
    }, 460);
  }
  // Seamless loop — start zone
  if (trendingIndex < trendingCloneCount) {
    setTimeout(function() {
      track.style.transition = 'none';
      trendingIndex = total + trendingCloneCount - (trendingCloneCount - trendingIndex);
      track.style.transform = 'translateX(-' + (trendingIndex * cardStep) + 'px)';
    }, 460);
  }
}

function startTrendingSlider(track, cardStep, total) {
  clearInterval(trendingInterval);
  // Kam unique items pe auto-slide band — warna same 2 films cycle = double feel
  if (total <= 4) return;
  trendingInterval = setInterval(function() {
    if (document.hidden) return; // tab background ho to CPU/battery bachao
    trendingIndex++;
    snapTrending(track, cardStep, total);
  }, 2200);
}

function setupTrendingDrag(track, cardStep, total) {
  // ✅ PERF FIX: ye function buildTrending() ke zariye baar baar call hoti
  // hai (har realtime Firebase update pe ~300ms debounce ke baad). Pehle
  // har call pe naye touch/mouse listeners track par dobara add ho jate
  // the (purane kabhi remove nahi hote), jisse listeners jama hote rehte
  // the aur session lamba chalne par drag/slide lagatar slow/jerky ho jata
  // tha. Ab cardStep/total ko track element par store karte hain (hamesha
  // fresh) aur listeners sirf EK baar attach karte hain.
  track._cvCardStep = cardStep;
  track._cvTotal = total;
  if (track._cvDragBound) return;
  track._cvDragBound = true;

  var startX = 0, isDragging = false, moved = false;

  track.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    isDragging = true; moved = false;
    clearInterval(trendingInterval);
    track.style.transition = 'none';
  }, {passive:true});

  track.addEventListener('touchmove', function(e) {
    if (!isDragging) return;
    var dx = e.touches[0].clientX - startX;
    if (!moved && Math.abs(dx) < 5) return;
    moved = true;
    track.style.transform = 'translateX(-' + ((trendingIndex * track._cvCardStep) - dx) + 'px)';
  }, {passive:true});

  track.addEventListener('touchend', function(e) {
    if (!isDragging) return;
    isDragging = false;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { if (dx < 0) trendingIndex++; else trendingIndex--; }
    snapTrending(track, track._cvCardStep, track._cvTotal);
    startTrendingSlider(track, track._cvCardStep, track._cvTotal);
  }, {passive:true});

  track.addEventListener('mousedown', function(e) {
    startX = e.clientX; isDragging = true; moved = false;
    clearInterval(trendingInterval);
    track.style.transition = 'none';
    e.preventDefault();
  });
  track.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    moved = true;
    track.style.transform = 'translateX(-' + ((trendingIndex * track._cvCardStep) - (e.clientX - startX)) + 'px)';
  });
  track.addEventListener('mouseup', function(e) {
    if (!isDragging) return;
    isDragging = false;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 40) { if (dx < 0) trendingIndex++; else trendingIndex--; }
    snapTrending(track, track._cvCardStep, track._cvTotal);
    startTrendingSlider(track, track._cvCardStep, track._cvTotal);
  });
  track.addEventListener('mouseleave', function(e) {
    if (!isDragging) return;
    isDragging = false;
    snapTrending(track, track._cvCardStep, track._cvTotal);
    startTrendingSlider(track, track._cvCardStep, track._cvTotal);
  });
  track.addEventListener('click', function(e) {
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);
}



// ══════════════════════════════════
// RENDER GRID — Optimized DocumentFragment
// ══════════════════════════════════
var NOW_TS = Date.now();
var NEW_THRESHOLD = 7 * 24 * 60 * 60 * 1000;

// NEW EPISODE ALERT — localStorage mein har series ke episodes ka count
// store karte hain jab user usko kholta hai. Agli baar agar count badh
// jaye (naya episode add hua) to badge dikhta hai — sirf un users ko jo
// pehle se series dekh chuke hain, naye visitors ko nahi (unke liye sab
// "purana" hi hai).
function cvEpSeenKey(key) { return 'cv_ep_seen_' + key; }
function cvHasNewEpisode(m) {
  if (!m.episodes || !m.episodes.length || !m._key) return false;
  var seen = 0;
  try { seen = parseInt(localStorage.getItem(cvEpSeenKey(m._key)) || '0', 10); } catch (e) {}
  return seen > 0 && m.episodes.length > seen;
}
function cvMarkEpisodesSeen(m) {
  if (!m.episodes || !m._key) return;
  try { localStorage.setItem(cvEpSeenKey(m._key), String(m.episodes.length)); } catch(e) {}
}

// ══════════════════════════════════
// URL RESTORE — Shared Link Support
// ══════════════════════════════════
var cvInitialUrlLoadDone = false;
var cvHistoryCushionDone = false;

// ✅ Back-button fix ka shared helper — session mein pehli baar koi bhi
// in-site navigation (movie modal, category, ya page) hone se pehle current
// history entry ko clean "home" bana deta hai, taake back button click
// karne par seedha site se exit na ho, pehle home pe wapis aaye.
function cvEnsureHomeCushion() {
  if (cvHistoryCushionDone) return;
  cvHistoryCushionDone = true;
  try { history.replaceState({cv: 'home'}, '', location.pathname === '/' ? '/' : location.pathname); } catch (e) {}
}
function cvPushHistoryCushionIfNeeded() { cvEnsureHomeCushion(); }

function cvRestoreFromUrl() {
  try {
    var params = new URLSearchParams(location.search);
    // ✅ Pretty URL support: /movie/slug-name (naya format)
    var pathMatch = location.pathname.match(/^\/movie\/([^\/]+)\/?$/);
    var movieKey = pathMatch ? decodeURIComponent(pathMatch[1]) : params.get('m');
    var catPath = location.pathname.match(/^\/category\/([^\/]+)\/?$/i);
    var genrePath = location.pathname.match(/^\/genre\/([^\/]+)\/?$/i);
    var cat = params.get('cat');
    var genre = params.get('genre');
    if (!movieKey && catPath) {
      cat = (typeof cvUrlSlugToCat === 'function') ? cvUrlSlugToCat(catPath[1]) : String(catPath[1]).replace(/-/g, '_');
      genre = '';
    }
    if (!movieKey && genrePath) {
      genre = decodeURIComponent(genrePath[1]).replace(/-/g, '_');
      cat = '';
    }
    var langParam = params.get('lang');

    // ✅ BACK BUTTON FIX — jab user seedha (Facebook/Google/WhatsApp se) kisi
    // movie page pe pehli baar aata hai, us waqt browser history mein sirf
    // EK entry hoti hai (yehi page). Agar hum seedha modal ke liye pushState
    // kar dein, to back button click karte hi user site se bahar nikal jata
    // hai (koi "home" state hi nahi hoti jahan wapis jaya ja sake).
    // Isliye pehli baar movie URL detect hone par current entry ko "home" (/)
    // bana dete hain — phir modal apni entry alag se push karega. Ab back
    // button pehli baar site ki homepage pe le jayega, seedha exit nahi karega.
    if (movieKey && !cvInitialUrlLoadDone) {
      cvEnsureHomeCushion();
    }
    cvInitialUrlLoadDone = true;

    // ✅ Genre/search filter pages pe noindex lagao — inka Worker mein
    // dedicated SEO nahi hai (bohot zyada combinations), duplicate content
    // se bachne ke liye. Lekin known CATEGORIES (Hollywood/Bollywood/
    // Tollywood/Animation/Web Series) ko index-worthy rakho — Worker unhe
    // already unique SSR content deta hai, isliye client-side bhi consistent
    // rehna chahiye (seedha shared link se aane par bhi).
    if (!movieKey) {
      if (cat && CV_CAT_SEO[cat]) {
        cvUpdateCategorySEO(cat, false);
      } else if (genre || params.get('q') || (cat && !CV_CAT_SEO[cat])) {
        cvSetMeta('cv-robots', 'content', 'noindex, follow');
        cvSetMeta('cv-googlebot', 'content', 'noindex, follow');
      }
    }

    if (movieKey) {
      // ⚡ Fast-path (cvFastOpenMovieFromUrl) ne already modal khol diya —
      // yahan dobara wahi kaam repeat nahi karna, warna redundant fetch/render ho.
      if (window._cvFastMovieHandled) return;
      // Movie detail link — open modal
      var decoded = decodeURIComponent(movieKey);
      // Pehle slug se dhundho, phir key se
      var found = cvFindBySlug(decoded) || allData.find(function(x) { return x._key === decoded; });
      if (found) {
        openModal(found._key);
        return;
      }
      // ✅ STUCK-LOADING FIX: pehle sirf allData (ab tak load hui 80 movies)
      // mein retry hota tha — agar link kisi PURANI movie ka ho (jo abhi
      // load hi nahi hui), to 10 second khali retry ho kar bina kisi error
      // ke chup-chap ruk jata tha. Ab turant Firebase se seedha us movie ko
      // seoSlug (indexed field) se dhoondte hain — parallel mein purana
      // allData-polling bhi chalta rehta hai (jo movie recent hai us ke
      // liye fast rehta hai).
      if (db) {
        db.ref('movies').orderByChild('seoSlug').equalTo(decoded).limitToFirst(1)
          .once('value', function(snap) {
            if (!snap.exists()) return;
            var mv = null;
            snap.forEach(function(c) { mv = c.val(); mv._key = c.key; });
            if (!mv) return;
            var already = allData.some(function(x) { return x._key === mv._key; });
            if (!already) allData.push(mv);
            openModal(mv._key);
          });
        // Direct Firebase key se bhi try karo (agar URL mein slug ki jagah
        // seedha key ho, ya seoSlug set hi na ho)
        db.ref('movies/' + decoded).once('value', function(snap2) {
          if (!snap2.exists()) return;
          var mv2 = snap2.val();
          mv2._key = decoded;
          var already2 = allData.some(function(x) { return x._key === mv2._key; });
          if (!already2) allData.push(mv2);
          openModal(mv2._key);
        });
      }
      // Data abhi load nahi hua — retry karo jab tak mile (max 10 sec)
      var retryCount = 0;
      var retryInterval = setInterval(function() {
        retryCount++;
        var f = cvFindBySlug(decoded) || allData.find(function(x) { return x._key === decoded; });
        if (f) {
          clearInterval(retryInterval);
          openModal(f._key);
        } else if (retryCount > 50) {
          clearInterval(retryInterval);
          // ✅ Ab bhi na mile (seoSlug set nahi thi, aur key match bhi nahi
          // hua) — to poora dataset background mein load karo aur dobara
          // title-based slug se match karo (last resort, sabse purani
          // movies bhi eventually mil jayengi).
          if (!allLoaded) {
            var fullLoadTries = 0;
            var fullLoadInterval = setInterval(function() {
              fullLoadTries++;
              var f2 = cvFindBySlug(decoded) || allData.find(function(x) { return x._key === decoded; });
              if (f2) {
                clearInterval(fullLoadInterval);
                openModal(f2._key);
              } else if (allLoaded || fullLoadTries > 100) {
                clearInterval(fullLoadInterval);
                if (!f2) {
                  var gridEl = document.getElementById('cv-grid');
                  if (gridEl) showStatus('⚠️ Ye movie nahi mili, ho sakta hai remove ho gayi ho', '#e5a000');
                }
              }
            }, 300);
            if (typeof _cvLoadAllForCategory === 'function') _cvLoadAllForCategory();
          }
        }
      }, 200);
      return;
    }

    // ✅ Popstate se restore hote waqt pill.click() dobara history push na
    // kare — warna back navigate karte hi ulta ek nayi entry add ho jayegi
    window._cvRestoringFromUrl = true;

    // ✅ "lang" URL param ko selLang + sahi badge ke active state mein
    // restore karta hai — pehle ye URL mein set hi nahi hota tha, ab set
    // hone ke baad bhi refresh/shared-link pe wapis apply karna zaroori hai.
    function cvApplyLangFromUrl() {
      selLang = (langParam === 'english' || langParam === 'hindi') ? langParam : '';
      if (typeof cvSyncLangBar === 'function') cvSyncLangBar();
      document.querySelectorAll('.cv-badge-tag').forEach(function(b) { b.classList.remove('cv-badge-active'); });
      if (!selLang) return;
      var elId = (selCat === 'adult' || selCat === 'group:adult')
        ? (selLang === 'english' ? 'cv-badge-adult-en' : 'cv-badge-adult-hi')
        : (selLang === 'english' ? 'cv-badge-lang-english' : 'cv-badge-lang-hindi');
      var el = document.getElementById(elId);
      if (el) el.classList.add('cv-badge-active');
    }

    if (genre) {
      // Genre filter link
      var decoded = decodeURIComponent(genre);
      var pill = document.querySelector('.cv-pill[data-cat="' + decoded + '"][data-type="genre"]');
      if (pill) { pill.click(); cvApplyLangFromUrl(); renderGrid(); cvRestorePageFromUrl(); window._cvRestoringFromUrl = false; return; }
      // Manual set
      selGenre = decoded; selCat = 'all';
      document.querySelectorAll('.cv-pill').forEach(function(p){ p.classList.remove('active'); });
      var allPill = document.querySelector('.cv-pill[data-cat="all"]');
      if (allPill) allPill.classList.add('active');
      cvApplyLangFromUrl();
      try { if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility('genre'); } catch (eVisG) {}
      renderGrid();
      requestAnimationFrame(cvScrollToCatSection);
      cvLoadCategoryData(decoded, true);
      cvRestorePageFromUrl();
      window._cvRestoringFromUrl = false;
      return;
    }

    if (cat && cat !== 'all') {
      // Category filter link
      var decoded = decodeURIComponent(cat);
      var pill = document.querySelector('.cv-pill[data-cat="' + decoded + '"]');
      if (pill) {
        pill.click();
        cvApplyLangFromUrl();
        try { if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility(decoded); } catch (eVisP) {}
        renderGrid();
        cvRestorePageFromUrl();
        window._cvRestoringFromUrl = false;
        return;
      }
      // Manual set
      selCat = decoded; selGenre = '';
      document.querySelectorAll('.cv-pill').forEach(function(p){ p.classList.remove('active'); });
      var targetPill = document.querySelector('.cv-pill[data-cat="' + decoded + '"]');
      if (targetPill) targetPill.classList.add('active');
      cvApplyLangFromUrl();
      try { if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility(decoded); } catch (eVisC) {}
      renderGrid();
      requestAnimationFrame(cvScrollToCatSection);
      cvLoadCategoryData(decoded, false);
    } else {
      // ✅ FIX — koi cat/genre param nahi hai, matlab ye Home hai (ya category
      // se back button dabake wapis Home aaye hain). Featured banner/trailers
      // waghera dobara show karo — pehle ye step missing tha isliye category
      // se back aane par intro banner ghayab reh jata tha.
      selCat = 'all'; selGenre = '';
      document.querySelectorAll('.cv-pill').forEach(function(p){ p.classList.remove('active'); });
      var homePill = document.querySelector('.cv-pill[data-cat="all"]');
      if (homePill) homePill.classList.add('active');
      cvApplyLangFromUrl();
      renderGrid();
      updateSlidersVisibility('all');
    }

    // Home/all pe bhi page param ho sakta hai (page 2/3/4 se back/forward)
    cvRestorePageFromUrl();
    window._cvRestoringFromUrl = false;
  } catch(e) { window._cvRestoringFromUrl = false; }
}

// Page number ko URL se wapis apply karo (history back/forward ke liye) —
// isme khud dobara history push nahi hoti (fromPopstate=true)
function cvRestorePageFromUrl() {
  try {
    var p = parseInt(new URLSearchParams(location.search).get('page')) || 1;
    if (p !== cvCurrentPage) cvGoPage(p, true);
  } catch (e) {}
}

// ══════════════════════════════════
// PAGINATION STATE
// ══════════════════════════════════
var cvCurrentPage = 1;
// Mobile pe kam cards = tez first paint + kam scroll jank
var CV_PAGE_SIZE = (typeof window !== 'undefined' && window.innerWidth < 700) ? 24 : 36;
var cvFilteredList = [];
try {
  window.addEventListener('resize', function() {
    var n = window.innerWidth < 700 ? 24 : 36;
    if (n !== CV_PAGE_SIZE) {
      CV_PAGE_SIZE = n;
      try { if (typeof cvScheduleRender === 'function') cvScheduleRender(false, true); } catch (e) {}
    }
  }, { passive: true });
} catch (ePs) {}
var cvPendingGoToPage = null; // jab user aisa page maange jo abhi Firebase se load nahi hua

var _cvRenderTimer = null;
var _cvRenderPending = null;
function cvScheduleRender(resetPage, silent) {
  _cvRenderPending = { resetPage: resetPage, silent: silent };
  if (_cvRenderTimer) return;
  var _cvSchedMs = (typeof window !== 'undefined' && window.innerWidth < 700) ? 90 : 50;
  _cvRenderTimer = setTimeout(function() {
    _cvRenderTimer = null;
    var p = _cvRenderPending || {};
    _cvRenderPending = null;
    renderGrid(p.resetPage, p.silent);
  }, _cvSchedMs);
}

// Category index — filter O(n) har baar poori list pe na chale repeatedly
var _cvCatIndex = null;
var _cvCatIndexLen = -1;
function cvRebuildCatIndex() {
  _cvCatIndex = {};
  _cvCatIndexLen = allData ? allData.length : 0;
  if (!allData) return;
  for (var i = 0; i < allData.length; i++) {
    var m = allData[i];
    var cat = (typeof cvNormalizeCategory === 'function')
      ? cvNormalizeCategory(m.category)
      : String(m.category || '').toLowerCase();
    if (!_cvCatIndex[cat]) _cvCatIndex[cat] = [];
    _cvCatIndex[cat].push(m);
  }
}
function cvGetCatBucket(cat) {
  if (!_cvCatIndex || _cvCatIndexLen !== (allData ? allData.length : 0)) cvRebuildCatIndex();
  return (_cvCatIndex && _cvCatIndex[cat]) ? _cvCatIndex[cat] : null;
}

function renderGrid(resetPage, silent) {
  window._cvCardImgIdx = 0; // CWV: first 6 posters eager+high each full render
  try { if (typeof cvRefreshAdvanceFilterOptions === 'function' && allData && allData.length) cvRefreshAdvanceFilterOptions(); } catch (eAf) {}

  try {
    // Silent/background refresh pe heavy MovieBox rows mat banao (scroll freeze)
    if (!silent) {
      var _isH = (typeof selCat === 'undefined' || !selCat || selCat === 'all') && !(typeof selGenre !== 'undefined' && selGenre);
      if (_isH && typeof cvBuildMovieBoxHome === 'function') cvBuildMovieBoxHome();
    }
  } catch (eRgMb) {}

  if (resetPage !== false) cvCurrentPage = 1; // category/search change pe page reset
  cvBuildFilteredList();
  cvRenderPage(silent);
  // Footer stats — har render pe full loop mat; throttle
  if (!window._cvFooterStatsT) {
    window._cvFooterStatsT = setTimeout(function() {
      window._cvFooterStatsT = null;
      try { cvUpdateFooterStats(); } catch (e) {}
    }, 400);
  }
}

// Footer "live stats" badge — total movies vs series seen so far in allData.
// Series = has episodes array; rest counted as movies. Runs cheaply (just a
// count loop) each renderGrid call so it stays in sync as more data loads.
function cvUpdateFooterStats(){
  try{
    if(!allData || !allData.length) return;
    var movies = 0, series = 0;
    for(var i=0;i<allData.length;i++){
      var m = allData[i];
      if(m && m.episodes && m.episodes.length) series++;
      else movies++;
    }
    var mEl = document.getElementById('cvf-stat-movies');
    var sEl = document.getElementById('cvf-stat-series');
    if(mEl) mEl.textContent = movies >= 1000 ? (movies/1000).toFixed(1)+'K+' : movies+'+';
    if(sEl) sEl.textContent = series >= 1000 ? (series/1000).toFixed(1)+'K+' : series+'+';
  }catch(e){}
}

// ══════════════════════════════════
// FUZZY / TYPO-TOLERANT SEARCH
// ══════════════════════════════════
// Galat spelling ke bawajood bhi movie match ho jaye — Levenshtein distance use karta hai
function cvLevenshtein(a, b) {
  var al = a.length, bl = b.length;
  if (al === 0) return bl;
  if (bl === 0) return al;
  var prev = new Array(bl + 1);
  var curr = new Array(bl + 1);
  for (var j = 0; j <= bl; j++) prev[j] = j;
  for (var i = 1; i <= al; i++) {
    curr[0] = i;
    for (var j = 1; j <= bl; j++) {
      var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    var tmp = prev; prev = curr; curr = tmp;
  }
  return prev[bl];
}

function cvFuzzyTitleMatch(title, q) {
  // Strict: only for typos on real words (min length 4)
  if (!q || q.length < 4) return false;
  var t = (title || '').toLowerCase();
  if (t.indexOf(q) > -1) return true;
  var qWords = q.split(/\s+/).filter(function(w){ return w.length >= 4; });
  if (!qWords.length) return false;
  var tWords = t.split(/[^a-z0-9]+/).filter(function(w){ return w.length >= 3; });
  var matched = 0;
  for (var i = 0; i < qWords.length; i++) {
    var qw = qWords[i];
    var wThresh = qw.length <= 5 ? 1 : 2;
    var ok = false;
    for (var j = 0; j < tWords.length; j++) {
      if (tWords[j].indexOf(qw) === 0 || qw.indexOf(tWords[j]) === 0) { ok = true; break; }
      if (cvLevenshtein(qw, tWords[j]) <= wThresh) { ok = true; break; }
    }
    if (ok) matched++;
  }
  // saare meaningful words match hone chahiye
  return matched === qWords.length && matched > 0;
}

/** Normalize title/query for fast search (strip noise) */
function cvSearchNorm(s) {
  return String(s || '').toLowerCase()
    .replace(/\b(19|20)\d{2}\b/g, ' ')
    .replace(/\b(full\s*movie|movie\s*download|download|watch\s*online|hindi\s*dubbed|dual\s*audio|1080p|720p|480p|web-?dl|hdrip)\b/gi, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

/** Search score — higher = better match (title + cast, old movies included) */
function cvSearchScore(m, q) {
  if (!q) return 0;
  q = String(q).toLowerCase().trim();
  var titleRaw = (m.title || '').toLowerCase().trim();
  if (!titleRaw && !(m.cast)) return 0;
  var title = cvSearchNorm(titleRaw);
  var qn = cvSearchNorm(q) || q;
  var year = String(m.year || '').replace(/\D/g, '').substring(0, 4);
  var score = 0;

  // Exact / starts / contains on raw + cleaned title
  if (titleRaw === q || title === qn) score = Math.max(score, 1000);
  else if (titleRaw.indexOf(q) === 0 || (qn && title.indexOf(qn) === 0)) score = Math.max(score, 920);
  else if (titleRaw.indexOf(q) > -1) score = Math.max(score, 850 - Math.min(titleRaw.indexOf(q), 40));
  else if (qn && title.indexOf(qn) > -1) score = Math.max(score, 820 - Math.min(title.indexOf(qn), 40));

  // All query words in cleaned title (any order) — "unabomber" finds long titles
  var qWords = qn.split(/\s+/).filter(function(w){ return w.length >= 1; });
  if (qWords.length && title) {
    var allIn = true, prefixHits = 0;
    for (var i = 0; i < qWords.length; i++) {
      var w = qWords[i];
      if (title.indexOf(w) === -1) { allIn = false; break; }
      // word starts a token
      if (new RegExp('(?:^|\\s)' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(title)) prefixHits++;
    }
    if (allIn) score = Math.max(score, 750 + prefixHits * 20);
  }

  // Cast match (weaker)
  var cast = (m.cast || '').toLowerCase();
  if (cast && q.length >= 3 && cast.indexOf(q) > -1) score = Math.max(score, 500);

  // Year only
  if (year && q === year) score = Math.max(score, 50);

  // Fuzzy typos on cleaned title
  if (score < 400 && title && cvFuzzyTitleMatch(title, qn || q)) score = Math.max(score, 420);

  // Slight boost: older library items still rank by name match first (score already name-based)
  return score;
}

function cvTitleMatchesSearch(m, q) {
  return cvSearchScore(m, q) > 0;
}

function cvGetWatchlist() {
  try { return JSON.parse(localStorage.getItem('cv_watchlist') || '{}'); } catch (e) { return {}; }
}
function cvSetWatchlist(wl) {
  try { localStorage.setItem('cv_watchlist', JSON.stringify(wl)); } catch (e) {}
}
function cvIsInWatchlist(key) {
  return !!cvGetWatchlist()[key];
}
function cvToggleWatchlist(e) {
  if (e) e.stopPropagation();
  var key = window._cvCurrentKey;
  if (!key) return;
  var wl = cvGetWatchlist();
  var btn = document.getElementById('cv-modal-bookmark');
  var added;
  if (wl[key]) {
    delete wl[key];
    added = false;
    if (btn) btn.classList.remove('cv-bookmarked');
  } else {
    wl[key] = true;
    added = true;
    if (btn) btn.classList.add('cv-bookmarked');
  }
  cvSetWatchlist(wl);

  // Signed in ho to Firebase pe bhi turant push karo
  if (window._cvSyncUid && db) {
    db.ref('users/' + window._cvSyncUid + '/watchlist/' + key).set(added ? true : null);
  }

  var countPill = document.getElementById('cv-pill-watchlist');
  if (countPill) {
    var n = Object.keys(cvGetWatchlist()).length;
    countPill.textContent = '🔖 My List' + (n ? ' (' + n + ')' : '');
  }
  if (selCat === 'watchlist') renderGrid();
}

// ══ CLOUD SYNC (Google account) ══
window._cvSyncUid = null;
window._cvSyncEmail = '';

function cvUpdateSyncUI() {
  // My List category ke andar login/sync banner nahi dikhana — sirf header
  // wale 🔖 icon se hi sign in hota hai. Yahan sirf movies dikhni chahiye.
  var banner = document.getElementById('cv-sync-banner');
  if (banner) banner.style.display = 'none';
}

function cvWatchlistOnSignedIn(user) {
  window._cvSyncUid = user.uid;
  window._cvSyncEmail = user.email || '';
  try { localStorage.setItem('cv_sync_uid', user.uid); } catch (e) {}
  try { localStorage.setItem('cv_sync_email', user.email || ''); } catch (e) {}

  var localWl = cvGetWatchlist();
  db.ref('users/' + user.uid + '/watchlist').once('value').then(function(snap) {
    var cloudWl = snap.val() || {};
    var merged = {};
    Object.keys(localWl).forEach(function(k) { merged[k] = true; });
    Object.keys(cloudWl).forEach(function(k) { merged[k] = true; });
    cvSetWatchlist(merged);
    db.ref('users/' + user.uid + '/watchlist').set(merged);

    var countPill = document.getElementById('cv-pill-watchlist');
    if (countPill) {
      var n = Object.keys(merged).length;
      countPill.textContent = '🔖 My List' + (n ? ' (' + n + ')' : '');
    }
    cvUpdateSyncUI();
    if (selCat === 'watchlist') renderGrid();
  }).catch(function() { cvUpdateSyncUI(); });
}

function cvWatchlistSignIn(cb) {
  var banner = document.getElementById('cv-sync-banner');
  var btn = banner ? document.getElementById('cv-sync-banner-btn') : null;
  if (btn) { btn.textContent = 'Signing in...'; btn.disabled = true; }

  _cvLoadFirebaseAuth(function(loadErr) {
    if (loadErr || typeof firebase === 'undefined' || !firebase.auth) {
      if (btn) { btn.textContent = 'Sign in'; btn.disabled = false; }
      if (cb) cb(new Error('load failed'));
      return;
    }
    try { if (!firebase.apps.length) firebase.initializeApp(firebaseConfig); } catch (e) {}
    var provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider).then(function(result) {
      var user = result && result.user;
      if (!user) { if (btn) { btn.textContent = 'Sign in'; btn.disabled = false; } return; }
      cvWatchlistOnSignedIn(user);
      if (cb) cb(null, user);
    }).catch(function(err) {
      if (btn) { btn.textContent = 'Sign in'; btn.disabled = false; }
      if (cb) cb(err);
    });
  });
}

function cvWatchlistSignOut() {
  try { if (typeof firebase !== 'undefined' && firebase.auth) firebase.auth().signOut(); } catch (e) {}
  window._cvSyncUid = null;
  window._cvSyncEmail = '';
  try { localStorage.removeItem('cv_sync_uid'); localStorage.removeItem('cv_sync_email'); } catch (e) {}
  cvUpdateSyncUI();
  // Header icon title update (optional visual cue)
  try {
    var hdr = document.getElementById('cv-header-mylist-btn');
    if (hdr) hdr.title = 'My List';
  } catch (e) {}
}

// ══ MY LIST HEADER POPUP — adult gate se bilkul alag flow ══
function cvGoToWatchlistTab() {
  var pill = document.getElementById('cv-pill-watchlist');
  if (pill) pill.click();
}

function cvMyListHeaderClick() {
  // Hamesha modal kholo — signed-in ho to account+logout, warna sign-in options
  openMyListModal();
}

function cvRefreshMyListModalUI() {
  var guest = document.getElementById('cv-mylist-guest-panel');
  var account = document.getElementById('cv-mylist-account-panel');
  var title = document.getElementById('cv-mylist-modal-title');
  var desc = document.getElementById('cv-mylist-modal-desc');
  var icon = document.getElementById('cv-mylist-modal-icon');
  var emailEl = document.getElementById('cv-mylist-account-email');
  var signedIn = !!window._cvSyncUid;
  if (!signedIn) {
    try { signedIn = !!localStorage.getItem('cv_sync_uid'); } catch (e) {}
  }
  if (signedIn) {
    if (guest) guest.style.display = 'none';
    if (account) account.style.display = 'block';
    if (title) title.textContent = 'Account';
    if (desc) desc.textContent = 'You are signed in. Your My List syncs across devices.';
    if (icon) icon.textContent = '👤';
    var email = window._cvSyncEmail || '';
    try { if (!email) email = localStorage.getItem('cv_sync_email') || ''; } catch (e) {}
    if (emailEl) emailEl.textContent = email ? ('Signed in as ' + email) : 'Signed in with Google';
  } else {
    if (guest) guest.style.display = 'block';
    if (account) account.style.display = 'none';
    if (title) title.textContent = 'My List';
    if (desc) desc.textContent = 'Save movies and series to your list. Sign in with Google to sync your list across devices — or use it on this device without signing in.';
    if (icon) icon.textContent = '🔖';
  }
}

function openMyListModal() {
  var modal = document.getElementById('cv-mylist-modal');
  if (!modal) return;
  var errEl = document.getElementById('cv-mylist-modal-error');
  if (errEl) errEl.textContent = '';
  cvRefreshMyListModalUI();
  modal.classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
}

function cvMyListModalLogout() {
  cvWatchlistSignOut();
  cvRefreshMyListModalUI();
  // Modal band kar do after short feedback
  try {
    var emailEl = document.getElementById('cv-mylist-account-email');
    if (emailEl) emailEl.textContent = 'Signed out';
  } catch (e) {}
  setTimeout(function() { closeMyListModal(); }, 400);
}

function closeMyListModal() {
  var modal = document.getElementById('cv-mylist-modal');
  if (modal) modal.classList.remove('open');
  try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
}

function cvMyListModalContinueGuest() {
  closeMyListModal();
  cvGoToWatchlistTab();
}

function cvMyListModalSignIn() {
  var btn = document.getElementById('cv-mylist-modal-google-btn');
  var errEl = document.getElementById('cv-mylist-modal-error');
  if (errEl) errEl.textContent = '';
  if (btn) btn.classList.add('loading');

  cvWatchlistSignIn(function(err) {
    if (btn) btn.classList.remove('loading');
    if (err) {
      if (errEl) errEl.textContent = 'Sign in nahi ho saka. Dobara try karo.';
      return;
    }
    closeMyListModal();
    cvGoToWatchlistTab();
  });
}

// ══ REPORT ISSUE — Firebase 'linkReports' node me save hota hai ══
function cvOpenReportModal() {
  var modal = document.getElementById('cv-report-modal');
  if (!modal) return;
  var reasons = document.getElementById('cv-report-modal-reasons');
  var success = document.getElementById('cv-report-modal-success');
  if (reasons) reasons.style.display = 'flex';
  if (success) success.style.display = 'none';
  modal.classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
}

function closeReportModal() {
  var modal = document.getElementById('cv-report-modal');
  if (modal) modal.classList.remove('open');
  try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
}

function cvSubmitReport(reason) {
  var key = window._cvCurrentKey || '';
  var title = window._cvCurrentTitle || '';
  var payload = {
    movieKey: key,
    title: title,
    reason: reason,
    url: location.href.substring(0, 300),
    ts: Date.now(),
    status: 'open'
  };
  try {
    if (db) db.ref('linkReports').push(payload);
  } catch (e) {}

  var reasons = document.getElementById('cv-report-modal-reasons');
  var success = document.getElementById('cv-report-modal-success');
  if (reasons) reasons.style.display = 'none';
  if (success) success.style.display = 'block';
  setTimeout(closeReportModal, 1500);
}

// Page load pe agar pehle se sign-in tha to silently wapis connect karo (bina popup ke)
function cvWatchlistTryAutoSync() {
  var savedUid = null;
  try { savedUid = localStorage.getItem('cv_sync_uid'); } catch (e) {}
  if (!savedUid) return;
  _cvLoadFirebaseAuth(function(loadErr) {
    if (loadErr || typeof firebase === 'undefined' || !firebase.auth) return;
    try { if (!firebase.apps.length) firebase.initializeApp(firebaseConfig); } catch (e) {}
    firebase.auth().onAuthStateChanged(function(user) {
      if (user && user.uid === savedUid) {
        cvWatchlistOnSignedIn(user);
      }
    });
  });
}


function cvMovieMatchesQuality(m, qWant) {
  if (!qWant) return true;
  var blob = (String(m.quality || '') + ' ' + String(m.title || '') + ' ' +
    (m.download1080p ? '1080p ' : '') + (m.download720p ? '720p ' : '') +
    (m.download480p ? '480p ' : '') + (m.download4k ? '4k ' : '') +
    (m.download2160p ? '4k ' : '')).toLowerCase();
  if (qWant === '4k') return /4k|2160/.test(blob);
  return blob.indexOf(String(qWant).toLowerCase()) >= 0;
}

function cvBuildFilteredList() {
  var q = searchQ.toLowerCase().trim();
  NOW_TS = Date.now();
  var adultUnlocked = (typeof cvIsAdultSectionEnabled === 'function' ? cvIsAdultSectionEnabled() : true) && cvIsAdultVerified();

  // My List — sirf watchlist me saved movies dikhao (category/genre logic skip)
  if (selCat === 'watchlist') {
    var wl = cvGetWatchlist();
    cvFilteredList = allData.filter(function(m) {
      if (!wl[m._key]) return false;
      if (cvIsAdultItem(m) && !adultUnlocked) return false;
      if (selYear) {
        var my = (typeof cvMovieYear === 'function') ? cvMovieYear(m) : String(m.year || '').replace(/\D/g, '').substring(0, 4);
        if (my !== String(selYear)) return false;
      }
      if (typeof _cvAdvQuality !== 'undefined' && _cvAdvQuality && typeof cvMovieMatchesQuality === 'function') {
        if (!cvMovieMatchesQuality(m, _cvAdvQuality)) return false;
      }
      if (!q) return true;
      return cvTitleMatchesSearch(m, q);
    });
    return;
  }

  // PERF: simple category (no search/genre/year/lang/quality) — index se fast list
  if (!q && !selGenre && !selYear && !selLang && !(typeof _cvAdvQuality !== 'undefined' && _cvAdvQuality) && selCat && selCat !== 'all' && selCat !== 'watchlist'
      && String(selCat).indexOf('group:') !== 0
      && typeof cvGetCatBucket === 'function') {
    var bucket = cvGetCatBucket(
      (typeof cvNormalizeCategory === 'function') ? cvNormalizeCategory(selCat) : String(selCat).toLowerCase()
    );
    if (bucket && bucket.length) {
      var adultUnlockedFast = adultUnlocked;
      cvFilteredList = bucket.filter(function(m) {
        if (cvIsAdultItem(m) && !adultUnlockedFast) return false;
        if (m.published === false) return false;
        return true;
      });
      // CN-FIX: category list bhi newest-first sort ho (merge hui purani posts
      // allData ke end mein append hoti hain, isliye pehle unsorted dikhti thin)
      cvFilteredList.sort(function(a, b) {
        var ta = cvSortTs(a), tb = cvSortTs(b);
        if (tb !== ta) return tb - ta;
        return String(b._key || '').localeCompare(String(a._key || ''));
      });
      return;
    }
  }

  cvFilteredList = allData.filter(function(m) {
    // Normalize pehle — panel "Philippines Movies" / "philippines" dono → "philippines"
    var cat = (typeof cvNormalizeCategory === 'function')
      ? cvNormalizeCategory(m.category)
      : (m.category || '').toLowerCase();
    var genre = (m.genre || '').toLowerCase();
    var title = (m.title || '').toLowerCase();
    var lang = (m.language || '').toLowerCase();

    // Adult content sirf tab dikhta hai jab "Adult" category explicitly
    // select ho AND user verified ho — Home/all, genre filters, search,
    // ya kisi bhi dusri category mein kabhi shaamil nahi hota.
    // Adult family: adult, adult_hindi, adult_english, hot_series, vivamax, short_films, philippines, hot_short_hindi
    var adultCats = {adult:1, adult_hindi:1, adult_english:1, hot_series:1, vivamax:1, short_films:1, philippines:1, hot_short_hindi:1};
    var isAdultItem = !!adultCats[cat];
    var isAllAdult = (selCat === 'adult' || selCat === 'group:adult');
    if (isAdultItem) {
      // Top "Adult" / "All Adult" (group:adult) → all adult family (if unlocked)
      if (isAllAdult) {
        if (!adultUnlocked) return false;
        // show all adult family
      } else if (adultCats[selCat]) {
        // specific adult sub-cat (philippines / hot_short_hindi etc.)
        if (!adultUnlocked) return false;
        if (cat !== selCat) return false;
      } else {
        // non-adult filter (Hollywood etc.) — hide adult
        return false;
      }
    } else if (isAllAdult || adultCats[selCat]) {
      // viewing adult section but item is not adult
      return false;
    }

    // ✅ "English Movies" / "Hindi Dubbed Movies" badge filter — sirf badge-
    // grid se set hota hai. Free-text field hai isliye "contains" match
    // karte hain (exact spelling pe depend nahi karta).
    if (selLang !== '') {
      // english → english/eng; hindi → hindi/dubbed/dual (Hindi Dubbed movies)
      var ok = false;
      if (selLang === 'english') {
        ok = /english|\beng\b/i.test(lang) && !/hindi\s*dub/i.test(lang);
        // pure English; dual audio with english still ok if "english" present and not only hindi dubbed label
        if (!ok && /english/i.test(lang)) ok = true;
      } else if (selLang === 'hindi') {
        ok = /hindi|dubbed|dual/i.test(lang);
      } else {
        ok = lang.indexOf(selLang) !== -1;
      }
      if (!ok) return false;
    }

    if (selGenre !== '') {
      if (genre !== selGenre) return false;
      if (selYear) {
        var myG = (typeof cvMovieYear === 'function') ? cvMovieYear(m) : String(m.year || '').replace(/\D/g, '').substring(0, 4);
        if (myG !== String(selYear)) return false;
      }
      if (!q) return true;
      return cvTitleMatchesSearch(m, q);
    }
    var catMatch = (selCat === 'all' ? true
      : (typeof cvCatInGroup === 'function' ? cvCatInGroup(cat, selCat)
      : (selCat === 'adult' ? !!adultCats[cat] : cat === selCat)));
    if (!catMatch) return false;
    // Year filter (2026 / 2025 / 2024…)
    if (selYear) {
      var my = (typeof cvMovieYear === 'function') ? cvMovieYear(m) : String(m.year || '').replace(/\D/g, '').substring(0, 4);
      if (my !== String(selYear)) return false;
    }
    // Quality filter (1080p / 720p / …)
    if (typeof _cvAdvQuality !== 'undefined' && _cvAdvQuality && typeof cvMovieMatchesQuality === 'function') {
      if (!cvMovieMatchesQuality(m, _cvAdvQuality)) return false;
    }
    if (!q) return true;
    // Sirf TITLE se search — category/genre pe match nahi (warna galat movies)
    return cvTitleMatchesSearch(m, q);
  });
  if (q) {
    cvFilteredList.sort(function(a, b) {
      var sa = cvSearchScore(a, q);
      var sb = cvSearchScore(b, q);
      if (sb !== sa) return sb - sa;
      return (cvSortTs(b) - cvSortTs(a));
    });
  } else {
    // HOME + category/genre: hamesha NEWEST pehle (addedAt). Mix interleave hata diya —
    // warna nayi uploads top pe nahi dikhti thin.
    cvFilteredList.sort(function(a, b) {
      var ta = cvSortTs(a), tb = cvSortTs(b);
      if (tb !== ta) return tb - ta;
      // Firebase push key chronological fallback
      return String(b._key || '').localeCompare(String(a._key || ''));
    });
  }
}

// Home feed MIX — har panel category ka newest pehle, phir round-robin
// taake Home pe Bollywood / South / Hollywood Hindi / Dual / Series mix dikhe
// (HDFun-style mixed latest, adult Home pe nahi).
function cvInterleaveByCategory(list) {
  if (!list || list.length < 3) return list || [];
  var ADULT = {adult:1, adult_hindi:1, adult_english:1, hot_series:1, vivamax:1,
    short_films:1, philippines:1, hot_short_hindi:1};
  function normCat(m) {
    var c = '';
    try {
      c = (typeof cvNormalizeCategory === 'function')
        ? cvNormalizeCategory(m && m.category)
        : String((m && m.category) || '').toLowerCase();
    } catch (e) {
      c = String((m && m.category) || '').toLowerCase();
    }
    c = (c || 'other').replace(/\s+/g, '_');
    return c;
  }
  // Panel slugs ko mix families mein (related merge, lekin Hindi Dubbed ≠ Bollywood)
  function family(cat) {
    var c = (cat || 'other').toLowerCase();
    if (ADULT[c]) return 'adult';
    if (c === 'hindi_dubbed' || c === 'hollywood_dubbed') return 'hindi_dubbed';
    if (c === 'english_movies' || c === 'hollywood') return 'english_movies';
    if (c === 'dual_audio') return 'dual_audio';
    if (c === 'south_hindi' || c === 'tamil_telugu' || /south|tollywood|tamil|telugu/.test(c)) return 'south_hindi';
    if (c === 'bollywood_hindi' || c === 'bollywood') return 'bollywood_hindi';
    if (c === 'webseries_hindi' || c === 'webseries' || c === 'web_series') return 'webseries_hindi';
    if (c === 'kdrama_hindi' || /kdrama|k_drama/.test(c)) return 'kdrama_hindi';
    if (c === 'anime_hindi' || c === 'animation_hindi_dubbed' || /animat|anime/.test(c)) return 'animation';
    if (/punjabi/.test(c)) return 'punjabi';
    return c || 'other';
  }
  var groups = {};
  var order = [];
  for (var i = 0; i < list.length; i++) {
    var m = list[i];
    var c = family(normCat(m));
    if (c === 'adult') continue;
    if (!groups[c]) { groups[c] = []; order.push(c); }
    groups[c].push(m);
  }
  if (!order.length) {
    return list.filter(function(m) { return family(normCat(m)) !== 'adult'; })
      .sort(function(a, b) { return cvSortTs(b) - cvSortTs(a); });
  }
  order.forEach(function(c) {
    groups[c].sort(function(a, b) {
      var ta = cvSortTs(a), tb = cvSortTs(b);
      if (tb !== ta) return tb - ta;
      return String(b._key || '') < String(a._key || '') ? 1 : -1;
    });
  });
  // Preferred home order (HDFun-like variety on first screen)
  var prefer = ['hindi_dubbed','bollywood_hindi','south_hindi','dual_audio','english_movies','webseries_hindi','kdrama_hindi','animation','punjabi','other'];
  order.sort(function(a, b) {
    var ia = prefer.indexOf(a); if (ia < 0) ia = 99;
    var ib = prefer.indexOf(b); if (ib < 0) ib = 99;
    if (ia !== ib) return ia - ib;
    return a < b ? -1 : 1;
  });
  if (order.length < 2) {
    return groups[order[0]].slice();
  }

  // NEW uploads pehle (top) — user ko turant dikhe
  // Phir baaki category mix (round-robin) taake home ek category se na bhare
  var NEW_TOP = 24; // pehle 24 newest home ke top pe
  var byNew = list.filter(function(m) {
    return family(normCat(m)) !== 'adult';
  }).slice().sort(function(a, b) {
    var ta = cvSortTs(a), tb = cvSortTs(b);
    // Firebase push key fallback (newer key = later in time roughly)
    if (!ta && a._key) ta = 0;
    if (!tb && b._key) tb = 0;
    if (tb !== ta) return tb - ta;
    // push ids are chronological — larger string often newer for same timestamp
    return String(b._key || '').localeCompare(String(a._key || ''));
  });
  var pinned = byNew.slice(0, NEW_TOP);
  var pinnedKeys = {};
  pinned.forEach(function(m) { if (m && m._key) pinnedKeys[m._key] = 1; });

  // Round-robin rest (skip already pinned)
  var idxs = {};
  order.forEach(function(c) { idxs[c] = 0; });
  var out = pinned.slice();
  var remaining = 0;
  order.forEach(function(c) { remaining += groups[c].length; });
  var lastFam = '';
  while (remaining > 0) {
    var progressed = false;
    var tryOrder = order.filter(function(c) { return idxs[c] < groups[c].length && c !== lastFam; })
      .concat(order.filter(function(c) { return idxs[c] < groups[c].length && c === lastFam; }));
    for (var k = 0; k < tryOrder.length; k++) {
      var cat = tryOrder[k];
      var g = groups[cat];
      var j = idxs[cat];
      if (j < g.length) {
        var item = g[j];
        idxs[cat] = j + 1;
        remaining--;
        if (item && item._key && pinnedKeys[item._key]) {
          progressed = true;
          break;
        }
        out.push(item);
        lastFam = cat;
        progressed = true;
        break;
      }
    }
    if (!progressed) break;
  }
  return out;
}


function cvRenderPage(silent) {
  var grid = document.getElementById('cv-grid');
  if (!grid) return;

  if (!cvFilteredList.length) {
    // EMPTY-STATE FLASH FIX: category/genre select hote hi agar Firebase
    // data abhi poora load nahi hua (pehla response nahi aaya, ya is
    // category ki baaki pages abhi load ho rahi hain), to galat "No movies
    // found" error dikhane ke bajaye skeleton dikhao — jaise hi data aata
    // hai, renderGrid() khud dobara call hota hai aur sahi movies dikh
    // jati hain. Sirf watchlist (My List) is se exempt hai kyunke wo
    // Firebase pagination pe depend nahi karti.
    var cvIsFiltering = (selCat !== 'all' && selCat !== 'watchlist') || selGenre !== '';
    var cvCatKey = selGenre !== '' ? ('genre:' + selGenre) : (cvIsFiltering ? ('category:' + selCat) : null);
    var cvCatCacheReady = !cvCatKey || !!cvCategoryCache[cvCatKey];
    var cvStillLoading = selCat !== 'watchlist' &&
      (!cvFirstResponseReceived || (cvIsFiltering && !cvCatCacheReady && !allLoaded));
    if (cvStillLoading) {
      grid.innerHTML =
        "<div class='cv-skel'><div class='cv-skel-img'></div><div class='cv-skel-bar'></div><div class='cv-skel-bar short'></div></div>".repeat(8);
      grid._cvCardMap = null; grid._cvLastKeys = null;
      cvRenderPagination(0);
      return;
    }
    grid.innerHTML = selCat === 'watchlist'
      ? '<div class="cv-empty"><p>🔖</p><p>Your List is empty<br/><small style="color:#7d7d7d">Open any movie and tap the 🔖 icon to add it here</small></p></div>'
      : allData.length === 0
      ? '<div class="cv-empty"><p>🎬</p><p>No movies found<br/><small style="color:#7d7d7d">Add data in Firebase or check your connection</small></p></div>'
      : '<div class="cv-empty"><p>🔍</p><p>No results found</p></div>';
    grid._cvCardMap = null; grid._cvLastKeys = null;
    cvRenderPagination(0);
    return;
  }

  var totalPages = Math.ceil(cvFilteredList.length / CV_PAGE_SIZE);
  if (cvCurrentPage > totalPages) cvCurrentPage = totalPages;
  if (cvCurrentPage < 1) cvCurrentPage = 1;

  var start = (cvCurrentPage - 1) * CV_PAGE_SIZE;
  var pageItems = cvFilteredList.slice(start, start + CV_PAGE_SIZE);
  var newKeys = pageItems.map(function(m) { return m._key; });

  // ✅ ANTI-BLINK FIX: agar is page par ABHI bhi wahi movies hain, usi order
  // mein, jo pehle se render hain (matlab sirf koi background Firebase
  // refresh trigger hui, koi asal navigation nahi) — to poora grid dobara
  // mat banao. Pehle har refresh par SAARI cards + SAARI images se-scratch
  // reload hoti thi (grid.innerHTML='' + rebuild), jo screen par visible
  // "flash/blink jaisa refresh" bana raha tha. Ab sirf jo field(s) actually
  // badli hain (title/thumbnail/rating/meta) wahi in-place patch hoti hain,
  // baaki DOM bilkul chhua tak nahi jata — koi image reload, koi flash nahi.
  if (grid._cvLastKeys && grid._cvLastKeys.length === newKeys.length &&
      grid._cvLastKeys.every(function(k, i) { return k === newKeys[i]; })) {
    for (var i = 0; i < pageItems.length; i++) {
      var existingCard = grid._cvCardMap && grid._cvCardMap[pageItems[i]._key];
      if (existingCard) cvPatchCard(existingCard, pageItems[i]);
    }
    cvRenderPagination(totalPages);
    return;
  }

  var frag = document.createDocumentFragment();
  var cardMap = {};
  for (var i = 0; i < pageItems.length; i++) {
    var card = makeCard(pageItems[i]);
    // First row images: eager load for faster LCP (mobile + desktop)
    if (i < 6) {
      try {
        var im = card.querySelector('img.cv-card-img');
        if (im) {
          im.loading = 'eager';
          im.setAttribute('fetchpriority', 'high');
          im.decoding = 'async';
        }
      } catch (eImg) {}
    }
    cardMap[pageItems[i]._key] = card;
    frag.appendChild(card);
  }
  grid.innerHTML = '';
  grid.appendChild(frag);
  grid._cvCardMap = cardMap;
  grid._cvLastKeys = newKeys;

  // Page top pe scroll karo (smoothly) — ✅ ANTI-BLINK FIX: sirf tab jab ye
  // asal user pagination click ho (silent !== true). Pehle ye HAR render
  // call par chalta tha — matlab agar user page 2/3 browse kar raha ho aur
  // background mein koi Firebase update aa jaye, to user ko bina click kiye
  // hi upar scroll kar diya jata tha, jo "refresh ho gaya" jaisa mehsoos
  // hota tha.
  if (!silent) {
    var catsEl = document.getElementById('cv-cats');
    var scrollTarget = catsEl ? catsEl.getBoundingClientRect().top + window.pageYOffset - 4 : 0;
    if (cvCurrentPage > 1) {
      window.scrollTo({ top: scrollTarget, behavior: 'smooth' });
    }
  }

  cvRenderPagination(totalPages);
}

// Grid card ko poora dobara banaye bina uske fields ko in-place update karta
// hai — sirf jo actually badla hai wahi DOM touch hota hai, image src bhi
// sirf tab set hoti hai jab waqai badli ho (warna browser use dobara load
// nahi karega, koi flash nahi).
function cvPatchCard(card, m) {
  try {
    var titleEl = card.querySelector('.cv-card-title');
    var newTitle = m.title || 'Untitled';
    if (titleEl && titleEl.textContent !== newTitle) titleEl.textContent = newTitle;

    var metaEl = card.querySelector('.cv-card-meta');
    var newMeta = (m.year || '') + (m.quality ? ' · ' + m.quality : '') + (m.downloadCount ? ' · ⬇ ' + cvFormatCount(m.downloadCount) : '');
    if (metaEl && metaEl.textContent !== newMeta) metaEl.textContent = newMeta;

    var imgEl = card.querySelector('.cv-card-img');
    if (imgEl) {
      var newThumb = cvThumb(m.thumbnail || '');
      if (newThumb && imgEl.getAttribute('src') !== newThumb) imgEl.setAttribute('src', newThumb);
    }

    var badgeEl = card.querySelector('.cv-badge');
    if (m.rating && badgeEl && badgeEl.textContent !== '⭐ ' + m.rating) {
      badgeEl.textContent = '⭐ ' + m.rating;
    }
  } catch (e) {}
}

function cvRenderPagination(totalPages) {
  var pag = document.getElementById('cv-pagination');
  if (!pag) return;
  if (totalPages <= 1) { pag.style.display = 'none'; pag.innerHTML = ''; return; }

  pag.style.display = 'flex';
  var html = '';
  var isMobile = window.innerWidth <= 480;

  // Prev button
  html += '<button class="cv-page-btn" onclick="cvGoPage(' + (cvCurrentPage - 1) + ')"' +
    (cvCurrentPage === 1 ? ' disabled' : '') + '>' +
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>' +
    'Prev</button>';

  if (isMobile) {
    // Mobile: sirf 3 page buttons, no first/last jump buttons
    var start = Math.max(1, cvCurrentPage - 1);
    var end = Math.min(totalPages, start + 2);
    if (end - start < 2) start = Math.max(1, end - 2);

    if (start > 1) html += '<span class="cv-page-info">…</span>';
    for (var p = start; p <= end; p++) {
      html += '<button class="cv-page-btn' + (p === cvCurrentPage ? ' active' : '') + '" onclick="cvGoPage(' + p + ')">' + p + '</button>';
    }
    if (end < totalPages) html += '<span class="cv-page-info">…</span>';
  } else {
    // Desktop: max 5 visible + first/last jump
    var start = Math.max(1, cvCurrentPage - 2);
    var end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);

    if (start > 1) {
      html += '<button class="cv-page-btn" onclick="cvGoPage(1)">1</button>';
      if (start > 2) html += '<span class="cv-page-info">…</span>';
    }
    for (var p = start; p <= end; p++) {
      html += '<button class="cv-page-btn' + (p === cvCurrentPage ? ' active' : '') + '" onclick="cvGoPage(' + p + ')">' + p + '</button>';
    }
    if (end < totalPages) {
      if (end < totalPages - 1) html += '<span class="cv-page-info">…</span>';
      html += '<button class="cv-page-btn" onclick="cvGoPage(' + totalPages + ')">' + totalPages + '</button>';
    }
  }

  // Next button — sirf tab disable karo jab waqai aur koi movie load karne
  // ke liye baki na ho (allLoaded). Warna click hone do taake Firebase se
  // agla batch fetch ho sake (cvGoPage isko khud handle karta hai).
  html += '<button class="cv-page-btn" onclick="cvGoPage(' + (cvCurrentPage + 1) + ')"' +
    (cvCurrentPage === totalPages && allLoaded ? ' disabled' : '') + '>' +
    'Next<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>' +
    '</button>';

  pag.innerHTML = html;
}

function cvGoPage(page, fromPopstate) {
  var totalPages = Math.ceil(cvFilteredList.length / CV_PAGE_SIZE);
  if (page < 1) return;
  if (page > totalPages) {
    // Is page ke liye abhi tak utni movies load nahi hui —
    // Firebase se agla batch (80 movies) fetch karo, phir is page par jao
    if (!allLoaded) {
      cvPendingGoToPage = page;
      if (!isLoadingMore) fetchFirebasePage(false);
      showLoadingMore(true);
    }
    return;
  }
  cvCurrentPage = page;

  // ✅ BACK BUTTON FIX — page change ko bhi browser history mein record karo,
  // warna page 2/3/4 pe jaane ke baad back button seedha site se exit kar
  // deta tha (koi in-site history hi nahi banti thi).
  if (!fromPopstate) {
    try {
      cvPushHistoryCushionIfNeeded();
      var p = new URLSearchParams(location.search);
      if (page > 1) p.set('page', page); else p.delete('page');
      var qs = p.toString();
      var newUrl = location.pathname + (qs ? '?' + qs : '');
      if (newUrl !== location.pathname + location.search) {
        history.pushState({cv: 'page', page: page}, '', newUrl);
      }
    } catch (e) {}
  }

  // Page 2+ pe banners hide karo, page 1 pe wapas show
  var trailersWrap = document.getElementById('cv-trailers-wrap');
  var featuredWrap = document.getElementById('cv-featured-wrap');
  var nsHero = document.getElementById('cv-ns-hero');
  if (page === 1) {
    // Sirf home (all) category pe show karo
    if (selCat === 'all' && selGenre === '') {
      if (trailersWrap) trailersWrap.style.display = '';
      if (featuredWrap) featuredWrap.style.display = (featuredWrap._adminEnabled !== false) ? 'block' : 'none';
      if (nsHero) nsHero.style.display = (window._cvNsHeroEnabled === true) ? '' : 'none';
    }
  } else {
    if (trailersWrap) trailersWrap.style.display = 'none';
    if (featuredWrap) featuredWrap.style.display = 'none';
    if (nsHero) nsHero.style.display = 'none';
  }

  cvRenderPage();
}

// Download count ko readable format mein dikhao (1.2K, 45.6K, 3.1M waghera)
function cvFormatCount(n) {
  n = parseInt(n) || 0;
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}
function makeCard(m) {
  var div = document.createElement('a');
  div.className = 'cv-card';
  if (typeof window._cvCardImgIdx !== 'number') window._cvCardImgIdx = 0;
  var key = m._key;
  var slug = m.seoSlug || cvSlug(m.title) || encodeURIComponent(key);
  div.href = '/movie/' + slug;
  div.setAttribute('data-key', key);
  if (m.year) div.setAttribute('data-year', String(m.year).replace(/\D/g,'').substring(0,4));
  if (m.quality) div.setAttribute('data-quality', String(m.quality).toLowerCase());
  div.onclick = function(e) {
    e.preventDefault();
    openModal(key);
  };
  var cat = (m.category || '').toLowerCase();
  var isNew = m.addedAt && (NOW_TS - m.addedAt) < NEW_THRESHOLD;
  var thumb = cvThumb(m.thumbnail || '');
  var inner = '';

  // Build overlay badges that live INSIDE poster wrap
  var overlays = '';
  if (m.rating) overlays += '<div class="cv-badge">⭐ ' + escHtml(String(m.rating)) + '</div>';
  if (m.quality) {
    var _qm = String(m.quality).match(/\d{3,4}\s*p/i);
    var _qp = _qm ? _qm[0].replace(/\s+/g, '').toUpperCase() : String(m.quality).split(/[|/·,]/)[0].trim().substring(0, 6);
    if (_qp) overlays += '<span class="cv-q-pill">' + escHtml(_qp) + '</span>';
  }
  if (cat) {
    var catShort = (typeof cvCategoryShort === 'function') ? cvCategoryShort(m.category) : '';
    var catLab = (typeof cvCategoryLabel === 'function') ? cvCategoryLabel(m.category) : (m.category || cat);
    var catShow = catShort || catLab;
    var catHref = (typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl(cat, false) : ('/category/' + String(cat).replace(/_/g, '-'));
    if (catShow) {
      overlays += '<a class="cv-cat-badge" href="' + catHref + '" title="' + escHtml(catLab) + '" onclick="event.stopPropagation();event.preventDefault();var p=document.querySelector(\'.cv-pill[data-cat=\\"' + escJs(cat) + '\\"]\');if(p)p.click();">' + escHtml(catShow) + '</a>';
    }
  }

  if (thumb) {
    var _pri = (window._cvCardImgIdx++ < 6);
    inner += '<div class="cv-card-img-wrap">' +
      '<img alt="' + escHtml((m.title || 'Movie')) + ' Poster" class="cv-card-img" src="' + escHtml(thumb) + '" loading="' + (_pri ? 'eager' : 'lazy') + '" decoding="async"' + (_pri ? ' fetchpriority="high"' : '') + ' width="150" height="225" onerror="this.style.display=\'none\';this.nextSibling&&(this.nextSibling.style.display=\'flex\')">' +
      '<div class="cv-card-no-img" style="display:none">🎬</div>' +
      (cvHasNewEpisode(m) ? '<div class="cv-ep-alert-badge">🔔 NEW EP</div>' : '') +
      overlays +
      '</div>';
  } else {
    inner += '<div class="cv-card-img-wrap cv-card-no-img-wrap"><div class="cv-card-no-img">🎬</div>' + overlays + '</div>';
  }

  // Meta under poster — year · quality · downloads (always visible when present)
  var metaParts = [];
  if (m.year) metaParts.push(escHtml(String(m.year).replace(/\D/g,'').substring(0,4) || m.year));
  if (m.quality) {
    var _qm2 = String(m.quality).match(/\d{3,4}\s*p/i);
    metaParts.push(escHtml(_qm2 ? _qm2[0].replace(/\s+/g,'').toUpperCase() : String(m.quality).split(/[|/]/)[0].trim()));
  }
  if (m.downloadCount) metaParts.push('⬇ ' + cvFormatCount(m.downloadCount));
  else if (m.views) metaParts.push('👁 ' + cvFormatCount(m.views));

  inner += '<div class="cv-card-info"><div class="cv-card-title">' + escHtml(m.title || 'Untitled') + '</div>' +
           '<div class="cv-card-meta">' + (metaParts.join(' · ') || '') + '</div></div>';
  div.innerHTML = inner;
  return div;
}
function showError(msg) {
  document.getElementById('cv-grid').innerHTML =
    '<div class="cv-empty"><p>⚠️</p><p>' + msg + '</p></div>';
}

// ══════════════════════════════════
// MODAL (UPGRADED)
// ══════════════════════════════════
function openModal(key) {
  var m = allData.find(function(x) { return x._key === key; });
  if (!m && db && key) {
    // Fast path: single movie fetch (not in memory yet)
    try {
      var box = document.getElementById('cv-modal-box');
      if (box) box.scrollTop = 0;
      var modal = document.getElementById('cv-modal');
      if (modal) modal.classList.add('open');
    } catch (e) {}
    db.ref('movies/' + key).once('value').then(function(snap) {
      if (!snap.exists()) return;
      var item = snap.val();
      item._key = snap.key;
      var exists = allData.some(function(x) { return x._key === item._key; });
      if (!exists) allData.unshift(item);
      openModal(key);
    }).catch(function() {});
    return;
  }
  if (!m) return;

  // Adult movie ko direct slug/link se bhi kabhi bina verification ke mat
  // kholo — sirf grid se hide karna kaafi nahi (koi seedha URL guess/share
  // kar sakta hai).
  if (cvIsAdultItem(m) && !cvIsAdultVerified()) {
    showAdultGate(function() { openModal(key); });
    return;
  }

  // Reset screenshots global immediately — prevents stale data from previous post
  window._cvCurrentSsUrls = [];

  // Modal scroll ko wapis top par le jao — jab related movie pe click ho
  // (jo modal ke neeche/bottom se click hota hai), taake naye movie ka
  // poster/title turant nazar aaye, user ko manually upar scroll na karna pade.
  var modalBoxScroll = document.getElementById('cv-modal-box');
  if (modalBoxScroll) modalBoxScroll.scrollTop = 0;

  // Global current movie store (analytics ke liye)
  window._cvCurrentKey   = key;
  window._cvModalOpenKey = key;
  window._cvCurrentTitle = m.title || '';
  window._cvCurrentThumb = m.thumbnail || '';

  // Ambient glow from poster (cinematic modal)
  try {
    var boxAmb = document.getElementById('cv-modal-box');
    var amb = document.getElementById('cv-modal-ambient');
    if (boxAmb && !amb) {
      amb = document.createElement('div');
      amb.id = 'cv-modal-ambient';
      amb.setAttribute('aria-hidden', 'true');
      boxAmb.insertBefore(amb, boxAmb.firstChild);
    }
    if (boxAmb) boxAmb.classList.add('cv-has-ambient');
    if (amb) {
      var srcAmb = m.thumbnail || m.poster || '';
      if (srcAmb) {
        try { srcAmb = decodeURIComponent(srcAmb); } catch (eA) {}
        amb.style.backgroundImage = 'url("' + String(srcAmb).replace(/\\/g, '').replace(/"/g, '') + '")';
      } else {
        amb.style.backgroundImage = 'none';
      }
    }
  } catch (eAmb) {}


  var bkBtn = document.getElementById('cv-modal-bookmark');
  if (bkBtn) bkBtn.classList.toggle('cv-bookmarked', cvIsInWatchlist(key));

  document.getElementById('cv-modal-title').textContent = m.title || 'Untitled';

  // Image with overlay
  var imgWrap = document.getElementById('cv-modal-img-wrap');
  var img = document.getElementById('cv-modal-img');
  img.alt = (m.title || 'Movie') + ' Poster';
  if (m.thumbnail) {
    img.src = '';  // Clear first to force reload on new movie
    var _cleanThumb = m.thumbnail;
    try { _cleanThumb = decodeURIComponent(m.thumbnail); } catch(e3) { _cleanThumb = m.thumbnail; }
    var _posterUrl = 'https://wsrv.nl/?url=' + encodeURIComponent(_cleanThumb) + '&w=600&output=webp&q=85';
    img.src = _posterUrl;
    img.setAttribute('fetchpriority', 'high');
    img.loading = 'eager';
    imgWrap.style.display = 'block';
    document.getElementById('cv-modal-content').style.paddingTop = '0';
  } else {
    imgWrap.style.display = 'none';
    document.getElementById('cv-modal-content').style.paddingTop = '20px';
  }

  // Badges
  var badges = '';
  if (m.year) badges += '<span class="cv-mbadge">📅 ' + m.year + '</span>';
  if (m.rating) badges += '<span class="cv-mbadge">⭐ ' + m.rating + '</span>';
  if (m.category) badges += '<a class="cv-mbadge" href="' + ((typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl((m.category||'').toLowerCase(), false) : ('/category/' + String(m.category||'').toLowerCase().replace(/_/g,'-'))) + '" onclick="event.preventDefault();cvGoBack();setTimeout(function(){var p=document.querySelector(\'.cv-pill[data-cat=\\"' + escJs((m.category||'').toLowerCase()) + '\\"]\');if(p)p.click();},300)" style="cursor:pointer;text-decoration:none">🎬 ' + m.category + '</a>';
  if (m.genre) badges += '<a class="cv-mbadge" href="' + ((typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl((m.genre||'').toLowerCase(), true) : ('/genre/' + String(m.genre||'').toLowerCase().replace(/_/g,'-'))) + '" onclick="event.preventDefault();cvGoBack();setTimeout(function(){var p=document.querySelector(\'.cv-pill[data-cat=\\"' + escJs((m.genre||'').toLowerCase()) + '\\"]\');if(p)p.click();},300)" style="cursor:pointer;text-decoration:none">🎭 ' + m.genre + '</a>';
  if (m.language) badges += '<span class="cv-mbadge">🌐 ' + m.language + '</span>';
  if (m.quality) badges += '<span class="cv-mbadge">' + m.quality + '</span>';
  if (m.size) badges += '<span class="cv-mbadge">💾 ' + m.size + '</span>';
  if (m.duration) badges += '<span class="cv-mbadge">⏱ ' + m.duration + '</span>';
  if (m.director) badges += '<span class="cv-mbadge">🎬 Dir: ' + m.director + '</span>';
  if (m.network) badges += '<span class="cv-mbadge">📡 ' + m.network + '</span>';
  if (m.status) badges += '<span class="cv-mbadge">' + m.status + '</span>';
  if (m.downloadCount) badges += '<span class="cv-mbadge">⬇ ' + cvFormatCount(m.downloadCount) + ' Downloads</span>';
  document.getElementById('cv-modal-badges').innerHTML = badges;

  // Description
  var descEl = document.getElementById('cv-modal-desc');
  if (m.description) {
    descEl.textContent = m.description;
    descEl.style.display = 'block';
  } else {
    descEl.style.display = 'none';
  }

  // Cast — sirf Firebase (panel import / TMDB fill se save)
  cvLoadCast(m);

    // Buttons — Watch Now: Playmate if ID, else play.cinenova.site → VLC/direct
  var btns = '';
  var _mkey = m._key || window._cvCurrentKey || '';
  var _pmEmbed = (typeof cnPlaymateEmbedUrl === 'function') ? cnPlaymateEmbedUrl(m) : '';
  var _noWatch = cvIsNoWatchSource(m);
  var _canWatch = !_noWatch && !!(_pmEmbed || m.videoUrl || m.vlcUrl || m.vlcUrl2 || m.videoSourceUrl || m.dlSourceUrl ||
    m.download480p || m.download720p || m.download1080p || m.download4k);
  if (_canWatch && _mkey) {
    btns += '<div class="cv-section-title">▶ Watch Online</div>';
    btns += '<button type="button" class="cv-dl-btn cv-dl-action-watch" onclick="cnGoToWatchWorker(\'' + escJs(_mkey) + '\',\'720p\')">▶ Watch Now</button>';
  } else if (_pmEmbed && !_noWatch) {
    btns += '<div class="cv-section-title">▶ Watch Online</div>';
    btns += '<button type="button" class="cv-dl-btn cv-dl-action-watch" onclick="cnGatedPlayVideo(\'' + escJs(_pmEmbed) + '\',\'' + escJs(m.title||'Now Playing') + '\')">▶ Watch Now</button>';
  }
  if (m.trailerUrl) {
    btns += '<button class="cv-dl-btn secondary" onclick="playVideo(\'' + escJs(m.trailerUrl) + '\',\'Trailer: ' + escJs(m.title||'') + '\')">🎬 Watch Trailer</button>';
  }
  var hasDownload = m.download480p || m.download720p || m.download1080p || m.download4k || m.dlSourceUrl;
  if (hasDownload) {
    var dlData = [];
    // Worker URL use karo — fresh token har baar milega
    var _wBase = 'https://www.cinenova.site/get?id=' + encodeURIComponent(_mkey) + '&q=';
    if (m.download480p)  dlData.push({q:'480p',  url: _wBase + '480p',  size:m.size480||''});
    if (m.download720p)  dlData.push({q:'720p',  url: _wBase + '720p',  size:m.size720||''});
    if (m.download1080p) dlData.push({q:'1080p', url: _wBase + '1080p', size:m.size1080||''});
    if (m.download4k)    dlData.push({q:'4K',    url: _wBase + '4k',    size:m.size4k||''});
    // Sirf dlSourceUrl ho (quality fields empty) — default 1080p
    if (!dlData.length && m.dlSourceUrl) {
      dlData.push({q:'1080p', url: _wBase + '1080p', size:''});
    }
    window._cvDlData = dlData;
    btns += '<button class="cv-dl-btn secondary" onclick="openDlPopup()">⬇ Download</button>';
    // User movie page pe hai → worker pehle se link resolve kare (click pe instant)
    try { cnWarmDownloads(_mkey, dlData); } catch (e) {}
  }

  // Share + action row
  btns += '<div style="display:flex;gap:8px;margin-top:4px">'
    + '<button onclick="cvShareMovie()" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:13px;background:rgba(255,255,255,0.06);border:1px solid #2a2a2a;border-radius:4px;color:#e5e5e5;font-size:0.88rem;font-weight:700;cursor:pointer;transition:all 0.18s;font-family:inherit" onmouseover="this.style.background=\'rgba(255,255,255,0.12)\';this.style.borderColor=\'#444\'" onmouseout="this.style.background=\'rgba(255,255,255,0.06)\';this.style.borderColor=\'#2a2a2a\'">'
    + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
    + 'Share</button>'
    + '<button onclick="cvCopyMovieLink()" style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:13px;background:rgba(255,255,255,0.06);border:1px solid #2a2a2a;border-radius:4px;color:#e5e5e5;font-size:0.88rem;font-weight:700;cursor:pointer;transition:all 0.18s;font-family:inherit" onmouseover="this.style.background=\'rgba(255,255,255,0.12)\';this.style.borderColor=\'#444\'" onmouseout="this.style.background=\'rgba(255,255,255,0.06)\';this.style.borderColor=\'#2a2a2a\'">'
    + '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
    + 'Copy Link</button>'
    + '</div>'
    + '<button onclick="cvOpenReportModal()" style="width:100%;margin-top:8px;display:flex;align-items:center;justify-content:center;gap:8px;padding:11px;background:transparent;border:1px solid rgba(239,68,68,0.25);border-radius:4px;color:#f87171;font-size:0.8rem;font-weight:600;cursor:pointer;transition:all 0.18s;font-family:inherit" onmouseover="this.style.background=\'rgba(239,68,68,0.08)\'" onmouseout="this.style.background=\'transparent\'">⚠ Report Broken Link / Issue</button>';

  document.getElementById('cv-modal-btns').innerHTML = btns;
  try {
    var _shareWrap = document.getElementById('cv-modal-share');
    if (!_shareWrap) {
      _shareWrap = document.createElement('div');
      _shareWrap.id = 'cv-modal-share';
      _shareWrap.className = 'cv-modal-share';
      var _btnsParent = document.getElementById('cv-modal-btns');
      if (_btnsParent && _btnsParent.parentNode) {
        _btnsParent.parentNode.insertBefore(_shareWrap, _btnsParent.nextSibling);
      }
    }
    var _shareUrl = location.origin + '/movie/' + (m.seoSlug || (typeof cvSlug==='function'?cvSlug(m.title):'') || key);
    var _shareText = encodeURIComponent((m.title || 'Movie') + ' — Watch/Download on CineNova');
    var _shareEnc = encodeURIComponent(_shareUrl);
    var _safeKey = String(key).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
    _shareWrap.innerHTML =
      '<div class="cv-share-label">Share</div>' +
      '<div class="cv-share-row">' +
      '<a class="cv-share-btn cv-share-wa" href="https://wa.me/?text=' + _shareText + '%20' + _shareEnc + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="cv-share-btn cv-share-tg" href="https://t.me/share/url?url=' + _shareEnc + '&text=' + _shareText + '" target="_blank" rel="noopener">Telegram</a>' +
      '<button type="button" class="cv-share-btn cv-share-copy" onclick="cvCopyShareLink(\'' + _shareUrl.replace(/'/g, "\\'") + '\',\'' + _safeKey + '\')">Copy Link</button>' +
      '</div>';
  } catch (eShare) {}

  // Episodes (webseries)
  var epEl = document.getElementById('cv-episodes');
  if (m.episodes && m.episodes.length) {
    // Naye episodes ka pata lagane ke liye purana seen-count save karo
    // rendering se pehle (warna mark-as-seen ke baad "new" tag hi nahi milega)
    var _prevSeenCount = 0;
    try { _prevSeenCount = parseInt(localStorage.getItem(cvEpSeenKey(m._key || '')) || '0', 10); } catch (e) {}
    // Store episode dl data in global registry keyed by index (safe, no inline JSON)
    window._cvEpDlRegistry = {};
    var epHtml = '<div class="cv-section-title">Episodes</div>';
    m.episodes.forEach(function(ep, i) {
      var epSeasonNum = ep.season || 1;
      var epNumVal = ep.episode || (i+1);
      var epUrl = ep.videoUrl || ep.url || ep.link || '';
      var epVlc = ep.vlcUrl || '';
      var epLabel = 'S' + (ep.season||1) + 'E' + (ep.episode||(i+1));
      var hasDl = ep.dl480 || ep.dl720 || ep.dl1080 || ep.download480p || ep.download720p || ep.download1080p;
      if (hasDl) {
        var arr = [];
        var d480 = ep.dl480 || ep.download480p || '';
        var d720 = ep.dl720 || ep.download720p || '';
        var d1080 = ep.dl1080 || ep.download1080p || '';
        if (d480)  arr.push({q:'480p',  url:d480,  size:ep.sz480  || ep.size480 || ''});
        if (d720)  arr.push({q:'720p',  url:d720,  size:ep.sz720  || ep.size720 || ''});
        if (d1080) arr.push({q:'1080p', url:d1080, size:ep.sz1080 || ep.size1080 || ''});
        window._cvEpDlRegistry[i] = {
          season: String(epSeasonNum),
          episode: String(epNumVal),
          items: arr
        };
      }
      var playBtn = '';
      // Episode: Playmate embed OR play worker → VLC
      var epPm = '';
      try {
        if (ep.playmateId || (ep.playmateUrl && /playmate\.to/i.test(ep.playmateUrl))) {
          epPm = (typeof cnPlaymateEmbedUrl === 'function')
            ? cnPlaymateEmbedUrl({ playmateId: ep.playmateId, playmateUrl: ep.playmateUrl })
            : (ep.playmateUrl || ('https://playmate.to/embed/' + ep.playmateId));
        }
      } catch (e) {}
      if (cvIsNoWatchSource(m)) {
        playBtn = '';
      } else if (epPm) {
        playBtn = '<button class="cv-ep-btn" onclick="playVideo(\'' + escJs(epPm) + '\',\'' + escJs((m.title||'') + ' Ep ' + (ep.episode||(i+1))) + '\')">▶ Play</button>';
      } else if (_mkey && (ep.dl720 || ep.dl480 || ep.dl1080 || ep.download720p || ep.download480p || ep.download1080p || ep.vlcUrl || ep.videoUrl || ep.videoSourceUrl || ep.dlSourceUrl)) {
        var _es = String(ep.season || '1');
        var _ee = String(ep.episode || (i+1));
        playBtn = '<button type="button" class="cv-ep-btn" onclick="cnGoToWatchWorkerEp(\'' + escJs(_mkey) + '\',\'' + escJs(_es) + '\',\'' + escJs(_ee) + '\',\'720p\')">▶ Play</button>';
      }
      var epCountBadge = ep.epCount ? '<span style="background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.3);color:#f59e0b;font-size:0.65rem;font-weight:800;padding:2px 8px;border-radius:12px;margin-left:7px;white-space:nowrap;">📦 ' + escHtml(String(ep.epCount)) + ' Eps in this link</span>' : '';
      var _epIsNew = _prevSeenCount > 0 && i >= _prevSeenCount;
      var epNewTag = _epIsNew ? '<span class="cv-ep-new-tag">NEW</span>' : '';
      epHtml += '<div class="cv-ep-item' + (_epIsNew ? ' cv-ep-item-new' : '') + '">' +
        '<div class="cv-ep-title" style="flex-wrap:wrap;gap:4px;">' +
          '<span style="color:var(--red);font-size:0.72rem;font-weight:800;margin-right:6px;">' + epLabel + '</span>' +
          escHtml(ep.title || ('Episode ' + (i+1))) +
          epCountBadge + epNewTag +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-shrink:0;">' +
          playBtn +
          (hasDl ? '<button class="cv-ep-btn" style="background:rgba(255,255,255,0.08);border:1px solid #2a2a2a;color:#ddd;" onclick="cvEpDl(' + i + ')">⬇ DL</button>' : '') +
        '</div>' +
      '</div>';
    });
    epEl.innerHTML = epHtml;
    // Store episode urls for play function
    window._cvEpUrls = m.episodes.map(function(ep,i){
      return ep.videoUrl || ep.videoSourceUrl || ep.dlSourceUrl || ep.dl1080 || ep.dl720 || ep.dl480 || ep.url || ep.link || ep.vlcUrl || '';
    });
    window._cvEpLabels = m.episodes.map(function(ep,i){ return (m.title||'')+ ' — S'+(ep.season||1)+'E'+(ep.episode||(i+1)); });
    cvMarkEpisodesSeen(m);
  } else {
    epEl.innerHTML = '';
    window._cvEpDlRegistry = {};
    window._cvEpUrls = [];
    window._cvEpLabels = [];
  }

  // Screenshots
  var ssEl = document.getElementById('cv-screenshots');
  if (ssEl) {
    var ssUrls = m.screenshots ? m.screenshots.split(',').map(function(s){return s.trim();}).filter(Boolean) : [];
    // FIX: Store in global so lightbox always uses current movie's images (not previous post's)
    window._cvCurrentSsUrls = ssUrls;
    if (ssUrls.length) {
      var ssHtml = '<div class="cv-section-title">🖼 Screenshots</div>';
      ssUrls.forEach(function(url, ssIdx) {
        ssHtml += '<img '
          + 'alt="Movie Poster" '
          + 'src="' + escHtml(url) + '" '
          + 'loading="lazy" '
          + 'data-ssidx="' + ssIdx + '" '
          + 'onclick="openLightboxIdx(' + ssIdx + ')" '
          + 'onerror="if(this.parentNode)this.parentNode.removeChild(this)" '
          + 'style="display:block;width:100%;height:auto;object-fit:contain;background:#111;margin-bottom:8px;border-radius:10px;cursor:zoom-in;"'
        + '>';
      });
      ssEl.innerHTML = ssHtml;
    } else {
      ssEl.innerHTML = '';
    }
  }

  // Series info (network, status, seasons)
  var seriesHtml = '';
  if (m.category === 'webseries' || m.category === 'kdrama' || m.category === 'hot_series') {
    if (m.network) seriesHtml += '<span class="cv-series-badge">📺 ' + escHtml(m.network) + '</span> ';
    if (m.status) seriesHtml += '<span class="cv-series-badge ' + (m.status==='ongoing'?'cv-status-ongoing':'cv-status-completed') + '">' + (m.status==='ongoing'?'● Ongoing':'✓ Completed') + '</span> ';
    if (m.seasons) seriesHtml += '<span class="cv-series-badge">📅 ' + escHtml(m.seasons) + ' Season(s)</span>';
  }
  if (seriesHtml) {
    var badgesEl = document.getElementById('cv-modal-badges');
    if (badgesEl) badgesEl.innerHTML += '<div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap">' + seriesHtml + '</div>';
  }

  // Sirf fresh open pe analytics/comments/rating load karo — re-render pe skip
  var isRerender = (window._cvModalLiveKey === key);
  if (!isRerender) {
    trackView(key);
    loadRating(key);
    loadComments(key);
    loadRelatedMovies(key, m);
    try {
      var _slugPv = m.seoSlug || (typeof cvSlug === 'function' ? cvSlug(m.title) : '') || key;
      cvTrackEvent('movie_open', {
        movie_id: key,
        movie_title: (m.title || '').substring(0, 80),
        category: m.category || '',
        year: m.year || ''
      });
      cvTrackVirtualPage('/movie/' + _slugPv, (m.title || 'Movie') + ' | CineNova');
    } catch (eTrk) {}
  }

  document.getElementById('cv-modal').classList.add('open');
  try {
    var _mb = document.getElementById('cv-modal-box');
    if (_mb) {
      _mb.style.maxWidth = '100%';
      _mb.style.width = '100%';
      _mb.style.height = '100%';
      _mb.style.maxHeight = '100dvh';
      _mb.style.borderRadius = '0';
      _mb.style.margin = '0';
    }
  } catch (eF) {}

  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
  try { document.getElementById('cv-modal-box').scrollTop = 0; } catch (eScr) {}
  if (!isRerender) { var _mSlug = m.seoSlug || cvSlug(m.title) || encodeURIComponent(key); cvPushMovieState(_mSlug); cvUpdateSEO(m, _mSlug); }

  // ── REALTIME: Admin edit → auto update (sirf fresh open pe listener lagao) ──
  if (!isRerender) {
    window._cvModalLiveKey = key;
    if (window._cvModalLiveRef) { try { window._cvModalLiveRef.off(); } catch(e){} window._cvModalLiveRef = null; }

    // Delay se lagao — pehle modal smoothly khul jaye
    setTimeout(function() {
      if (window._cvModalLiveKey !== key) return; // modal band ho gaya
      var fbRef = db.ref('movies/' + key);
      window._cvModalLiveRef = fbRef;

      // Pehli value skip karo (initial fire) — sirf changes pe react karo
      var isFirst = true;
      fbRef.on('value', function(snap) {
        if (isFirst) { isFirst = false; return; } // initial event ignore
        if (!snap.exists()) { closeModal(); return; }
        var updated = snap.val();
        updated._key = key;
        var idx = allData.findIndex(function(m){ return m._key === key; });
        if (idx !== -1) allData[idx] = updated;
        if (window._cvModalLiveKey === key && document.getElementById('cv-modal').classList.contains('open')) {
          openModal(key); // re-render — isRerender=true hoga, analytics skip hongi
        }
      });
    }, 500);
  }
}

function closeModal() {
  window._cvModalOpenKey = null;
  // Restore list URL (home OR category) — never force blank home if user was in a category
  try {
    if (location.pathname.indexOf('/movie/') === 0 || /(^|[?&])m=/.test(location.search || '')) {
      var listUrl = (typeof cvGetListUrl === 'function') ? cvGetListUrl() : '/';
      history.replaceState({ cv: 'list' }, '', listUrl || '/');
    }
  } catch (e) {}
  cvResetSEO();
  // Smooth close animation before hiding
  var modal = document.getElementById('cv-modal');
  var box   = document.getElementById('cv-modal-box');
  if (modal && box) {
    modal.classList.add('closing');
    setTimeout(function() {
      modal.classList.remove('open');
      modal.classList.remove('closing');
      try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
    }, 210);
  } else {
    if (modal) modal.classList.remove('open');
    try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
  }
  // Reset lightbox screenshots ref so stale data doesn't persist
  window._cvCurrentSsUrls = [];
  // Stop modal live listener
  window._cvModalLiveKey = null;
  if (window._cvModalLiveRef) { try { window._cvModalLiveRef.off(); } catch(e){} window._cvModalLiveRef = null; }
}

// CRASH FIX: pehle yahan seedha document.getElementById(...).onclick = ...
// likha hua tha. Blogger ki static pages (About Us, Contact Us wagera) pe
// ye #cv-modal / #cv-modal-close elements exist hi nahi karte (wo pages
// SPA template use nahi karte) — is se yahan crash ho jata tha aur is
// se NEECHE ki SAARI JS (player, download popup, sab kuch) us page par
// kabhi chalti hi nahi thi. Ab null-check ke sath safe hai.
var _cvModalCloseEl = document.getElementById('cv-modal-close');
if (_cvModalCloseEl) _cvModalCloseEl.onclick = function() { cvGoBack(); };
var _cvModalEl = document.getElementById('cv-modal');
if (_cvModalEl) _cvModalEl.onclick = function(e) {
  if (e.target === this) cvGoBack();
};

// ── SWIPE DOWN TO CLOSE — Modal ──
// ⚡ FULL PAGE MODE: movie detail ab dedicated page jaisa hai, isliye
// swipe-se-band-karna disable — page ko sirf "← Back" se hi chhodna hai,
// scroll karte waqt galti se band na ho.
(function(){
  return;
  var box = document.getElementById('cv-modal-box');
  var modal = document.getElementById('cv-modal');
  if (!box) return;
  var startY = 0, startScroll = 0, dragging = false, curDrag = 0;

  box.addEventListener('touchstart', function(e) {
    startY = e.touches[0].clientY;
    startScroll = box.scrollTop;
    dragging = false;
    curDrag = 0;
    box.style.transition = 'none';
  }, {passive:true});

  box.addEventListener('touchmove', function(e) {
    var dy = e.touches[0].clientY - startY;
    // Only drag down when scrolled to top
    if (dy > 0 && startScroll <= 0) {
      dragging = true;
      curDrag = dy;
      box.style.transform = 'translateY(' + dy + 'px)';
      box.style.opacity = String(Math.max(0.4, 1 - dy / 400));
      e.preventDefault();
    }
  }, {passive:false});

  box.addEventListener('touchend', function() {
    box.style.transition = 'transform 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease';
    if (dragging && curDrag > 120) {
      // Close
      box.style.transform = 'translateY(100%)';
      box.style.opacity = '0';
      setTimeout(function() {
        cvGoBack();
        box.style.transform = '';
        box.style.opacity = '';
        box.style.transition = '';
      }, 280);
    } else {
      // Snap back
      box.style.transform = 'translateY(0)';
      box.style.opacity = '1';
      setTimeout(function() {
        box.style.transform = '';
        box.style.opacity = '';
        box.style.transition = '';
      }, 280);
    }
    dragging = false; curDrag = 0;
  }, {passive:true});
})();

// ── SWIPE DOWN TO CLOSE — Download Popup ──
(function(){
  var box = document.getElementById('cv-dl-popup-box');
  var popup = document.getElementById('cv-dl-popup');
  if (!box || !popup) return;
  var startY = 0, dragging = false, curDrag = 0;

  box.addEventListener('touchstart', function(e) {
    startY = e.touches[0].clientY;
    dragging = false; curDrag = 0;
    box.style.transition = 'none';
  }, {passive:true});

  box.addEventListener('touchmove', function(e) {
    var dy = e.touches[0].clientY - startY;
    if (dy > 0) {
      dragging = true; curDrag = dy;
      box.style.transform = 'translateY(' + dy + 'px)';
      box.style.opacity = String(Math.max(0.4, 1 - dy / 300));
      e.preventDefault();
    }
  }, {passive:false});

  box.addEventListener('touchend', function() {
    box.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
    if (dragging && curDrag > 100) {
      box.style.transform = 'translateY(100%)';
      box.style.opacity = '0';
      setTimeout(function() {
        popup.classList.remove('open');
        box.style.transform = '';
        box.style.opacity = '';
        box.style.transition = '';
      }, 250);
    } else {
      box.style.transform = 'translateY(0)';
      box.style.opacity = '1';
      setTimeout(function() {
        box.style.transform = '';
        box.style.opacity = '';
        box.style.transition = '';
      }, 250);
    }
    dragging = false; curDrag = 0;
  }, {passive:true});
})();

// ══════════════════════════════════
// PLAYER
// ══════════════════════════════════
// Legacy helper — VLC/intent removed. All devices → in-page player.
function openMxPlayer(url, desktopUrl) {
  var playUrl = desktopUrl || url;
  if (!playUrl) return;
  if (typeof playVideo === 'function') {
    playVideo(playUrl, '');
  }
}

function playVideo(url, title) {
  if (!url) return;
  var inner = document.getElementById('cv-player-inner');
  var loading = document.getElementById('cv-player-loading');
  var titleEl = document.getElementById('cv-player-title');

  // Set title
  if (titleEl) titleEl.textContent = title || 'Now Playing';

  // Destroy old Plyr instance
  if (window._cvPlyrInst) {
    try { window._cvPlyrInst.destroy(); } catch(e) {}
    window._cvPlyrInst = null;
  }

  // Show loading
  inner.innerHTML = '';
  if (loading) loading.classList.add('show');

  var isPlaymate = /playmate\.to/i.test(url);
  var isEmbed4me = /embed4me\.com/i.test(url);
  var isPixeldrain = /pixeldrain\.com\/(?:u|api\/file)\/([a-zA-Z0-9]+)/i.test(url);
  var isR2Cloud = /\.r2\.dev\//i.test(url);
  var isWorkerVideo = /download\.cinenova\.site\/video/i.test(url);
  var isDirectVideo = /\.(mp4|webm|m3u8)(\?|$)/i.test(url) || /googleusercontent\.com/i.test(url) || /googlevideo\.com/i.test(url) || /drive\.google\.com\/uc/i.test(url) || isR2Cloud || isWorkerVideo;

  // Content build turant shuru — koi artificial wait nahi. Spinner
  // sirf uss waqt tak dikhta hai jab tak asal video/iframe khud
  // load na ho jaye (real network/buffering signal par depend karta
  // hai, fixed timer par nahi — is se modal open feel bohot fast hota hai).
  requestAnimationFrame(function() {
    if (loading) loading.classList.remove('show');

    if (isPlaymate) {
      // ── Playmate.to embed iframe ──
      var pmSrc = url;
      var pmId = (url.match(/playmate\.to\/(?:embed|e|v|watch)\/([A-Za-z0-9_-]+)/i) || [])[1];
      if (pmId) pmSrc = 'https://playmate.to/embed/' + pmId;
      inner.innerHTML = '<iframe src="' + pmSrc + '" allowfullscreen frameborder="0" allow="autoplay;encrypted-media;fullscreen;picture-in-picture" style="width:100%;height:100%;display:block;border:none;"></iframe>';
    } else if (isEmbed4me) {
      // ── Player4Me (embed4me.com) — hotlink-friendly embed service,
      // Pixeldrain jaisa restriction nahi hai isliye iframe seedha
      // kaam karta hai. Sirf desktop path (openMxPlayer) se yahan
      // aata hai — mobile ka VLC/intent flow alag hi rehta hai. ──
      inner.innerHTML = '<iframe src="' + url + '" allowfullscreen frameborder="0" allow="autoplay;encrypted-media;fullscreen;picture-in-picture" style="width:100%;height:100%;display:block;border:none;"></iframe>';
    } else if (isPixeldrain) {
      // ── Pixeldrain browser mein KABHI play nahi hogi (confirmed):
      // raw link = hotlink_detected error, iframe embed = X-Frame-Options
      // se refused. Free account pe Pixeldrain ye dono hi block karta
      // hai — sirf standalone media player (VLC) hi kaam karta hai.
      // Isliye seedha copy-link + VLC instructions dikha dete hain,
      // koi fake "loading" wait nahi karwate.
      var pdMatch = url.match(/pixeldrain\.com\/(?:api\/file|u)\/([a-zA-Z0-9]+)/i);
      var pdId = pdMatch ? pdMatch[1] : '';
      var pdRawUrl = 'https://pixeldrain.com/api/file/' + pdId;
      inner.innerHTML =
        '<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px;background:#0d0d0d;color:#fff;">'
        + '<div style="font-size:2.2rem;margin-bottom:10px;">🎬</div>'
        + '<div style="font-size:1rem;font-weight:800;margin-bottom:8px;">Ye video browser mein direct play nahi hoti</div>'
        + '<div style="font-size:0.85rem;color:#aaa;max-width:380px;line-height:1.7;margin-bottom:20px;">Is source ko sirf VLC Media Player mein khola ja sakta hai. Neeche wala link copy karo, VLC kholo, <b>Ctrl+N</b> dabao (ya Media &rarr; Open Network Stream), link paste karo aur Play karo.</div>'
        + '<input id="cv-pd-link" readonly value="' + pdRawUrl + '" style="width:100%;max-width:420px;padding:10px 12px;border-radius:8px;border:1px solid #333;background:#1a1a1a;color:#ddd;font-size:0.78rem;margin-bottom:14px;text-align:center;" onclick="this.select()"/>'
        + '<button onclick="cvCopyVlcLink(\'' + pdRawUrl.replace(/'/g,"\\'") + '\',\'cv-pd-copybtn\')" id="cv-pd-copybtn" style="padding:12px 26px;background:#e50914;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.9rem;margin-bottom:10px;">📋 Copy VLC Link</button>'
        + '<a href="' + pdRawUrl + '" target="_blank" rel="noopener" style="color:#888;font-size:0.78rem;text-decoration:underline;">Ya seedha download/open karne ki koshish karo</a>'
        + '</div>';
    } else if (isDirectVideo) {
      // ── Direct MP4/WebM/MKV(r2.dev)/Worker-video — Plyr native video player ──
      // Safety-net: agar video 12 second mein play/stall na ho (jaisa
      // .mkv/HEVC kabhi kisi browser mein nahi chalta), "Direct Video
      // Kholen" fallback button dikha do — bina kisi manual kaam ke,
      // khud-ba-khud detect ho jata hai.
      var isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) && !window.MSStream;
      inner.style.position = 'relative';
      inner.innerHTML = '<video id="cv-plyr-vid" controls playsinline webkit-playsinline style="width:100%;height:100%;display:block;object-fit:contain;background:#000"><source src="' + url + '"></video>'
        + '<div id="cv-video-fallback" style="display:none;position:absolute;inset:0;background:rgba(0,0,0,0.92);color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;z-index:5;">'
        + '<div style="font-size:0.95rem;margin-bottom:14px;max-width:320px;">⚠️ This video can\'t load directly in this browser (format compatibility)</div>'
        + '<button onclick="window.open(\'' + url.replace(/'/g,"\\'") + '\',\'_blank\')" style="padding:12px 24px;background:#e50914;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:0.9rem;">▶ Direct Video Kholen</button>'
        + '</div>';
      if (window.Plyr) {
        window._cvPlyrInst = new Plyr('#cv-plyr-vid', {
          controls: ['play-large','play','rewind','fast-forward','progress','current-time','duration','mute','volume','settings','pip','fullscreen'],
          settings: ['quality','speed','loop'],
          speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 2] },
          ratio: '16:9',
          autoplay: !isIOS,
          playsinline: true
        });
      }
      var vidEl = document.getElementById('cv-plyr-vid');
      var fbEl = document.getElementById('cv-video-fallback');
      var stallTimer = setTimeout(function(){ if (fbEl) fbEl.style.display = 'flex'; }, 12000);
      if (vidEl) {
        vidEl.addEventListener('playing', function(){ clearTimeout(stallTimer); if (fbEl) fbEl.style.display = 'none'; });
        vidEl.addEventListener('error', function(){ clearTimeout(stallTimer); if (fbEl) fbEl.style.display = 'flex'; });
      }
    } else if (url.indexOf('youtube.com/embed') > -1) {
      // ── YouTube — Plyr YouTube provider ──
      var ytId = (url.split('/embed/')[1] || '').split('?')[0];
      inner.innerHTML = '<div id="cv-plyr-yt" data-plyr-provider="youtube" data-plyr-embed-id="' + ytId + '" style="width:100%;height:100%;"></div>';
      if (window.Plyr) {
        window._cvPlyrInst = new Plyr('#cv-plyr-yt', {
          controls: ['play-large','play','progress','current-time','mute','volume','fullscreen'],
          ratio: '16:9',
          autoplay: true,
          youtube: { noCookie: true, rel: 0 }
        });
      }
    } else {
      // ── Other embeds: Abyss, Dailymotion, Streamtape, etc. — direct iframe ──
      inner.innerHTML = '<iframe src="' + url + '" allowfullscreen frameborder="0" allow="autoplay;encrypted-media;fullscreen;picture-in-picture" style="width:100%;height:100%;display:block;border:none;"></iframe>';
    }
  });

  document.getElementById('cv-modal').classList.remove('open');
  document.getElementById('cv-player').classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
  cvPushState('player');
}

function closePlayer() {
  // Destroy Plyr instance
  if (window._cvPlyrInst) {
    try { window._cvPlyrInst.destroy(); } catch(e) {}
    window._cvPlyrInst = null;
  }
  document.getElementById('cv-player-inner').innerHTML = '';
  var loading = document.getElementById('cv-player-loading');
  if (loading) loading.classList.remove('show');
  document.getElementById('cv-player').classList.remove('open');
  try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
}

// Player close button
var _cvPlayerCloseEl = document.getElementById('cv-player-close');
if (_cvPlayerCloseEl) _cvPlayerCloseEl.onclick = function() { cvGoBack(); };

// Click outside popup to close
var _cvPlayerEl = document.getElementById('cv-player');
if (_cvPlayerEl) _cvPlayerEl.onclick = function(e) {
  if (e.target === this) cvGoBack();
};

// Fullscreen button
var _cvPlayerFsBtn = document.getElementById('cv-player-fullscreen-btn');
if (_cvPlayerFsBtn) _cvPlayerFsBtn.onclick = function() {
  var wrap = document.getElementById('cv-player-video-wrap');
  if (!wrap) return;
  if (wrap.requestFullscreen) wrap.requestFullscreen();
  else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen();
  else if (wrap.mozRequestFullScreen) wrap.mozRequestFullScreen();
};

// ══════════════════════════════════
// BACK BUTTON — CUSTOM STACK
// ══════════════════════════════════
var cvStack = [];

function cvPushState(name, urlParam) {
  cvStack.push(name);
  var newUrl = location.pathname + (urlParam ? '?' + urlParam : '');
  history.pushState({cv: name, urlParam: urlParam || ''}, '', newUrl);
}

// ✅ Pretty URL push for movie pages: /movie/slug-name
function cvPushMovieState(slug) {
  // Always keep a list entry under the modal so Back stays on-site
  try {
    cvCaptureListUrl();
    if (!cvHistoryCushionDone) {
      var listUrl = cvGetListUrl();
      if (location.pathname.indexOf('/movie/') === 0) {
        history.replaceState({ cv: 'list' }, '', listUrl);
      } else {
        history.replaceState({ cv: 'list' }, '', location.pathname + (location.search || '') || '/');
        cvCaptureListUrl();
      }
      cvHistoryCushionDone = true;
    } else if (location.pathname.indexOf('/movie/') !== 0) {
      // Update list URL while still on grid
      cvCaptureListUrl();
      history.replaceState({ cv: 'list', cat: true }, '', location.pathname + (location.search || '') || '/');
    }
  } catch (e) {}
  // Avoid stacking duplicate modal states for same URL
  try {
    if (location.pathname === '/movie/' + slug || location.pathname === '/movie/' + encodeURIComponent(slug)) {
      if (cvStack[cvStack.length - 1] !== 'modal') cvStack.push('modal');
      return;
    }
  } catch (e2) {}
  cvStack.push('modal');
  var newUrl = '/movie/' + slug;
  history.pushState({ cv: 'modal', urlParam: 'm=' + slug }, '', newUrl);
}

function cvGoBack() {
  // Prefer history.back() so browser URL + popstate stay in sync.
  // popstate handler closes modal/player UI. Avoid replaceState+back (double step → exit).
  if (cvStack.length > 0) {
    var closing = cvStack[cvStack.length - 1];
    if (closing === 'player' || closing === 'modal') {
      try { history.back(); } catch (e) {
        if (closing === 'player') closePlayer();
        else closeModal();
        cvStack.pop();
      }
      return;
    }
  }
  // No stack entry — close UI only, never history.back() (would exit site)
  var player = document.getElementById('cv-player');
  var modal = document.getElementById('cv-modal');
  if (player && player.classList.contains('open')) closePlayer();
  else if (modal && modal.classList.contains('open')) closeModal();
}

function cvSendContact() {
  var n = document.getElementById('sp-name').value.trim();
  var e = document.getElementById('sp-email').value.trim();
  var s = document.getElementById('sp-subject').value;
  var m = document.getElementById('sp-message').value.trim();
  var d = document.getElementById('sp-msg');
  if (!n || !e || !s || !m) {
    d.style.color = '#e50914';
    d.textContent = '⚠️ Please fill in all fields.';
    return;
  }
  d.style.color = '#aaa';
  d.textContent = '⏳ Sending...';
  var msgData = { name: n, email: e, subject: s, message: m, timestamp: Date.now(), status: 'unread' };
  firebase.database().ref('contacts').push(msgData).then(function() {
    d.style.color = '#22c55e';
    d.textContent = '✅ Message sent! We\'ll reply within 24–48 hours.';
    document.getElementById('sp-name').value = '';
    document.getElementById('sp-email').value = '';
    document.getElementById('sp-subject').value = '';
    document.getElementById('sp-message').value = '';
  }).catch(function(err) {
    d.style.color = '#e50914';
    d.textContent = '❌ Error: ' + err.message;
  });
}

window.addEventListener('popstate', function(e) {
  var player = document.getElementById('cv-player');
  var modal = document.getElementById('cv-modal');
  if (player && player.classList.contains('open')) {
    closePlayer();
    if (cvStack.length) cvStack.pop();
    return;
  }
  if (modal && modal.classList.contains('open')) {
    // URL already moved back by browser — only close UI, do not force '/'
    try {
      var modalEl = document.getElementById('cv-modal');
      if (modalEl) {
        modalEl.classList.remove('open');
        modalEl.classList.remove('cv-closing');
      }
      try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
      if (window._cvModalLiveRef && typeof window._cvModalLiveRef.off === 'function') {
        try { window._cvModalLiveRef.off(); } catch (e0) {}
        window._cvModalLiveRef = null;
      }
      window._cvModalLiveKey = null;
      if (typeof cvResetSEO === 'function') cvResetSEO();
    } catch (e1) {}
    if (cvStack.length) cvStack.pop();
    // Restore category/home from current URL (after back)
    try { if (typeof cvRestoreFromUrl === 'function') cvRestoreFromUrl(); } catch (e2) {}
    return;
  }
  // Back/forward on list — restore filter from URL
  try { cvRestoreFromUrl(); } catch (e3) {}
});


// ══════════════════════════════════
// 💎 SUBSCRIPTION GATE
// settings/subscription + users/{uid}/subscription
// ══════════════════════════════════
var _cvSubSettings = null;
var _cvSubCache = null; // { uid, sub, checkedAt }
var _cvSubSettingsAt = 0;



function cvLoadSubSettings(cb) {
  if (_cvSubSettings && (Date.now() - _cvSubSettingsAt) < 60000) {
    if (cb) cb(_cvSubSettings);
    return;
  }
  if (typeof db === 'undefined' || !db) {
    _cvSubSettings = { enabled: false };
    if (cb) cb(_cvSubSettings);
    return;
  }
  db.ref('settings/subscription').once('value').then(function(snap) {
    _cvSubSettings = snap.val() || { enabled: false };
    _cvSubSettingsAt = Date.now();
    if (cb) cb(_cvSubSettings);
  }).catch(function() {
    _cvSubSettings = { enabled: false };
    if (cb) cb(_cvSubSettings);
  });
}


function cvIncUserStat(kind) {
  try {
    if (typeof firebase === 'undefined' || !firebase.auth) return;
    var u = firebase.auth().currentUser;
    if (!u || !db) return;
    var path = 'users/' + u.uid + '/stats/' + kind;
    db.ref(path).transaction(function(c) { return (typeof c === 'number' ? c : 0) + 1; }).catch(function(){});
  } catch (e) {}
}

function cvIsSubActive(sub) {
  if (!sub || sub.status !== 'active') return false;
  var exp = Number(sub.expiresAt || 0);
  return exp > Date.now();
}

function cvGetCurrentUser(cb) {
  try {
    if (typeof firebase !== 'undefined' && firebase.auth) {
      var u = firebase.auth().currentUser;
      if (u) { cb(u); return; }
      // auth may not be loaded
      if (typeof cvEnsureFirebaseAuth === 'function') {
        cvEnsureFirebaseAuth(function() {
          cb(firebase.auth().currentUser || null);
        });
        return;
      }
    }
  } catch (e) {}
  cb(null);
}

function cvFetchUserSub(uid, cb) {
  if (!uid || typeof db === 'undefined' || !db) { cb(null); return; }
  if (_cvSubCache && _cvSubCache.uid === uid && (Date.now() - _cvSubCache.checkedAt) < 30000) {
    cb(_cvSubCache.sub);
    return;
  }
  db.ref('users/' + uid + '/subscription').once('value').then(function(snap) {
    var sub = snap.val() || null;
    _cvSubCache = { uid: uid, sub: sub, checkedAt: Date.now() };
    cb(sub);
  }).catch(function(){ cb(null); });
}

/** action: 'download' | 'watch' — if allowed runs onOk, else shows paywall */
function cnGatedPlayVideo(url, title) {
  cnRequireSub('watch', function() {
    try { cvIncUserStat('watches'); } catch (e) {}
    try { cvTrackWatch(window._cvCurrentKey); } catch (e) {}
    if (typeof playVideo === 'function') playVideo(url, title);
  });
}

function cnRequireSub(action, onOk) {
  cvLoadSubSettings(function(cfg) {
    if (!cfg || !cfg.enabled) {
      if (onOk) onOk();
      return;
    }
    var need = (action === 'watch') ? (cfg.requireForWatch !== false) : (cfg.requireForDownload !== false);
    if (!need) {
      if (onOk) onOk();
      return;
    }
    // Need auth SDK
    function afterAuthReady() {
      cvGetCurrentUser(function(user) {
        if (!user) {
          cvShowSubModal(cfg, null, 'login');
          return;
        }
        cvFetchUserSub(user.uid, function(sub) {
          if (cvIsSubActive(sub)) {
            if (onOk) onOk();
          } else {
            cvShowSubModal(cfg, user, 'subscribe');
          }
        });
      });
    }
    if (typeof cvEnsureFirebaseAuth === 'function') {
      cvEnsureFirebaseAuth(function(err) {
        afterAuthReady();
      });
    } else {
      afterAuthReady();
    }
  });
}

function cvEnsureFirebaseAuth(cb) {
  try {
    if (typeof firebase !== 'undefined' && firebase.auth) { cb(); return; }
  } catch (e) {}
  // reuse adult-gate loader if present
  if (typeof _cvFirebaseAuthLoaded !== 'undefined' && _cvFirebaseAuthLoaded) {
    try { cb(); } catch(e){}
    return;
  }
  var s = document.createElement('script');
  s.src = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js';
  s.onload = function() {
    try {
      if (!firebase.apps.length && typeof firebaseConfig !== 'undefined') firebase.initializeApp(firebaseConfig);
    } catch (e) {}
    if (cb) cb();
  };
  s.onerror = function() { if (cb) cb('load fail'); };
  document.head.appendChild(s);
}


/** EasyPaisa / JazzCash / Bank TID — strict format (not proof of payment) */
function cvValidateTxnId(tid, method) {
  var raw = String(tid || '').trim();
  if (!raw) return { ok: false, reason: 'Transaction ID is required' };
  var clean = raw.replace(/[\s\-]/g, '');
  if (clean.length < 10) return { ok: false, reason: 'TID too short (min 10 characters)' };
  if (clean.length > 24) return { ok: false, reason: 'TID too long' };
  if (!/^[A-Za-z0-9]+$/.test(clean)) return { ok: false, reason: 'Only letters and numbers allowed' };
  if (/^(.)\1{6,}$/.test(clean)) return { ok: false, reason: 'Invalid TID (repeated digits)' };
  if (/^(0123456789|1234567890|9876543210|0000000000|1111111111)/.test(clean)) {
    return { ok: false, reason: 'Invalid or fake-looking TID' };
  }
  // sequential run check
  var dig = clean.replace(/\D/g, '');
  if (dig.length >= 8) {
    var seq = 0;
    for (var i = 1; i < dig.length; i++) {
      if (parseInt(dig[i],10) === (parseInt(dig[i-1],10) + 1) % 10) seq++;
      else seq = 0;
      if (seq >= 6) return { ok: false, reason: 'Invalid or fake-looking TID' };
    }
  }
  var m = (method || '').toLowerCase();
  if (m === 'jazzcash') {
    if (dig.length >= 11 && dig.length <= 14 && dig.length === clean.length)
      return { ok: true, reason: 'Format OK — admin will verify payment' };
    if (/^JC/i.test(clean) && dig.length >= 10)
      return { ok: true, reason: 'Format OK — admin will verify payment' };
    return { ok: false, reason: 'JazzCash TID usually 11–14 digits' };
  }
  if (m === 'easypaisa') {
    if (dig.length >= 11 && dig.length <= 14)
      return { ok: true, reason: 'Format OK — admin will verify payment' };
    if (/^(EP|TID)/i.test(clean) && dig.length >= 10)
      return { ok: true, reason: 'Format OK — admin will verify payment' };
    return { ok: false, reason: 'EasyPaisa TID usually 11–14 digits' };
  }
  // bank
  if (dig.length >= 10 && dig.length <= 20)
    return { ok: true, reason: 'Format OK — admin will verify payment' };
  return { ok: false, reason: 'Enter full bank transaction / reference ID' };
}

function cvShowSubModal(cfg, user, mode) {
  var old = document.getElementById('cv-sub-modal');
  if (old) old.remove();
  var plans = (cfg && cfg.plans) || {};
  var planOrder = ['weekly', 'monthly', 'yearly'];
  var planHtml = '';
  planOrder.forEach(function(k, idx) {
    var p = plans[k];
    if (!p) return;
    var popular = (k === 'monthly');
    planHtml += '<button type="button" class="cv-nf-plan' + (popular ? ' popular' : '') + '" data-plan="' + k + '">'
      + (popular ? '<span class="cv-nf-badge">Most popular</span>' : '')
      + '<div class="cv-nf-plan-top"><span class="cv-nf-plan-name">' + (p.label || k) + '</span>'
      + '<span class="cv-nf-plan-price">Rs ' + (p.price || 0) + '</span></div>'
      + '<div class="cv-nf-plan-days">' + (p.days || 0) + ' days · Unlimited watch & download</div>'
      + '<div class="cv-nf-check">✓</div></button>';
  });
  var epName = (cfg && cfg.easypaisaName) ? cfg.easypaisaName : 'MUJAHID';
  var epNum = (cfg && cfg.easypaisaNumber) ? cfg.easypaisaNumber : '03353613905';
  var jcName = (cfg && cfg.jazzcashName) ? cfg.jazzcashName : 'MUJAHID';
  var jcNum = (cfg && cfg.jazzcashNumber) ? cfg.jazzcashNumber : '03353613905';
  var bankName = (cfg && cfg.bankName) ? cfg.bankName : 'Raqami Islamic Digital Bank';
  var bankTitle = (cfg && cfg.bankTitle) ? cfg.bankTitle : 'Mujahid';
  var bankAcc = (cfg && cfg.bankAccount) ? cfg.bankAccount : '020857992780';
  var bankIban = (cfg && cfg.bankIban) ? cfg.bankIban : 'PK36RQMI0000020857992780';
  var supportUrl = (cfg && cfg.supportLink) ? String(cfg.supportLink) : 'https://wa.me/923312101812';
  if (supportUrl.indexOf('http') !== 0 && supportUrl.indexOf('wa.me') >= 0) supportUrl = 'https://' + supportUrl.replace(/^.*wa\.me/, 'wa.me');
  if (supportUrl.indexOf('Message') === 0) supportUrl = 'https://wa.me/923312101812';

  var css = '<style id="cv-nf-sub-css">'
    + '#cv-sub-modal{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}'
    + '#cv-sub-modal .cv-nf-box{width:100%;max-width:440px;max-height:92vh;overflow:auto;background:#141414;border:1px solid #333;border-radius:16px;box-shadow:0 24px 80px rgba(0,0,0,.65);color:#fff;font-family:inherit;}'
    + '#cv-sub-modal .cv-nf-head{padding:20px 20px 12px;border-bottom:1px solid #222;position:sticky;top:0;background:#141414;z-index:2;}'
    + '#cv-sub-modal .cv-nf-head h2{margin:0;font-size:1.35rem;font-weight:800;letter-spacing:-0.02em;}'
    + '#cv-sub-modal .cv-nf-head p{margin:6px 0 0;font-size:0.82rem;color:#999;line-height:1.4;}'
    + '#cv-sub-modal .cv-nf-x{position:absolute;right:14px;top:14px;background:rgba(255,255,255,.08);border:0;color:#ccc;width:36px;height:36px;border-radius:50%;font-size:1.2rem;cursor:pointer;}'
    + '#cv-sub-modal .cv-nf-body{padding:16px 20px 22px;}'
    + '#cv-sub-modal .cv-nf-plan{position:relative;display:block;width:100%;text-align:left;padding:14px 16px;margin:0 0 10px;background:#1a1a1a;border:2px solid #333;border-radius:12px;color:#fff;cursor:pointer;transition:border-color .15s,background .15s;}'
    + '#cv-sub-modal .cv-nf-plan.selected{border-color:#e50914;background:rgba(229,9,20,.12);}'
    + '#cv-sub-modal .cv-nf-plan.popular{border-color:#444;}'
    + '#cv-sub-modal .cv-nf-badge{position:absolute;top:-9px;left:14px;background:#e50914;color:#fff;font-size:0.62rem;font-weight:800;padding:2px 8px;border-radius:999px;letter-spacing:.04em;text-transform:uppercase;}'
    + '#cv-sub-modal .cv-nf-plan-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;}'
    + '#cv-sub-modal .cv-nf-plan-name{font-size:1.05rem;font-weight:800;}'
    + '#cv-sub-modal .cv-nf-plan-price{font-size:1.1rem;font-weight:900;color:#fbbf24;}'
    + '#cv-sub-modal .cv-nf-plan-days{font-size:0.75rem;color:#888;margin-top:4px;}'
    + '#cv-sub-modal .cv-nf-check{display:none;position:absolute;right:12px;top:50%;transform:translateY(-50%);width:22px;height:22px;border-radius:50%;background:#e50914;color:#fff;font-size:0.75rem;align-items:center;justify-content:center;}'
    + '#cv-sub-modal .cv-nf-plan.selected .cv-nf-check{display:flex;}'
    + '#cv-sub-modal .cv-nf-sec{font-size:0.72rem;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:.06em;margin:18px 0 10px;}'
    + '#cv-sub-modal .cv-nf-pay{display:grid;gap:8px;}'
    + '#cv-sub-modal .cv-nf-tile{background:#1a1a1a;border:1px solid #2a2a2a;border-radius:12px;padding:12px 14px;}'
    + '#cv-sub-modal .cv-nf-tile .lbl{font-size:0.68rem;font-weight:800;letter-spacing:.05em;margin-bottom:4px;}'
    + '#cv-sub-modal .cv-nf-tile .num{font-size:1.05rem;font-weight:900;letter-spacing:.02em;}'
    + '#cv-sub-modal .cv-nf-copy{float:right;font-size:0.65rem;background:rgba(255,255,255,.08);border:1px solid #444;color:#ddd;padding:3px 10px;border-radius:6px;cursor:pointer;}'
    + '#cv-sub-modal label{display:block;font-size:0.75rem;color:#aaa;margin-bottom:4px;}'
    + '#cv-sub-modal select,#cv-sub-modal input{width:100%;box-sizing:border-box;background:#0f0f0f;border:1px solid #333;border-radius:10px;color:#eee;padding:12px;font-size:0.9rem;margin-bottom:12px;}'
    + '#cv-sub-modal #cv-sub-request{width:100%;padding:14px;background:#e50914;color:#fff;border:0;border-radius:10px;font-weight:800;font-size:0.95rem;cursor:pointer;}'
    + '#cv-sub-modal #cv-sub-request:disabled{opacity:.5;cursor:not-allowed;}'
    + '#cv-sub-modal #cv-sub-login{width:100%;padding:14px;background:#fff;color:#000;border:0;border-radius:10px;font-weight:800;cursor:pointer;}'
    + '@media(min-width:700px){#cv-sub-modal .cv-nf-box{max-width:520px;}}'
    + '</style>';

  var payHtml = ''
    + '<div class="cv-nf-tile"><span class="lbl" style="color:#4ade80;">EASYPAISA</span>'
    + '<button type="button" class="cv-nf-copy cv-sub-copy" data-copy="' + String(epNum).replace(/"/g,'') + '">Copy</button>'
    + '<div style="color:#aaa;font-size:0.8rem;">' + String(epName).replace(/</g,'') + '</div>'
    + '<div class="num">' + String(epNum).replace(/</g,'') + '</div></div>'
    + '<div class="cv-nf-tile"><span class="lbl" style="color:#f472b6;">JAZZCASH</span>'
    + '<button type="button" class="cv-nf-copy cv-sub-copy" data-copy="' + String(jcNum).replace(/"/g,'') + '">Copy</button>'
    + '<div style="color:#aaa;font-size:0.8rem;">' + String(jcName).replace(/</g,'') + '</div>'
    + '<div class="num">' + String(jcNum).replace(/</g,'') + '</div></div>'
    + '<div class="cv-nf-tile"><span class="lbl" style="color:#93c5fd;">BANK TRANSFER</span>'
    + '<button type="button" class="cv-nf-copy cv-sub-copy" data-copy="' + String(bankAcc).replace(/"/g,'') + '">Copy Acc</button>'
    + '<div style="color:#aaa;font-size:0.78rem;margin-top:4px;">' + String(bankName).replace(/</g,'') + '</div>'
    + '<div style="color:#ccc;font-size:0.8rem;">Title: ' + String(bankTitle).replace(/</g,'') + '</div>'
    + '<div class="num" style="font-size:0.95rem;">' + String(bankAcc).replace(/</g,'') + '</div>'
    + '<div style="font-size:0.72rem;color:#888;margin-top:4px;word-break:break-all;">IBAN: ' + String(bankIban).replace(/</g,'') + ' '
    + '<button type="button" class="cv-sub-copy" data-copy="' + String(bankIban).replace(/"/g,'') + '" style="font-size:0.65rem;background:rgba(255,255,255,.08);border:1px solid #444;color:#ddd;padding:2px 8px;border-radius:6px;cursor:pointer;">Copy</button></div></div>';

  var bodyForm = '';
  if (mode === 'login' || !user) {
    bodyForm = '<p style="color:#bbb;font-size:0.88rem;line-height:1.45;margin:0 0 14px;">Sign in to choose a plan and submit your payment for activation.</p>'
      + '<button type="button" id="cv-sub-login">Continue with Google</button>';
  } else {
    bodyForm = '<div class="cv-nf-sec">1 · Choose plan</div>' + planHtml
      + '<div class="cv-nf-sec">2 · Pay to</div><div class="cv-nf-pay">' + payHtml + '</div>'
      + '<div class="cv-nf-sec">3 · Submit request</div>'
      + '<label>Payment method</label>'
      + '<select id="cv-sub-method"><option value="easypaisa">EasyPaisa</option><option value="jazzcash">JazzCash</option><option value="bank">Bank Transfer</option></select>'
      + '<label>Transaction ID / TID</label>'
      + '<input id="cv-sub-txn" type="text" inputmode="numeric" autocomplete="off" placeholder="Exact TID from payment SMS / app"/>'
      + '<div id="cv-sub-txn-hint" style="font-size:0.75rem;color:#888;margin:-6px 0 10px;"></div>'
      + '<label>Note (optional)</label>'
      + '<input id="cv-sub-note" type="text" placeholder="Optional"/>'
      + '<button type="button" id="cv-sub-request">Submit for activation</button>'
      + '<div id="cv-sub-msg" style="font-size:0.78rem;color:#888;margin-top:10px;line-height:1.4;"></div>'
      + '<a href="' + supportUrl.replace(/"/g,'') + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:12px;color:#38bdf8;font-size:0.82rem;">WhatsApp support</a>';
  }

  var modal = document.createElement('div');
  modal.id = 'cv-sub-modal';
  modal.innerHTML = css
    + '<div class="cv-nf-box" role="dialog" aria-modal="true">'
    + '<div class="cv-nf-head"><button type="button" class="cv-nf-x" id="cv-sub-close" aria-label="Close">×</button>'
    + '<h2>Choose your plan</h2>'
    + '<p>Unlimited movies · Watch online & download · Cancel anytime after expiry</p></div>'
    + '<div class="cv-nf-body">' + bodyForm + '</div></div>';
  document.body.appendChild(modal);
  document.getElementById('cv-sub-close').onclick = function(){ modal.remove(); };
  modal.addEventListener('click', function(e){ if (e.target === modal) modal.remove(); });

  modal.querySelectorAll('.cv-sub-copy').forEach(function(btn){
    btn.onclick = function(){
      var t = btn.getAttribute('data-copy') || '';
      if (!t) return;
      var done = function(){ var o=btn.textContent; btn.textContent='Copied'; setTimeout(function(){ btn.textContent=o; }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(function(){});
      else { try { var ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); } catch(e){} }
    };
  });

  var selectedPlan = 'monthly';
  modal.querySelectorAll('.cv-nf-plan').forEach(function(btn) {
    btn.onclick = function() {
      selectedPlan = btn.getAttribute('data-plan') || 'monthly';
      modal.querySelectorAll('.cv-nf-plan').forEach(function(b){ b.classList.remove('selected'); });
      btn.classList.add('selected');
    };
  });
  var pref = modal.querySelector('.cv-nf-plan[data-plan="monthly"]') || modal.querySelector('.cv-nf-plan');
  if (pref) pref.click();

  var loginBtn = document.getElementById('cv-sub-login');
  if (loginBtn) {
    loginBtn.onclick = function() {
      cvEnsureFirebaseAuth(function() {
        try {
          var provider = new firebase.auth.GoogleAuthProvider();
          firebase.auth().signInWithPopup(provider).then(function(result) {
            var u = result.user;
            if (u && db) {
              db.ref('users/' + u.uid).update({
                email: u.email || '',
                name: u.displayName || '',
                photo: u.photoURL || '',
                lastLogin: Date.now()
              }).catch(function(){});
            }
            modal.remove();
            cvShowSubModal(cfg, u, 'subscribe');
          }).catch(function(err) {
            alert('Login fail: ' + (err.message || err));
          });
        } catch (e) { alert('Auth error'); }
      });
    };
  }

  var reqBtn = document.getElementById('cv-sub-request');
  var txnInput = document.getElementById('cv-sub-txn');
  var methodSel = document.getElementById('cv-sub-method');
  var hint = document.getElementById('cv-sub-txn-hint');
  function refreshTxnHint() {
    if (!txnInput || !hint) return;
    var method = methodSel ? methodSel.value : 'easypaisa';
    var check = cvValidateTxnId(txnInput.value, method);
    if (!String(txnInput.value || '').trim()) { hint.textContent = ''; return; }
    hint.style.color = check.ok ? '#fbbf24' : '#f87171';
    hint.textContent = check.ok ? ('⚠ ' + check.reason) : ('❌ ' + check.reason);
  }
  if (txnInput) txnInput.addEventListener('input', refreshTxnHint);
  if (methodSel) methodSel.addEventListener('change', refreshTxnHint);
  if (reqBtn && user) {
    reqBtn.onclick = function() {
      var msg = document.getElementById('cv-sub-msg');
      var noteEl = document.getElementById('cv-sub-note');
      var method = methodSel ? methodSel.value : 'easypaisa';
      var txnId = txnInput ? String(txnInput.value || '').trim() : '';
      var check = cvValidateTxnId(txnId, method);
      refreshTxnHint();
      if (!check.ok) {
        if (msg) { msg.style.color = '#f87171'; msg.textContent = '❌ ' + check.reason + ' — request not sent.'; }
        return;
      }
      if (!db) { if (msg) msg.textContent = 'Network error'; return; }
      reqBtn.disabled = true;
      var payload = {
        uid: user.uid,
        email: user.email || '',
        plan: selectedPlan,
        payMethod: method,
        txnId: txnId,
        txnValid: true,
        note: (noteEl && noteEl.value) ? noteEl.value.trim() : '',
        status: 'pending',
        createdAt: Date.now()
      };
      db.ref('subRequests').push(payload).then(function() {
        if (msg) { msg.style.color = '#4ade80'; msg.textContent = '✅ Request submitted. Plan activates after admin verifies payment.'; }
      }).catch(function(e) {
        reqBtn.disabled = false;
        if (msg) { msg.style.color = '#f87171'; msg.textContent = 'Error: ' + e.message; }
      });
    };
  }
}

// Download — ab Cloudflare Worker timer page pe navigate karta hai
function dlLink(url, quality) {
  if (!url) return;
  cnGoToDownloadWorker(window._cvCurrentKey, quality || '');
}

// ══════════════════════════════════
// CLOUDFLARE WORKER DOWNLOAD NAVIGATION
// ══════════════════════════════════
function cnBumpDownloadCount(movieKey) {
  if (!movieKey || typeof db === 'undefined' || !db) return;
  try {
    db.ref('movies/' + movieKey + '/downloadCount').transaction(function(cur) {
      return (typeof cur === 'number' ? cur : 0) + 1;
    }).catch(function(){});
    db.ref('downloadCounts/' + movieKey).transaction(function(cur) {
      return (typeof cur === 'number' ? cur : 0) + 1;
    }).catch(function(){});
    if (typeof cvTrackEvent === 'function') {
      cvTrackEvent('download_click', {
        movie_id: movieKey,
        movie_title: (window._cvCurrentTitle || '').substring(0, 80)
      });
    }
  } catch (e) {}
}

function cnGoToDownloadWorker(movieKey, quality, season, episode) {
  var WORKER_DL_BASE = 'https://www.cinenova.site/dl';
  if (!movieKey) return;
  cnRequireSub('download', function() {
    try { cvIncUserStat('downloads'); } catch (e) {}
    // Har download raaste ka analytics (dlLink / popup / episode) — popup pehle track kar chuka ho to dobara nahi
    try {
      var _t = window._cvDlTrack;
      if (!(_t && _t.k === movieKey && Date.now() - _t.t < 5000)) {
        cvTrackDownload(quality || 'auto', movieKey, (window._cvCurrentKey === movieKey ? window._cvCurrentTitle : '') || '');
      }
    } catch (eT) {}
    cnBumpDownloadCount(movieKey);
    var params = new URLSearchParams();
    params.set('id', movieKey);
    params.set('q', quality || '480p');
    if (season) params.set('s', String(season));
    if (episode) params.set('e', String(episode));
    window.location.href = WORKER_DL_BASE + '?' + params.toString();
  });
}

// Movie open / download popup se pehle worker warm — /get pe cache hit
function cnWarmDownloads(movieKey, dlData) {
  if (!movieKey) return;
  var qs = [];
  if (dlData && dlData.length) {
    dlData.forEach(function(d) { if (d && d.q) qs.push(String(d.q).toLowerCase().replace('4k', '4k')); });
  } else {
    qs = ['1080p', '720p', '480p'];
  }
  // Prefer highest first, max 3 parallel
  var order = ['1080p', '720p', '480p', '4k'];
  qs.sort(function(a, b) { return order.indexOf(a) - order.indexOf(b); });
  var seen = {};
  qs.slice(0, 3).forEach(function(q) {
    if (seen[q]) return;
    seen[q] = 1;
    var u = 'https://www.cinenova.site/warm?id=' + encodeURIComponent(movieKey) + '&q=' + encodeURIComponent(q);
    try {
      fetch(u, { mode: 'cors', credentials: 'omit' }).catch(function(){});
    } catch (e) {}
  });
}

// ══════════════════════════════════
// WATCH NOW → CineNova DL worker's /watch route (v4.9.52, Playmate-only)
// Yehi worker /dl (download) route bhi handle karta hai — same domain.
// /watch full HTML page deta hai (ad+timer+Playmate player), isliye
// yahan seedha page navigate karte hain, VLC intent nahi.
// Domain: https://www.cinenova.site (timer/ads same verified domain)
// ══════════════════════════════════
// ══════════════════════════════════
// 9xFlix posts → Watch Now / Play button NAHI dikhana (sirf Download)
// Panel se jo bhi field me 9xflix aaye (source/site/url) sab check hota hai.
// ══════════════════════════════════
// ══════════════════════════════════
// Mp4Moviez se import hui posts → Watch Now / Play NAHI (sirf Download).
// Sirf source / URL wali fields check hoti hain (seo, description, tags nahi).
// HDFun ka domain mp4moviezhd.click alag site hai — usay yahan nahi ginte.
// ══════════════════════════════════
function cvIsMp4moviezPost(m) {
  if (!m || typeof m !== 'object') return false;
  var re = /mp4\s*-?\s*moviez(?!\s*-?\s*hd)/i;
  var keyRe = /(source|site|origin|url|link|download|video|vlc|episodes)/i;
  var skipRe = /^(seo|description|title|comments|cast|castlist|thumbnail|poster|keywords|tags)/i;
  try {
    for (var k in m) {
      if (!Object.prototype.hasOwnProperty.call(m, k) || skipRe.test(k) || !keyRe.test(k)) continue;
      var v = m[k];
      if (typeof v === 'string') { if (re.test(v)) return true; }
      else if (v && typeof v === 'object') { if (re.test(JSON.stringify(v))) return true; }
    }
  } catch (e) {}
  return false;
}

function cvIsNoWatchSource(m) {
  if (!m || typeof m !== 'object') return false;
  if (cvIsMp4moviezPost(m)) return true;
  var skip = { description:1, title:1, comments:1, cast:1, castList:1, thumbnail:1 };
  var re = /9x\s*-?\s*flix/i;
  try {
    for (var k in m) {
      if (!Object.prototype.hasOwnProperty.call(m, k) || skip[k]) continue;
      var v = m[k];
      if (typeof v === 'string') { if (re.test(v)) return true; }
      else if (v && typeof v === 'object') { if (re.test(JSON.stringify(v))) return true; }
    }
  } catch (e) {}
  return false;
}

var CN_PLAY_WORKER = 'https://www.cinenova.site';

function cnPlayGoUrl(movieKey, quality, season, episode) {
  var params = new URLSearchParams();
  params.set('id', movieKey);
  if (quality) params.set('q', quality);
  if (season) params.set('s', season);
  if (episode) params.set('e', episode);
  return CN_PLAY_WORKER + '/watch?' + params.toString();
}

function cnPlayJsonUrl(movieKey, quality, season, episode) {
  var params = new URLSearchParams();
  params.set('id', movieKey);
  if (quality) params.set('q', quality);
  if (season) params.set('s', season);
  if (episode) params.set('e', episode);
  return CN_PLAY_WORKER + '/watch?' + params.toString();
}

// Pixeldrain local fallback (worker down ho to theme khud try kare)
function cnPixeldrainApiUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  var s = raw.trim();
  if (/^[a-zA-Z0-9]{8,20}$/.test(s) && s.indexOf('http') !== 0 && s.indexOf('/') === -1) {
    return 'https://pixeldrain.com/api/file/' + s;
  }
  var m = s.match(/pixeldrain\.com\/(?:api\/file|u|l)\/([a-zA-Z0-9]+)/i);
  if (m) return 'https://pixeldrain.com/api/file/' + m[1];
  return null;
}

function cnResolveWatchTarget(m, movieKey) {
  if (!m || !movieKey) return null;
  // Playmate embed first
  var pm = cnPlaymateEmbedUrl(m);
  if (pm) return { url: pm, type: 'playmate-embed' };
  // Local pixeldrain fast-path
  var fields = [
    m.vlcUrl, m.vlcUrl2, m.videoUrl, m.videoSourceUrl, m.dlSourceUrl,
    m.download1080p, m.download720p, m.download480p, m.download4k
  ];
  for (var i = 0; i < fields.length; i++) {
    var pd = cnPixeldrainApiUrl(fields[i]);
    if (pd) return { url: pd, type: 'pixeldrain' };
  }
  var hasAny = !!(m.videoSourceUrl || m.dlSourceUrl || m.videoUrl || m.vlcUrl || m.vlcUrl2 ||
    m.playmateId || m.playmateUrl ||
    m.download480p || m.download720p || m.download1080p || m.download4k);
  if (hasAny) return { url: cnPlayGoUrl(movieKey, '', '', ''), type: 'play-worker' };
  return null;
}


/** Playmate embed URL from movie fields */
function cnPlaymateEmbedUrl(m) {
  if (!m) return '';
  var raw = m.playmateUrl || m.playmateId || m.embedUrl || '';
  if (!raw && m.videoUrl && /playmate\.to/i.test(m.videoUrl)) raw = m.videoUrl;
  if (!raw && m.vlcUrl2 && /playmate\.to/i.test(m.vlcUrl2)) raw = m.vlcUrl2;
  if (!raw) return '';
  raw = String(raw).trim();
  var idM = raw.match(/playmate\.to\/(?:embed|e|v|watch)\/([A-Za-z0-9_-]{6,})/i);
  if (idM) return 'https://playmate.to/embed/' + idM[1];
  if (/^[A-Za-z0-9_-]{8,24}$/.test(raw) && !/^https?:/i.test(raw)) return 'https://playmate.to/embed/' + raw;
  if (/playmate\.to/i.test(raw)) return raw.split('?')[0];
  return '';
}

function cnOpenInVlc(httpsUrl, title) {
  if (!httpsUrl) return;
  var isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent) && !window.MSStream;
  var isAndroid = /Android/i.test(navigator.userAgent);
  var bare = httpsUrl.replace(/^https?:\/\//i, '');
  var t = (title || '').replace(/[^\w\s\-\.\u0600-\u06FF\u0900-\u097F]/g, ' ').trim().slice(0, 80);

  if (isAndroid) {
    // Final CDN URL + title extra (MX/VLC dikhate hain)
    var intent = 'intent://' + bare
      + '#Intent;action=android.intent.action.VIEW;scheme=https;type=video/*;';
    if (t) intent += 'S.title=' + encodeURIComponent(t) + ';';
    intent += 'S.browser_fallback_url=' + encodeURIComponent(httpsUrl) + ';end';
    window.location.href = intent;
    return;
  }
  if (isIOS) {
    var cb = 'vlc-x-callback://x-callback-url/stream?url=' + encodeURIComponent(httpsUrl);
    if (t) cb += '&filename=' + encodeURIComponent(t);
    window.location.href = cb;
    setTimeout(function() { window.location.href = 'vlc://' + bare; }, 500);
    return;
  }
  // Desktop: seedha final file URL VLC protocol pe (worker proxy nahi)
  window.location.href = 'vlc://' + bare;
}

// Watch Now → agar movie ka apna Playmate ya pixeldrain link pehle se hai
// to wahi local shortcut use hota hai (fast, worker call nahi), warna
// seedha worker ke /watch page pe navigate karte hain jo khud ad/timer/
// player bana ke deta hai.
function cnGoToWatchWorker(movieKey, quality) {
  if (!movieKey) return;
  cnRequireSub('watch', function() {
    try { cvIncUserStat('watches'); } catch (e) {}
    try { cvTrackWatch(movieKey); } catch (e) {}
    try {
      cvCaptureListUrl();
      sessionStorage.setItem('cv_return_from_player', '1');
      sessionStorage.setItem('cv_return_movie', movieKey);
      if (cvLastListUrl) sessionStorage.setItem('cv_list_url', cvLastListUrl);
    } catch (e2) {}
    // 200ms: tracking write page change se pehle nikal jaye
    setTimeout(function() { window.location.href = cnPlayGoUrl(movieKey, quality || '720p', '', ''); }, 200);
  });
}

function cnGoToWatchWorkerEp(movieKey, season, episode, quality) {
  if (!movieKey) return;
  cnRequireSub('watch', function() {
    try { cvIncUserStat('watches'); } catch (e) {}
    try { cvTrackWatch(movieKey); } catch (e) {}
    try {
      cvCaptureListUrl();
      sessionStorage.setItem('cv_return_from_player', '1');
      sessionStorage.setItem('cv_return_movie', movieKey);
      if (cvLastListUrl) sessionStorage.setItem('cv_list_url', cvLastListUrl);
    } catch (e2) {}
    setTimeout(function() { window.location.href = cnPlayGoUrl(movieKey, quality || '720p', season || '', episode || ''); }, 200);
  });
}





// ══════════════════════════════════
// DOWNLOAD QUALITY POPUP — sirf Download (Watch yahan nahi)
// ══════════════════════════════════
function openDlPopup() {
  cnRequireSub('download', function() {
  var items = window._cvDlData || [];
  if (!items.length) return;
  var html = '';
  items.forEach(function(item) {
    var q = item.q || '480p';
    html += '<div class="cv-dl-quality-btn" onclick="cvTrackDownload(\'' + escJs(q) + '\');cnGoToDownloadWorker(window._cvCurrentKey,\'' + escJs(q) + '\');closeDlPopup()">' +
      '<div class="cv-dl-quality-label">' +
        '<span class="cv-dl-quality-badge">' + escHtml(q) + '</span>' +
        '<span>Download ' + escHtml(q) + '</span>' +
      '</div>' +
      (item.size ? '<span class="cv-dl-quality-size">' + escHtml(item.size) + '</span>' : '') +
    '</div>';
  });
  document.getElementById('cv-dl-popup-options').innerHTML = html;
  document.getElementById('cv-dl-popup').classList.add('open');
  });
}


// ── Download tracking (analytics only) ──
function cvTrackDownload(quality, keyOv, titleOv) {
  try {
    var key   = keyOv   || window._cvCurrentKey   || null;
    var title = titleOv || window._cvCurrentTitle || '';
    window._cvDlTrack = { k: key, t: Date.now() };
    if (!key) return;
    // Normalize quality key: "480p" -> "480p", "4K" -> "4k"
    var qKey = quality.toLowerCase().replace(/\s/g,'');
    db.ref('analytics/downloads/' + key + '/' + qKey).transaction(function(c){ return (c||0)+1; });
    db.ref('analytics/downloads/' + key + '/title').once('value', function(s){
      if (!s.val()) db.ref('analytics/downloads/' + key + '/title').set(title);
    });
    // Admin Live Activity: aakhri download time + abhi kaun download kar raha hai
    db.ref('analytics/downloads/' + key + '/lastDl').set(Date.now());
    window._cvDlAt = Date.now();
    cvPresenceMerge({ dlAt: Date.now(), dlKey: key, dlTitle: title || null, dlQ: qKey });
  } catch(e) {}
}

// ── Presence record update (analytics/online/<session>) ──
function cvPresenceMerge(obj) {
  try {
    if (typeof db === 'undefined' || !db || typeof _cvSessionId === 'undefined') return;
    db.ref('analytics/online/' + _cvSessionId).update(obj);
  } catch (e) {}
}

// ── Online Watch tracking (Watch Now click) — admin Live Activity panel ──
function cvTrackWatch(key) {
  try {
    if (!key || typeof db === 'undefined' || !db) return;
    var title = (window._cvCurrentKey === key ? window._cvCurrentTitle : '') || '';
    var base = 'analytics/downloads/' + key;
    var SV = (window.firebase && firebase.database && firebase.database.ServerValue) || null;
    if (SV && typeof SV.increment === 'function') {
      db.ref(base + '/watch').set(SV.increment(1));   // single write — page change se pehle bhi pohanch jata hai
    } else {
      db.ref(base + '/watch').transaction(function(c){ return (c||0)+1; });
    }
    db.ref(base + '/lastWatch').set(Date.now());
    db.ref(base + '/title').once('value', function(s){
      if (!s.val() && title) db.ref(base + '/title').set(title);
    });
    window._cvWatchAt = Date.now();
    cvPresenceMerge({ watchAt: Date.now(), watchKey: key, watchTitle: title || null });
    if (typeof cvTrackEvent === 'function') cvTrackEvent('watch_click', { movie_id: key });
  } catch (e) {}
}

function closeDlPopup() {
  document.getElementById('cv-dl-popup').classList.remove('open');
}

// Episode play helper (uses stored url array — no inline string escaping)
function cvPlayEp(idx) {
  var url   = (window._cvEpUrls   || [])[idx] || '';
  var label = (window._cvEpLabels || [])[idx] || 'Now Playing';
  if (url) cnGatedPlayVideo(url, label);
}

// Episode download popup helper (uses stored dl registry — no inline JSON)
function cvEpDl(idx) {
  var reg = (window._cvEpDlRegistry || {})[idx];
  if (!reg) return;
  var items = Array.isArray(reg) ? reg : (reg.items || []);
  var season = Array.isArray(reg) ? '1' : (reg.season || '1');
  var episode = Array.isArray(reg) ? '' : (reg.episode || '');
  if (!items.length) return;
  var html = '';
  items.forEach(function(item) {
    var q = item.q || '480p';
    html += '<div class="cv-dl-quality-btn" onclick="cvTrackDownload(\'' + escJs(q) + '\');cnGoToDownloadWorker(window._cvCurrentKey,\'' + escJs(q) + '\',\'' + escJs(String(season)) + '\',\'' + escJs(String(episode)) + '\');closeDlPopup()">' +
      '<div class="cv-dl-quality-label">' +
        '<span class="cv-dl-quality-badge">' + escHtml(q) + '</span>' +
        '<span>Download ' + escHtml(q) + '</span>' +
      '</div>' +
      (item.size ? '<span class="cv-dl-quality-size">' + escHtml(item.size) + '</span>' : '') +
    '</div>';
  });
  document.getElementById('cv-dl-popup-options').innerHTML = html;
  document.getElementById('cv-dl-popup').classList.add('open');
}

var _cvDlPopupCancelEl = document.getElementById('cv-dl-popup-cancel');
if (_cvDlPopupCancelEl) _cvDlPopupCancelEl.onclick = closeDlPopup;
var _cvDlPopupEl = document.getElementById('cv-dl-popup');
if (_cvDlPopupEl) _cvDlPopupEl.onclick = function(e) {
  if (e.target === this) closeDlPopup();
};

// ══════════════════════════════════
// CATEGORIES
// ══════════════════════════════════
(function(){
  var countPill = document.getElementById('cv-pill-watchlist');
  if (countPill) {
    var n = Object.keys(cvGetWatchlist()).length;
    if (n) countPill.textContent = '🔖 My List (' + n + ')';
  }
  cvWatchlistTryAutoSync();
})();
// ── Category select hone par grid section tak smooth auto-scroll —
//    fixed nav + sticky category-pills bar ki height nikaal ke offset
//    lagate hain, taake section theek nav ke neeche se shuru dikhe.
//    Sabhi devices (mobile/tablet/desktop) par khud offsetHeight se
//    kaam karta hai, isliye har screen size par sahi rehta hai. ──
function cvScrollToCatSection() {
  var grid = document.getElementById('cv-grid');
  if (!grid) return;
  var nav = document.getElementById('cv-nav');
  var cats = document.getElementById('cv-cats');
  var offset = (nav ? nav.offsetHeight : 0) + (cats ? cats.offsetHeight : 0);
  var top = grid.getBoundingClientRect().top + window.pageYOffset - offset - 6;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
document.querySelectorAll('.cv-pill').forEach(function(pill) {
  pill.addEventListener('click', function() {
    cvApplyFilter(pill.dataset.cat, pill.dataset.type === 'genre', pill);
  });
});

// ✅ Reusable filter-apply function — pill click aur badge-grid click dono
// isi ko use karte hain (duplicate logic nahi, ek hi jagah se maintain hota hai).



// Category hierarchy (same as Admin Panel)
window.CV_CAT_GROUPS = {
  /* SYNC with Admin Panel CAT_GROUPS — v2026.09.14 */
  hollywood: ['english_movies','hindi_dubbed','dual_audio'],
  tollywood: ['south_hindi'],
  bollywood: ['bollywood_hindi'],
  animation: ['anime_hindi','animation_hindi_dubbed'],
  webseries: ['webseries_hindi'],
  kdrama: ['kdrama_hindi','kdrama'],
  adult: ['philippines','hot_short_hindi']
};
window.CV_CAT_SUBS = {
  hollywood: [
    {cat:'group:hollywood', label:'— All Hollywood'},
    {cat:'english_movies', label:'English-Movies'},
    {cat:'hindi_dubbed', label:'Hindi Dubbed'},
    {cat:'dual_audio', label:'Dual Audio'}
  ],
  tollywood: [
    {cat:'group:tollywood', label:'— All Tollywood'},
    {cat:'south_hindi', label:'South Hindi Dubbed'}
  ],
  bollywood: [
    {cat:'group:bollywood', label:'— All Bollywood'},
    {cat:'bollywood_hindi', label:'Bollywood Hindi'}
  ],
  animation: [
    {cat:'group:animation', label:'— All Animated'},
    {cat:'anime_hindi', label:'Anime series Hindi Dubbed'},
    {cat:'animation_hindi_dubbed', label:'Animation Hindi Dubbed'}
  ],
  webseries: [
    {cat:'group:webseries', label:'— All Web-Series'},
    {cat:'webseries_hindi', label:'Web-Series Hindi Dubbed'}
  ],
  kdrama: [
    {cat:'group:kdrama', label:'— All K-Drama'},
    {cat:'kdrama_hindi', label:'K-Drama Hindi Dubbed'}
  ],
  adult: [
    {cat:'group:adult', label:'— All Adult'},
    {cat:'philippines', label:'Philippines Movies'},
    {cat:'hot_short_hindi', label:'Hot Short Movies Hindi dubbed'}
  ]
};
window.cvCatInGroup = function(movieCat, selCat){
  if(!selCat) return true;
  if(selCat === 'all' || selCat === 'watchlist') return true;
  // Normalize so "Philippines Movies" === "philippines"
  movieCat = (typeof cvNormalizeCategory === 'function')
    ? cvNormalizeCategory(movieCat)
    : String(movieCat || '').toLowerCase();
  selCat = String(selCat).toLowerCase();
  if(selCat.indexOf('group:') === 0){
    var g = selCat.slice(6);
    var keys = (window.CV_CAT_GROUPS && window.CV_CAT_GROUPS[g]) || [];
    return keys.indexOf(movieCat) > -1;
  }
  if(selCat === 'adult'){
    var ak = (window.CV_CAT_GROUPS && window.CV_CAT_GROUPS.adult) || [];
    return ak.indexOf(movieCat) > -1;
  }
  // kdrama family
  if(selCat === 'kdrama_hindi' || selCat === 'kdrama'){
    return movieCat === 'kdrama_hindi' || movieCat === 'kdrama';
  }
  return movieCat === selCat;
};
window.cvCloseCatSubbar = function(){
  var bar = document.getElementById('cv-cat-subbar');
  if(bar){ bar.hidden = true; bar.innerHTML = ''; }
  document.querySelectorAll('.cv-cat-parent').forEach(function(b){ b.classList.remove('cv-open'); });
};
window.cvSyncCatDropdowns = function(selCat){
  document.querySelectorAll('.cv-cat-parent').forEach(function(b){ b.classList.remove('has-value'); });
  if(!selCat || selCat === 'all' || selCat === 'watchlist') return;
  var groups = window.CV_CAT_SUBS || {};
  Object.keys(groups).forEach(function(g){
    groups[g].forEach(function(item){
      if(item.cat === selCat){
        var btn = document.querySelector('.cv-cat-parent[data-group="'+g+'"]');
        if(btn) btn.classList.add('has-value');
      }
    });
  });
};
// Parent click → sub-bar category row ke NEECHE (no floating popup)
(function(){
  function bind(){
    document.querySelectorAll('.cv-cat-parent').forEach(function(btn){
      if(btn._cvBound) return;
      btn._cvBound = true;
      btn.addEventListener('click', function(e){
        e.preventDefault();
        e.stopPropagation();
        var g = btn.getAttribute('data-group');
        var bar = document.getElementById('cv-cat-subbar');
        if(!bar || !g) return;
        // toggle same group
        if(btn.classList.contains('cv-open') && !bar.hidden){
          window.cvCloseCatSubbar();
          return;
        }
        window.cvCloseCatSubbar();
        var subs = (window.CV_CAT_SUBS && window.CV_CAT_SUBS[g]) || [];
        var html = '';
        subs.forEach(function(s){
          html += '<button type="button" class="cv-cat-sub-item" data-cat="'+s.cat+'">'+s.label+'</button>';
        });
        bar.innerHTML = html;
        bar.hidden = false;
        btn.classList.add('cv-open');
        bar.querySelectorAll('.cv-cat-sub-item').forEach(function(item){
          item.addEventListener('click', function(ev){
            ev.preventDefault();
            ev.stopPropagation();
            var cat = item.getAttribute('data-cat');
            bar.querySelectorAll('.cv-cat-sub-item').forEach(function(x){ x.classList.remove('active'); });
            item.classList.add('active');
            document.querySelectorAll('#cv-cats .cv-pill').forEach(function(p){ p.classList.remove('active'); });
            document.querySelectorAll('.cv-cat-parent').forEach(function(b){ b.classList.remove('has-value'); });
            btn.classList.add('has-value');
            if(typeof cvApplyFilter === 'function') cvApplyFilter(cat, false, item);
          });
        });
      });
    });
    document.querySelectorAll('#cv-cats .cv-pill').forEach(function(pill){
      if(pill._cvBound) return;
      pill._cvBound = true;
      pill.addEventListener('click', function(){
        var cat = pill.getAttribute('data-cat') || 'all';
        window.cvCloseCatSubbar();
        document.querySelectorAll('.cv-cat-parent').forEach(function(b){ b.classList.remove('has-value'); });
        document.querySelectorAll('#cv-cats .cv-pill').forEach(function(p){ p.classList.remove('active'); });
        pill.classList.add('active');
        if(typeof cvApplyFilter === 'function') cvApplyFilter(cat, false, pill);
      });
    });
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();

function cvApplyFilter(cat, isGenre, pillEl) {
    // Adult category — verification ke bina aage mat badhne do
    if (!isGenre && (cat === 'adult' || cat === 'group:adult' || cat === 'short_films' || cat === 'philippines' || cat === 'hot_short_hindi' || cat === 'adult_hindi' || cat === 'adult_english' || cat === 'hot_series' || cat === 'vivamax') && (!(typeof cvIsAdultSectionEnabled === 'function' ? cvIsAdultSectionEnabled() : true) || !cvIsAdultVerified())) {
      showAdultGate();
      return;
    }

    document.querySelectorAll('.cv-pill').forEach(function(p) { p.classList.remove('active'); });
    if (pillEl) pillEl.classList.add('active');
    selLang = ''; // category change pe language reset
    if (typeof cvSyncLangBar === 'function') cvSyncLangBar();
    document.querySelectorAll('.cv-badge-tag').forEach(function(b) { b.classList.remove('cv-badge-active'); });

    if (isGenre) {
      selGenre = cat;
      selCat = 'all';
      if (typeof cvSyncCatDropdowns === 'function') cvSyncCatDropdowns('');
    } else {
      selGenre = '';
      selCat = cat;
      if (typeof cvSyncCatDropdowns === 'function') cvSyncCatDropdowns(cat);
    }

    renderGrid();
    cvUpdateCategorySEO(cat, isGenre);
    // Category/genre select hote hi poore grid section tak smooth scroll —
    // is se user ko turant pata chal jata hai ke filter apply ho gaya,
    // bina khud scroll kiye. Ek frame wait taake grid render ho chuka ho.
    requestAnimationFrame(cvScrollToCatSection);
    // Update URL for shareable category links — pushState taake back button
    // se pichli category/home pe wapis jaya ja sake (exit na ho).
    // Agar ye click cvRestoreFromUrl() (popstate) se aa raha hai to dobara
    // history push mat karo, warna back navigate karte hi ulti entry ban jayegi.
    if (!window._cvRestoringFromUrl) {
      try {
        cvPushHistoryCushionIfNeeded();
        var newUrl = (typeof cvBuildFilterUrl === 'function')
          ? cvBuildFilterUrl(cat, isGenre)
          : (cat === 'all' ? '/' : ((isGenre ? '/genre/' : '/category/') + encodeURIComponent(String(cat).replace(/_/g,'-'))));
        var curUrl = location.pathname + location.search;
        if (newUrl !== curUrl) {
          history.pushState({cv: 'filter', cat: cat, isGenre: isGenre}, '', newUrl);
          try { cvLastListUrl = newUrl; sessionStorage.setItem('cv_list_url', newUrl); } catch(_e){}
        }
      } catch(e) {}
    }
    // Slider and TMDB — show only on Home (all)
    updateSlidersVisibility(isGenre ? 'genre' : cat);

    // INSTANT: pehle allData se turant filter + render (delay zero)
    if (typeof renderGrid === 'function') renderGrid(true);

    // Background: indexed query se extra movies lao (agar cache incomplete ho)
    if (cat !== 'all') {
      cvLoadCategoryData(cat, isGenre);
    }
}

// ✅ "English Movies" / "Hindi Dubbed Movies" badge — Home (selCat='all') pe
// rehte hue sirf language se filter karta hai, poore site ka data dikhata hai.
// ✅ Language-filter badges (English/Hindi Dubbed, Adult English/Hot) URL
// mein reflect nahi hote the — is wajah se refresh ya shared link pe lang
// filter gayab ho jata tha (sirf cat/genre bachta tha). Ye helper current
// selCat/selGenre/selLang ko ek consistent URL mein sync karta hai.
function cvSyncFilterUrl() {
  if (window._cvRestoringFromUrl) return;
  try {
    cvPushHistoryCushionIfNeeded();
    var newUrl = '/';
    if (selGenre !== '') {
      newUrl = (typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl(selGenre, true) : ('/genre/' + encodeURIComponent(String(selGenre).replace(/_/g,'-')));
    } else if (selCat && selCat !== 'all') {
      newUrl = (typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl(selCat, false) : ('/category/' + encodeURIComponent(String(selCat).replace(/_/g,'-')));
    }
    if (selLang !== '') {
      newUrl += (newUrl.indexOf('?') >= 0 ? '&' : '?') + 'lang=' + encodeURIComponent(selLang);
    }
    var curUrl = location.pathname + location.search;
    if (newUrl !== curUrl) {
      history.pushState({cv: 'filter', cat: selCat, genre: selGenre, lang: selLang}, '', newUrl);
      try { cvLastListUrl = newUrl; sessionStorage.setItem('cv_list_url', newUrl); } catch(_e){}
    }
  } catch (e) {}
}


function cvQuickFilter(cat, lang, btnEl) {
  // Adult gate
  if (cat === 'adult' && typeof cvIsAdultVerified === 'function' && !cvIsAdultVerified()) {
    if (typeof showAdultGate === 'function') showAdultGate();
    return;
  }
  selCat = cat || 'all';
  selGenre = '';
  selLang = lang || '';
  // pills active
  document.querySelectorAll('.cv-pill').forEach(function(p) {
    p.classList.toggle('active', (p.getAttribute('data-cat') || '') === selCat);
  });
  // lang buttons active
  document.querySelectorAll('.cv-lang-btn').forEach(function(b) { b.classList.remove('active'); });
  if (btnEl) btnEl.classList.add('active');
  // load + render
  if (typeof cvLoadCategoryData === 'function') {
    cvLoadCategoryData(selCat, false);
  } else if (typeof renderGrid === 'function') {
    renderGrid();
  }
  if (typeof updateSlidersVisibility === 'function') updateSlidersVisibility(selCat);
  if (typeof cvSyncFilterUrl === 'function') cvSyncFilterUrl();
  try {
    var q = (typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl(selCat, false) : ('/category/' + encodeURIComponent(String(selCat).replace(/_/g,'-')));
    if (selLang) q += (q.indexOf('?') >= 0 ? '&' : '?') + 'lang=' + encodeURIComponent(selLang);
    history.replaceState(null, '', q);
  } catch(e) {}
  var grid = document.getElementById('cv-grid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function cvApplyLangFilter(lang, badgeEl) {
  // Category ke sath language combine: Tollywood+Hindi, Adult+English, etc.
  // Empty lang = All languages. Same button dobara = stay on that lang (or toggle off only if was set)
  if (lang === '' || lang === null) {
    selLang = '';
  } else {
    selLang = (selLang === lang) ? '' : lang;
  }
  // Sync lang bar buttons
  document.querySelectorAll('.cv-lang-btn').forEach(function(b) {
    var dl = b.getAttribute('data-lang') || '';
    b.classList.toggle('active', dl === (selLang || ''));
  });
  document.querySelectorAll('.cv-badge-tag').forEach(function(b) { b.classList.remove('cv-badge-active'); });
  if (selLang !== '' && badgeEl && badgeEl.classList && badgeEl.classList.contains('cv-badge-tag')) {
    badgeEl.classList.add('cv-badge-active');
  }
  renderGrid();
  requestAnimationFrame(cvScrollToCatSection);
  cvSyncFilterUrl();
}
function cvSyncLangBar() {
  document.querySelectorAll('.cv-lang-btn').forEach(function(b) {
    var dl = b.getAttribute('data-lang') || '';
    b.classList.toggle('active', dl === (selLang || ''));
  });
}

// ✅ "Adult English Movies" / "Adult Hot Hindi Movies" — direct dedicated badges,
// seedha Adult category + language dono ek sath apply karte hain. Verification
// gate normal Adult flow jaisa hi lagta hai.
function cvApplyAdultLangFilter(lang, badgeEl) {
  if (!cvIsAdultVerified()) {
    showAdultGate();
    return;
  }
  document.querySelectorAll('.cv-pill').forEach(function(p) { p.classList.remove('active'); });
  var adultPill = document.querySelector('.cv-pill[data-cat="adult"]');
  if (adultPill) adultPill.classList.add('active');
  document.querySelectorAll('.cv-badge-tag').forEach(function(b) { b.classList.remove('cv-badge-active'); });
  if (badgeEl) badgeEl.classList.add('cv-badge-active');

  selCat = 'adult';
  selGenre = '';
  selLang = lang;
  renderGrid();
  cvUpdateCategorySEO('adult', false);
  requestAnimationFrame(cvScrollToCatSection);
  updateSlidersVisibility('adult');
  cvLoadCategoryData('adult', false);
  cvSyncFilterUrl();
}

// Load remaining Firebase pages in background when a category is selected
var _cvCatLoadInterval = null; // ek waqt mein sirf 1 category-load-loop chale
function _cvLoadAllForCategory() {
  if (allLoaded) return;
  if (_cvCatLoadInterval) return; // pehle se hi ek loop chal raha hai, dobara mat lagao
  showLoadingMore(true);
  if (!isLoadingMore) fetchFirebasePage(false);
  // After each page, check if more needed — isLoadingMore true ho tab bhi
  // wait karo aur jese hi free ho, agla page khud fetch karo (koi silent
  // return nahi — pehle yahi bug tha jiski wajah se dobara category click
  // karne par hi pagination show hoti thi)
  _cvCatLoadInterval = setInterval(function() {
    if (allLoaded) {
      clearInterval(_cvCatLoadInterval);
      _cvCatLoadInterval = null;
      showLoadingMore(false);
      if (typeof cvScheduleRender === 'function') cvScheduleRender(false, true);
      else renderGrid(false, true);
    } else if (!isLoadingMore) {
      showLoadingMore(true);
      fetchFirebasePage(false);
    }
  }, 1200);
}

// Search ke liye saara data load karo background mein — phir suggestions rebuild karo
var _cvSearchLoadInterval = null; // ek waqt mein sirf 1 search-load-loop chale
function cvRefreshSearchUI() {
  var q = (typeof searchQ === 'string' ? searchQ : '') ||
    (document.getElementById('cv-search') && document.getElementById('cv-search').value) ||
    (document.getElementById('cv-search-mobile') && document.getElementById('cv-search-mobile').value) || '';
  q = String(q).trim();
  if (!q) return;
  searchQ = q;
  try { renderGrid(false); } catch (e) {}
  var dd = document.getElementById('cv-search-dropdown');
  var mdd = document.getElementById('cv-mobile-search-dropdown');
  if (dd) cvBuildSuggestions(q, dd);
  if (mdd) cvBuildSuggestions(q, mdd);
}

function _cvLoadAllForSearch(searchVal, dropdownEl) {
  window._cvSearchMode = true;
  window._cvSearchTarget = searchVal || '';
  if (allLoaded) {
    try { cvRefreshSearchUI(); } catch (e) {}
    return;
  }
  if (_cvSearchLoadInterval) {
    try { cvRefreshSearchUI(); } catch (e) {}
    return;
  }
  // Pehli baar: progress dikhao
  if (dropdownEl) {
    dropdownEl.innerHTML = '<div class="cv-sug-empty">🔍 Searching library… <span style="color:#888">(' + (allData.length||0) + ' loaded)</span></div>';
    dropdownEl.classList.add('open');
  }
  if (!isLoadingMore) fetchFirebasePage(false);
  _cvSearchLoadInterval = setInterval(function() {
    var cur = (document.getElementById('cv-search') && document.getElementById('cv-search').value) ||
      (document.getElementById('cv-search-mobile') && document.getElementById('cv-search-mobile').value) || '';
    if (!String(cur).trim()) {
      // User ne search clear kar di — load boost band
      clearInterval(_cvSearchLoadInterval);
      _cvSearchLoadInterval = null;
      window._cvSearchMode = false;
      return;
    }
    if (allLoaded) {
      clearInterval(_cvSearchLoadInterval);
      _cvSearchLoadInterval = null;
      window._cvSearchMode = false;
      try { cvRefreshSearchUI(); } catch (e) {}
      return;
    }
    // Progress text
    var dd = document.getElementById('cv-search-dropdown');
    var mdd = document.getElementById('cv-mobile-search-dropdown');
    var prog = '🔍 Scanning… ' + (allData.length||0) + ' movies';
    if (!allLoaded) prog += ' (loading more)';
    if (dd && dd.classList.contains('open') && dd.querySelector('.cv-sug-empty')) {
      dd.innerHTML = '<div class="cv-sug-empty">' + prog + '</div>';
    }
    if (mdd && mdd.classList.contains('open') && mdd.querySelector('.cv-sug-empty')) {
      mdd.innerHTML = '<div class="cv-sug-empty">' + prog + '</div>';
    }
    if (!isLoadingMore) fetchFirebasePage(false);
  }, 280);
}

// ══════════════════════════════════
// LIVE SEARCH DROPDOWN SYSTEM
// ══════════════════════════════════
var searchTimer;
var cvSugFocusIdx = -1;

function cvHighlightMatch(text, q) {
  if (!q) return escHtml(text);
  var idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return escHtml(text);
  return escHtml(text.substring(0, idx))
    + '<em>' + escHtml(text.substring(idx, idx + q.length)) + '</em>'
    + escHtml(text.substring(idx + q.length));
}

function cvBuildSuggestions(q, dropdownEl) {
  if (!q || q.length < 1) {
    dropdownEl.innerHTML = '';
    dropdownEl.classList.remove('open');
    return;
  }
  var ql = q.toLowerCase().trim();
  var scored = [];
  for (var si = 0; si < allData.length; si++) {
    var m = allData[si];
    if (cvIsAdultItem(m)) continue;
    var sc = cvSearchScore(m, ql);
    if (sc > 0) scored.push({ m: m, sc: sc });
  }
  scored.sort(function(a, b) { return b.sc - a.sc; });
  var results = scored.slice(0, 12).map(function(x){ return x.m; });

  cvSugFocusIdx = -1;

  if (!results.length) {
    var emptyMsg = (!allLoaded)
      ? ('🔍 Scanning library… (' + (allData.length||0) + ' checked)')
      : '🔍 No movies found';
    dropdownEl.innerHTML = '<div class="cv-sug-empty">' + emptyMsg + '</div>';
    dropdownEl.classList.add('open');
    return;
  }

  var totalMatch = scored.length;
  var html = '<div class="cv-sug-header">Results (' + totalMatch + (totalMatch > 12 ? '+, showing top 12' : '') + (!allLoaded ? ' · scanning…' : '') + ')</div>';
  results.forEach(function(m, i) {
    var thumb = m.thumbnail || '';
    var cat = (m.category || '');
    var thumbHtml = thumb
      ? '<img alt="' + escHtml((m.title || 'Movie')) + ' Poster" class="cv-sug-thumb" src="' + escHtml(thumb) + '" loading="lazy" onerror="this.style.display=\'none\'">'
      : '<div class="cv-sug-thumb-placeholder">🎬</div>';
    html += '<div class="cv-sug-item" data-key="' + escHtml(m._key) + '">'
      + thumbHtml
      + '<div class="cv-sug-info">'
        + '<div class="cv-sug-title">' + cvHighlightMatch(m.title || 'Untitled', q) + '</div>'
        + '<div class="cv-sug-meta">'
          + (m.year ? '<span>' + escHtml(String(m.year)) + '</span>' : '')
          + (m.quality ? '<span class="cv-sug-qual">' + escHtml(m.quality) + '</span>' : '')
          + (cat ? '<span class="cv-sug-cat">' + escHtml(cat) + '</span>' : '')
        + '</div>'
      + '</div>'
    + '</div>';
  });
  dropdownEl.innerHTML = html;
  dropdownEl.classList.add('open');

  // Click handler
  dropdownEl.querySelectorAll('.cv-sug-item').forEach(function(el) {
    el.addEventListener('mousedown', function(e) {
      e.preventDefault();
      var key = el.getAttribute('data-key');
      cvCloseSugDropdowns();
      openModal(key);
    });
    // Mobile: sirf real "tap" pe select karo, scroll pe nahi.
    // Pehle touchend pe har baar select ho jata tha — chahe user scroll
    // hi kyun na kar raha ho aur finger kisi item ke upar se utha ho.
    // Ab touchstart/touchend ke beech finger ka movement measure karte
    // hain — thodi si bhi drag (scroll) ho to select cancel.
    var _sugTX = 0, _sugTY = 0;
    el.addEventListener('touchstart', function(e) {
      _sugTX = e.touches[0].clientX;
      _sugTY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', function(e) {
      var t = e.changedTouches[0];
      var dx = Math.abs(t.clientX - _sugTX);
      var dy = Math.abs(t.clientY - _sugTY);
      if (dx > 10 || dy > 10) return; // scroll thi, tap nahi — ignore
      e.preventDefault();
      var key = el.getAttribute('data-key');
      cvCloseSugDropdowns();
      openModal(key);
    });
  });
}

function cvCloseSugDropdowns() {
  var d1 = document.getElementById('cv-search-dropdown');
  var d2 = document.getElementById('cv-mobile-search-dropdown');
  if (d1) { d1.classList.remove('open'); d1.innerHTML = ''; }
  if (d2) { d2.classList.remove('open'); d2.innerHTML = ''; }
  cvSugFocusIdx = -1;
}

function cvMoveSugFocus(dropdownEl, dir) {
  var items = dropdownEl.querySelectorAll('.cv-sug-item');
  if (!items.length) return;
  items.forEach(function(el) { el.classList.remove('focused'); });
  cvSugFocusIdx += dir;
  if (cvSugFocusIdx < 0) cvSugFocusIdx = items.length - 1;
  if (cvSugFocusIdx >= items.length) cvSugFocusIdx = 0;
  items[cvSugFocusIdx].classList.add('focused');
  items[cvSugFocusIdx].scrollIntoView({ block: 'nearest' });
}

// Desktop search input — fast: instant suggestions + bulk library load
document.getElementById('cv-search').addEventListener('input', function() {
  clearTimeout(searchTimer);
  var val = this.value;
  var clr = document.getElementById('cv-search-clear');
  if (clr) clr.style.display = val ? 'flex' : 'none';
  var dd = document.getElementById('cv-search-dropdown');
  // Poori library ek bulk request se (purani movies bhi search mein aayein)
  if (val && !allLoaded) {
    window._cvSearchMode = true;
    try { if (typeof cvBulkLoadAllMovies === 'function') cvBulkLoadAllMovies(); } catch (eB) {}
    _cvLoadAllForSearch(val, dd);
  }
  // Turant jo data already loaded hai us se suggestions
  searchQ = val;
  if (val && allData.length) {
    if (dd) cvBuildSuggestions(val, dd);
  }
  searchTimer = setTimeout(function() {
    if (val && allData.length === 0) {
      if (dd) { dd.innerHTML = '<div class="cv-sug-empty">⏳ Loading library…</div>'; dd.classList.add('open'); }
      return;
    }
    searchQ = val;
    if (searchQ) {
      selCat = 'all';
      selGenre = '';
      document.querySelectorAll('.cv-pill').forEach(function(p) { p.classList.remove('active'); });
      var allPill = document.querySelector('.cv-pill[data-cat="all"]');
      if (allPill) allPill.classList.add('active');
    }
    renderGrid();
    if (dd) cvBuildSuggestions(val, dd);
  }, 80);
});

// Desktop keyboard nav
document.getElementById('cv-search').addEventListener('keydown', function(e) {
  var dd = document.getElementById('cv-search-dropdown');
  if (!dd || !dd.classList.contains('open')) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); cvMoveSugFocus(dd, 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); cvMoveSugFocus(dd, -1); }
  else if (e.key === 'Enter') {
    var focused = dd.querySelector('.cv-sug-item.focused');
    if (focused) { e.preventDefault(); openModal(focused.getAttribute('data-key')); cvCloseSugDropdowns(); }
    else cvCloseSugDropdowns();
  }
  else if (e.key === 'Escape') cvCloseSugDropdowns();
});

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('#cv-search-wrap') && !e.target.closest('#cv-search-overlay')) {
    cvCloseSugDropdowns();
  }
});

// ══════════════════════════════════
// KEYBOARD
// ══════════════════════════════════
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (document.getElementById('cv-player').classList.contains('open')) cvGoBack();
    else if (document.getElementById('cv-modal').classList.contains('open')) cvGoBack();
  }
});

// ══════════════════════════════════
// TMDB SLIDER
// ══════════════════════════════════
var TMDB_KEY = 'b28ca4fbe7f15cd17c1df4869ac2d236';
var TMDB_IMG = 'https://image.tmdb.org/t/p/w185';

// Auto slide intervals store
var tmdbIntervals = {};
var tmdbIndexes = {};

function tmdbSkels(trackId) {
  var el = document.getElementById(trackId);
  if (!el) return;
  var html = '';
  for (var i = 0; i < 8; i++) {
    html += '<div class="tmdb-skel"><div class="tmdb-skel-img"></div><div class="tmdb-skel-bar"></div></div>';
  }
  el.innerHTML = html;
}

function tmdbCardWidth() {
  return window.innerWidth >= 700 ? 130 : (window.innerWidth <= 500 ? 108 : 120);
}

function tmdbRender(trackId, movies) {
  var html = '';
  movies.forEach(function(m, idx) {
    var poster = m.poster_path ? TMDB_IMG + m.poster_path : '';
    var title = m.title || m.name || 'Untitled';
    var year = (m.release_date || m.first_air_date || '').substring(0, 4);
    var rating = m.vote_average ? m.vote_average.toFixed(1) : '';
    var tmdbId = m.id;
    var mediaType = m.media_type === 'tv' ? 'tv' : 'movie';
    html += '<div class="cv-slide-card" onclick="tmdbPlayTrailer(' + tmdbId + ',\'' + mediaType + '\',\'' + escJs(title) + '\')">'
      + (poster
          ? '<img class="cv-slide-img" src="' + poster + '" alt="' + escHtml(title) + ' Poster" loading="lazy" onerror="this.style.display=\'none\';this.nextSibling&&(this.nextSibling.style.display=\'flex\')">'
            + '<div class="cv-slide-no-img" style="display:none">🎬</div>'
          : '<div class="cv-slide-no-img">🎬</div>')
      + (rating ? '<div class="cv-slide-badge">⭐ ' + rating + '</div>' : '')
      + '<div class="cv-slide-info">'
        + '<div class="cv-slide-title">' + escHtml(title) + '</div>'
        + '<div class="cv-slide-meta">' + year + '</div>'
      + '</div>'
    + '</div>';
  });
  var track = document.getElementById(trackId);
  track.innerHTML = html || '<div style="color:#6b6b6b;padding:20px;">Failed to load</div>';

  // Auto slide setup
  tmdbIndexes[trackId] = 0;
  clearInterval(tmdbIntervals[trackId]);
  tmdbIntervals[trackId] = setInterval(function() {
    if (document.hidden) return; // tab background ho to CPU/battery bachao
    var total = movies.length;
    var visible = Math.floor((window.innerWidth - 16) / (tmdbCardWidth() + 10));
    var max = Math.max(0, total - visible);
    tmdbIndexes[trackId] = tmdbIndexes[trackId] >= max ? 0 : tmdbIndexes[trackId] + 1;
    track.style.transform = 'translateX(-' + (tmdbIndexes[trackId] * (tmdbCardWidth() + 10)) + 'px)';
  }, 3000);

  // Swipe / touch support
  tmdbSwipe(track, trackId, movies.length);
}

function tmdbSwipe(track, trackId, total) {
  // ✅ PERF FIX: guard against duplicate listener attachment if this ever
  // gets called more than once for the same track (defensive, same fix
  // pattern as the trending sliders above).
  track._cvTotal = total;
  if (track._cvDragBound) return;
  track._cvDragBound = true;
  var startX = 0;
  var isDragging = false;
  track.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    isDragging = true;
    clearInterval(tmdbIntervals[trackId]);
  }, {passive: true});
  track.addEventListener('touchend', function(e) {
    if (!isDragging) return;
    isDragging = false;
    var diff = startX - e.changedTouches[0].clientX;
    var visible = Math.floor((window.innerWidth - 16) / (tmdbCardWidth() + 10));
    var max = Math.max(0, track._cvTotal - visible);
    if (Math.abs(diff) > 40) {
      if (diff > 0) tmdbIndexes[trackId] = Math.min(tmdbIndexes[trackId] + 1, max);
      else tmdbIndexes[trackId] = Math.max(tmdbIndexes[trackId] - 1, 0);
    }
    track.style.transform = 'translateX(-' + (tmdbIndexes[trackId] * (tmdbCardWidth() + 10)) + 'px)';
    // Restart auto slide
    tmdbIntervals[trackId] = setInterval(function() {
      if (document.hidden) return; // tab background ho to CPU/battery bachao
      tmdbIndexes[trackId] = tmdbIndexes[trackId] >= max ? 0 : tmdbIndexes[trackId] + 1;
      track.style.transform = 'translateX(-' + (tmdbIndexes[trackId] * (tmdbCardWidth() + 10)) + 'px)';
    }, 3000);
  }, {passive: true});
  // Mouse drag for desktop
  track.addEventListener('mousedown', function(e) { startX = e.clientX; isDragging = true; clearInterval(tmdbIntervals[trackId]); });
  track.addEventListener('mouseup', function(e) {
    if (!isDragging) return; isDragging = false;
    var diff = startX - e.clientX;
    var visible = Math.floor((window.innerWidth - 16) / (tmdbCardWidth() + 10));
    var max = Math.max(0, track._cvTotal - visible);
    if (Math.abs(diff) > 40) {
      if (diff > 0) tmdbIndexes[trackId] = Math.min(tmdbIndexes[trackId] + 1, max);
      else tmdbIndexes[trackId] = Math.max(tmdbIndexes[trackId] - 1, 0);
    }
    track.style.transform = 'translateX(-' + (tmdbIndexes[trackId] * (tmdbCardWidth() + 10)) + 'px)';
    tmdbIntervals[trackId] = setInterval(function() {
      if (document.hidden) return; // tab background ho to CPU/battery bachao
      tmdbIndexes[trackId] = tmdbIndexes[trackId] >= max ? 0 : tmdbIndexes[trackId] + 1;
      track.style.transform = 'translateX(-' + (tmdbIndexes[trackId] * (tmdbCardWidth() + 10)) + 'px)';
    }, 3000);
  });
}

function tmdbFetch(url, trackId) {
  if (!document.getElementById(trackId)) return;
  tmdbSkels(trackId);
  fetch(url)
    .then(function(r) { return r.json(); })
    .then(function(data) { tmdbRender(trackId, (data.results || []).slice(0, 20)); })
    .catch(function() { var el = document.getElementById(trackId); if (el) el.innerHTML = '<div style="color:#6b6b6b;padding:20px;font-size:0.8rem;">Failed to load</div>'; });
}

// TMDB Trailer Player
function tmdbPlayTrailer(tmdbId, mediaType, title) {
  var inner = document.getElementById('cv-player-inner');
  var loading = document.getElementById('cv-player-loading');
  var titleEl = document.getElementById('cv-player-title');

  inner.innerHTML = '';
  if (titleEl) titleEl.textContent = 'Trailer: ' + (title || 'Loading...');
  if (loading) loading.classList.add('show');

  document.getElementById('cv-player').classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
  cvPushState('player');

  fetch('https://api.themoviedb.org/3/' + mediaType + '/' + tmdbId + '/videos?api_key=' + TMDB_KEY + '&language=en-US')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (loading) loading.classList.remove('show');
      var videos = data.results || [];
      var trailer = videos.find(function(v) { return v.type === 'Trailer' && v.site === 'YouTube'; })
        || videos.find(function(v) { return v.site === 'YouTube'; });
      if (trailer) {
        var embedUrl = 'https://www.youtube.com/embed/' + trailer.key + '?autoplay=1';
        inner.innerHTML = '<iframe src="' + embedUrl + '" allowfullscreen frameborder="0" allow="autoplay;encrypted-media;fullscreen" style="width:100%;height:100%;display:block"></iframe>';
      } else {
        inner.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#888;gap:16px;padding:20px;text-align:center;">'
          + '<div style="font-size:3rem;">🎬</div>'
          + '<div style="font-size:1rem;font-weight:700;color:#fff;">' + escHtml(title) + '</div>'
          + '<div style="font-size:0.85rem;">Trailer not available</div>'
          + '<button onclick="cvGoBack()" style="padding:10px 24px;background:#e50914;color:#fff;border:none;border-radius:8px;font-size:0.9rem;font-weight:700;cursor:pointer;margin-top:8px;">Back</button>'
          + '</div>';
      }
    })
    .catch(function() {
      if (loading) loading.classList.remove('show');
      inner.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#7d7d7d;">Error loading trailer</div>';
    });
}

// ══════════════════════════════════
// UPCOMING MOVIES HERO SLIDER
// ══════════════════════════════════
var cvUhMovies = [];
var cvUhIndex = 0;
var cvUhTimer = null;

function cvUhRender(movies) {
  cvUhMovies = movies;
  var track = document.getElementById('cv-upcoming-track');
  var dotsEl = document.getElementById('cv-upcoming-dots');
  if (!track) return;
  var html = '';
  movies.forEach(function(m, idx) {
    var bg = m.backdrop_path
      ? 'https://image.tmdb.org/t/p/w500' + m.backdrop_path
      : (m.poster_path ? 'https://image.tmdb.org/t/p/w500' + m.poster_path : '');
    var title = m.title || m.name || 'Untitled';
    var year = (m.release_date || m.first_air_date || '').substring(0, 4);
    var rating = m.vote_average ? '★ ' + m.vote_average.toFixed(1) : '';
    var lang = (m.original_language || '').toUpperCase();
    var langLabel = lang === 'HI' ? '🇮🇳 Hindi' : lang === 'EN' ? '🇺🇸 English' : lang;
    var mediaType = m.media_type === 'tv' ? 'tv' : 'movie';
    var tmdbId = m.id;
    // Pehli slide hi visible hoti hai load ke waqt (LCP candidate) — usko
    // turant/high-priority load karo. Baaki lazy rahengi (off-screen).
    var imgAttrs = idx === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    html += '<div class="cv-uh-slide" onclick="tmdbPlayTrailer(' + tmdbId + ',\'' + mediaType + '\',\'' + escJs(title) + '\')">'
      + (bg ? '<img class="cv-uh-bg" src="' + bg + '" alt="' + escHtml(title) + '" ' + imgAttrs + '>' : '<div class="cv-uh-bg" style="background:#111"></div>')
      + '<div class="cv-uh-overlay"></div>'
      + '<div class="cv-uh-info">'
        + '<div class="cv-uh-badge">Coming Soon</div>'
        + '<div class="cv-uh-title">' + escHtml(title) + '</div>'
        + '<div class="cv-uh-meta">'
          + (rating ? '<span class="cv-uh-rating">★ ' + m.vote_average.toFixed(1) + '</span><span class="cv-uh-meta-sep">●</span>' : '')
          + (year ? '<span>' + year + '</span><span class="cv-uh-meta-sep">●</span>' : '')
          + (langLabel ? '<span>' + langLabel + '</span>' : '')
        + '</div>'
        + '<div class="cv-uh-btns">'
          + '<button class="cv-uh-play"><svg viewBox="0 0 24 24"><polygon points="6,3 20,12 6,21"/></svg> Watch Trailer</button>'
        + '</div>'
      + '</div>'
    + '</div>';
  });
  track.innerHTML = html;

  // Dots
  if (dotsEl) {
    var dhtml = '';
    movies.forEach(function(_, i) {
      dhtml += '<button class="cv-uh-dot' + (i === 0 ? ' active' : '') + '" onclick="cvUhGoTo(' + i + ')"></button>';
    });
    dotsEl.innerHTML = dhtml;
  }

  cvUhIndex = 0;
  cvUhAutoPlay();
  // Set first slide active for Ken Burns
  setTimeout(function(){
    var slides = document.querySelectorAll('.cv-uh-slide');
    if (slides[0]) slides[0].classList.add('active');
  }, 50);
}

function cvUhGoTo(idx) {
  var movies = cvUhMovies;
  if (!movies.length) return;
  cvUhIndex = (idx + movies.length) % movies.length;
  var track = document.getElementById('cv-upcoming-track');
  if (track) track.style.transform = 'translateX(-' + (cvUhIndex * 100) + '%)';
  var dots = document.querySelectorAll('.cv-uh-dot');
  dots.forEach(function(d, i) { d.classList.toggle('active', i === cvUhIndex); });
  // Active class for Ken Burns zoom effect
  var slides = document.querySelectorAll('.cv-uh-slide');
  slides.forEach(function(s, i) { s.classList.toggle('active', i === cvUhIndex); });
}

function cvUhAutoPlay() {
  clearInterval(cvUhTimer);
  cvUhTimer = setInterval(function() {
    if (document.hidden) return; // tab background ho to CPU/battery bachao
    cvUhGoTo(cvUhIndex + 1);
  }, 5000);
}

function cvUhLoadData() {
  var wrap = document.getElementById('cv-upcoming-wrap');
  if (!wrap) return;
  var today = new Date().toISOString().slice(0, 10);
  var future = new Date(Date.now() + 120 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  var url1 = 'https://api.themoviedb.org/3/movie/upcoming?api_key=' + TMDB_KEY + '&language=en-US&region=US&page=1';
  var url2 = 'https://api.themoviedb.org/3/movie/upcoming?api_key=' + TMDB_KEY + '&language=en-US&region=IN&page=1';
  // Bollywood (Hindi) aur Tollywood (Telugu) upcoming — TMDB ka /movie/upcoming endpoint
  // region-based hai, isliye Hindi/Telugu movies usme reliably nahi aatin. Discover endpoint
  // ko original-language + future release date filter ke sath use karke unhe explicitly fetch karte hain.
  var url3 = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_original_language=hi&sort_by=primary_release_date.asc&primary_release_date.gte=' + today + '&primary_release_date.lte=' + future + '&page=1';
  var url4 = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_original_language=te&sort_by=primary_release_date.asc&primary_release_date.gte=' + today + '&primary_release_date.lte=' + future + '&page=1';
  var p1 = fetch(url1).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  var p2 = fetch(url2).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  var p3 = fetch(url3).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  var p4 = fetch(url4).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  Promise.all([p1, p2, p3, p4]).then(function(res) {
    var seen = {}, merged = [];
    [].concat(res[0].results || [], res[2].results || [], res[1].results || [], res[3].results || []).forEach(function(m) {
      if (!seen[m.id] && m.backdrop_path) { seen[m.id] = true; merged.push(m); }
    });
    if (merged.length) cvUhRender(merged.slice(0, 12));
    else wrap.style.display = 'none';
  });
}

// Arrow buttons
(function() {
  var prev = document.getElementById('cv-uh-prev');
  var next = document.getElementById('cv-uh-next');
  if (prev) prev.addEventListener('click', function(e) { e.stopPropagation(); clearInterval(cvUhTimer); cvUhGoTo(cvUhIndex - 1); cvUhAutoPlay(); });
  if (next) next.addEventListener('click', function(e) { e.stopPropagation(); clearInterval(cvUhTimer); cvUhGoTo(cvUhIndex + 1); cvUhAutoPlay(); });
  // Touch swipe
  var hero = document.getElementById('cv-upcoming-hero');
  if (hero) {
    var _sx = 0;
    hero.addEventListener('touchstart', function(e) { _sx = e.touches[0].clientX; clearInterval(cvUhTimer); }, {passive:true});
    hero.addEventListener('touchend', function(e) {
      var diff = _sx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) cvUhGoTo(diff > 0 ? cvUhIndex + 1 : cvUhIndex - 1);
      cvUhAutoPlay();
    }, {passive:true});
  }
})();

// TMDB — pehle sirf Coming Soon hero turant load karo (intro overlay ke
// peeche parallel), baaki secondary sections (Now Playing rows waghera)
// thodi der baad taake Firebase/main content pehle priority pae
cvUhLoadData();
setTimeout(function() {
  // Hollywood — Now Playing (English)
  tmdbFetch(
    'https://api.themoviedb.org/3/movie/now_playing?api_key=' + TMDB_KEY + '&language=en-US&region=US&page=1',
    'tmdb-hollywood'
  );
  // Bollywood — Now Playing (Hindi)
  tmdbFetch(
    'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_original_language=hi&sort_by=popularity.desc&page=1',
    'tmdb-bollywood'
  );
  // Animation — Trending
  tmdbFetch(
    'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_genres=16&sort_by=popularity.desc&page=1',
    'tmdb-animation'
  );
  // Trailers Section
  loadTrailers();
}, 4000);


// ══════════════════════════════════
// TRAILERS SECTION
// ══════════════════════════════════
var trailersIndex = 0;
var trailersInterval = null;
var trailersMovies = [];

function trailersSkels() {
  var track = document.getElementById('cv-trailers-track');
  var dots = document.getElementById('cv-tr-dots');
  if (!track) return;
  var html = '';
  for (var i = 0; i < 6; i++) {
    html += '<div class="cv-tr-skel"><div class="cv-tr-skel-img"></div><div class="cv-tr-skel-bar"></div><div class="cv-tr-skel-bar short"></div></div>';
  }
  track.innerHTML = html;
  if (dots) dots.innerHTML = '';
}

function trailersCardWidth() {
  return window.innerWidth >= 700 ? 140 : (window.innerWidth <= 500 ? 105 : 120);
}

function trailersUpdateDots(movies) {
  var dotsEl = document.getElementById('cv-tr-dots');
  if (!dotsEl) return;
  var visible = Math.floor((window.innerWidth - 16) / (trailersCardWidth() + 12));
  var total = Math.ceil(movies.length / visible);
  var html = '';
  for (var i = 0; i < Math.min(total, 8); i++) {
    html += '<div class="cv-tr-dot-el' + (i === 0 ? ' active' : '') + '" onclick="trailersGoTo(' + i + ',' + visible + ')"></div>';
  }
  dotsEl.innerHTML = html;
}

function trailersGoTo(page, visible) {
  trailersIndex = page * visible;
  var track = document.getElementById('cv-trailers-track');
  if (track) track.style.transform = 'translateX(-' + (trailersIndex * (trailersCardWidth() + 12)) + 'px)';
  clearInterval(trailersInterval);
  var dotsEl = document.getElementById('cv-tr-dots');
  if (dotsEl) {
    var dots = dotsEl.querySelectorAll('.cv-tr-dot-el');
    dots.forEach(function(d, i) { d.classList.toggle('active', i === page); });
  }
}

function trailersRender(movies) {
  trailersMovies = movies;
  var html = '';
  movies.forEach(function(m, idx) {
    var tmdbId = m.id;
    var mediaType = m.media_type === 'tv' ? 'tv' : 'movie';
    var title = m.title || m.name || 'Untitled';
    var year = (m.release_date || m.first_air_date || '').substring(0, 4);
    var rating = m.vote_average ? m.vote_average.toFixed(1) : '';
    var lang = (m.original_language || '').toUpperCase();
    var langLabel = lang === 'HI' ? 'HI' : lang === 'EN' ? 'EN' : lang;
    var thumb = m.backdrop_path
      ? 'https://image.tmdb.org/t/p/w500' + m.backdrop_path
      : (m.poster_path ? 'https://image.tmdb.org/t/p/w342' + m.poster_path : '');

    html += '<div class="cv-tr-card" onclick="tmdbPlayTrailer(' + tmdbId + ',\'' + mediaType + '\',\'' + escJs(title) + '\')">'
      + '<div class="cv-tr-thumb-wrap">'
        + (thumb
            ? '<img class="cv-tr-thumb" src="' + thumb + '" alt="' + escHtml(title) + '" loading="lazy" onerror="this.style.opacity=\'0\'">'
            : '<div class="cv-tr-thumb" style="background:#111"></div>')
        + '<div class="cv-tr-overlay"></div>'
        + '<span class="cv-tr-badge">▶ TRAILER</span>'
        + (langLabel ? '<span class="cv-tr-lang">' + langLabel + '</span>' : '')
        + (rating ? '<span class="cv-tr-rating">★ ' + rating + '</span>' : '')
        + '<div class="cv-tr-play"><svg viewBox="0 0 24 24" fill="#fff"><polygon points="6,3 20,12 6,21"/></svg></div>'
      + '</div>'
      + '<div class="cv-tr-info">'
        + '<div class="cv-tr-name">' + escHtml(title) + '</div>'
        + '<div class="cv-tr-meta">'
          + (year ? '<span class="cv-tr-year">' + year + '</span>' : '')
          + '<span class="cv-tr-dot">●</span>'
          + '<span class="cv-tr-hd">HD</span>'
        + '</div>'
      + '</div>'
    + '</div>';
  });

  var track = document.getElementById('cv-trailers-track');
  if (!track) return;
  track.innerHTML = html;
  trailersUpdateDots(movies);

  // Auto slide
  trailersIndex = 0;
  clearInterval(trailersInterval);
  trailersInterval = setInterval(function() {
    if (document.hidden) return; // tab background ho to CPU/battery bachao
    var visible = Math.floor((window.innerWidth - 16) / (trailersCardWidth() + 12));
    var max = Math.max(0, movies.length - visible);
    trailersIndex = trailersIndex >= max ? 0 : trailersIndex + 1;
    track.style.transform = 'translateX(-' + (trailersIndex * (trailersCardWidth() + 12)) + 'px)';
    // Update dots
    var dotsEl = document.getElementById('cv-tr-dots');
    if (dotsEl) {
      var page = Math.floor(trailersIndex / visible);
      var dots = dotsEl.querySelectorAll('.cv-tr-dot-el');
      dots.forEach(function(d, i) { d.classList.toggle('active', i === page); });
    }
  }, 3500);

  // Touch swipe
  // ✅ PERF FIX: guard against duplicate listener attachment if trailersRender()
  // ever runs more than once for the same track (defensive, same pattern as
  // the trending sliders above).
  if (!track._cvDragBound) {
    track._cvDragBound = true;
    var startX = 0, isDrag = false;
    track.addEventListener('touchstart', function(e) {
      startX = e.touches[0].clientX; isDrag = true;
      clearInterval(trailersInterval);
    }, {passive: true});
    track.addEventListener('touchend', function(e) {
      if (!isDrag) return; isDrag = false;
      var diff = startX - e.changedTouches[0].clientX;
      var visible = Math.floor((window.innerWidth - 16) / (trailersCardWidth() + 12));
      var max = Math.max(0, trailersMovies.length - visible);
      if (Math.abs(diff) > 40) {
        if (diff > 0) trailersIndex = Math.min(trailersIndex + 1, max);
        else trailersIndex = Math.max(trailersIndex - 1, 0);
      }
      track.style.transform = 'translateX(-' + (trailersIndex * (trailersCardWidth() + 12)) + 'px)';
      var dotsEl = document.getElementById('cv-tr-dots');
      if (dotsEl) {
        var page = Math.floor(trailersIndex / visible);
        var dots = dotsEl.querySelectorAll('.cv-tr-dot-el');
        dots.forEach(function(d, i) { d.classList.toggle('active', i === page); });
      }
      trailersInterval = setInterval(function() {
        if (document.hidden) return; // tab background ho to CPU/battery bachao
        trailersIndex = trailersIndex >= max ? 0 : trailersIndex + 1;
        track.style.transform = 'translateX(-' + (trailersIndex * (trailersCardWidth() + 12)) + 'px)';
      }, 3500);
    }, {passive: true});
  }
}

function loadTrailers() {
  // PERMANENT OFF — trailers slider removed
  try {
    var tw = document.getElementById('cv-trailers-wrap');
    if (tw) tw.style.display = 'none';
  } catch (e) {}
  return;
  if (!document.getElementById('cv-trailers-track')) return;
  trailersSkels();
  // Upcoming movies — Hollywood (EN) + India region upcoming
  var today = new Date().toISOString().slice(0, 10);
  var future = new Date(Date.now() + 90*24*60*60*1000).toISOString().slice(0, 10);
  // Hollywood upcoming
  var hwUrl = 'https://api.themoviedb.org/3/movie/upcoming?api_key=' + TMDB_KEY + '&language=en-US&region=US&page=1';
  // India region upcoming
  var hdUrl = 'https://api.themoviedb.org/3/movie/upcoming?api_key=' + TMDB_KEY + '&language=en-US&region=IN&page=1';
  // Extra: popular upcoming
  var exUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&language=en-US&sort_by=popularity.desc&primary_release_date.gte=' + today + '&primary_release_date.lte=' + future + '&with_release_type=3|2&page=1';
  var hw = fetch(hwUrl).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  var hd = fetch(hdUrl).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  var ex = fetch(exUrl).then(function(r){return r.json();}).catch(function(){return {results:[]};});
  Promise.all([hw, hd, ex]).then(function(res) {
    var hwMovies = (res[0].results || []).slice(0, 8);
    var hdMovies = (res[1].results || []).slice(0, 8);
    var exMovies = (res[2].results || []).slice(0, 6);
    // Merge and deduplicate by id
    var seen = {};
    var mixed = [];
    [].concat(hwMovies, hdMovies, exMovies).forEach(function(m) {
      if (!seen[m.id]) { seen[m.id] = true; mixed.push(m); }
    });
    // Interleave HW and HD
    var interleaved = [];
    var maxLen = Math.max(hwMovies.length, hdMovies.length);
    for (var i = 0; i < maxLen; i++) {
      if (hwMovies[i] && !interleaved.find(function(x){return x.id===hwMovies[i].id;})) interleaved.push(hwMovies[i]);
      if (hdMovies[i] && !interleaved.find(function(x){return x.id===hdMovies[i].id;})) interleaved.push(hdMovies[i]);
    }
    exMovies.forEach(function(m) {
      if (!interleaved.find(function(x){return x.id===m.id;})) interleaved.push(m);
    });
    trailersRender(interleaved.slice(0, 20));
  });
}

// ══════════════════════════════════
// FULLSCREEN SCREENSHOT GALLERY
// ══════════════════════════════════
var cvLbUrls = [];
var cvLbIdx  = 0;

// NEW: Open lightbox by index — uses global _cvCurrentSsUrls so correct movie's images always shown
function openLightboxIdx(idx) {
  var urls = window._cvCurrentSsUrls || [];
  if (!urls.length) return;
  openLightbox(urls[idx] || urls[0], urls);
}

function openLightbox(url, allUrls) {
  // ALWAYS use current modal's screenshots if available — prevents wrong-movie bug
  cvLbUrls = allUrls || window._cvCurrentSsUrls || [url];
  cvLbIdx  = cvLbUrls.indexOf(url);
  if (cvLbIdx < 0) cvLbIdx = 0;
  var lb = document.getElementById('cv-lightbox');
  if (!lb) return;
  lb.classList.add('open');
  try{cvScrollLock();}catch(e){document.body.style.overflow='hidden';}
  cvLbShow(false);
}

function cvLbShow(animate) {
  var img     = document.getElementById('cv-lightbox-img');
  var counter = document.getElementById('cv-lb-counter');
  var dotsEl  = document.getElementById('cv-lb-dots');
  var prev    = document.getElementById('cv-lb-prev');
  var next    = document.getElementById('cv-lb-next');
  if (!img) return;

  // Smooth fade+slide transition
  if (animate !== false) {
    img.style.opacity = '0';
    img.style.transform = 'translateX(' + (animate === 'left' ? '-30px' : animate === 'right' ? '30px' : '0') + ') translateZ(0)';
  }
  
  var newSrc = cvLbUrls[cvLbIdx];
  if (img.src !== newSrc) {
    img.src = newSrc;
    img.onload = function(){
      img.style.opacity = '1';
      img.style.transform = 'translateX(0) translateZ(0)';
    };
    img.onerror = function(){
      img.style.opacity = '1';
      img.style.transform = 'translateX(0) translateZ(0)';
    };
  } else {
    img.style.opacity = '1';
    img.style.transform = 'translateX(0) translateZ(0)';
  }

  // Preload adjacent images for instant next/prev
  var preNext = cvLbUrls[(cvLbIdx + 1) % cvLbUrls.length];
  var prePrev = cvLbUrls[(cvLbIdx - 1 + cvLbUrls.length) % cvLbUrls.length];
  if (preNext && preNext !== newSrc) { var pn = new Image(); pn.src = preNext; }
  if (prePrev && prePrev !== newSrc) { var pp = new Image(); pp.src = prePrev; }

  // Counter
  if (counter) counter.textContent = (cvLbIdx + 1) + ' / ' + cvLbUrls.length;

  // Dots
  if (dotsEl) {
    var dHtml = '';
    cvLbUrls.forEach(function(_, i) {
      dHtml += '<button class="cv-lb-dot' + (i === cvLbIdx ? ' active' : '') + '" onclick="cvLbGoto(' + i + ')"></button>';
    });
    dotsEl.innerHTML = dHtml;
  }

  // Hide arrows if single image
  if (prev) prev.style.display = cvLbUrls.length > 1 ? 'flex' : 'none';
  if (next) next.style.display = cvLbUrls.length > 1 ? 'flex' : 'none';
  if (dotsEl) dotsEl.style.display = cvLbUrls.length > 1 ? 'flex' : 'none';
}

function cvLbNext() {
  cvLbIdx = (cvLbIdx + 1) % cvLbUrls.length;
  cvLbShow('right');
}
function cvLbPrev() {
  cvLbIdx = (cvLbIdx - 1 + cvLbUrls.length) % cvLbUrls.length;
  cvLbShow('left');
}
function cvLbGoto(i) {
  cvLbIdx = i;
  cvLbShow(false);
}

function closeLightbox() {
  var lb = document.getElementById('cv-lightbox');
  if (lb) lb.classList.remove('open');
  try{cvScrollUnlock();}catch(e){document.body.style.overflow='';}
}

// Click background to close
document.getElementById('cv-lightbox').addEventListener('click', function(e) {
  if (e.target === this || e.target === document.getElementById('cv-lb-img-wrap')) closeLightbox();
});

// Keyboard nav
document.addEventListener('keydown', function(e) {
  var lb = document.getElementById('cv-lightbox');
  if (!lb || !lb.classList.contains('open')) return;
  if (e.key === 'ArrowRight') cvLbNext();
  else if (e.key === 'ArrowLeft') cvLbPrev();
  else if (e.key === 'Escape') closeLightbox();
});

// Touch swipe support
(function() {
  var lb = document.getElementById('cv-lightbox');
  var startX = 0, startY = 0;
  lb.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, {passive:true});
  lb.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
      if (dx < 0) cvLbNext();
      else cvLbPrev();
    }
  }, {passive:true});
})();

// ══════════════════════════════════════════════════════════
// VIEWS TRACKING + FULL USER ANALYTICS
// ══════════════════════════════════════════════════════════
function trackView(key) {
  try {
    var viewed = JSON.parse(localStorage.getItem('cv_viewed') || '{}');
    if (viewed[key]) return; // Already counted this session
    viewed[key] = 1;
    localStorage.setItem('cv_viewed', JSON.stringify(viewed));

    var todayKey = 'd' + new Date().toISOString().substring(0,10).replace(/-/g,'');
    var todayDate = new Date().toISOString().substring(0,10);

    // ── Purana system (backward compatible) ──
    db.ref('views/' + key + '/count').transaction(function(c){ return (c||0)+1; });
    db.ref('views/' + key + '/total').transaction(function(c){ return (c||0)+1; });
    db.ref('views/' + key + '/' + todayKey).transaction(function(c){ return (c||0)+1; });
    db.ref('movies/' + key + '/views').transaction(function(c){ return (c||0)+1; });

    // ── Naya analytics system (admin panel Analytics tab) ──
    cvLogAnalyticsVisit(key, todayDate);
  } catch(e) {}
}

// ── Device detect ──
function cvGetDevice() {
  var ua = navigator.userAgent;
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'tablet';
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) return 'mobile';
  return 'desktop';
}

// ── Browser detect ──
function cvGetBrowser() {
  var ua = navigator.userAgent;
  if (ua.indexOf('Edg') > -1) return 'Edge';
  if (ua.indexOf('OPR') > -1 || ua.indexOf('Opera') > -1) return 'Opera';
  if (ua.indexOf('Chrome') > -1) return 'Chrome';
  if (ua.indexOf('Firefox') > -1) return 'Firefox';
  if (ua.indexOf('Safari') > -1) return 'Safari';
  return 'Other';
}

// ── Write visit to analytics/visits ──
function cvLogAnalyticsVisit(movieKey, todayDate) {
  var visitData = {
    ts: Date.now(),
    date: todayDate,
    device: cvGetDevice(),
    browser: cvGetBrowser(),
    movieKey: movieKey || null,
    movieTitle: window._cvCurrentTitle || null,
    movieThumb: window._cvCurrentThumb || null,
    page: movieKey ? 'movie' : 'home',
    country: 'Unknown',
    city: 'Unknown',
    ip: ''
  };

  // Fetch IP + Location — ipapi.co ka free quota aksar 403/CORS deta tha
  // (khali visitData save ho jata tha but console mein error aata tha).
  // Ab ipwho.is primary hai (zyada reliable free tier, HTTPS, no key) aur
  // agar wo bhi fail ho to geojs.io fallback — dono fail hon to bhi visit
  // (Unknown location ke sath) save ho jati hai, kabhi block nahi hoti.
  function _cvSaveVisit() {
    try { window._cvGeo = { country: visitData.country, city: visitData.city }; } catch(e0) {}
    try { db.ref('analytics/visits').push(visitData); } catch(e) {}
  }
  try {
    fetch('https://ipwho.is/')
      .then(function(r) { return r.json(); })
      .then(function(geo) {
        if (geo && geo.success !== false) {
          visitData.country = geo.country || 'Unknown';
          visitData.city    = geo.city    || 'Unknown';
          visitData.ip      = geo.ip      || '';
          _cvSaveVisit();
        } else {
          throw new Error('ipwho.is unsuccessful');
        }
      })
      .catch(function() {
        fetch('https://get.geojs.io/v1/ip/geo.json')
          .then(function(r) { return r.json(); })
          .then(function(geo) {
            visitData.country = geo.country || 'Unknown';
            visitData.city    = geo.city    || 'Unknown';
            visitData.ip      = geo.ip      || '';
            _cvSaveVisit();
          })
          .catch(_cvSaveVisit);
      });
  } catch(e) {
    _cvSaveVisit();
  }

  // ── Online presence ping (har 30s) ──
  cvStartOnlinePing();
}

// ── Online ping ──
var _cvSessionId = 'sess_' + Math.random().toString(36).substring(2, 10);
var _cvPingTimer = null;
function cvStartOnlinePing() {
  if (_cvPingTimer) return; // Already running
  function doPing() {
    try {
      var g = window._cvGeo || {};
      db.ref('analytics/online/' + _cvSessionId).update({
        ts: Date.now(),
        v: 2,
        page: window._cvModalOpenKey ? 'movie' : 'home',
        key: window._cvModalOpenKey || null,
        title: window._cvModalOpenKey ? (window._cvCurrentTitle || null) : null,
        device: (typeof cvGetDevice === 'function') ? cvGetDevice() : null,
        country: g.country || null,
        city: g.city || null
      }).catch(function() {
        // Rules extra fields reject karein to purana simple ping chalta rahe
        try { db.ref('analytics/online/' + _cvSessionId).set({ ts: Date.now() }); } catch (e2) {}
      });
    } catch(e) {}
  }
  doPing();
  _cvPingTimer = setInterval(doPing, 30000);
  // Remove on tab close.
  // NOTE: `beforeunload` disqualifies the page from bfcache in Chrome/Firefox,
  // which forces a full fresh reload (instead of instant restore) on every
  // back/forward navigation — that's what was causing the unstyled/broken
  // page on back button. `pagehide` does the same cleanup job without
  // blocking bfcache.
  window.addEventListener('pagehide', function() {
    var _n = Date.now();
    var keepRec = (window._cvWatchAt && _n - window._cvWatchAt < 900000) || (window._cvDlAt && _n - window._cvDlAt < 300000);
    // Watch/Download ke baad page badal jata hai — record rakho taake admin ko "abhi kaun dekh raha hai" dikhe (admin panel khud purana saaf karta hai)
    if (!keepRec) { try { db.ref('analytics/online/' + _cvSessionId).remove(); } catch(e) {} }
  });
}

// ── Firebase Realtime Database keeps a persistent WebSocket connection
//    open for the whole life of the page. An open WebSocket is ALSO a
//    bfcache blocker (separately from the beforeunload issue above), so
//    without this, back/forward navigation still forces a fresh reload
//    even after removing beforeunload. Standard fix: close the socket
//    right before the page is hidden/frozen, and reopen it if the page
//    is restored from bfcache (event.persisted === true). ──
window.addEventListener('pagehide', function() {
  try { if (db && typeof db.goOffline === 'function') db.goOffline(); } catch(e) {}
});
window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    try { if (db && typeof db.goOnline === 'function') db.goOnline(); } catch(e) {}
  }
});

// ══════════════════════════════════
// RATINGS
// ══════════════════════════════════
var currentRatingKey = null;
function loadRating(key) {
  currentRatingKey = key;
  var wrap = document.getElementById('cv-rating-wrap');
  if (!wrap) return;

  try {
    var myRating = JSON.parse(localStorage.getItem('cv_ratings') || '{}')[key] || 0;

    db.ref('ratings/' + key).once('value', function(snap) {
      var data = snap.val() || {};
      var total = data.total || 0;
      var count = data.count || 0;
      var avg = count ? (total / count).toFixed(1) : null;

      var starsHtml = '<div class="cv-section-title">⭐ Rate This</div>';
      starsHtml += '<div class="cv-stars" id="cv-stars-row">';
      for (var i = 1; i <= 5; i++) {
        starsHtml += '<span class="cv-star' + (i <= myRating ? ' active' : '') + '" data-val="' + i + '" onclick="submitRating(' + i + ')">' + (i <= myRating ? '⭐' : '★') + '</span>';
      }
      starsHtml += '</div>';
      if (avg) starsHtml += '<div id="cv-rating-status">Average: ' + avg + '/5 (' + count + ' votes)</div>';
      else starsHtml += '<div id="cv-rating-status">Rate this first!</div>';
      wrap.innerHTML = starsHtml;
    });
  } catch(e) { wrap.innerHTML = ''; }
}

function submitRating(val) {
  if (!currentRatingKey) return;
  try {
    var ratings = JSON.parse(localStorage.getItem('cv_ratings') || '{}');
    var prev = ratings[currentRatingKey] || 0;
    ratings[currentRatingKey] = val;
    localStorage.setItem('cv_ratings', JSON.stringify(ratings));

    // Update Firebase — replace previous vote
    db.ref('ratings/' + currentRatingKey).transaction(function(data) {
      data = data || {total: 0, count: 0};
      if (prev) { data.total -= prev; data.count = Math.max(0, data.count - 1); }
      data.total += val; data.count += 1;
      return data;
    });

    // Update UI stars
    var stars = document.querySelectorAll('#cv-stars-row .cv-star');
    stars.forEach(function(s, i) {
      s.classList.toggle('active', i < val);
      s.innerHTML = i < val ? '⭐' : '★';
    });
    var st = document.getElementById('cv-rating-status');
    if (st) st.textContent = 'Thanks! You rated ' + val + '/5.';
  } catch(e) {}
}

// ══════════════════════════════════
// COMMENTS
// ══════════════════════════════════
var currentCommentKey = null;
function loadComments(key) {
  currentCommentKey = key;
  var wrap = document.getElementById('cv-comments-wrap');
  if (!wrap) return;

  var html = '<div class="cv-section-title">💬 Comments</div>';
  html += '<input class="cv-comment-name-inp" id="cv-cmt-name" placeholder="Your name...">';
  html += '<textarea class="cv-comment-inp" id="cv-cmt-text" placeholder="Write your comment..."></textarea>';
  html += '<button class="cv-comment-btn" onclick="submitComment()">📤 Post Comment</button>';
  html += '<div id="cv-comment-msg"></div>';
  html += '<div id="cv-comments-list" style="margin-top:12px"><div style="color:#6b6b6b;font-size:0.8rem;text-align:center;padding:10px">Loading...</div></div>';
  wrap.innerHTML = html;

  db.ref('comments/' + key).orderByChild('ts').limitToLast(20).once('value', function(snap) {
    var list = document.getElementById('cv-comments-list');
    if (!list) return;
    if (!snap.exists()) { list.innerHTML = '<div style="color:#6b6b6b;font-size:0.78rem;text-align:center;padding:10px">No comments yet — be the first!</div>'; return; }
    var cmts = [];
    snap.forEach(function(c) { cmts.unshift(c.val()); });
    list.innerHTML = cmts.map(function(c) {
      var d = new Date(c.ts || 0);
      var _cvMonths = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      var timeStr = d.getDate() + ' ' + _cvMonths[d.getMonth()] + ' ' + d.getFullYear();
      return '<div class="cv-comment-item">' +
        '<div class="cv-comment-author">👤 ' + escHtml(c.name || 'Anonymous') + '</div>' +
        '<div class="cv-comment-text">' + escHtml(c.text || '') + '</div>' +
        '<div class="cv-comment-time">' + timeStr + '</div>' +
      '</div>';
    }).join('');
  });
}

function submitComment() {
  if (!currentCommentKey) return;
  var name = (document.getElementById('cv-cmt-name').value || '').trim() || 'Anonymous';
  var text = (document.getElementById('cv-cmt-text').value || '').trim();
  var msg = document.getElementById('cv-comment-msg');
  if (!text) { if(msg) { msg.style.color='#e50914'; msg.textContent='Comment is required!'; } return; }
  db.ref('comments/' + currentCommentKey).push({ name: name, text: text, ts: Date.now() }).then(function() {
    document.getElementById('cv-cmt-text').value = '';
    if (msg) { msg.style.color='#22c55e'; msg.textContent='✅ Comment posted!'; }
    loadComments(currentCommentKey);
  }).catch(function(e) {
    if (msg) { msg.style.color='#e50914'; msg.textContent='Error: ' + e.message; }
  });
}

// ══════════════════════════════════
// RELATED MOVIES
// ══════════════════════════════════
function loadRelatedMovies(currentKey, m) {
  var wrap = document.getElementById('cv-related-wrap');
  if (!wrap) return;

  var cat = (m.category || '').toLowerCase();
  var genre = (m.genre || '').toLowerCase();

  // Same genre pehle, phir same category — current movie exclude
  var related = allData.filter(function(x) {
    if (x._key === currentKey) return false;
    // Adult aur non-adult kabhi ek dusre ki "related" list mein mix nahi
    // hone chahiye — warna genre-match ke zariye adult item kisi normal
    // movie page par leak ho sakta hai.
    if (cvIsAdultItem(x) !== (cat === 'adult')) return false;

    var xGenre = (x.genre||'').toLowerCase();
    var xCat   = (x.category||'').toLowerCase();
    // Genre match ya category match
    return (genre && xGenre === genre) || xCat === cat;
  });

  // Genre match ko upar rakh do
  related.sort(function(a,b){
    var ag = (a.genre||'').toLowerCase() === genre ? 0 : 1;
    var bg = (b.genre||'').toLowerCase() === genre ? 0 : 1;
    return ag - bg;
  });

  // Max 12
  related = related.slice(0, 12);

  if (!related.length) { wrap.innerHTML = ''; return; }

  var html = '<div class="cv-section-title">🎬 Related Movies</div>';
  html += '<div class="cv-related-grid">';
  related.forEach(function(rx) {
    var rKey = rx._key;
    var rSlug = rx.seoSlug || cvSlug(rx.title) || encodeURIComponent(rKey);
    html += '<a class="cv-rel-card" href="/movie/' + escHtml(rSlug) + '" onclick="event.preventDefault();openModal(\'' + escJs(rKey) + '\')">';
    if (rx.thumbnail) {
      html += '<img src="' + escHtml(rx.thumbnail) + '" loading="lazy" alt="' + escHtml(rx.title||'') + '" onerror="this.style.display=\'none\';this.nextSibling&&(this.nextSibling.style.display=\'flex\')">';
      html += '<div class="cv-rel-card-no-img" style="display:none">🎬</div>';
    } else {
      html += '<div class="cv-rel-card-no-img">🎬</div>';
    }
    if (rx.rating) html += '<div class="cv-rel-badge">★ ' + escHtml(String(rx.rating)) + '</div>';
    html += '<div class="cv-rel-info">'
      + '<div class="cv-rel-title">' + escHtml(rx.title || 'Untitled') + '</div>'
      + '<div class="cv-rel-meta">' + (rx.year ? escHtml(String(rx.year)) : '') + (rx.quality ? ' · ' + escHtml(rx.quality) : '') + '</div>'
      + '</div>';
    html += '</a>';
  });
  html += '</div>';

  wrap.innerHTML = html;
}

// ══════════════════════════════════
// MOVIE REQUEST
// ══════════════════════════════════
function submitRequest() {
  var title = (document.getElementById('cv-req-title').value || '').trim();
  var year = (document.getElementById('cv-req-year').value || '').trim();
  var name = (document.getElementById('cv-req-name').value || '').trim();
  var msg = document.getElementById('cv-req-msg');
  if (!title) { if(msg){msg.style.color='#e50914';msg.textContent='Movie title is required!';} return; }
  db.ref('requests').push({ title: title, year: year, name: name || 'Anonymous', ts: Date.now(), status: 'pending' }).then(function() {
    document.getElementById('cv-req-title').value = '';
    document.getElementById('cv-req-year').value = '';
    document.getElementById('cv-req-name').value = '';
    if(msg){msg.style.color='#22c55e';msg.textContent='✅ Request sent! Admin will approve it soon.';}
    setTimeout(function(){if(msg)msg.textContent='';},4000);
  }).catch(function(e){
    if(msg){msg.style.color='#e50914';msg.textContent='Error: '+e.message;}
  });
}

// ══════════════════════════════════
// HELPERS
// ══════════════════════════════════


// ══════════════════════════════════
// MOBILE SEARCH OVERLAY
// ══════════════════════════════════
function cvOpenSearch() {
  var overlay = document.getElementById('cv-search-overlay');
  var inp = document.getElementById('cv-search-mobile');
  if (overlay) { overlay.classList.add('open'); }
  if (inp) { setTimeout(function(){ inp.focus(); }, 100); }
}

function cvCloseSearch() {
  var overlay = document.getElementById('cv-search-overlay');
  if (overlay) { overlay.classList.remove('open'); }
  cvCloseSugDropdowns();
}

// Search box ka text saaf karo — bina overlay band kiye (jaise mobile pe)
function cvClearSearch(inputId) {
  var inp = document.getElementById(inputId);
  if (!inp) return;
  inp.value = '';
  inp.dispatchEvent(new Event('input'));
  inp.focus();
}

// Sync mobile search input with main search input + mobile dropdown
var cvMobileInp = document.getElementById('cv-search-mobile');
var cvDesktopInp = document.getElementById('cv-search');
if (cvMobileInp) {
  cvMobileInp.addEventListener('input', function() {
    var val = this.value;
    var mclr = document.getElementById('cv-search-mobile-clear');
    if (mclr) mclr.style.display = val ? 'flex' : 'none';
    if (val && !allLoaded) {
      window._cvSearchMode = true;
      try { if (typeof cvBulkLoadAllMovies === 'function') cvBulkLoadAllMovies(); } catch (eM) {}
    }
    if (cvDesktopInp) cvDesktopInp.value = val;
    cvDesktopInp && cvDesktopInp.dispatchEvent(new Event('input'));
    var mdd = document.getElementById('cv-mobile-search-dropdown');
    if (mdd) cvBuildSuggestions(val, mdd);
  });
  cvMobileInp.addEventListener('keydown', function(e) {
    var mdd = document.getElementById('cv-mobile-search-dropdown');
    if (mdd && mdd.classList.contains('open')) {
      if (e.key === 'ArrowDown') { e.preventDefault(); cvMoveSugFocus(mdd, 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); cvMoveSugFocus(mdd, -1); }
      else if (e.key === 'Enter') {
        var focused = mdd.querySelector('.cv-sug-item.focused');
        if (focused) { e.preventDefault(); openModal(focused.getAttribute('data-key')); cvCloseSugDropdowns(); cvCloseSearch(); return; }
        cvCloseSugDropdowns(); cvCloseSearch();
      }
      else if (e.key === 'Escape') { cvCloseSugDropdowns(); cvCloseSearch(); }
    } else if (e.key === 'Enter') {
      cvCloseSearch();
    }
  });
}

// ══════════════════════════════════
// SHARE FUNCTIONALITY
// ══════════════════════════════════
var _cvShareUrl = '';
var _cvShareTitle = '';

// PixelDrain "Copy VLC Link" button — safe clipboard with fallback for
// browsers/in-app-browsers that don't support the Clipboard API.
function cvCopyVlcLink(url, btnId) {
  var btn = document.getElementById(btnId);
  function done() {
    if (btn) { btn.textContent = '✔ Copied!'; setTimeout(function(){ btn.textContent = '📋 Copy VLC Link'; }, 2000); }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(done).catch(function(){ cvFallbackCopy(url); done(); });
  } else {
    cvFallbackCopy(url); done();
  }
}

function cvCopyMovieLink() {
  var key = window._cvCurrentKey;
  if (!key) return;
  var url = 'https://www.cinenova.site/movie/' + (cvSlug(window._cvCurrentTitle) || encodeURIComponent(key));
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(function() {
      showStatus('✅ Link copied!', '#22c55e');
    }).catch(function() { cvFallbackCopy(url); });
  } else { cvFallbackCopy(url); }
}

function cvShareMovie() {
  var key = window._cvCurrentKey;
  var title = window._cvCurrentTitle || 'Check this out on CineNova';
  var url = 'https://www.cinenova.site/movie/' + (cvSlug(title) || encodeURIComponent(key));
  _cvShareUrl = url;
  _cvShareTitle = title;
  var sheet = document.getElementById('cv-share-sheet');
  var titleEl = document.getElementById('cv-share-title');
  var urlEl = document.getElementById('cv-share-url-text');
  if (titleEl) titleEl.textContent = title;
  if (urlEl) urlEl.textContent = url;
  if (sheet) { sheet.style.display = 'flex'; }
}

function cvCloseShare() {
  var sheet = document.getElementById('cv-share-sheet');
  if (sheet) sheet.style.display = 'none';
}

function cvShareTo(type) {
  var url = _cvShareUrl;
  var title = _cvShareTitle;
  if (type === 'copy') {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function() {
        showStatus('✅ Link copied!', '#22c55e');
      }).catch(function() { cvFallbackCopy(url); });
    } else { cvFallbackCopy(url); }
    cvCloseShare();
  } else if (type === 'whatsapp') {
    window.open('https://wa.me/?text=' + encodeURIComponent(title + '\n' + url), '_blank');
    cvCloseShare();
  } else if (type === 'telegram') {
    window.open('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title), '_blank');
    cvCloseShare();
  } else if (type === 'native') {
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(function(){});
      cvCloseShare();
    } else {
      // Fallback — just copy
      cvShareTo('copy');
    }
  }
}

function cvFallbackCopy(text) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showStatus('✅ Link copied!', '#22c55e'); } catch(e) {}
  document.body.removeChild(ta);
}

// Close share sheet on background tap
document.getElementById('cv-share-sheet').addEventListener('click', function(e) {
  if (e.target === this) cvCloseShare();
});

// ══════════════════════════════════
// POSTER FALLBACK — kuch browsers/ISP/adblock wsrv.nl ko block kar dete hain
// (Chrome me chal jata hai, dusre browser me poster nahi aata).
// Image fail ho to automatically: 1) original URL  2) images.weserv.nl mirror
// Dono fail hon tab hi purana onerror (image hide) chalta hai.
// ══════════════════════════════════
(function cvPosterFallbackInit() {
  if (window._cvPosterFbBound) return;
  window._cvPosterFbBound = true;
  function origFromWsrv(src) {
    try {
      var m = String(src).match(/[?&]url=([^&]+)/);
      if (!m) return '';
      var u = decodeURIComponent(m[1]);
      if (/^\/\//.test(u)) u = 'https:' + u;
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      return u;
    } catch (e) { return ''; }
  }
  document.addEventListener('error', function(e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var src = img.currentSrc || img.src || '';
    var step = parseInt(img.getAttribute('data-cvfb') || '0', 10);
    var next = '';
    if (/^https?:\/\/(wsrv\.nl|images\.weserv\.nl)\//i.test(src)) {
      if (step === 0) {
        next = origFromWsrv(src);
        if (next) img.referrerPolicy = 'no-referrer';
        else step = 1;
      }
      if (!next && step <= 1) {
        // mirror domain (dusra domain — agar wsrv.nl blocked ho)
        if (/^https?:\/\/wsrv\.nl\//i.test(src)) next = src.replace(/^https?:\/\/wsrv\.nl\//i, 'https://images.weserv.nl/');
        step = 1;
      }
    } else if (step === 1 && img.getAttribute('data-cvfb-orig')) {
      // original bhi fail → mirror try
      next = img.getAttribute('data-cvfb-orig');
    }
    if (!next || next === src) return; // koi aur option nahi → purana onerror chalne do
    if (step === 0) img.setAttribute('data-cvfb-orig', src.replace(/^https?:\/\/wsrv\.nl\//i, 'https://images.weserv.nl/'));
    img.setAttribute('data-cvfb', String(step === 0 ? 1 : 2));
    img.style.display = '';
    e.stopImmediatePropagation(); // inline onerror (hide) abhi mat chalao
    img.src = next;
  }, true);
})();

function cvThumb(url) {
  if (!url) return '';
  // wsrv.nl se 300x450 optimized image — faster load
  try {
    if (url.indexOf('wsrv.nl') > -1) return url;
    // ✅ DOUBLE-ENCODING FIX: agar admin panel se aayi url mein pehle se
    // encoded characters (jaise %20) maujood hon, to encodeURIComponent()
    // unhe dobara encode kar deta (%20 → %2520), jis se wsrv.nl 400 deta
    // tha aur poster/cast image broken dikhti thi. Pehle safely decode
    // karo (agar already-encoded na ho to decodeURIComponent chup-chap
    // wahi string wapis kar deta hai), phir ek hi baar encode karo.
    var cleanUrl = url;
    try { cleanUrl = decodeURIComponent(url); } catch(e2) { cleanUrl = url; }
    return 'https://wsrv.nl/?url=' + encodeURIComponent(cleanUrl) + '&w=300&h=450&fit=cover&output=webp&q=80';
  } catch(e) { return url; }
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
// ===== Cast Row (storyline ke neeche) =====
// Post ka title SEO-friendly hota hai jese "Desert Warrior (2026) (Hindi Dubbed) Dual Audio..."
// Isse pehle "(" tak ka hissa clean title, aur pehla (YYYY) year nikal lete hain TMDB search ke liye.
function cvExtractCastSearchTitle(rawTitle) {
  if (!rawTitle) return { title: '', year: '' };
  var yearMatch = rawTitle.match(/\((\d{4})\)/);
  var base = rawTitle.split('(')[0].replace(/[-–—:]+\s*$/, '').trim();
  return { title: base, year: yearMatch ? yearMatch[1] : '' };
}

window._cvCastCache = window._cvCastCache || {};

function cvLoadCast(m) {
  var castRow = document.getElementById('cv-cast-row');
  var castTrack = document.getElementById('cv-cast-track');
  if (!castRow || !castTrack) return;

  castRow.style.display = 'none';
  castTrack.innerHTML = '';
  var callKey = window._cvCurrentKey;

  // Firebase / Panel pehle — live TMDB call nahi (panel se save hona chahiye)
  // castList = [{name, character, photo|profile_path}] YA cast = "A, B, C"
  var fromFb = [];
  if (m.castList && Array.isArray(m.castList) && m.castList.length) {
    fromFb = m.castList.slice(0, 12).map(function(c) {
      if (typeof c === 'string') return { name: c, character: '', profile_path: null, photo: null };
      return {
        name: c.name || c.n || '',
        character: c.character || c.role || c.r || '',
        profile_path: c.profile_path || null,
        photo: c.photo || c.image || null
      };
    }).filter(function(c) { return c.name; });
  } else if (m.cast && String(m.cast).trim()) {
    fromFb = String(m.cast).split(/[,|\/]/).map(function(n) {
      return { name: n.replace(/\s+/g, ' ').trim(), character: '', profile_path: null, photo: null };
    }).filter(function(c) { return c.name && c.name.length > 1; }).slice(0, 12);
  }
  if (fromFb.length) {
    cvRenderCast(fromFb, callKey);
  }
}

function cvRenderCast(cast, callKey) {
  // Race-guard: jab tak response aaya user ne dusra movie modal khol liya ho to purana render mat karo
  if (window._cvCurrentKey !== callKey) return;
  var castRow = document.getElementById('cv-cast-row');
  var castTrack = document.getElementById('cv-cast-track');
  if (!castRow || !castTrack || !cast || !cast.length) return;

  var html = '';
  for (var i = 0; i < cast.length; i++) {
    var c = cast[i];
    var photo = c.photo
      ? c.photo
      : (c.profile_path
        ? ((String(c.profile_path).indexOf('http') === 0) ? c.profile_path : ('https://image.tmdb.org/t/p/w185' + c.profile_path))
        : 'https://i.ibb.co/YFLDLSzS/cinenova-icon-512.png');
    var name = c.name || '';
    var role = c.character || '';
    html += '<div class="cv-cast-card">'
      + '<div class="cv-cast-photo-wrap"><img class="cv-cast-photo" src="' + photo + '" alt="' + escJs(name) + '" loading="lazy" onerror="this.src=\'https://i.ibb.co/YFLDLSzS/cinenova-icon-512.png\'"/></div>'
      + '<div class="cv-cast-name">' + name + '</div>'
      + (role ? '<div class="cv-cast-role">' + role + '</div>' : '')
      + '</div>';
  }
  castTrack.innerHTML = html;
  castRow.style.display = 'block';
}

function escJs(s) {
  return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'\\"');
}
// ── Slug Generator ──
function cvSlug(title) {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function cvFindBySlug(slug) {
  // ✅ Pehle Firebase seoSlug se match karo — phir title slug se
  return allData.find(function(m) { return m.seoSlug === slug; })
      || allData.find(function(m) { return cvSlug(m.title) === slug; });
}


// ── Home SEO: WebSite SearchAction + FAQ (rich results / sitelinks)
function cvInjectHomeJsonLd() {
  try {
    var webEl = document.getElementById('cv-jsonld-website');
    if (!webEl) {
      webEl = document.createElement('script');
      webEl.type = 'application/ld+json';
      webEl.id = 'cv-jsonld-website';
      document.head.appendChild(webEl);
    }
    webEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      'name': 'CineNova',
      'url': 'https://www.cinenova.site/',
      'potentialAction': {
        '@type': 'SearchAction',
        'target': 'https://www.cinenova.site/?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    });

    var faqEl = document.getElementById('cv-jsonld-faq');
    if (!faqEl) {
      faqEl = document.createElement('script');
      faqEl.type = 'application/ld+json';
      faqEl.id = 'cv-jsonld-faq';
      document.head.appendChild(faqEl);
    }
    faqEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': [
        {
          '@type': 'Question',
          'name': 'How to download movies from CineNova?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Open any movie page on CineNova.site, choose 480p, 720p or 1080p quality, and use the direct download links. No signup required for free downloads when subscription is off.'
          }
        },
        {
          '@type': 'Question',
          'name': 'Does CineNova offer Bollywood and South Hindi movies?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Yes. CineNova has Bollywood, Hollywood Hindi dubbed, South Indian Hindi dubbed, dual audio, web series, animation and more — updated daily in HD.'
          }
        },
        {
          '@type': 'Question',
          'name': 'What video qualities are available?',
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': 'Most movies are available in 480p, 720p and 1080p HD. Some titles also include dual audio or higher quality when available.'
          }
        }
      ]
    });
  } catch (eFaq) {}
}

// ══════════════════════════════════════════════════════
// ── SEO DYNAMIC UPDATE — Movie modal ke liye ──
// ══════════════════════════════════════════════════════
var _cvDefaultSEO = {
  title:       'Free HD Movie Download 480p 720p 1080p | Bollywood Hollywood South | CineNova',
  desc:        'Download latest Bollywood, Hollywood Hindi dubbed & South Indian movies free in 480p, 720p, 1080p. Web series, dual audio & new releases daily on CineNova.site — direct links, no signup.',
  ogTitle:     'Free HD Movie Download 480p 720p 1080p | CineNova.site',
  ogDesc:      'Latest Bollywood, Hollywood Hindi dubbed & South movies free download. 480p 720p 1080p direct links. Updated daily.',
  ogImage:     'https://www.cinenova.site/og-image.png',
  ogUrl:       'https://www.cinenova.site/',
  ogType:      'website',
  twTitle:     'Free HD Movie Download | CineNova.site',
  twDesc:      'Bollywood, Hollywood Hindi dubbed & South movies free in HD. Direct download links daily.',
  twImage:     'https://www.cinenova.site/og-image.png',
  canonical:   'https://www.cinenova.site/',
  robots:      'index, follow'
};

function cvSetMeta(id, attr, val) {
  var el = document.getElementById(id);
  if (el) el.setAttribute(attr, val);
}

function cvUpdateSEO(m, slug) {
  var title     = m.title || 'Movie';
  var year      = m.year  ? ' (' + m.year + ')' : '';
  var quality   = m.quality ? ' [' + m.quality + ']' : '';
  var image     = m.thumbnail || _cvDefaultSEO.ogImage;

  // ✅ Firebase seoSlug use karo agar available ho — warna title se banao
  var finalSlug = m.seoSlug || slug;
  var pageUrl   = 'https://www.cinenova.site/movie/' + finalSlug;

  // ✅ Firebase seoTitle OR high-CTR auto title (Download + quality keywords)
  var catLab = '';
  try {
    if (m.category && typeof cvCategoryLabel === 'function') catLab = cvCategoryLabel(m.category) || '';
  } catch (eCat) {}
  var _qpSeo = '';
  try {
    var _qmSeo = String(m.quality || '').match(/\d{3,4}\s*p/i);
    if (_qmSeo) _qpSeo = _qmSeo[0].replace(/\s+/g, '').toUpperCase();
  } catch (eQ) {}
  var richTitle = m.seoTitle || (title + year + (_qpSeo ? ' ' + _qpSeo : '') + ' Full Movie Download | CineNova');
  if (!m.seoTitle && richTitle.length > 68) {
    richTitle = title + year + ' Full Movie Download | CineNova';
  }

  // ✅ Firebase seoDesc OR intent-rich description
  var desc = m.seoDesc
    || (m.description
          ? (m.description.substring(0, 140) + (m.description.length > 140 ? '...' : '') + ' Download free HD on CineNova.')
          : ('Download ' + title + year + ' full movie in 480p, 720p & 1080p free on CineNova.site. Direct links, ' + (catLab || 'HD') + ' — no signup.'));

  // ✅ Firebase seoKeywords — meta keywords tag update
  var keywords = m.seoKeywords || (title + (m.year ? ', ' + m.year : '') + (m.language ? ', ' + m.language : '') + ', free movie, cinenova');
  var kwEl = document.getElementById('cv-meta-keywords');
  if (!kwEl) {
    kwEl = document.createElement('meta');
    kwEl.setAttribute('name', 'keywords');
    kwEl.setAttribute('id', 'cv-meta-keywords');
    document.head.appendChild(kwEl);
  }
  kwEl.setAttribute('content', keywords);

  // Update document title
  document.title = richTitle;

  // Meta description
  cvSetMeta('cv-meta-desc', 'content', desc);

  // OG tags
  cvSetMeta('cv-og-type',  'content', 'video.movie');
  cvSetMeta('cv-og-url',   'content', pageUrl);
  cvSetMeta('cv-og-title', 'content', richTitle);
  cvSetMeta('cv-og-desc',  'content', desc);
  cvSetMeta('cv-og-image', 'content', image);

  // Twitter tags
  cvSetMeta('cv-tw-title', 'content', richTitle);
  cvSetMeta('cv-tw-desc',  'content', desc);
  cvSetMeta('cv-tw-image', 'content', image);

  // Canonical — seoSlug se sahi URL
  var canonEl = document.getElementById('cv-canonical');
  if (canonEl) canonEl.setAttribute('href', pageUrl);

  // Robots — Adult items kabhi index nahi hone chahiye (Google/crawlers)
  var _isAdultSEO = cvIsAdultItem(m);
  cvSetMeta('cv-robots', 'content', _isAdultSEO ? 'noindex, nofollow' : 'index, follow');
  cvSetMeta('cv-googlebot', 'content', _isAdultSEO ? 'noindex, nofollow' : 'index, follow');

  if (_isAdultSEO) {
    // Adult movie ke liye JSON-LD schema bhi skip — SEO surface minimum rakho
    var ldElAdult = document.getElementById('cv-jsonld-movie');
    if (ldElAdult) ldElAdult.textContent = '';
    var bcElAdult = document.getElementById('cv-jsonld-breadcrumb');
    if (bcElAdult) bcElAdult.textContent = '';
    return;
  }

  // JSON-LD Structured Data — Google Movie rich results (dateCreated + director fix)
  var jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    'name': title,
    'url': pageUrl,
    'description': desc,
    'image': image
  };

  // dateCreated / datePublished — ISO format (Google optional fields)
  // Priority: dateCreated > addedAt > addedDate > year-01-01
  function _cvIsoDate(v) {
    if (v == null || v === '') return null;
    try {
      if (typeof v === 'number' || /^\d{10,13}$/.test(String(v))) {
        var n = Number(v);
        if (n < 1e12) n *= 1000; // seconds → ms
        var d = new Date(n);
        if (!isNaN(d.getTime())) return d.toISOString();
      }
      var d2 = new Date(v);
      if (!isNaN(d2.getTime())) return d2.toISOString();
    } catch (e) {}
    return null;
  }
  var _created =
    _cvIsoDate(m.dateCreated) ||
    _cvIsoDate(m.addedAt) ||
    _cvIsoDate(m.addedDate) ||
    (m.year && /^\d{4}$/.test(String(m.year)) ? (String(m.year) + '-01-01T00:00:00.000Z') : null);
  var _published =
    _cvIsoDate(m.addedDate) ||
    _cvIsoDate(m.addedAt) ||
    _created;
  var _modified =
    _cvIsoDate(m.updatedDate) ||
    _cvIsoDate(m.updatedAt) ||
    _published;
  if (_created) jsonld['dateCreated'] = _created;
  if (_published) jsonld['datePublished'] = _published;
  if (_modified) jsonld['dateModified'] = _modified;

  // Rating scale fix
  if (m.rating) {
    var _rv = parseFloat(m.rating);
    if (!isNaN(_rv)) {
      if (_rv > 10) _rv = 10;
      if (_rv < 0)  _rv = 0;
      jsonld['aggregateRating'] = {
        '@type': 'AggregateRating',
        'ratingValue': String(_rv),
        'bestRating': '10',
        'worstRating': '0',
        'ratingCount': String(m.ratingCount || m.voteCount || 1)
      };
    }
  }
  if (m.genre)    jsonld['genre'] = m.genre;
  if (m.language) jsonld['inLanguage'] = m.language;
  if (m.seoKeywords) jsonld['keywords'] = m.seoKeywords;

  // Duration — support "142", "2h 10m", "2:10"
  if (m.duration) {
    var _ds = String(m.duration).trim();
    var _durMin = parseInt(_ds, 10);
    if (/^\d+$/.test(_ds) && _durMin > 0) {
      jsonld['duration'] = 'PT' + _durMin + 'M';
    } else {
      var _h = _ds.match(/(\d+)\s*h/i);
      var _min = _ds.match(/(\d+)\s*m/i);
      var _total = 0;
      if (_h) _total += parseInt(_h[1], 10) * 60;
      if (_min) _total += parseInt(_min[1], 10);
      if (!_total) {
        var _colon = _ds.match(/^(\d+):(\d+)/);
        if (_colon) _total = parseInt(_colon[1], 10) * 60 + parseInt(_colon[2], 10);
      }
      if (_total > 0) jsonld['duration'] = 'PT' + _total + 'M';
    }
  }

  // director — always Person objects when present
  if (m.director && String(m.director).trim()) {
    jsonld['director'] = String(m.director).split(/[,|\/]/).map(function(n){
      return { '@type': 'Person', 'name': n.trim() };
    }).filter(function(p){ return p.name; });
  }

  // actor — castList (panel) first, then cast string
  var _actors = [];
  if (m.castList && Array.isArray(m.castList) && m.castList.length) {
    _actors = m.castList.slice(0, 12).map(function(c){
      var nm = (typeof c === 'string') ? c : (c.name || c.n || '');
      return nm ? { '@type': 'Person', 'name': String(nm).trim() } : null;
    }).filter(Boolean);
  } else if (m.cast && String(m.cast).trim()) {
    _actors = String(m.cast).split(/[,|\/]/).slice(0, 12).map(function(n){
      return { '@type': 'Person', 'name': n.trim() };
    }).filter(function(p){ return p.name; });
  }
  if (_actors.length) jsonld['actor'] = _actors;

  if (m.contentRating) {
    jsonld['contentRating'] = m.contentRating;
  }
  jsonld['publisher'] = {
    '@type': 'Organization',
    'name': 'CineNova',
    'logo': { '@type': 'ImageObject', 'url': 'https://i.ibb.co/YFLDLSzS/cinenova-icon-512.png' }
  };

  var ldEl = document.getElementById('cv-jsonld-movie');
  if (ldEl) ldEl.textContent = JSON.stringify(jsonld);

  // BreadcrumbList — Home > Category > Movie Title
  // Google Search results mein breadcrumb trail dikhane ke liye (CTR behtar hoti hai)
  var bcItems = [
    { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://www.cinenova.site/' }
  ];
  if (m.category) {
    bcItems.push({
      '@type': 'ListItem',
      'position': 2,
      'name': m.category.charAt(0).toUpperCase() + m.category.slice(1),
      'item': (typeof cvBuildFilterUrl === 'function' ? ('https://www.cinenova.site' + cvBuildFilterUrl(String(m.category||'').toLowerCase(), false)) : ('https://www.cinenova.site/category/' + encodeURIComponent(String(m.category||'').toLowerCase().replace(/_/g,'-'))))
    });
  }
  bcItems.push({
    '@type': 'ListItem',
    'position': bcItems.length + 1,
    'name': title,
    'item': pageUrl
  });
  var breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': bcItems
  };
  var bcEl = document.getElementById('cv-jsonld-breadcrumb');
  if (bcEl) bcEl.textContent = JSON.stringify(breadcrumbLd);
}

// Category pages ke liye — Worker (bots ke liye) already unique SEO deta
// hai in 5 categories ko; ye function real users/JS-rendering crawlers ke
// liye bhi client-side pe wahi consistency maintain karta hai (title,
// canonical, meta description) jab user pill click kare.
var CV_CAT_SEO = { hollywood: 'Hollywood', hollywood_dubbed: 'Hollywood Hindi', bollywood: 'Bollywood', tollywood: 'Tollywood', animation: 'Animated', webseries: 'Web-Series', kdrama: 'K-Drama', dual_audio: 'Dual Audio', hindi_dubbed: 'Hindi Dubbed', south: 'South Indian', tamil: 'Tamil', telugu: 'Telugu', south_hindi: 'South Hindi Dubbed', adult: 'Adult Movies', 'group:adult': 'Adult Movies', short_films: 'Adult Short Film', philippines: 'Philippines Movies', hot_short_hindi: 'Hot Short Movies Hindi Dubbed', adult_hindi: 'Adult Hindi', adult_english: 'Adult English', hot_series: 'Hot Series', vivamax: 'Vivamax' };
function cvUpdateCategorySEO(cat, isGenre) {
  if (isGenre || cat === 'all' || !CV_CAT_SEO[cat]) { cvResetSEO(); return; }
  var label = CV_CAT_SEO[cat];
  var pageUrl = 'https://www.cinenova.site' + ((typeof cvBuildFilterUrl === 'function') ? cvBuildFilterUrl(cat, false) : ('/category/' + encodeURIComponent(String(cat).replace(/_/g,'-'))));
  var richTitle = label + ' Movies - Free HD Download | CineNova';
  var desc = 'Watch and download the latest ' + label + ' movies in HD for free on CineNova. New releases added daily, no login or subscription required.';
  document.title = richTitle;
  cvSetMeta('cv-meta-desc', 'content', desc);
  cvSetMeta('cv-og-type',  'content', 'website');
  cvSetMeta('cv-og-url',   'content', pageUrl);
  cvSetMeta('cv-og-title', 'content', richTitle);
  cvSetMeta('cv-og-desc',  'content', desc);
  cvSetMeta('cv-tw-title', 'content', richTitle);
  cvSetMeta('cv-tw-desc',  'content', desc);
  var canonEl = document.getElementById('cv-canonical');
  if (canonEl) canonEl.setAttribute('href', pageUrl);
  cvSetMeta('cv-robots', 'content', 'index, follow');
  cvSetMeta('cv-googlebot', 'content', 'index, follow');
}

function cvResetSEO() {
  document.title = _cvDefaultSEO.title;
  cvSetMeta('cv-meta-desc', 'content', _cvDefaultSEO.desc);
  if (typeof cvInjectHomeJsonLd === 'function') cvInjectHomeJsonLd();
  cvSetMeta('cv-og-type',   'content', _cvDefaultSEO.ogType);
  cvSetMeta('cv-og-url',    'content', _cvDefaultSEO.ogUrl);
  cvSetMeta('cv-og-title',  'content', _cvDefaultSEO.ogTitle);
  cvSetMeta('cv-og-desc',   'content', _cvDefaultSEO.ogDesc);
  cvSetMeta('cv-og-image',  'content', _cvDefaultSEO.ogImage);
  cvSetMeta('cv-tw-title',  'content', _cvDefaultSEO.twTitle);
  cvSetMeta('cv-tw-desc',   'content', _cvDefaultSEO.twDesc);
  cvSetMeta('cv-tw-image',  'content', _cvDefaultSEO.twImage);
  var canonEl = document.getElementById('cv-canonical');
  if (canonEl) canonEl.setAttribute('href', _cvDefaultSEO.canonical);
  cvSetMeta('cv-robots', 'content', _cvDefaultSEO.robots);
  cvSetMeta('cv-googlebot', 'content', _cvDefaultSEO.robots);
  var ldEl = document.getElementById('cv-jsonld-movie');
  if (ldEl) ldEl.textContent = '';
  var bcEl = document.getElementById('cv-jsonld-breadcrumb');
  if (bcEl) bcEl.textContent = '';
}




// ══════════════════════════════════════════════════
// URL PARAMETER CATEGORY HANDLER (footer links fix)
// ══════════════════════════════════════════════════
(function() {
  function activateCatFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var cat = params.get('cat');
      if (!cat) return;
      cat = cat.toLowerCase();
      // Normalize sci-fi -> scifi for URL compatibility
      if (cat === 'sci-fi') cat = 'scifi';
      // Wait for pills and data to be ready
      var attempts = 0;
      var interval = setInterval(function() {
        attempts++;
        var pill = document.querySelector('.cv-pill[data-cat="' + cat + '"]');
        if (pill) {
          clearInterval(interval);
          pill.click();
          // Scroll to grid
          var grid = document.getElementById('cv-grid');
          if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (attempts > 30) clearInterval(interval);
      }, 400);
    } catch(e) {}
  }
  // Run after page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(activateCatFromUrl, 800);
    });
  } else {
    setTimeout(activateCatFromUrl, 800);
  }
})();


//]]>

/* === script === */
//<![CDATA[
document.getElementById('cvf-year').textContent=new Date().getFullYear();
//]]>

/* === script === */
//<![CDATA[
(function(){
  var _plyrLoaded = false;
  var _plyrLoading = false;
  var _plyrCallbacks = [];
  function loadPlyr(cb){
    if(_plyrLoaded){ if(cb) cb(); return; }
    if(cb) _plyrCallbacks.push(cb);
    if(_plyrLoading) return;
    _plyrLoading = true;
    var s = document.createElement('script');
    s.src = 'https://cdn.plyr.io/3.7.8/plyr.polyfilled.js';
    s.onload = function(){
      _plyrLoaded = true;
      var cbs = _plyrCallbacks; _plyrCallbacks = [];
      cbs.forEach(function(fn){ try { fn(); } catch(e){} });
    };
    document.head.appendChild(s);
  }
  // Override playVideo to use Plyr (already warm by the time user clicks, in most cases)
  var _origPlay = window.playVideo;
  if(typeof _origPlay === 'function'){
    window.playVideo = function(url, title){
      loadPlyr(function(){ _origPlay(url, title); });
    };
  }
  // ── Warm up Plyr in the background as soon as the browser is idle,
  //    so it's already cached/ready before the user taps play — this
  //    removes the network-wait lag on the FIRST video open. ──
  var warm = function(){ loadPlyr(); };
  if ('requestIdleCallback' in window) {
    requestIdleCallback(warm, { timeout: 4000 });
  } else {
    setTimeout(warm, 2000);
  }
})();
//]]>

/* === script === */
//<![CDATA[
// ── MASTER PRO: NAV Scroll Effect ──
(function(){
  var nav = document.getElementById('cv-nav');
  if(!nav) return;
  var _navRaf = false;
  window.addEventListener('scroll', function(){
    if (_navRaf) return;
    _navRaf = true;
    requestAnimationFrame(function() {
      _navRaf = false;
      if(window.scrollY > 50){
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }, {passive:true});
})();
//]]>

/* === script === */
(function(){
  var btn = document.getElementById('cv-back-top');
  if(!btn) return;
  var raf = false;
  window.addEventListener('scroll', function(){
    if(raf) return;
    raf = true;
    requestAnimationFrame(function(){
      raf = false;
      if(window.scrollY > 700) btn.classList.add('show');
      else btn.classList.remove('show');
    });
  }, {passive:true});
})();

/* === cv-boot-ready === */
(function(){
  function ready(){
    try{
      document.body.classList.remove('cv-booting');
      document.body.classList.add('cv-ready');
    }catch(e){}
  }
  if(document.readyState==='complete') ready();
  else window.addEventListener('load', ready);
  setTimeout(ready, 1200);
})();

/* === cv-perf-scroll === */
(function(){
  var t = null;
  window.addEventListener('scroll', function(){
    document.body.classList.add('cv-scrolling');
    if (t) clearTimeout(t);
    t = setTimeout(function(){ document.body.classList.remove('cv-scrolling'); }, 120);
  }, { passive: true });
})();

/* === cv-load-safety === */
(function(){
  function hide(){
    try {
      var b = document.getElementById('cv-load-bar');
      if (b) b.classList.remove('show');
      if (typeof showLoadingMore === 'function') showLoadingMore(false);
    } catch(e) {}
  }
  setTimeout(hide, 12000);
  setTimeout(hide, 20000);
})();




/* === cv-account-dashboard === */
(function(){
  function injectAccCss() {
    if (document.getElementById('cv-acc-css')) return;
    var s = document.createElement('style');
    s.id = 'cv-acc-css';
    s.textContent = ''
      + '#cv-nav{display:flex;align-items:center;gap:6px;}'
      + '#cv-logo{flex:1 1 auto;min-width:0;overflow:hidden;}'
      + '#cv-nav-icons-wrap{display:flex!important;align-items:center;gap:6px;flex:0 0 auto;margin-left:auto;}'
      + '#cv-account-btn{width:34px!important;height:34px!important;min-width:34px!important;min-height:34px!important;'
      + 'border-radius:50%!important;border:1px solid rgba(255,255,255,0.14)!important;background:#1a1a1a!important;'
      + 'color:#fff!important;cursor:pointer!important;display:inline-flex!important;align-items:center!important;'
      + 'justify-content:center!important;overflow:hidden!important;padding:0!important;flex-shrink:0!important;'
      + 'visibility:visible!important;opacity:1!important;z-index:5!important;}'
      + '#cv-account-btn img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;}';
    document.head.appendChild(s);
  }

  function ensureNavBtn() {
    injectAccCss();
    var btn = document.getElementById('cv-account-btn');
    if (btn) return btn;
    btn = document.createElement('button');
    btn.id = 'cv-account-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Account');
    btn.title = 'Account';
    btn.innerHTML = '<span style="font-size:0.9rem;line-height:1;">👤</span>';
    btn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      cvOpenAccountPanel();
    };
    var icons = document.getElementById('cv-nav-icons-wrap');
    if (icons) {
      icons.appendChild(btn);
      return btn;
    }
    var nav = document.getElementById('cv-nav');
    if (nav) nav.appendChild(btn);
    return btn;
  }

  function setBtnUser(user) {
    var btn = ensureNavBtn();
    if (!btn) return;
    if (user && user.photoURL) {
      btn.innerHTML = '<img src="' + String(user.photoURL).replace(/"/g, '') + '" alt=""/>';
      btn.title = user.displayName || user.email || 'Account';
    } else if (user) {
      var ch = (user.displayName || user.email || 'U').charAt(0).toUpperCase();
      btn.innerHTML = '<span style="font-weight:800;font-size:0.9rem;">' + ch + '</span>';
      btn.title = user.displayName || user.email || 'Account';
    } else {
      btn.innerHTML = '<span style="font-size:0.9rem;line-height:1;">👤</span>';
      btn.title = 'Login';
    }
  }

  function fmtDate(ts) {
    if (!ts) return '—';
    try {
      var d = new Date(Number(ts));
      if (isNaN(d.getTime())) return '—';
      return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })
        + ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return '—'; }
  }

  function daysLeft(exp) {
    var n = Number(exp || 0) - Date.now();
    if (n <= 0) return 0;
    return Math.ceil(n / 86400000);
  }

  window.cvOpenAccountPanel = function() {
    var old = document.getElementById('cv-account-panel');
    if (old) old.remove();
    ensureNavBtn();
    cvEnsureFirebaseAuth(function() {
      var user = null;
      try { user = firebase.auth().currentUser; } catch (e) {}
      var panel = document.createElement('div');
      panel.id = 'cv-account-panel';
      panel.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:12px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);';
      var box = document.createElement('div');
      box.style.cssText = 'width:100%;max-width:400px;background:#141414;border:1px solid #333;border-radius:16px;padding:20px;max-height:90vh;overflow:auto;box-shadow:0 24px 80px rgba(0,0,0,.6);';

      if (!user) {
        box.innerHTML = ''
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">'
          + '<b style="font-size:1.08rem;">Account</b>'
          + '<button type="button" id="cv-acc-x" style="background:#222;border:0;color:#aaa;width:34px;height:34px;border-radius:10px;cursor:pointer;">✕</button></div>'
          + '<p style="color:#9ca3af;font-size:0.86rem;line-height:1.5;margin:0 0 14px;">Google se login karein — watchlist sync aur account dashboard ke liye.</p>'
          + '<button type="button" id="cv-acc-google" style="width:100%;padding:13px;background:#e50914;color:#fff;border:0;border-radius:12px;font-weight:800;cursor:pointer;">🔐 Continue with Google</button>';
        panel.appendChild(box);
        document.body.appendChild(panel);
        document.getElementById('cv-acc-x').onclick = function(){ panel.remove(); };
        panel.onclick = function(e){ if (e.target === panel) panel.remove(); };
        document.getElementById('cv-acc-google').onclick = function() {
          var provider = new firebase.auth.GoogleAuthProvider();
          firebase.auth().signInWithPopup(provider).then(function(res) {
            var u = res.user;
            if (u && db) {
              db.ref('users/' + u.uid).update({
                email: u.email || '', name: u.displayName || '', photo: u.photoURL || '', lastLogin: Date.now()
              }).catch(function(){});
            }
            setBtnUser(u);
            panel.remove();
            cvOpenAccountPanel();
          }).catch(function(err){ alert('Login fail: ' + (err.message || err)); });
        };
        return;
      }

      box.innerHTML = ''
        + '<style>'
        + '#cv-account-panel .cv-dash{font-family:inherit;}'
        + '#cv-account-panel .cv-dash-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;}'
        + '#cv-account-panel .cv-dash-h h3{margin:0;font-size:1.15rem;font-weight:800;letter-spacing:-0.02em;}'
        + '#cv-account-panel .cv-dash-x{background:rgba(255,255,255,.08);border:0;color:#ccc;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:1.1rem;}'
        + '#cv-account-panel .cv-dash-user{display:flex;gap:14px;align-items:center;margin-bottom:18px;}'
        + '#cv-account-panel .cv-dash-av{width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid #e50914;background:#222;}'
        + '#cv-account-panel .cv-dash-av-f{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#e50914,#7f1d1d);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.3rem;border:2px solid #e50914;}'
        + '#cv-account-panel .cv-dash-name{font-weight:800;font-size:1rem;}'
        + '#cv-account-panel .cv-dash-mail{font-size:0.78rem;color:#888;margin-top:2px;word-break:break-all;}'
        + '#cv-account-panel .cv-dash-card{background:linear-gradient(145deg,#1a1a1a,#141414);border:1px solid #2a2a2a;border-radius:16px;padding:16px;margin-bottom:12px;}'
        + '#cv-account-panel .cv-dash-status{display:inline-flex;align-items:center;gap:6px;font-size:0.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:4px 10px;border-radius:999px;margin-bottom:12px;}'
        + '#cv-account-panel .cv-dash-status.on{background:rgba(74,222,128,.15);color:#4ade80;}'
        + '#cv-account-panel .cv-dash-status.off{background:rgba(251,191,36,.12);color:#fbbf24;}'
        + '#cv-account-panel .cv-dash-metrics{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;}'
        + '#cv-account-panel .cv-dash-m{background:#0c0c0c;border-radius:12px;padding:12px;text-align:center;}'
        + '#cv-account-panel .cv-dash-m b{display:block;font-size:1.25rem;font-weight:900;}'
        + '#cv-account-panel .cv-dash-m span{font-size:0.68rem;color:#888;}'
        + '#cv-account-panel .cv-dash-meta{font-size:0.78rem;color:#999;line-height:1.5;margin-top:10px;}'
        + '#cv-account-panel .cv-dash-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}'
        + '#cv-account-panel .cv-dash-btn{width:100%;padding:13px;border:0;border-radius:12px;font-weight:800;cursor:pointer;font-size:0.9rem;margin-bottom:8px;}'
        + '#cv-account-panel .cv-dash-btn.primary{background:#e50914;color:#fff;}'
        + '#cv-account-panel .cv-dash-btn.ghost{background:transparent;color:#ccc;border:1px solid #333;}'
        + '</style>'
        + '<div class="cv-dash">'
        + '<div class="cv-dash-h"><h3>My account</h3><button type="button" class="cv-dash-x" id="cv-acc-x" aria-label="Close">×</button></div>'
        + '<div class="cv-dash-user">'
        + (user.photoURL
            ? '<img class="cv-dash-av" src="' + String(user.photoURL).replace(/"/g, '') + '" alt=""/>'
            : '<div class="cv-dash-av-f">' + String((user.displayName || user.email || 'U').charAt(0)).toUpperCase() + '</div>')
        + '<div><div class="cv-dash-name"></div><div class="cv-dash-mail"></div></div></div>'
        + '<div id="cv-acc-subbox" class="cv-dash-card">Loading plan…</div>'
        + '<div id="cv-acc-stats" class="cv-dash-stats"></div>'
        + '<button type="button" class="cv-dash-btn primary" id="cv-acc-plans" style="display:none;">Manage membership</button>'
        + '<button type="button" class="cv-dash-btn ghost" id="cv-acc-logout">Sign out</button>'
        + '</div>';
      panel.appendChild(box);
      document.body.appendChild(panel);
      try {
        var nm = box.querySelector('.cv-dash-name');
        var em = box.querySelector('.cv-dash-mail');
        if (nm) nm.textContent = user.displayName || 'Member';
        if (em) em.textContent = user.email || '';
      } catch (eN) {}
      document.getElementById('cv-acc-x').onclick = function(){ panel.remove(); };
      panel.onclick = function(e){ if (e.target === panel) panel.remove(); };
      document.getElementById('cv-acc-logout').onclick = function() {
        firebase.auth().signOut().then(function(){ setBtnUser(null); panel.remove(); });
      };

      var plansBtn = document.getElementById('cv-acc-plans');
      plansBtn.onclick = function() {
        panel.remove();
        cvLoadSubSettings(function(cfg) {
          cvShowSubModal(cfg || { enabled: true, plans: {} }, user, 'subscribe');
        });
      };

      function fmtDate(ts) {
        if (!ts) return '—';
        try {
          var d = new Date(typeof ts === 'number' ? ts : Date.parse(ts));
          if (isNaN(d.getTime())) return '—';
          return d.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        } catch (e) { return '—'; }
      }
      function daysLeft(exp) {
        if (!exp) return 0;
        var n = Math.ceil((exp - Date.now()) / 86400000);
        return n > 0 ? n : 0;
      }

      cvLoadSubSettings(function(cfg) {
        var subOn = !!(cfg && cfg.enabled);
        cvFetchUserSub(user.uid, function(sub) {
          var el = document.getElementById('cv-acc-subbox');
          if (!el) return;
          if (!subOn) {
            el.innerHTML = '<div style="color:#9ca3af;line-height:1.45;">You are signed in. Browse freely — watchlist stays synced.</div>';
            plansBtn.style.display = 'none';
          } else if (cvIsSubActive(sub)) {
            var left = daysLeft(sub.expiresAt);
            var planDays = sub.durationDays || sub.days || '';
            var planLabel = sub.planLabel || sub.plan || 'Plan';
            el.innerHTML = ''
              + '<div class="cv-dash-status on">● Active membership</div>'
              + '<div style="font-size:1.05rem;font-weight:800;margin-bottom:4px;">' + String(planLabel).replace(/</g,'') + (planDays ? ' · ' + planDays + ' days' : '') + '</div>'
              + '<div class="cv-dash-metrics">'
              + '<div class="cv-dash-m"><b style="color:#4ade80;">' + left + '</b><span>Days left</span></div>'
              + '<div class="cv-dash-m"><b style="color:#fbbf24;font-size:0.82rem;line-height:1.3;">' + fmtDate(sub.expiresAt) + '</b><span>Expires</span></div>'
              + '</div>'
              + '<div class="cv-dash-meta">Activated ' + fmtDate(sub.activatedAt || sub.startedAt || sub.updatedAt) + '</div>';
            plansBtn.style.display = 'block';
            plansBtn.textContent = 'Renew membership';
          } else {
            el.innerHTML = ''
              + '<div class="cv-dash-status off">○ No active plan</div>'
              + '<div style="color:#bbb;line-height:1.45;font-size:0.88rem;">Subscribe to watch online and download movies.</div>';
            plansBtn.style.display = 'block';
            plansBtn.textContent = 'Choose a plan';
          }
        });

        if (!db) return;
        db.ref('users/' + user.uid + '/stats').once('value').then(function(snap) {
          var st = snap.val() || {};
          var boxS = document.getElementById('cv-acc-stats');
          if (!boxS) return;
          var dl = st.downloads || 0;
          var wt = st.watches || 0;
          boxS.innerHTML = ''
            + '<div class="cv-dash-m" style="background:#1a1a1a;border:1px solid #2a2a2a;"><b>' + dl + '</b><span>Downloads</span></div>'
            + '<div class="cv-dash-m" style="background:#1a1a1a;border:1px solid #2a2a2a;"><b>' + wt + '</b><span>Watches</span></div>';
        }).catch(function(){});
      });
    });
  };

  
// ── PWA: service worker + install (native prompt only) ──
var _cvDeferredPrompt = null;
function cvIsStandalone() {
  try {
    return window.matchMedia('(display-mode: standalone)').matches
      || window.navigator.standalone === true;
  } catch (e) { return false; }
}
function cvIsIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent || '')
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

// ══════════════════════════════════
// PWA PUSH NOTIFICATIONS
// ══════════════════════════════════
var CV_VAPID_PUBLIC = 'BCiDd5W1rb4clSzLDfizpj1GLfzdlKFVPFiraGRS5LAE0_6JmtUitgySwkkCtD46UhuA7mpDttOu694p43Drwuc';
var _cvPushReady = false;
var _cvLastPushTs = 0;

function cvUrlBase64ToUint8Array(base64String) {
  var padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  var base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  var raw = atob(base64);
  var arr = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr;
}

function cvPushSupported() {
  return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
}

function cvPushPermission() {
  try { return Notification.permission; } catch (e) { return 'denied'; }
}

function cvSavePushSub(sub) {
  if (!db || !sub) return;
  try {
    var json = sub.toJSON ? sub.toJSON() : { endpoint: sub.endpoint };
    var key = btoa(json.endpoint || '').replace(/[^a-zA-Z0-9]/g, '').substring(0, 40);
    if (!key) key = String(Date.now());
    db.ref('pushSubs/' + key).set({
      endpoint: json.endpoint || '',
      keys: json.keys || {},
      expirationTime: json.expirationTime || null,
      ua: (navigator.userAgent || '').substring(0, 200),
      ts: Date.now()
    }).catch(function() {});
    try { localStorage.setItem('cv_push_on', '1'); } catch (e) {}
  } catch (e2) {}
}

function cvSubscribePush() {
  if (!cvPushSupported()) return Promise.reject(new Error('unsupported'));
  return navigator.serviceWorker.ready.then(function(reg) {
    return reg.pushManager.getSubscription().then(function(existing) {
      if (existing) {
        cvSavePushSub(existing);
        return existing;
      }
      return reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: cvUrlBase64ToUint8Array(CV_VAPID_PUBLIC)
      }).then(function(sub) {
        cvSavePushSub(sub);
        return sub;
      });
    });
  });
}

function cvRequestPushPermission(fromUser) {
  if (!cvPushSupported()) {
    if (fromUser) try { alert('Push is not supported on this browser'); } catch (e) {}
    return Promise.resolve(false);
  }
  var p = cvPushPermission();
  if (p === 'denied') {
    if (fromUser) try { alert('Notifications blocked — browser settings se Allow karo'); } catch (e) {}
    return Promise.resolve(false);
  }
  var ask = (p === 'granted') ? Promise.resolve('granted') : Notification.requestPermission();
  return ask.then(function(perm) {
    if (perm !== 'granted') return false;
    return cvSubscribePush().then(function() {
      _cvPushReady = true;
      cvHidePushBanner();
      cvListenPushBroadcast();
      return true;
    }).catch(function() { return false; });
  });
}

function cvShowPushBanner() {
  if (!cvPushSupported()) return;
  if (cvPushPermission() === 'granted') return;
  if (cvPushPermission() === 'denied') return;
  try { if (localStorage.getItem('cv_push_banner_dismiss') === '1') return; } catch (e) {}
  if (document.getElementById('cv-push-banner')) return;
  var el = document.createElement('div');
  el.id = 'cv-push-banner';
  el.innerHTML = '<div class="cv-push-inner">'
    + '<div class="cv-push-txt"><b>🔔 New movie alerts</b><span>Allow notifications — nayi movies turant pata chalain</span></div>'
    + '<button type="button" class="cv-push-yes" id="cv-push-yes">Allow</button>'
    + '<button type="button" class="cv-push-no" id="cv-push-no" aria-label="Close">✕</button>'
    + '</div>';
  document.body.appendChild(el);
  document.getElementById('cv-push-yes').onclick = function() {
    cvRequestPushPermission(true);
  };
  document.getElementById('cv-push-no').onclick = function() {
    try { localStorage.setItem('cv_push_banner_dismiss', '1'); } catch (e) {}
    cvHidePushBanner();
  };
}

function cvHidePushBanner() {
  var el = document.getElementById('cv-push-banner');
  if (el) el.remove();
}

function cvShowLocalNotification(payload) {
  if (cvPushPermission() !== 'granted') return;
  var p = payload || {};
  navigator.serviceWorker.ready.then(function(reg) {
    if (reg.active) {
      reg.active.postMessage({ type: 'SHOW_NOTIFICATION', payload: p });
    } else {
      reg.showNotification(p.title || 'CineNova', {
        body: p.body || '',
        icon: p.icon || 'https://i.ibb.co/2Y8SwSfn/cinenova-icon-192.png',
        data: { url: p.url || 'https://www.cinenova.site/' },
        tag: p.tag || 'cinenova-local'
      });
    }
  }).catch(function() {});
}

function cvListenPushBroadcast() {
  if (!db || window._cvPushListen) return;
  window._cvPushListen = true;
  try { _cvLastPushTs = parseInt(localStorage.getItem('cv_last_push_ts') || '0', 10) || 0; } catch (e) {}
  db.ref('pushBroadcast').limitToLast(3).on('child_added', function(snap) {
    var v = snap.val() || {};
    var ts = v.ts || 0;
    if (ts && ts <= _cvLastPushTs) return;
    if (ts) {
      _cvLastPushTs = ts;
      try { localStorage.setItem('cv_last_push_ts', String(ts)); } catch (e2) {}
    }
    if (cvPushPermission() !== 'granted') return;
    // Skip very old (page load history)
    if (ts && (Date.now() - ts > 120000) && !v.force) return;
    cvShowLocalNotification({
      title: v.title || 'CineNova',
      body: v.body || 'New update on CineNova',
      url: v.url || 'https://www.cinenova.site/',
      icon: v.icon || 'https://i.ibb.co/2Y8SwSfn/cinenova-icon-192.png',
      tag: v.tag || ('cv-' + (snap.key || ts))
    });
  });
}

function cvInitPush() {
  if (!cvPushSupported()) return;
  if (cvPushPermission() === 'granted') {
    cvSubscribePush().then(function() {
      _cvPushReady = true;
      cvListenPushBroadcast();
    }).catch(function() {});
  } else {
    // Soft banner after short delay (not aggressive)
    setTimeout(function() { try { cvShowPushBanner(); } catch (e) {} }, 12000);
  }
}


function cvRegisterPWA() {
  try {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).then(function(reg) {
      try { if (reg && reg.update) reg.update(); } catch (eU) {}
      try { setTimeout(cvInitPush, 1500); } catch (eP) {}
    }).catch(function() {});
  } catch (eSw) {}
}
function cvRemovePwaBanner() {
  var b = document.getElementById('cv-pwa-banner');
  if (b) b.remove();
}
function cvShowPwaInstallBanner() {
  try {
    if (cvIsStandalone()) return;
    if (localStorage.getItem('cv_pwa_dismiss') === '1') return;
    if (document.getElementById('cv-pwa-banner')) return;

    // Android/Desktop: sirf jab Chrome native install event de
    // iOS: always show Add to Home instructions (no beforeinstallprompt)
    if (!_cvDeferredPrompt && !cvIsIOS()) return;

    var bar = document.createElement('div');
    bar.id = 'cv-pwa-banner';
    bar.setAttribute('role', 'dialog');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:10px;padding:12px 14px;background:#1a1a1a;border:1px solid #333;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,0.5);font-family:inherit;color:#eee;';

    if (cvIsIOS() && !_cvDeferredPrompt) {
      bar.innerHTML = '<img src="https://i.ibb.co/2Y8SwSfn/cinenova-icon-192.png" width="40" height="40" alt="" style="border-radius:8px;flex-shrink:0"/>'
        + '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:0.9rem">Add CineNova to Home</div>'
        + '<div style="font-size:0.72rem;color:#aaa;margin-top:2px;line-height:1.35">Share (□↑) → <b>Add to Home Screen</b></div></div>'
        + '<button type="button" id="cv-pwa-dismiss-btn" style="background:rgba(255,255,255,0.08);border:0;color:#ccc;border-radius:8px;padding:8px 12px;font-weight:600;cursor:pointer;font-size:0.8rem">OK</button>';
      document.body.appendChild(bar);
      document.getElementById('cv-pwa-dismiss-btn').onclick = function() {
        try { localStorage.setItem('cv_pwa_dismiss', '1'); } catch (e) {}
        cvRemovePwaBanner();
      };
      return;
    }

    bar.innerHTML = '<img src="https://i.ibb.co/2Y8SwSfn/cinenova-icon-192.png" width="40" height="40" alt="" style="border-radius:8px;flex-shrink:0"/>'
      + '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:0.9rem">Install CineNova App</div>'
      + '<div style="font-size:0.72rem;color:#aaa;margin-top:2px">Home screen pe real app icon</div></div>'
      + '<button type="button" id="cv-pwa-install-btn" style="background:#e50914;color:#fff;border:0;border-radius:8px;padding:10px 14px;font-weight:700;cursor:pointer;font-size:0.82rem;white-space:nowrap">Install</button>'
      + '<button type="button" id="cv-pwa-dismiss-btn" aria-label="Close" style="background:transparent;border:0;color:#888;font-size:1.25rem;cursor:pointer;padding:4px 6px;line-height:1">×</button>';
    document.body.appendChild(bar);

    document.getElementById('cv-pwa-dismiss-btn').onclick = function() {
      try { localStorage.setItem('cv_pwa_dismiss', '1'); } catch (e) {}
      cvRemovePwaBanner();
    };

    document.getElementById('cv-pwa-install-btn').onclick = function() {
      var btn = document.getElementById('cv-pwa-install-btn');
      if (!_cvDeferredPrompt) {
        // Event expire / missing — user ko Chrome menu batao
        var tip = bar.querySelector('div div:last-child');
        if (tip) tip.innerHTML = 'Chrome <b>⋮</b> → <b>Install app</b> pe click karo';
        if (btn) { btn.textContent = 'OK'; btn.onclick = function(){ cvRemovePwaBanner(); }; }
        return;
      }
      var promptEvent = _cvDeferredPrompt;
      _cvDeferredPrompt = null; // can only use once
      if (btn) { btn.disabled = true; btn.textContent = '...'; }
      try {
        promptEvent.prompt();
        Promise.resolve(promptEvent.userChoice).then(function(choice) {
          var outcome = choice && choice.outcome;
          if (outcome === 'accepted') {
            try { localStorage.setItem('cv_pwa_dismiss', '1'); } catch (e2) {}
            cvRemovePwaBanner();
          } else {
            // User dismissed native dialog — allow later via menu
            if (btn) {
              btn.disabled = false;
              btn.textContent = 'Install';
            }
            var tip2 = bar.querySelector('div div:last-child');
            if (tip2) tip2.textContent = 'Cancel hua — Chrome ⋮ → Install app se try karo';
          }
        }).catch(function() {
          if (btn) { btn.disabled = false; btn.textContent = 'Install'; }
        });
      } catch (ePrompt) {
        if (btn) { btn.disabled = false; btn.textContent = 'Install'; }
        var tip3 = bar.querySelector('div div:last-child');
        if (tip3) tip3.innerHTML = 'Chrome <b>⋮</b> → <b>Install app</b>';
      }
    };
  } catch (eB) {}
}

// MUST listen early — before SW delay
window.addEventListener('beforeinstallprompt', function(e) {
  e.preventDefault();
  _cvDeferredPrompt = e;
  // Clear old dismiss so banner can show when Chrome is ready
  try { if (localStorage.getItem('cv_pwa_dismiss') === '1') { /* keep dismissed */ } } catch (eD) {}
  setTimeout(cvShowPwaInstallBanner, 800);
});
window.addEventListener('appinstalled', function() {
  _cvDeferredPrompt = null;
  try { localStorage.setItem('cv_pwa_dismiss', '1'); } catch (e) {}
  cvRemovePwaBanner();
  try { if (typeof toast === 'function') toast('✅ CineNova install ho gaya'); } catch (eT) {}
});
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(cvRegisterPWA, 600);
    // iOS only — show add tip once
    setTimeout(function() {
      if (cvIsIOS() && !cvIsStandalone()) cvShowPwaInstallBanner();
    }, 5000);
  });
} else {
  setTimeout(cvRegisterPWA, 600);
  setTimeout(function() {
    if (cvIsIOS() && !cvIsStandalone()) cvShowPwaInstallBanner();
  }, 5000);
}


function boot() {
    injectAccCss();
    ensureNavBtn();
    try {
      cvEnsureFirebaseAuth(function() {
        try {
          firebase.auth().onAuthStateChanged(function(user) {
            ensureNavBtn();
            setBtnUser(user || null);
          });
        } catch (e) {
          ensureNavBtn();
        }
      });
    } catch (e2) {
      ensureNavBtn();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 800);
  setTimeout(boot, 2500);
})();

/* ═══════════════════════════════════════════════════════════════
   CineNova — FULL VISITOR ACTIVITY TRACKER
   Is poore code ko main.js ke BILKUL END me paste karein (purane code
   me kuch change nahi karna). Ye existing functions ko wrap karta hai.
   Panel ke "Abhi Kon Kya Kar Raha Hai" + "Live Activity Feed" me dikhega.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var SESS_CAP = 150;          // ek visitor ke max feed events (spam se bachao)
  var fed = 0, lastSig = {};

  var LABEL = {
    page: '🏠 Page', cat: '📂 Category', search: '🔍 Search', movie: '🎬 Movie page',
    watch: '▶️ Watch Now', download: '📥 Download', trailer: '🎞 Trailer', share: '📤 Share',
    comment: '💬 Comment', rate: '⭐ Rating', request: '📝 Movie request', report: '⚠️ Report',
    list: '🔖 My List', adult: '🔞 Adult gate', account: '👤 Account', sub: '💎 Subscription',
    contact: '📩 Contact form', tab: '👀 Tab', pwa: '📲 App install', paging: '📄 Page'
  };

  function clean(s, n) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().substring(0, n || 100); }
  function movieTitle(key) {
    try {
      var m = (window.allData || []).filter(function (x) { return x && x._key === key; })[0];
      if (m && m.title) return m.title;
    } catch (e) {}
    return (window._cvCurrentKey === key && window._cvCurrentTitle) ? window._cvCurrentTitle : '';
  }

  // Location (country/city) — ek hi baar per session, sessionStorage me cache
  function ensureGeo() {
    try {
      if (window._cvGeo && window._cvGeo.country) return;
      var c = sessionStorage.getItem('cv_geo');
      if (c) { window._cvGeo = JSON.parse(c); return; }
      fetch('https://ipwho.is/').then(function (r) { return r.json(); }).then(function (g) {
        if (g && g.success !== false) {
          window._cvGeo = { country: g.country || 'Unknown', city: g.city || 'Unknown' };
          try { sessionStorage.setItem('cv_geo', JSON.stringify(window._cvGeo)); } catch (e) {}
        }
      }).catch(function () {});
    } catch (e) {}
  }

  /* type = LABEL ki key, detail = chhoti detail, presenceOnly = feed me mat likho */
  window.cvAct = function (type, detail, presenceOnly) {
    try {
      if (typeof db === 'undefined' || !db) return;
      detail = clean(detail, 100);
      var now = Date.now(), sig = type + '|' + detail;
      if (lastSig[sig] && now - lastSig[sig] < 5000) return;   // duplicate rok do
      lastSig[sig] = now;
      try { if (typeof cvStartOnlinePing === 'function') cvStartOnlinePing(); } catch (e0) {}
      var text = (LABEL[type] || type) + (detail ? ': ' + detail : '');
      if (typeof _cvSessionId !== 'undefined') {
        db.ref('analytics/online/' + _cvSessionId).update({ act: text.substring(0, 120), actAt: now, ts: now }).catch(function () {});
      }
      if (presenceOnly || fed >= SESS_CAP) return;
      fed++;
      var g = window._cvGeo || {};
      db.ref('analytics/activity').push({
        sid: (typeof _cvSessionId !== 'undefined') ? _cvSessionId : 'x',
        type: String(type).substring(0, 30),
        d: detail,
        ts: now,
        country: g.country || null,
        city: g.city || null,
        device: (typeof cvGetDevice === 'function') ? cvGetDevice() : null
      }).catch(function () {});
    } catch (e) {}
  };

  function wrap(name, before, after) {
    var f = window[name];
    if (typeof f !== 'function' || f._cvAct) return;
    var w = function () {
      var self = this, args = arguments;
      try { if (before) before.apply(self, args); } catch (e) {}
      var res = f.apply(self, args);
      try { if (after) after.apply(self, args); } catch (e2) {}
      return res;
    };
    w._cvAct = true;
    window[name] = w;
  }

  function install() {
    // Movie page khulna
    wrap('openModal', null, function (key) {
      setTimeout(function () {
        if (window._cvModalOpenKey === key) cvAct('movie', movieTitle(key) || key);
      }, 400);
    });
    // Category / genre
    wrap('cvApplyFilter', function (cat, isGenre) {
      var c = (!cat || cat === 'all') ? 'Home' : ((typeof cvCategoryLabel === 'function') ? cvCategoryLabel(cat) : cat);
      cvAct('cat', (isGenre ? 'Genre ' : '') + c);
    });
    wrap('cvApplyLangFilter', function (lang) { cvAct('cat', 'Language ' + (lang || 'All')); });
    wrap('cvGoPage', function (page, fromPop) { if (!fromPop && page > 1) cvAct('paging', 'Page ' + page); });
    // Watch / Download
    wrap('cvTrackWatch', function (key) { cvAct('watch', movieTitle(key) || key); });
    wrap('cvTrackDownload', function (q, keyOv, titleOv) {
      var key = keyOv || window._cvCurrentKey;
      cvAct('download', (q || '') + ' — ' + (titleOv || movieTitle(key) || key));
    });
    // Trailers / players
    wrap('tmdbPlayTrailer', function (id, type, title) { cvAct('trailer', title); });
    wrap('cvPlayComingSoon', function (m) { cvAct('trailer', 'Coming Soon: ' + (m && m.title)); });
    // Share / copy / report / list
    wrap('cvShareTo', function (type) { cvAct('share', type + ' — ' + (window._cvCurrentTitle || '')); });
    wrap('cvCopyMovieLink', function () { cvAct('share', 'Copy link — ' + (window._cvCurrentTitle || '')); });
    wrap('cvSubmitReport', function (reason) { cvAct('report', reason + ' — ' + (window._cvCurrentTitle || '')); });
    wrap('cvToggleWatchlist', function () { cvAct('list', 'Toggle — ' + (window._cvCurrentTitle || '')); });
    // Comment / rating / request / contact
    wrap('submitComment', function () { cvAct('comment', 'Post — ' + (window._cvCurrentTitle || '')); });
    wrap('submitRating', function (v) { cvAct('rate', v + '★ — ' + (window._cvCurrentTitle || '')); });
    wrap('submitRequest', function () {
      var t = document.getElementById('cv-req-title');
      cvAct('request', t ? t.value : '');
    });
    wrap('cvSendContact', function () { cvAct('contact', 'Form submit'); });
    // Adult gate / account / subscription
    wrap('showAdultGate', function () { cvAct('adult', 'Gate khola'); });
    wrap('cvSetAdultVerified', function () { cvAct('adult', 'Verified'); });
    wrap('cvOpenAccountPanel', function () { cvAct('account', 'Panel khola'); });
    wrap('openMyListModal', function () { cvAct('list', 'My List popup'); });
    wrap('cvShowSubModal', function (cfg, user, mode) { cvAct('sub', 'Popup (' + (mode || '') + ')'); });
  }

  // Search — typing rukne ke 1.5s baad
  function bindSearch() {
    var t = null;
    ['cv-search', 'cv-search-mobile'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el._cvActBound) return;
      el._cvActBound = true;
      el.addEventListener('input', function () {
        clearTimeout(t);
        var v = el.value;
        t = setTimeout(function () { if (clean(v).length >= 2) cvAct('search', '"' + clean(v, 50) + '"'); }, 1500);
      });
    });
  }

  function start() {
    install();
    bindSearch();
    ensureGeo();
    // Pehli activity: page open (db ready hone ka intezar)
    var tries = 0, iv = setInterval(function () {
      tries++;
      if (typeof db !== 'undefined' && db) {
        clearInterval(iv);
        var p = location.pathname;
        cvAct('page', p === '/' ? 'Home' : p.replace(/^\/(category|genre|movie)\//, '$1: ').substring(0, 60));
      } else if (tries > 60) clearInterval(iv);
    }, 500);
    document.addEventListener('visibilitychange', function () {
      cvAct('tab', document.hidden ? 'Background me gaya' : 'Wapas aaya', true);
    });
    window.addEventListener('appinstalled', function () { cvAct('pwa', 'Install ho gaya'); });
  }

  // IIFE-defined functions (account/sub) ke liye thoda ruk kar wrap karo
  if (document.readyState === 'complete') setTimeout(start, 800);
  else window.addEventListener('load', function () { setTimeout(start, 800); });
})();

/* ═══════════════════════════════════════════════════════════════
   CineNova — Plan expiry reminder (user ko site par)
   Isko main.js ke BILKUL END me paste karein (cv-activity-tracker ke neeche).
   Logged-in user ka plan 3 din ya kam me expire ho raha ho (ya 7 din
   pehle expire ho chuka ho) to chhota sa "Renew" bar dikhta hai — din me ek hi baar.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  function today() { return new Date().toISOString().slice(0, 10); }

  function showBar(text, user) {
    if (document.getElementById('cv-sub-remind')) return;
    var b = document.createElement('div');
    b.id = 'cv-sub-remind';
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--bottom-nav-h,0px) + 14px);z-index:99990;'
      + 'display:flex;align-items:center;gap:10px;max-width:min(94vw,460px);padding:10px 12px;border-radius:14px;'
      + 'background:#1a1a1a;border:1px solid #e50914;box-shadow:0 10px 30px rgba(0,0,0,.6);color:#eee;font-size:0.82rem;font-family:inherit;';
    var span = document.createElement('span');
    span.style.flex = '1';
    span.textContent = text;
    var renew = document.createElement('button');
    renew.type = 'button';
    renew.textContent = 'Renew';
    renew.style.cssText = 'background:#e50914;color:#fff;border:0;border-radius:8px;padding:8px 14px;font-weight:800;cursor:pointer;';
    renew.onclick = function () {
      b.remove();
      try { cvLoadSubSettings(function (cfg) { cvShowSubModal(cfg || { enabled: true, plans: {} }, user, 'subscribe'); }); } catch (e) {}
    };
    var x = document.createElement('button');
    x.type = 'button';
    x.textContent = '✕';
    x.setAttribute('aria-label', 'Close');
    x.style.cssText = 'background:transparent;border:0;color:#999;font-size:1.1rem;cursor:pointer;';
    x.onclick = function () { b.remove(); };
    b.appendChild(span); b.appendChild(renew); b.appendChild(x);
    document.body.appendChild(b);
    try { localStorage.setItem('cv_sub_rem_' + today(), '1'); } catch (e) {}
  }

  function check(user) {
    try {
      if (!user || typeof cvLoadSubSettings !== 'function' || typeof cvFetchUserSub !== 'function') return;
      if (localStorage.getItem('cv_sub_rem_' + today())) return;
      cvLoadSubSettings(function (cfg) {
        if (!cfg || !cfg.enabled) return;
        cvFetchUserSub(user.uid, function (sub) {
          if (!sub || sub.status === 'revoked') return;
          var exp = Number(sub.expiresAt || 0);
          if (!exp) return;
          var now = Date.now(), left = Math.ceil((exp - now) / 86400000);
          if (exp > now && left <= 3) {
            showBar('⏰ Aapka plan ' + (left <= 1 ? 'kal tak' : left + ' din me') + ' expire ho raha hai. Renew karein.', user);
          } else if (exp <= now && now - exp <= 7 * 86400000) {
            showBar('⚠️ Aapka plan expire ho chuka hai. Renew karke dobara watch/download karein.', user);
          }
        });
      });
    } catch (e) {}
  }

  function start() {
    try {
      cvEnsureFirebaseAuth(function () {
        try { firebase.auth().onAuthStateChanged(function (u) { if (u) check(u); }); } catch (e) {}
      });
    } catch (e) {}
  }
  if (document.readyState === 'complete') setTimeout(start, 3500);
  else window.addEventListener('load', function () { setTimeout(start, 3500); });
})();

