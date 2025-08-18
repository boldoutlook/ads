import { $all } from './dom.js';
export function initTextAdTracking({ onClick } = {}) {
  $all('.text-ad, .text-inline-ad').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (onClick) onClick(href);
      // gtag('event', 'click', { event_category: 'Text Ad', event_label: href });
    });
  });
}
