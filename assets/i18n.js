// Two languages, Italian and English, picked here in <head> before the page is drawn:
// a ?lang=it|en link first, then the visitor's last choice, then the browser's language
// (Italian -> it, anything else -> en).
// Static text carries both versions side by side (lang="it" / lang="en") and style.css hides
// the one not in use. Attributes are swapped from data-en-alt, data-en-href, ...
// Pages drawn from projects.js read I18N.t() and redraw on the "langchange" event.
(() => {
  const KEY = 'lang';
  const ok = l => l === 'it' || l === 'en';
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  };

  let lang = new URLSearchParams(location.search).get('lang');
  if (ok(lang)) store.set(lang);
  else lang = store.get();
  if (!ok(lang)) {
    const first = (navigator.languages && navigator.languages[0]) || navigator.language || 'it';
    lang = /^it\b/i.test(first) ? 'it' : 'en';
  }
  const root = document.documentElement;
  root.lang = lang;

  const ATTRS = ['alt', 'aria-label', 'title', 'href'];
  const swap = () => {
    for (const a of ATTRS) for (const el of document.querySelectorAll(`[data-en-${a}]`)) {
      if (!el.hasAttribute(`data-it-${a}`)) el.setAttribute(`data-it-${a}`, el.getAttribute(a) || '');
      el.setAttribute(a, el.getAttribute(`data-${lang}-${a}`));
    }
    // IT / EN buttons in the header: the language in use is pressed
    for (const b of document.querySelectorAll('[data-set-lang]')) b.setAttribute('aria-pressed', String(b.dataset.setLang === lang));
  };

  const I18N = window.I18N = {
    get lang() { return lang; },
    // {it, en} -> the text in the current language; anything else comes back as it is
    t: v => (v && typeof v === 'object' && !Array.isArray(v) && 'it' in v) ? (v[lang] ?? v.it) : v,
    pick: (it, en) => (lang === 'en' ? en : it),
    set(l) {
      if (!ok(l) || l === lang) return;
      lang = l; root.lang = l; store.set(l); swap();
      dispatchEvent(new CustomEvent('langchange', { detail: l }));
    }
  };

  document.addEventListener('DOMContentLoaded', swap);
  document.addEventListener('click', e => {
    if (!e.target.closest) return;
    if (e.target.closest('[data-lang-switch]')) I18N.set(lang === 'it' ? 'en' : 'it');
    const b = e.target.closest('[data-set-lang]');
    if (b) I18N.set(b.dataset.setLang);
  });
  // a page restored by Back keeps its old language: catch up with the choice made meanwhile
  addEventListener('pageshow', e => { if (e.persisted) { const s = store.get(); if (ok(s)) I18N.set(s); } });
})();
