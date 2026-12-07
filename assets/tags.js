// הדביקו כאן מזהים כשתפתחו חשבונות פרסום. כל עוד הם ריקים, לא נטען שום כלי מדידה.
window.AGAM_TAGS = {googleAdsId: '', googleLabel: '', metaPixelId: ''};
(function (t) {
  if (t.googleAdsId) {
    var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + t.googleAdsId; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', t.googleAdsId);
  }
  if (t.metaPixelId) {
    var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    var s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(s);
    f('init', t.metaPixelId); f('track', 'PageView');
  }
})(window.AGAM_TAGS);
