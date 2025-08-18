(function () {
  'use strict';

  function initCloseButtons() {
    var buttons = document.querySelectorAll('.ad-close');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = btn.closest('.ad-box, .text-ad');
        if (box) box.style.display = 'none';
      });
    });
  }

  function initRotatingAds(options) {
    options = options || {};
    var intervalMs = options.intervalMs || 8000;
    var containers = document.querySelectorAll('.ad-rotate');
    containers.forEach(function (container) {
      var ads = container.querySelectorAll('.ad-box');
      if (ads.length <= 1) return;
      var i = 0;
      ads.forEach(function (ad, idx) { ad.style.display = (idx === 0) ? 'block' : 'none'; });
      setInterval(function () {
        ads[i].style.display = 'none';
        i = (i + 1) % ads.length;
        ads[i].style.display = 'block';
      }, intervalMs);
    });
  }

  function initLazyAds(options) {
    options = options || {};
    var threshold = options.threshold || 0.7;
    var lazyAds = document.querySelectorAll('.lazy-ad');
    var shown = new Set();

    function onScroll() {
      var scrollPos = window.scrollY + window.innerHeight;
      var pageHeight = document.body.scrollHeight;
      if (pageHeight > 0 && scrollPos / pageHeight >= threshold) {
        lazyAds.forEach(function (ad) {
          var id = ad.dataset.adId || ad.id || ad.dataset.adKey || String(Math.random());
          if (!shown.has(id)) {
            ad.classList.add('visible');
            shown.add(id);
          }
        });
        if (shown.size === lazyAds.length) window.removeEventListener('scroll', onScroll);
      }
    }
    window.addEventListener('scroll', onScroll);
  }

  function initTextAdTracking(options) {
    options = options || {};
    var onClick = options.onClick;
    var links = document.querySelectorAll('.text-ad, .text-inline-ad');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        var href = link.getAttribute('href');
        if (onClick) onClick(href);
        // Example GA:
        // gtag('event', 'click', { event_category: 'Text Ad', event_label: href });
      });
    });
  }

  function initAdsToolkit(opts) {
    opts = opts || {};
    initCloseButtons();
    initRotatingAds({ intervalMs: opts.intervalMs || 8000 });
    initLazyAds({ threshold: opts.threshold || 0.7 });
    initTextAdTracking({
      onClick: opts.onTextClick || function (href) { console.log('Text Ad Clicked:', href); }
    });
  }

  // Auto-init on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', function () {
    initAdsToolkit({});
  });

  // Expose a global API if needed
  window.AdsToolkit = {
    init: initAdsToolkit,
    initCloseButtons: initCloseButtons,
    initRotatingAds: initRotatingAds,
    initLazyAds: initLazyAds,
    initTextAdTracking: initTextAdTracking
  };
})();