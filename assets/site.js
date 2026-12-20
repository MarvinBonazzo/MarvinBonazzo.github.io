// Everything the pages share: language, theme, email link. Load it in <head>, before the CSS,
// so the saved language and theme are set before the first paint.
(() => {
  const root = document.documentElement;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const all = s => document.querySelectorAll(s);
  root.classList.add('js');

  // Language: a ?lang=it|en link first, then the last choice, otherwise English.
  // Static text carries both versions (lang="it" / lang="en"); style.css hides the one not in use.
  const ok = l => l === 'it' || l === 'en';
  let lang = new URLSearchParams(location.search).get('lang');
  if (ok(lang)) set('lang', lang); else lang = get('lang');
  if (!ok(lang)) lang = 'en';
  root.lang = lang;

  // Theme: the system one until the visitor picks, then that choice.
  const system = matchMedia('(prefers-color-scheme: dark)');
  const useTheme = v => { if (v === 'light' || v === 'dark') root.dataset.theme = v; };
  useTheme(get('theme'));
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';

  const pick = (it, en) => (lang === 'en' ? en : it);
  window.I18N = {
    pick,
    t: v => (v && typeof v === 'object' && 'it' in v ? v[lang] ?? v.it : v)
  };

  // Each button says what you get by pressing it.
  const label = () => {
    all('.lang-btn').forEach(b => {
      b.textContent = pick('English', 'Italiano');
      b.setAttribute('aria-label', pick('English: switch to English', 'Italiano: passa all’italiano'));
    });
    all('.theme-btn').forEach(b => {
      b.textContent = isDark() ? pick('Chiaro', 'Light') : pick('Scuro', 'Dark');
      b.setAttribute('aria-label', isDark() ? pick('Chiaro: passa al tema chiaro', 'Light: switch to light theme') : pick('Scuro: passa al tema scuro', 'Dark: switch to dark theme'));
    });
    for (const a of ['href', 'alt']) all(`[data-en-${a}]`).forEach(el => el.setAttribute(a, el.getAttribute(`data-${lang}-${a}`)));
  };
  const setLang = l => {
    if (!ok(l) || l === lang) return;
    lang = root.lang = l; set('lang', l); label();
    dispatchEvent(new Event('langchange'));
  };

  document.addEventListener('click', e => {
    if (e.target.closest('.lang-btn')) setLang(lang === 'it' ? 'en' : 'it');
    if (e.target.closest('.theme-btn')) { useTheme(isDark() ? 'light' : 'dark'); set('theme', root.dataset.theme); label(); }
  });
  system.addEventListener('change', label);
  // a page restored by Back catches up with choices made meanwhile
  addEventListener('pageshow', e => { if (e.persisted) { setLang(get('lang')); useTheme(get('theme')); label(); } });

  document.addEventListener('DOMContentLoaded', () => {
    label();
    // the address is put together here, so the page source doesn't hold it as plain text
    const rev = s => s.split('').reverse().join('');
    all('.js-mail').forEach(a => {
      const m = rev(a.dataset.u) + '@' + rev(a.dataset.d);
      a.href = 'mailto:' + m;
      if (!a.hasAttribute('data-keep')) a.textContent = m;
    });
  });
})();
