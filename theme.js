/**
 * Josie Stargazer - Theme Switch
 * Light is the default; the dark variant is applied via
 * [data-theme="dark"] on <html>. The preference is persisted
 * in localStorage under the key "theme".
 */
(function () {
  'use strict';

  function getStoredTheme() {
    try {
      return window.localStorage.getItem('theme');
    } catch (err) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem('theme', theme);
    } catch (err) {
      /* Storage unavailable: theme applies to this page view only */
    }
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    var toggle = document.querySelector('.theme-toggle');
    var isDark = theme === 'dark';

    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (toggle) {
      toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
      toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getStoredTheme() === 'dark' ? 'dark' : 'light');

    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        storeTheme(nextTheme);
      });
    }
  });
})();
