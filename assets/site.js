// Cable from the service badge into the WhatsApp button; lead form -> WhatsApp; measurement events
// (measurement stays inactive until IDs are set in tags.js)
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PLUG = '<g transform="translate(0 0) scale(1 1)"><path d="M13 -22L22 -31H48Q52 -31 52 -27V-22Z" fill="#cfd8e8"/><rect x="0" y="-22" width="54" height="44" rx="6" fill="#eef2fa" stroke="#98a5bf" stroke-width="1.5"/><path d="M4 -14h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M4 -8.4h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M4 -2.8h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M4 2.8h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M4 8.4h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M4 14h17" stroke="#c99328" stroke-width="3" stroke-linecap="round"/><path d="M27 -22V22" stroke="#b7c1d6" stroke-width="1.5"/><rect x="52" y="-17" width="31" height="34" rx="8" fill="#b8842a"/><path d="M60 -16V16M68 -16V16M76 -15V15" stroke="#8a641a" stroke-width="2.4"/></g>';
  function strokes(d, w) {
    var p = function (colour, width, extra) {
      return '<path class="c" d="' + d + '" fill="none" stroke="' + colour + '" stroke-width="' + width + '" stroke-linecap="round" ' + (extra || '') + '/>';
    };
    return p('#000', w + 6, 'stroke-opacity=".36" transform="translate(0 6)"') + p('#7a5614', w + 3) + p('#d9a941', w) +
           p('#ffeaae', (w * 0.24).toFixed(1), 'stroke-opacity=".9" transform="translate(-1.4 -1.4)"');
  }
  function draw(box, animate) {
    var svg = box.querySelector('svg.wire'), from = box.querySelector('.badge'), to = box.querySelector('.plugged');
    if (!svg || !from || !to) return;
    var b = box.getBoundingClientRect(), a = from.getBoundingClientRect(), t = to.getBoundingClientRect();
    var k = a.width > 50 ? 0.62 : 0.4;
    var x = a.left + a.width / 2 - b.left, y0 = a.top + a.height / 2 - b.top;
    var cy = t.top + t.height / 2 - b.top, tip = t.right - b.left - 14 * k, end = tip + 80 * k;
    if (x - end < 6 || cy < y0) { svg.innerHTML = ''; return; }
    var r = Math.min(26, x - end);
    var d = 'M' + x + ' ' + y0 + 'L' + x + ' ' + (cy - r) + 'Q' + x + ' ' + cy + ' ' + (x - r) + ' ' + cy + 'L' + end + ' ' + cy;
    svg.innerHTML = strokes(d, k > 0.5 ? 9 : 6) + '<g class="seat"><g transform="translate(' + tip + ' ' + cy + ') scale(' + k + ')">' + PLUG + '</g></g>';
    if (!animate || still) return;
    var seat = svg.querySelector('.seat');
    svg.querySelectorAll('path.c').forEach(function (p) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      p.getBoundingClientRect();
      p.style.transition = 'stroke-dashoffset .85s cubic-bezier(.55,.05,.3,1) .2s';
      p.style.strokeDashoffset = 0;
    });
    seat.style.opacity = 0; seat.style.transform = 'translateX(24px)';
    seat.getBoundingClientRect();
    seat.style.transition = 'opacity .15s linear 1s, transform .3s cubic-bezier(.5,0,.9,.4) 1.05s';
    seat.style.opacity = 1; seat.style.transform = 'none';
    setTimeout(function () { to.classList.add('linked'); }, 1380);
  }
  var boxes = document.querySelectorAll('.say');
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
    boxes.forEach(function (box) { draw(box, true); });
  });
  var timer;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { boxes.forEach(function (box) { draw(box, false); }); }, 120);
  });

  var q = new URLSearchParams(location.search);
  var src = {google: 'מגוגל', facebook: 'מפייסבוק', instagram: 'מאינסטגרם'}[q.get('src')] || 'מהאתר';
  function track(name) {
    (window.dataLayer = window.dataLayer || []).push({event: name, page: location.pathname});
    var t = window.AGAM_TAGS || {};
    if (window.gtag && t.googleAdsId && t.googleLabel) window.gtag('event', 'conversion', {send_to: t.googleAdsId + '/' + t.googleLabel});
    if (window.fbq) window.fbq('track', name === 'call_click' ? 'Contact' : 'Lead');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (a.href.indexOf('tel:') === 0) track('call_click');
    else if (a.href.indexOf('https://wa.me/') === 0) track('whatsapp_click');
  });
  // door-sign designer: live preview, then the choices go to WhatsApp
  var sign = document.getElementById('sign');
  if (sign) {
    var plate = document.querySelector('.designer .plate'), nm = plate.querySelector('b'), ln = plate.querySelector('small');
    var pick = function (name) { return sign.querySelector('input[name=' + name + ']:checked'); };
    var shrink = function (el, start, min) {
      var size = start;
      el.style.fontSize = size + 'cqw';
      while (el.scrollWidth > el.clientWidth + 1 && size > min) { size -= 0.3; el.style.fontSize = size + 'cqw'; }
    };
    var paint = function () {
      var font = pick('font').value;
      plate.className = 'plate ' + pick('style').value + ' ' + font + (sign.led.checked ? ' lit' : '');
      nm.textContent = sign.sn.value.trim() || 'השם שלכם';
      ln.textContent = sign.sl.value.trim();
      shrink(nm, font === 'hand' ? 11 : 9.6, 3.6);
      shrink(ln, 3.9, 2.2);
    };
    sign.addEventListener('input', paint);
    sign.addEventListener('change', paint);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(paint);
    if (document.fonts) document.fonts.addEventListener('loadingdone', paint);
    sign.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = ['היי AGAM, הגעתי ' + src + ' ועיצבתי שלט לדלת. אשמח להצעת מחיר.', 'שם: ' + sign.sn.value.trim(),
                  'שורה נוספת: ' + (sign.sl.value.trim() || 'ללא'), 'חומר: ' + pick('style').dataset.label,
                  'גופן: ' + pick('font').dataset.label, 'תאורת LED: ' + (sign.led.checked ? 'כן' : 'לא')].join('\n');
      track('form_submit');
      location.href = 'https://wa.me/972525017472?text=' + encodeURIComponent(text);
    });
  }

  var f = document.getElementById('lead');
  if (!f) return;
  var v = function (id) { return document.getElementById(id).value.trim(); };
  var sel = document.getElementById('s');
  var pre = {cabling: 'כבילה מובנית והשחלת כבלים', it: 'אינטרנט, Wi-Fi ו-Mesh'}[q.get('s')];
  if (pre) sel.value = pre;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = ['היי AGAM, הגעתי ' + src + ' ואשמח להצעת מחיר.', 'שירות: ' + (v('s') || 'לא ברור לי, אשמח להכוונה'), 'מה צריך: ' + v('n'),
                'עיר: ' + v('c'), 'מתי נוח: ' + (v('t') || 'גמיש')].join('\n');
    track('form_submit');
    location.href = 'https://wa.me/972525017472?text=' + encodeURIComponent(text);
  });
})();
