import { $all } from './dom.js';
export function initLazyAds({ threshold = 0.7 } = {}) {
  const lazyAds = $all('.lazy-ad');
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
