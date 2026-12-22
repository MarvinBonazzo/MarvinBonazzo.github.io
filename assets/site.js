// Everything the pages share: language and email link. Load it in <head>, before the CSS,
// so the saved language is set before the first paint. The site has a light theme only.
(() => {
  const root = document.documentElement;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const all = s => document.querySelectorAll(s);
  root.classList.add('js');

  // Language: a ?lang=it|en link first, then the last choice, otherwise English.
  // Static text carries both versions (lang="it" / lang="en"): the one not in use gets the hidden
  // attribute, so it is neither shown nor read; <html lang> follows the choice, which is saved.
  const ok = l => l === 'it' || l === 'en';
  let lang = new URLSearchParams(location.search).get('lang');
  if (ok(lang)) set('lang', lang); else lang = get('lang');
  if (!ok(lang)) lang = 'en';
  root.lang = lang;

  // a theme saved by the old dark mode is no longer used
  try { localStorage.removeItem('theme'); } catch (e) {}

  const pick = (it, en) => (lang === 'en' ? en : it);
  const sync = () => all('body [lang="it"], body [lang="en"]').forEach(el => { el.hidden = el.lang !== lang; });
  window.I18N = {
    pick,
    t: v => (v && typeof v === 'object' && 'it' in v ? v[lang] ?? v.it : v),
    sync
  };

  // The button says what you get by pressing it.
  const label = () => {
    all('.lang-btn').forEach(b => {
      b.textContent = pick('English', 'Italiano');
      b.setAttribute('aria-label', pick('English: switch to English', 'Italiano: passa all’italiano'));
    });
    for (const a of ['href', 'alt', 'content', 'aria-label']) all(`[data-en-${a}]`).forEach(el => el.setAttribute(a, el.getAttribute(`data-${lang}-${a}`)));
    const title = document.querySelector('title[data-en]');
    if (title) document.title = title.dataset[lang];
  };
  const setLang = l => {
    if (!ok(l) || l === lang) return;
    lang = root.lang = l; set('lang', l); sync(); label();
    dispatchEvent(new Event('langchange'));
  };

  document.addEventListener('click', e => {
    if (e.target.closest('.lang-btn')) setLang(lang === 'it' ? 'en' : 'it');
  });
  // a page restored by Back catches up with a language chosen meanwhile
  addEventListener('pageshow', e => { if (e.persisted) setLang(get('lang')); });

  document.addEventListener('DOMContentLoaded', () => {
    sync();
    label();
    // the address is put together here, so the page source doesn't hold it as plain text. It is never
    // written on the page either (it holds a surname): the link says "Email me"
    const rev = s => s.split('').reverse().join('');
    all('.js-mail').forEach(a => {
      const m = rev(a.dataset.u) + '@' + rev(a.dataset.d);
      a.href = 'mailto:' + m;
      a.target = '_blank';   // like GitHub, the email opens apart (a new tab with webmail), the site stays where it is
      a.rel = 'noopener';
    });
  });
})();
