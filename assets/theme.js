// Light / Dark for the inner pages, the same as on the home page: the system theme until the
// visitor picks one with the header button, then that choice (saved as "theme") everywhere.
// Load it in <head>, after assets/i18n.js, so the saved theme is set before the first paint.
(() => {
  const root = document.documentElement;
  const get = () => { try { return localStorage.getItem('theme'); } catch (e) { return null; } };
  const set = v => { try { localStorage.setItem('theme', v); } catch (e) {} };
  const saved = get();
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  const dark = matchMedia('(prefers-color-scheme: dark)');
  const shown = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
  const label = () => {
    root.dataset.shownTheme = shown();
    const en = window.I18N && I18N.lang === 'en', toDark = shown() === 'light';
    const text = en ? (toDark ? 'Switch to dark theme' : 'Switch to light theme')
                    : (toDark ? 'Passa al tema scuro' : 'Passa al tema chiaro');
    document.querySelectorAll('.theme-btn').forEach(b => b.setAttribute('aria-label', text));
  };

  document.addEventListener('click', e => {
    if (!e.target.closest || !e.target.closest('.theme-btn')) return;
    root.dataset.theme = shown() === 'dark' ? 'light' : 'dark';
    set(root.dataset.theme);
    label();
  });
  dark.addEventListener('change', label);
  addEventListener('langchange', label);
  document.addEventListener('DOMContentLoaded', label);
  // a page restored by Back keeps its old theme: catch up with a choice made meanwhile
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    const s = get();
    if (s === 'light' || s === 'dark') root.dataset.theme = s;
    label();
  });
})();
