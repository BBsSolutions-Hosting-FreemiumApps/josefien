(function () {
  "use strict";

  var OPSLAG_SLEUTEL = "josie-taal";

  // Sla taalkeuze op wanneer iemand op een taallink klikt
  var taalLinks = document.querySelectorAll("[data-set-lang]");
  for (var i = 0; i < taalLinks.length; i++) {
    taalLinks[i].addEventListener("click", function (e) {
      var gekozenTaal = e.currentTarget.getAttribute("data-set-lang");
      if (gekozenTaal === "nl" || gekozenTaal === "en") {
        try {
          window.localStorage.setItem(OPSLAG_SLEUTEL, gekozenTaal);
        } catch (err) {
          // localStorage kan uitstaan; negeren
        }
      }
    });
  }

  // Vul op de contactpagina het sessie-keuzeveld vooraf in als ?sessie=... in de URL staat
  try {
    var zoekParams = new URLSearchParams(window.location.search);
    var gekozenSessie = zoekParams.get("sessie");
    if (gekozenSessie) {
      var sessieSelect =
        document.getElementById("soort-sessie") ||
        document.getElementById("session-type");
      if (sessieSelect) {
        for (var j = 0; j < sessieSelect.options.length; j++) {
          if (sessieSelect.options[j].value === gekozenSessie) {
            sessieSelect.selectedIndex = j;
            break;
          }
        }
      }
    }
  } catch (err) {
    // URLSearchParams niet ondersteund; negeren
  }

  // Formulier-afhandeling op de contactpagina's (geen netwerkverkeer, wel HTML5-validatie)
  var formulier = document.querySelector("[data-aanvraagformulier]");
  if (formulier) {
    formulier.addEventListener("submit", function (e) {
      e.preventDefault();

      // Honeypot-controle
      var honeypot = formulier.querySelector('input[name="website"]');
      if (honeypot && honeypot.value.trim() !== "") {
        return;
      }

      if (!formulier.checkValidity()) {
        formulier.reportValidity();
        return;
      }

      var doel = formulier.getAttribute("data-bedanktpagina");
      if (doel) {
        window.location.assign(doel);
      }
    });
  }
})();
