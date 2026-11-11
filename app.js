/* Josie Stargazer — kernsite (concept), vanilla JS.
   Geen netwerkcalls, geen trackers. Taalvoorkeur staat alleen in localStorage van de bezoeker. */
(function () {
  "use strict";

  var LANG_KEY = "josie-taal";

  function bewaarTaal(taal) {
    try {
      window.localStorage.setItem(LANG_KEY, taal);
    } catch (e) {
      /* localStorage niet beschikbaar: dan zonder geheugen werken. */
    }
  }

  /* Taalkeuze onthouden bij klikken op de taalwisselaar. */
  document.querySelectorAll("[data-taal]").forEach(function (link) {
    link.addEventListener("click", function () {
      bewaarTaal(link.getAttribute("data-taal"));
    });
  });

  /* Contactformulier: alleen lokale testdoorgang, niets wordt verstuurd. */
  var form = document.querySelector("[data-conceptformulier]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Honeypot-veld: als een bot het onzichtbare veld invult, gewoon niets doen. */
      var honeypot = form.querySelector("[data-honeypot]");
      if (honeypot && honeypot.value) {
        return;
      }

      /* novalidate staat aan, dus de browser controleert niet zelf: controleer
         hier de verplichte velden (soort sessie, naam, geldig e-mailadres,
         privacy-checkbox). Bij fouten de validatie tonen en op de pagina
         blijven — er wordt niets verstuurd. */
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var doelpagina = form.getAttribute("data-bedanktpagina") || "bedankt.html";
      window.location.assign(doelpagina);
    });
  }
})();
