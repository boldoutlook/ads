import { $all } from './dom.js';
export function initRotatingAds({ intervalMs = 8000 } = {}) {
  $all('.ad-rotate').forEach(container => {
    const ads = $all('.ad-box', container);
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
