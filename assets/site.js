// Lead form -> WhatsApp, plus measurement events (inactive until IDs are set in tags.js)
(function () {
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
  var f = document.getElementById('lead');
  if (!f) return;
  var v = function (id) { return document.getElementById(id).value.trim(); };
  var sel = document.getElementById('s');
  var pre = {cabling: 'כבילה מובנית והשחלת כבלים', it: 'אינטרנט, Wi-Fi ו-Mesh'}[q.get('s')];
  if (pre) sel.value = pre;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = ['היי AGAM, הגעתי ' + src + ' ואשמח להצעת מחיר.', 'שירות: ' + v('s'), 'מה צריך: ' + v('n'),
                'עיר: ' + v('c'), 'מתי נוח: ' + (v('t') || 'גמיש')].join('\n');
    track('form_submit');
    location.href = 'https://wa.me/972525017472?text=' + encodeURIComponent(text);
  });
})();
