// Shared by every poetry page: the top bar, the light/dark switch, the notebook filter and the common look.
// Loaded in <head> so the page never flashes the wrong theme.
(function () {
  'use strict';
  var root = document.documentElement, THEME = 'poetry-theme', NB = 'poetry-notebook';
  var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var PAGES = [['index.html', 'Statistics'], ['themes.html', 'Themes'], ['inspiration.html', 'Inspiration'],
    ['tags.html', 'Tags']];
  // Close readings of one notebook each, listed in their own menu: page, label, notebook.
  // A new one built on notebook.html needs one line here and one row in the database.
  var ANALYSES = [['dragonfly.html', 'Dragonfly Notebook', '[2018-2019] - dragonfly notebook'],
    ['mae-rim-krabi.html', 'Mae Rim–Krabi', '[2026] - Mae Rim - Krabi'],
    ['notebook.html?n=vietnam-2025', 'Vietnam 2025', '[2025] - Vietnam']];
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  root.dataset.theme = store(THEME) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  // One palette and type for all pages: each page's own color names are pointed at the same values.
  var LIGHT = { bg: '#f7f6f2', panel: '#ffffff', fg: '#1f1e1b', muted: '#6b6860', line: '#e3e0d8' };
  var DARK = { bg: '#1b1a18', panel: '#24231f', fg: '#ecebe6', muted: '#a39f95', line: '#36342f' };
  var NAMES = { bg: ['--color-bg', '--bg', '--paper'], panel: ['--color-panel', '--panel', '--surface'],
    fg: ['--color-fg', '--fg', '--ink'], muted: ['--color-fg-muted', '--muted', '--mute', '--ink-2', '--ink-3'],
    line: ['--color-border-line', '--rule', '--line'] };
  function vars(p) { return Object.keys(NAMES).map(function (k) { return NAMES[k].concat('--ps-' + k).map(function (n) { return n + ':' + p[k]; }).join(';'); }).join(';'); }
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif', SERIF = 'Georgia,"Iowan Old Style","Times New Roman",serif';
  var CSS = ':root:root[data-theme="light"]{' + vars(LIGHT) + ';color-scheme:light}' +
    ':root:root[data-theme="dark"]{' + vars(DARK) + ';color-scheme:dark}' +
    ':root:root{--body:' + SANS + ';--f-body:' + SANS + ';--sans:' + SANS + ';--display:' + SERIF + ';--serif:' + SERIF + ';--f-display:' + SERIF + '}' +
    'html body{background:var(--ps-bg);color:var(--ps-fg);font-family:' + SANS + '}' +
    'html body h1{font-family:' + SERIF + ';font-weight:400;letter-spacing:0}' +
    '.ps-bar{box-sizing:border-box;width:100%;min-width:0;max-width:1180px;margin:0 auto;padding:12px 16px 4px;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;font:13px/1.3 ' + SANS + ';color:var(--ps-muted)}' +
    '.wrap>.ps-bar{padding:0;margin:0 0 16px}' +
    '.ps-bar *{box-sizing:border-box}' +
    '.ps-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.7fr);gap:6px}' +
    '.ps-bar .ps-links a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:40px;margin:0;padding:4px;border:1px solid var(--ps-line);border-radius:8px;background:var(--ps-panel);color:var(--ps-fg);text-decoration:none;font:13px ' + SANS + '}' +
    // The notebook analyses menu gets a faint tint: close readings, unlike the pages that count across poems.
    '.ps-bar .ps-links .ps-an{width:100%;min-width:0;height:100%;min-height:40px;margin:0;padding:0 8px;border:1px solid var(--ps-line);border-radius:8px;background:#edf3fc;color:var(--ps-fg);font:13px ' + SANS + ';text-overflow:ellipsis;cursor:pointer}' +
    ':root[data-theme="dark"] .ps-bar .ps-links .ps-an{background:#212834}' +
    ':root:root .ps-bar .ps-links .ps-an.on{background:var(--ps-fg);color:var(--ps-bg);border-color:var(--ps-fg)}' +
    ':root:root .ps-bar .ps-links a[aria-current]{background:var(--ps-fg);color:var(--ps-bg);border-color:var(--ps-fg)}' +
    '.ps-tools{min-width:0;display:flex;gap:6px;align-items:center}' +
    '.ps-bar .ps-nb{flex:1 1 0;width:0;min-width:0;max-width:100%;text-overflow:ellipsis;height:40px;padding:0 10px;border:1px solid var(--ps-line);border-radius:8px;background:var(--ps-panel);color:var(--ps-fg);font:16px ' + SANS + '}' +
    '.ps-bar .ps-acts{display:flex;gap:6px}' +
    '.ps-bar .ps-acts button{display:block;width:auto;height:40px;margin:0;padding:0 14px;border:1px solid var(--ps-line);border-radius:8px;background:var(--ps-panel);color:var(--ps-fg);font:13px ' + SANS + ';text-decoration:none;cursor:pointer}' +
    '.theme-btn{display:inline-flex;flex:none;align-items:center;justify-content:center;width:40px;height:40px;margin:0;padding:0;border:1px solid var(--ps-line);border-radius:8px;background:var(--ps-panel);color:var(--ps-fg);cursor:pointer}' +
    '.theme-btn svg{width:18px;height:18px;flex:none}' +
    '.ps-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 14px;font-size:12px;overflow-wrap:anywhere}' +
    '.ps-meta>*{margin:0!important}' +
    '.ps-float{position:fixed;top:12px;right:12px;z-index:20}' +
    '@media(max-width:640px){.ps-links{grid-template-columns:repeat(3,minmax(0,1fr))}.ps-bar .ps-links .ps-an{grid-column:span 2}.ps-tools{flex-wrap:wrap}.ps-bar .ps-nb{flex:1 1 calc(100% - 46px)}.ps-bar .ps-acts{flex:1 1 100%}.ps-bar .ps-acts button{flex:1}}';

  function paint() {
    var dark = root.dataset.theme === 'dark', label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    document.querySelectorAll('.theme-btn').forEach(function (b) { b.innerHTML = dark ? SUN : MOON; b.title = label; b.setAttribute('aria-label', label); });
  }
  function themeButton(extra) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'theme-btn' + (extra || '');
    b.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      store(THEME, root.dataset.theme); paint();
      window.dispatchEvent(new Event('themechange'));
    });
    return b;
  }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  // Notebook filter. A poem's notebook is its collection, or its UpNote notebook when it has no collection.
  var listeners = [], select, pending, fixed = null, value = store(NB) || '';
  var of = function (p) { return p.collection != null ? p.collection : (p.notebook || ''); };
  var api = window.poetry = {
    of: of,
    get notebook() { return value; },
    filter: function (rows) { return value ? rows.filter(function (r) { return of(r) === value; }) : rows; },
    onNotebook: function (fn) { listeners.push(fn); },
    // Fill the menu from poem rows; newest year first, undated names after.
    options: function (rows) {
      if (!select) { pending = rows; return; } // the bar isn't built yet
      var count = {};
      rows.forEach(function (r) { var n = of(r); if (n) count[n] = (count[n] || 0) + 1; });
      var names = Object.keys(count).sort(function (a, b) {
        var x = a.charAt(0) === '[' && /^\[\d/.test(a), y = /^\[\d/.test(b);
        return x !== y ? (x ? -1 : 1) : x ? b.localeCompare(a) : a.localeCompare(b);
      });
      if (!fixed && value && !count[value]) { value = ''; store(NB, ''); }
      select.replaceChildren(new Option('All notebooks', ''));
      names.forEach(function (n) { select.add(new Option(n + ' (' + count[n].toLocaleString('en-US') + ')', n)); });
      select.value = fixed || value;
    },
    // Pages about one notebook read the list themselves.
    loadOptions: async function (sb) {
      var rows = [];
      for (var from = 0; ; from += 1000) {
        var res = await sb.from('poems_meta').select('id,notebook,collection').order('id').range(from, from + 999);
        if (res.error) return rows;
        rows = rows.concat(res.data);
        if (res.data.length < 1000) break;
      }
      api.options(rows);
      return rows;
    },
    // A view-only account sees just the theme switch and sign out.
    owner: function (yes) { document.querySelectorAll('.ps-links,.ps-nb').forEach(function (e) { e.hidden = !yes; e.style.display = yes ? '' : 'none'; }); }
  };

  var me = document.currentScript;
  document.addEventListener('DOMContentLoaded', function () {
    var style = el('style'); style.textContent = CSS; document.head.appendChild(style);
    var app = document.getElementById('app') || document.getElementById('page');
    var host = (app.id === 'page' ? app : app.querySelector(':scope > div.wrap:not(.topnav)')) || app;

    var bar = el('div', 'ps-bar'), links = el('nav', 'ps-links'), tools = el('div', 'ps-tools'), acts = el('span', 'ps-acts'), meta = el('div', 'ps-meta');
    var here = location.pathname.split('/').pop() || 'index.html';
    if (here === 'notebook.html') here += '?n=' + new URLSearchParams(location.search).get('n');
    var current = ANALYSES.filter(function (a) { return a[0] === here; })[0];
    fixed = current ? current[2] : null;
    PAGES.forEach(function (p) { var a = el('a'); a.href = p[0]; a.textContent = p[1]; if (p[0] === here) a.setAttribute('aria-current', 'page'); links.appendChild(a);
      // Choosing Statistics from the bar always starts on the whole archive.
      if (p[0] === 'index.html') a.addEventListener('click', function () { value = ''; store(NB, ''); }); });
    var menu = el('select', 'ps-an' + (current ? ' on' : '')); menu.setAttribute('aria-label', 'Notebook analyses');
    menu.add(new Option('Notebook analyses', ''));
    ANALYSES.forEach(function (a) { menu.add(new Option(a[1], a[0])); });
    menu.value = current ? current[0] : '';
    menu.addEventListener('change', function () { if (menu.value && menu.value !== here) location.href = menu.value; });
    // Coming back with the browser's Back button shows this page's own entry again.
    window.addEventListener('pageshow', function () { menu.value = current ? current[0] : ''; });
    links.appendChild(menu);
    select = el('select', 'ps-nb'); select.setAttribute('aria-label', 'Filter by notebook');
    select.add(new Option(fixed || 'All notebooks', fixed || ''));
    select.addEventListener('change', function () {
      value = select.value; store(NB, value);
      if (fixed) location.href = 'index.html';
      else listeners.forEach(function (fn) { fn(value); });
    });
    // Move each page's own buttons and status text into the bar (their handlers come with them).
    ['refresh', 'logout', 'signout'].forEach(function (id) { var b = document.getElementById(id); if (b && !b.closest('.lens')) acts.appendChild(b); });
    ['stamp', 'who'].forEach(function (id) { var s = document.getElementById(id); if (s) meta.appendChild(s); });
    tools.append(select, themeButton(), acts);
    bar.append(links, tools, meta);
    host.querySelectorAll(':scope > .topbar, :scope > .topnav, :scope > #toplinks, :scope > .bar').forEach(function (e) { e.style.display = 'none'; });
    var tagsNav = app.querySelector(':scope > .topnav'); if (tagsNav) tagsNav.style.display = 'none';
    host.prepend(bar);
    // Sign-in screens get the switch on its own.
    ['auth', 'gate'].forEach(function (id) { var g = document.getElementById(id); if (g) g.appendChild(themeButton(' ps-float')); });
    if (pending) api.options(pending);
    paint();
  });
})();
