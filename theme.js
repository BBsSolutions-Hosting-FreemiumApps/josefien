/**
 * Josie Stargazer - Theme Switch (kernsite-mix)
 * Licht is de standaard; de donkere variant wordt toegepast via
 * [data-theme="dark"] op <html>. De voorkeur wordt bewaard in
 * localStorage onder de sleutel "theme".
 */
(function () {
  "use strict";

  function applyTheme(theme, store) {
    var root = document.documentElement;

    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }

    if (store) {
      try {
        window.localStorage.setItem("theme", theme);
      } catch (err) {
        /* localStorage kan uitstaan; negeren */
      }
    }

    var toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var opgeslagen = null;
    try {
      opgeslagen = window.localStorage.getItem("theme");
    } catch (err) {
      /* negeren */
    }

    applyTheme(opgeslagen === "dark" ? "dark" : "light", false);

    var toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var isDonker = document.documentElement.getAttribute("data-theme") === "dark";
        applyTheme(isDonker ? "light" : "dark", true);
      });
    }
  });
})();
