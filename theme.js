// Light/dark switch shared by the dashboard pages. Loaded in <head> so the page never flashes the wrong theme.
(function () {
  var KEY = 'poetry-theme', root = document.documentElement;
  var SUN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  function paint() {
    var dark = root.dataset.theme === 'dark', label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      b.innerHTML = dark ? SUN : MOON; b.title = label; b.setAttribute('aria-label', label);
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    paint();
    document.querySelectorAll('.theme-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem(KEY, root.dataset.theme); } catch (e) {}
        paint();
        window.dispatchEvent(new Event('themechange'));
      });
    });
  });
})();
