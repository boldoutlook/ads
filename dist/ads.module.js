export function initCloseButtons() {
  document.querySelectorAll('.ad-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.ad-box, .text-ad');
      if (box) box.style.display = 'none';
    });
  });
}

export function initRotatingAds({ intervalMs = 8000 } = {}) {
  document.querySelectorAll('.ad-rotate').forEach(container => {
    const ads = container.querySelectorAll('.ad-box');
    if (ads.length <= 1) return;
    let i = 0;
    ads.forEach((ad, idx) => ad.style.display = idx === 0 ? 'block' : 'none');
    setInterval(() => {
      ads[i].style.display = 'none';
      i = (i + 1) % ads.length;
      ads[i].style.display = 'block';
    }, intervalMs);
  });
}

export function initLazyAds({ threshold = 0.7 } = {}) {
  const lazyAds = document.querySelectorAll('.lazy-ad');
  const shown = new Set();
  function onScroll() {
    const scrollPos = window.scrollY + window.innerHeight;
    const pageHeight = document.body.scrollHeight;
    if (pageHeight > 0 && scrollPos / pageHeight >= threshold) {
      lazyAds.forEach(ad => {
        const id = ad.dataset.adId || ad.id || ad.dataset.adKey || String(Math.random());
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

export function initTextAdTracking({ onClick } = {}) {
  document.querySelectorAll('.text-ad, .text-inline-ad').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (onClick) onClick(href);
      // gtag('event', 'click', { event_category: 'Text Ad', event_label: href });
    });
  });
}

export function initAdsToolkit(options = {}) {
  initCloseButtons();
  initRotatingAds({ intervalMs: options.intervalMs ?? 8000 });
  initLazyAds({ threshold: options.threshold ?? 0.7 });
  initTextAdTracking({ onClick: options.onTextClick ?? ((href) => console.log('Text Ad Clicked:', href)) });
}

document.addEventListener('DOMContentLoaded', () => {
  initAdsToolkit({});
});