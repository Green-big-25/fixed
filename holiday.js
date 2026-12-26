/* Green Landscaping seasonal layer: New Year look.
   Shows until Jan 31, 2027, then turns itself off (the site goes back to its everyday look).
   What it adds: a "Happy New Year" bar above the header, a "New Year, New Yard" tag and a few
   gold sparkles on the top photo, and the quick January request form under the top photo.
   To remove it sooner, delete the <script src="holiday.js" defer></script> line from each page.
   To preview, add ?holiday=newyear or ?holiday=off to any page address. */
(function () {
  /* tidy up: the Christmas egg hunt is over, so clear what it saved in the visitor's browser */
  try { window.localStorage.removeItem('glEggs2026'); } catch (e) {}
  try { document.cookie = 'glEggs2026=; path=/; max-age=0; SameSite=Lax'; } catch (e) {}

  /* ---------- on or off ---------- */
  var mode = new Date() < new Date(2027, 1, 1) ? 'newyear' : 'off';
  var forced = /[?&]holiday=(newyear|off)\b/.exec(window.location.search);
  if (forced) mode = forced[1];
  if (mode === 'off') return;

  /* ---------- styles ---------- */
  var FONT = 'font-family:Poppins,-apple-system,Segoe UI,Roboto,sans-serif;';
  var css =
    '.gl-holiday-bar{background:#0b2b4c;color:#fff;border-top:4px solid #E8C46A;' + FONT + 'font-size:.98rem;line-height:1.45;text-align:center;padding:10px 16px}' +
    '.gl-holiday-bar strong{color:#F2C14E;font-weight:600}' +
    '.gl-holiday-bar a{color:#fff;font-weight:600;white-space:nowrap}' +
    '.gl-holiday-bar a:hover{color:#F2C14E}' +
    '.gl-ny-pill{display:inline-block;' + FONT + 'font-weight:600;letter-spacing:.14em;text-transform:uppercase;font-size:.8rem;line-height:1.4;color:#F2C14E;background:rgba(11,43,76,.55);border:1px solid rgba(242,193,78,.65);border-radius:999px;padding:7px 18px;margin-bottom:18px}' +
    '.gl-spark{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden;pointer-events:none}' +
    '.gl-spark span{position:absolute;color:#F2C14E;line-height:1;opacity:0;text-shadow:0 0 8px rgba(242,193,78,.85);animation:gl-twinkle 3.6s ease-in-out infinite}' +
    '@keyframes gl-twinkle{0%,100%{opacity:0;transform:scale(.6)}50%{opacity:.9;transform:scale(1)}}' +
    'section.gl-quick{padding:30px 0;color:#fff;border-top:4px solid #E8C46A;background-color:#0b2b4c;' +
    'background-image:radial-gradient(circle at 20px 18px,rgba(232,196,106,.5) 0,rgba(232,196,106,.5) 2px,transparent 3px),radial-gradient(circle at 78px 54px,rgba(255,255,255,.3) 0,rgba(255,255,255,.3) 1.5px,transparent 2.5px),radial-gradient(circle at 124px 28px,rgba(232,196,106,.35) 0,rgba(232,196,106,.35) 1.5px,transparent 2.5px);background-size:150px 80px}' +
    '.gl-quick .gl-quick-in{max-width:1200px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:20px 36px;flex-wrap:wrap}' +
    '.gl-quick h2{font-size:clamp(1.5rem,3vw,2rem);color:#fff;text-align:inherit;margin-bottom:6px}' +
    '.gl-quick h2 em{font-style:normal;color:#F2C14E}' +
    '.gl-quick p{color:#DCE6F2;font-size:1rem;max-width:520px}' +
    '.gl-quick form{display:flex;gap:10px;flex-wrap:wrap;align-items:center;flex:1 1 520px;max-width:640px;justify-content:flex-end}' +
    '.gl-quick form input,.gl-quick form select{width:auto;flex:1 1 170px;min-width:0}' +
    '.gl-quick form button{flex:0 0 auto;padding:14px 24px}' +
    '.gl-quick .gl-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}' +
    '.gl-quick .gl-quick-msg{flex:1 1 100%;font-weight:600;margin-top:4px;min-height:1.4em;text-align:right}' +
    '.gl-quick .gl-quick-msg a{color:#F2C14E}' +
    '.gl-quick .gl-ok{color:#9BE8B4}.gl-quick .gl-bad{color:#FFD0C9}' +
    '@media (max-width:700px){.gl-holiday-bar{font-size:.88rem;padding:8px 12px}.gl-wide{display:none}.gl-ny-pill{font-size:.7rem;letter-spacing:.1em;padding:6px 14px}.gl-quick .gl-quick-in{flex-direction:column;align-items:stretch;text-align:center}.gl-quick form{flex-direction:column;flex:0 0 auto;align-items:stretch;max-width:none}.gl-quick form input,.gl-quick form select,.gl-quick form button{width:100%;flex:0 0 auto}.gl-quick .gl-quick-msg{text-align:center}}' +
    '@media (prefers-reduced-motion:reduce){.gl-spark{display:none}}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- top bar ---------- */
  var header = document.querySelector('header');
  var bar = document.createElement('div');
  bar.className = 'gl-holiday-bar';
  bar.setAttribute('role', 'note');
  bar.innerHTML =
    '<strong>\u2726 Happy New Year!</strong> ' +
    '<span class="gl-wide">New year, new yard: </span>January start dates are open. ' +
    'Call or text <a href="tel:+19168494844">(916) 849-4844</a><span class="gl-wide"> for a free estimate</span>.';
  if (header && header.parentNode) header.parentNode.insertBefore(bar, header);
  else document.body.insertBefore(bar, document.body.firstChild);

  /* ---------- top photo: New Year tag and a few gold sparkles ---------- */
  var topPhoto = document.querySelector('.hero, .page-hero');
  if (topPhoto) {
    var h1 = topPhoto.querySelector('h1');
    if (h1 && h1.parentNode) {
      var pill = document.createElement('div');
      pill.className = 'gl-ny-pill';
      pill.textContent = 'New Year, New Yard \u00B7 2027';
      var pillRow = document.createElement('div');
      pillRow.appendChild(pill);
      h1.parentNode.insertBefore(pillRow, h1);
    }
    if (window.getComputedStyle(topPhoto).position === 'static') topPhoto.style.position = 'relative';
    var spark = document.createElement('div');
    spark.className = 'gl-spark';
    spark.setAttribute('aria-hidden', 'true');
    var SPOTS = [[6, 14, 18], [14, 62, 12], [22, 30, 14], [31, 82, 16], [42, 9, 12], [58, 12, 16], [69, 78, 12], [78, 26, 18], [86, 58, 14], [93, 16, 12], [50, 90, 14], [9, 86, 14]];
    for (var i = 0; i < SPOTS.length; i++) {
      var s = document.createElement('span');
      s.textContent = '\u2726';
      s.style.left = SPOTS[i][0] + '%';
      s.style.top = SPOTS[i][1] + '%';
      s.style.fontSize = SPOTS[i][2] + 'px';
      s.style.animationDelay = (-(i * 0.47)) + 's';
      s.style.animationDuration = (3 + (i % 4) * 0.6) + 's';
      spark.appendChild(s);
    }
    topPhoto.appendChild(spark);
  }

  /* ---------- quick request form under the top photo ----------
     Works like the main quote form: it emails a copy, then opens the visitor's
     Messages app with the request already typed. */
  if (topPhoto && topPhoto.parentNode) {
    var quick = document.createElement('section');
    quick.className = 'gl-quick';
    quick.setAttribute('aria-label', 'January start dates');
    quick.innerHTML =
      '<div class="gl-quick-in">' +
      '<div><h2>New year, <em>new yard</em></h2><p>January start dates are open. Fill this out and hit send. It opens your Messages app with your request already typed.</p></div>' +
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
})();
