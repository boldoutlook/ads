import { initCloseButtons }   from './close.js';
import { initRotatingAds }    from './rotate.js';
import { initLazyAds }        from './lazy.js';
import { initTextAdTracking } from './track.js';

export function initAdsToolkit(options = {}) {
  initCloseButtons();
  initRotatingAds({ intervalMs: options.intervalMs ?? 8000 });
  initLazyAds({ threshold: options.threshold ?? 0.7 });
  initTextAdTracking({ onClick: options.onTextClick ?? ((href) => console.log('Text Ad Clicked:', href)) });
}

document.addEventListener('DOMContentLoaded', () => {
  initAdsToolkit({});
});
