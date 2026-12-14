// The header slides away while scrolling down and comes back on the way up, when the
// pointer goes near the top of the window, or when a header control gets keyboard focus.
(() => {
  const start = () => {
    const head = document.querySelector('.site-head');
    if (!head) return;
    let lastY = scrollY, hidden = false;
    const show = v => { if (hidden === !v) return; hidden = !v; head.classList.toggle('is-hidden', hidden); };
    addEventListener('scroll', () => {
      const y = scrollY, dy = y - lastY;
      if (y < head.offsetHeight) show(true);
      else if (dy > 6) show(false);
      else if (dy < -6) show(true);
      if (Math.abs(dy) > 6 || y < head.offsetHeight) lastY = y;
    }, { passive: true });
    addEventListener('mousemove', e => { if (hidden && e.clientY < 72) show(true); }, { passive: true });
    head.addEventListener('focusin', () => show(true));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
