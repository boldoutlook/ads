import { $all } from './dom.js';
export function initCloseButtons() {
  $all('.ad-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.ad-box, .text-ad');
      if (box) box.style.display = 'none';
    });
  });
}
