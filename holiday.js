/* Green Landscaping seasonal layer.
   Dec 1 - Dec 26, 2026: Christmas look. Banner, Christmas colors, strings of lights,
     light snow on the top photo, 9 hidden Christmas eggs, a countdown to Christmas
     and a link to the Christmas tree page (christmas.html).
   Dec 27, 2026 - Jan 31, 2027: "New year, new yard" banner only.
   After Jan 31, 2027 it turns itself off.
   To remove it sooner, delete the <script src="holiday.js" defer></script> line from each page.
   To preview a mode, add ?holiday=xmas, ?holiday=newyear or ?holiday=off to any page address. */
(function () {
  /* ---------- shared egg bookkeeping (also used by christmas.html) ---------- */
  var EGG_PAGES = [
    { key: 'index', label: 'Home', href: '/', count: 3 },
    { key: 'artificial-turf', label: 'Artificial Turf', href: 'artificial-turf.html', count: 1 },
    { key: 'concrete-patios', label: 'Concrete & Patios', href: 'concrete-patios.html', count: 1 },
    { key: 'pavers-hardscape', label: 'Pavers & Hardscape', href: 'pavers-hardscape.html', count: 1 },
    { key: 'retaining-walls', label: 'Retaining Walls', href: 'retaining-walls.html', count: 1 },
    { key: 'elk-grove', label: 'Elk Grove', href: 'elk-grove.html', count: 1 },
    { key: 'rancho-cordova', label: 'Rancho Cordova', href: 'rancho-cordova.html', count: 1 }
  ];
  var EGG_IDS = [];
  EGG_PAGES.forEach(function (p) {
    for (var n = 0; n < p.count; n++) EGG_IDS.push(p.key + '-' + n);
  });
  var STORE_KEY = 'glEggs2026';
  var memory = [];
  function readCookie() {
    try {
      var m = new RegExp('(?:^|; )' + STORE_KEY + '=([^;]*)').exec(document.cookie);
      return m ? decodeURIComponent(m[1]).split('.') : [];
    } catch (e) { return []; }
  }
  function readFound() {
    var stored = [];
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {}
    if (!Array.isArray(stored)) stored = [];
    var all = memory.concat(stored, readCookie());
    var out = [];
    all.forEach(function (id) {
      if (EGG_IDS.indexOf(id) !== -1 && out.indexOf(id) === -1) out.push(id);
    });
    return out;
  }
  function writeFound(list) {
    memory = list.slice();
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {}
    try {
      document.cookie = STORE_KEY + '=' + encodeURIComponent(list.join('.')) +
        '; path=/; max-age=' + (list.length ? 34560000 : 0) + '; SameSite=Lax';
    } catch (e) {}
  }
  var CHRISTMAS = new Date(2026, 11, 25);
  function countdownParts() {
    var ms = CHRISTMAS.getTime() - Date.now();
    if (ms <= 0) return null;
    var s = Math.floor(ms / 1000);
    return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
  }
  window.GLHoliday = {
    pages: EGG_PAGES,
    ids: EGG_IDS,
    total: EGG_IDS.length,
    found: readFound,
    reset: function () { writeFound([]); },
    countdown: countdownParts
  };

  /* ---------- which mode are we in ---------- */
  var now = new Date();
  var mode = 'off';
  if (now >= new Date(2026, 11, 1) && now < new Date(2026, 11, 27)) mode = 'xmas';
  else if (now >= new Date(2026, 11, 27) && now < new Date(2027, 1, 1)) mode = 'newyear';
  var forced = /[?&]holiday=(xmas|newyear|off)\b/.exec(window.location.search);
  if (forced) mode = forced[1];
  window.GLHoliday.mode = mode;
  if (mode === 'off') return;
  var xmas = mode === 'xmas';

  /* ---------- styles ---------- */
  var css =
    '.gl-holiday-bar{background:#0F3D2E;color:#FFF8EC;border-top:4px solid #C8102E;font-family:Poppins,-apple-system,Segoe UI,Roboto,sans-serif;font-size:.98rem;line-height:1.45;text-align:center;padding:10px 16px}' +
    '.gl-holiday-bar strong{color:#F2C14E;font-weight:600}' +
    '.gl-holiday-bar a{color:#FFF8EC;font-weight:600;white-space:nowrap}' +
    '.gl-holiday-bar a:hover{color:#F2C14E}' +
    '.gl-mini{background:#A30F24;color:#FFF8EC;font-family:Poppins,-apple-system,Segoe UI,Roboto,sans-serif;font-size:.86rem;line-height:1.5;text-align:center;padding:6px 14px;display:flex;flex-wrap:wrap;justify-content:center;column-gap:22px;row-gap:0}' +
    '.gl-mini b{font-weight:700;color:#fff}' +
    '.gl-mini a{color:#FFF8EC;font-weight:600;white-space:nowrap}' +
    '.gl-mini a:hover{color:#FFE9A8}' +
    '.gl-mini .gl-nowrap{white-space:nowrap}' +
    'html.gl-xmas{--blue:#C8102E;--blue-dark:#A30F24;--tint-blue:#FCEEEC;--tint-green:#E9F5EC}' +
    'html.gl-xmas .btn-blue{box-shadow:0 4px 16px rgba(163,15,36,.4)}' +
    'html.gl-xmas footer{background:linear-gradient(135deg,#0A2A20,#14523D)}' +
    'html.gl-xmas footer .foot-cols a,html.gl-xmas footer .foot-cols li,html.gl-xmas footer .legal{color:#E8F3EC}' +
    'html.gl-xmas .crumb a{color:#FFE9A8}' +
    '.gl-rel{position:relative}' +
    'section.gl-quick{padding:30px 0;background:#0F3D2E;color:#FFF8EC}' +
    '.gl-quick .gl-quick-in{max-width:1200px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:20px 36px;flex-wrap:wrap}' +
    '.gl-quick h2{font-size:clamp(1.5rem,3vw,2rem);color:#fff;text-align:inherit;margin-bottom:6px}' +
    '.gl-quick p{color:#DCEBE1;font-size:1rem;max-width:520px}' +
    '.gl-quick form{display:flex;gap:10px;flex-wrap:wrap;align-items:center;flex:1 1 520px;max-width:640px;justify-content:flex-end}' +
    '.gl-quick form input,.gl-quick form select{width:auto;flex:1 1 170px;min-width:0}' +
    '.gl-quick form button{flex:0 0 auto;padding:14px 24px}' +
    '.gl-quick .gl-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '.gl-quick .gl-quick-msg{flex:1 1 100%;font-weight:600;margin-top:4px;min-height:1.4em;text-align:right}' +
    '.gl-quick .gl-quick-msg a{color:#F2C14E}' +
    '.gl-quick .gl-ok{color:#9BE8B4}.gl-quick .gl-bad{color:#FFD0C9}' +
    '.gl-lights{position:absolute;left:0;right:0;height:26px;pointer-events:none;z-index:2;' +
    'background-image:radial-gradient(circle at 18px 11px,#E0382F 7px,transparent 8px),radial-gradient(circle at 54px 15px,#F2C14E 7px,transparent 8px),radial-gradient(circle at 90px 11px,#12aa47 7px,transparent 8px),radial-gradient(circle at 126px 15px,#189fe0 7px,transparent 8px),linear-gradient(#062219,#062219);' +
    'background-size:144px 26px,144px 26px,144px 26px,144px 26px,100% 3px;background-repeat:repeat-x,repeat-x,repeat-x,repeat-x,no-repeat;animation:gl-twinkle 2.4s ease-in-out infinite}' +
    '.gl-lights-below{top:100%}.gl-lights-top{top:0}' +
    '@keyframes gl-twinkle{0%,100%{filter:brightness(.92)}50%{filter:brightness(1.3)}}' +
    '.gl-snow{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;pointer-events:none}' +
    '.gl-snow span{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:.8;animation:gl-fall linear infinite}' +
    '@keyframes gl-fall{to{transform:translateY(110vh)}}' +
    '.gl-egg{position:absolute;bottom:-46px;z-index:5;width:96px;height:123px;padding:0;border:none;background:none;cursor:pointer;animation:gl-wobble 3.2s ease-in-out infinite;filter:drop-shadow(0 6px 8px rgba(10,30,20,.35))}' +
    '.gl-egg svg{display:block;width:100%;height:100%}' +
    '.gl-egg-r{right:4%;--gl-tilt:10deg}.gl-egg-l{left:4%;--gl-tilt:-10deg}' +
    '.gl-egg:hover,.gl-egg:focus-visible{animation:none;transform:rotate(0deg) scale(1.12)}' +
    '.gl-egg:focus-visible{outline:3px solid #F2C14E;outline-offset:4px;border-radius:50%}' +
    '.gl-egg.gl-found{animation:none;transform:rotate(var(--gl-tilt));opacity:.38;filter:grayscale(.7);cursor:default}' +
    '@keyframes gl-wobble{0%,100%{transform:rotate(var(--gl-tilt))}50%{transform:rotate(calc(var(--gl-tilt) * -1))}}' +
    '.gl-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:95;max-width:calc(100vw - 32px);background:#0F3D2E;color:#FFF8EC;border:2px solid #F2C14E;border-radius:999px;padding:12px 22px;font-family:Poppins,-apple-system,Segoe UI,Roboto,sans-serif;font-size:.98rem;font-weight:600;text-align:center;box-shadow:0 10px 26px rgba(10,30,20,.4);opacity:0;pointer-events:none;transition:opacity .25s}' +
    '.gl-toast.gl-show{opacity:1;pointer-events:auto}' +
    '.gl-toast a{color:#F2C14E;white-space:nowrap}' +
    '@media (max-width:700px){.gl-egg{width:68px;height:87px;bottom:-34px}.gl-holiday-bar{font-size:.88rem;padding:8px 12px}.gl-mini{font-size:.74rem;column-gap:12px;padding:5px 10px}.gl-wide{display:none}.gl-quick .gl-quick-in{flex-direction:column;align-items:stretch;text-align:center}.gl-quick form{flex-direction:column;flex:0 0 auto;align-items:stretch}.gl-quick form{max-width:none}.gl-quick form input,.gl-quick form select,.gl-quick form button{width:100%;flex:0 0 auto}}' +
    '@media (max-width:700px){.gl-quick .gl-quick-msg{text-align:center}}' +
    '@media (prefers-reduced-motion:reduce){.gl-snow{display:none}.gl-lights,.gl-egg{animation:none}.gl-egg{transform:rotate(var(--gl-tilt))}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- top banner ---------- */
  var header = document.querySelector('header');
  function putBeforeHeader(el) {
    if (header && header.parentNode) header.parentNode.insertBefore(el, header);
    else document.body.insertBefore(el, document.body.firstChild);
  }
  var bar = document.createElement('div');
  bar.className = 'gl-holiday-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML =
    (xmas ? '<span class="gl-wide">\'Tis the season. </span>' : '') +
    '<strong>New year, new yard:</strong> January start dates are open. ' +
    'Call or text <a href="tel:+19168494844">(916) 849-4844</a><span class="gl-wide"> for a free estimate</span>.';
  putBeforeHeader(bar);

  // quick request form under the top photo. Works like the main quote form:
  // it emails a copy, then opens the visitor's Messages app with the request already typed.
  var topPhoto = document.querySelector('.hero, .page-hero');
  if (topPhoto && topPhoto.parentNode) {
    var quick = document.createElement('section');
    quick.className = 'gl-quick';
    quick.setAttribute('aria-label', 'January start dates');
    quick.innerHTML =
      '<div class="gl-quick-in">' +
      '<div><h2>New year, new yard</h2><p>January start dates are open. Fill this out and hit send. It opens your Messages app with your request already typed.</p></div>' +
      '<form id="gl-quick-form" novalidate>' +
      '<input name="name" type="text" autocomplete="name" placeholder="Your name" aria-label="Your name" required>' +
      '<input name="phone" type="tel" autocomplete="tel" placeholder="Phone number" aria-label="Phone number" required>' +
      '<input name="city" type="text" autocomplete="address-level2" placeholder="City / neighborhood" aria-label="City or neighborhood">' +
      '<select name="service" aria-label="What do you need?">' +
      '<option>Artificial Turf</option><option>Concrete / Patio</option><option selected>Turf + Concrete Package</option><option>Something Else</option>' +
      '</select>' +
      '<input class="gl-hp" name="_honey" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-green" type="submit">Text my January request</button>' +
      '<div class="gl-quick-msg" role="status" aria-live="polite"></div>' +
      '</form></div>';
    topPhoto.parentNode.insertBefore(quick, topPhoto.nextSibling);
    var qf = quick.querySelector('form');
    var qmsg = quick.querySelector('.gl-quick-msg');
    // on a city page, start with that city filled in
    var mainCity = document.getElementById('f-city');
    if (mainCity && mainCity.value) qf.city.value = mainCity.value;
    qf.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (qf._honey.value) return;
      var trim = function (v) { return v.replace(/^\s+|\s+$/g, ''); };
      var nm = trim(qf.name.value), ph = trim(qf.phone.value), city = trim(qf.city.value), svc = qf.service.value;
      if (!nm || ph.replace(/\D/g, '').length < 10) {
        qmsg.className = 'gl-quick-msg gl-bad';
        qmsg.textContent = 'Please enter your name and a 10-digit phone number.';
        return;
      }
      // email copy in the background, same as the main quote form
      try {
        fetch('https://formsubmit.co/ajax/greenlandscaping1209@gmail.com', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            name: nm, phone: ph, city: city, service: svc,
            details: 'January start request (quick form) from ' + window.location.pathname,
            _subject: 'NEW LEAD from website: January start — ' + svc + ' — ' + nm,
            _cc: '9168494844@tmomail.net',
            _template: 'table'
          })
        }).catch(function () {});
      } catch (err) {}
      // open Messages with the request already written
      var smsHref = 'sms:+19168494844?&body=' + encodeURIComponent(
        'January start request — ' + nm + ' | ' + ph + (city ? ' | ' + city : '') + ' | ' + svc);
      qmsg.className = 'gl-quick-msg gl-ok';
      qmsg.innerHTML = 'Opening your Messages app. Just hit send! If nothing opens, <a id="gl-quick-sms" href="' + smsHref + '">tap here to text us</a> or call <a href="tel:+19168494844">(916) 849-4844</a>.';
      window.location.href = smsHref;
    });
  }

  if (!xmas) return;

  /* ---------- Christmas mode ---------- */
  document.documentElement.className += ' gl-xmas';

  var pageKey = window.location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  var onTreePage = pageKey === 'christmas';

  // small banner: egg counter + countdown to Christmas
  var mini = document.createElement('div');
  mini.className = 'gl-mini';
  mini.innerHTML =
    '<span class="gl-nowrap">Easter eggs: <b id="gl-egg-count">0</b> of ' + EGG_IDS.length + ' found</span>' +
    '<span class="gl-nowrap" id="gl-countdown"></span>' +
    (onTreePage ? '' : '<a class="gl-wide" href="christmas.html">See the tree</a>');
  putBeforeHeader(mini);

  var countEl = document.getElementById('gl-egg-count');
  var cdEl = document.getElementById('gl-countdown');
  function showCount() { countEl.textContent = readFound().length; }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var p = countdownParts();
    cdEl.textContent = p
      ? 'Christmas in ' + p.d + 'd ' + two(p.h) + 'h ' + two(p.m) + 'm ' + two(p.s) + 's'
      : 'Merry Christmas!';
  }
  showCount();
  tick();
  window.setInterval(tick, 1000);

  // menu link to the tree page
  var menuWrap = document.querySelector('#menu-panel .wrap');
  if (menuWrap && !onTreePage) {
    var treeLink = document.createElement('a');
    treeLink.href = 'christmas.html';
    treeLink.textContent = 'Christmas Tree';
    var callLink = menuWrap.querySelector('a[href^="tel:"]');
    if (callLink) menuWrap.insertBefore(treeLink, callLink);
    else menuWrap.appendChild(treeLink);
  }

  // strings of lights: under the header, across the call-to-action photo and the footer
  function addLights(parent, cls) {
    if (!parent) return;
    var l = document.createElement('div');
    l.className = 'gl-lights ' + cls;
    l.setAttribute('aria-hidden', 'true');
    parent.insertBefore(l, parent.firstChild);
  }
  addLights(header, 'gl-lights-below');
  var footer = document.querySelector('footer');
  if (footer) { footer.className += ' gl-rel'; addLights(footer, 'gl-lights-top'); }
  var ready = document.querySelector('section.ready');
  if (ready) addLights(ready, 'gl-lights-top');

  // light snow over the top photo
  var hero = document.querySelector('.hero, .page-hero');
  if (hero) {
    var snow = document.createElement('div');
    snow.className = 'gl-snow';
    snow.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 18; i++) {
      var f = document.createElement('span');
      var size = 4 + (i % 4) * 2;
      f.style.width = size + 'px';
      f.style.height = size + 'px';
      f.style.left = ((i * 53) % 100) + '%';
      f.style.animationDuration = (9 + (i % 6) * 2) + 's';
      f.style.animationDelay = (-(i * 1.3)) + 's';
      snow.appendChild(f);
    }
    hero.appendChild(snow);
  }

  // toast for egg finds
  var toast = document.createElement('div');
  toast.className = 'gl-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var toastTimer = null;
  function say(html) {
    toast.innerHTML = html;
    toast.className = 'gl-toast gl-show';
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.className = 'gl-toast'; }, 5000);
  }

  // hidden eggs
  var EGG_SVG =
    '<svg viewBox="0 0 72 92" aria-hidden="true" focusable="false">' +
    '<defs><clipPath id="CLIP"><ellipse cx="36" cy="50" rx="30" ry="40"/></clipPath></defs>' +
    '<ellipse cx="36" cy="50" rx="30" ry="40" fill="#C8102E"/>' +
    '<g clip-path="url(#CLIP)">' +
    '<rect x="0" y="30" width="72" height="12" fill="#FFF8EC"/>' +
    '<rect x="0" y="42" width="72" height="14" fill="#14523D"/>' +
    '<rect x="0" y="56" width="72" height="12" fill="#FFF8EC"/>' +
    '<circle cx="18" cy="49" r="3" fill="#F2C14E"/><circle cx="36" cy="49" r="3" fill="#F2C14E"/><circle cx="54" cy="49" r="3" fill="#F2C14E"/>' +
    '<ellipse cx="24" cy="26" rx="7" ry="11" fill="#fff" opacity=".28"/>' +
    '</g>' +
    '<ellipse cx="36" cy="50" rx="30" ry="40" fill="none" stroke="#7A0A1B" stroke-width="2"/>' +
    '<path d="M36 10 C26 0 16 4 22 12 C26 16 32 13 36 10 C40 13 46 16 50 12 C56 4 46 0 36 10 Z" fill="#F2C14E" stroke="#B8891B" stroke-width="1.5"/>' +
    '<circle cx="36" cy="10" r="3.5" fill="#B8891B"/>' +
    '</svg>';
  var pageInfo = null;
  EGG_PAGES.forEach(function (p) { if (p.key === pageKey) pageInfo = p; });
  if (pageInfo) {
    var spots = [];
    var sections = document.querySelectorAll('section');
    for (var s = 0; s < sections.length; s++) {
      var sec = sections[s];
      var cls = ' ' + sec.className + ' ';
      if (cls.indexOf(' hero ') !== -1 || cls.indexOf(' page-hero ') !== -1 || cls.indexOf(' ready ') !== -1) continue;
      if (sec.id === 'contact' || sec.querySelector('form')) continue;
      spots.push(sec);
    }
    var step = pageInfo.count > 1 ? Math.max(1, Math.floor((spots.length - 1) / (pageInfo.count - 1))) : 1;
    var foundNow = readFound();
    for (var e = 0; e < pageInfo.count; e++) {
      var spot = spots[Math.min(e * step, spots.length - 1)];
      if (!spot) continue;
      (function (id, index, host) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'gl-egg ' + (index % 2 === 0 ? 'gl-egg-r' : 'gl-egg-l');
        b.innerHTML = EGG_SVG.replace(/CLIP/g, 'gl-clip-' + index);
        var already = foundNow.indexOf(id) !== -1;
        if (already) b.className += ' gl-found';
        b.setAttribute('aria-label', already ? 'Christmas egg, already collected' : 'Hidden Christmas egg. Press to collect it.');
        b.addEventListener('click', function () {
          var list = readFound();
          if (list.indexOf(id) !== -1) {
            say('You already have this one. ' + list.length + ' of ' + EGG_IDS.length + ' found.');
            return;
          }
          list.push(id);
          writeFound(list);
          b.className += ' gl-found';
          b.setAttribute('aria-label', 'Christmas egg, already collected');
          showCount();
          if (list.length >= EGG_IDS.length) say('All ' + EGG_IDS.length + ' eggs found! <a href="christmas.html">See your tree</a>');
          else say('Egg ' + list.length + ' of ' + EGG_IDS.length + ' found! <a href="christmas.html">See the tree</a>');
        });
        host.className += ' gl-rel';
        host.appendChild(b);
      })(pageKey + '-' + e, e, spot);
    }
  }
})();
