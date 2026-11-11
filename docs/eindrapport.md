# Eindrapport — Kernsite Josie Stargazer (lokale, statische site)

Datum: 11 november 2025
Status: **afgerond, lokaal** — niet gepusht, niet gedeployd.

## Wat is opgeleverd

Een tweetalige, volledig statische kernsite (Nederlands + Engels) als tussenstap
naar WordPress. Gebruikte techniek: statische HTML + CSS + vanilla JS
(`app.js`). Geen framework, geen CDN, geen trackers, geen cookies.

### Pagina's (13)

| Pagina | Taal | Content |
| --- | --- | --- |
| `index.html` | redirect | stuurt door naar laatst gekozen taal (localStorage, lokaal) |
| `nl/index.html` | NL | Home |
| `nl/aanbod.html` | NL | Aanbod |
| `nl/over-josie.html` | NL | Over Josie |
| `nl/contact.html` | NL | Contact |
| `nl/bedankt.html` | NL | Bedankt |
| `nl/privacy.html` | NL | Privacy (concept) |
| `en/index.html` | EN | Home |
| `en/offerings.html` | EN | Offerings |
| `en/about-josie.html` | EN | About Josie |
| `en/contact.html` | EN | Contact |
| `en/thank-you.html` | EN | Thank you |
| `en/privacy.html` | EN | Privacy (concept) |

### Bewuste keuzes

- **Prijzen**: niet ingevuld ("Prijs volgt — Josie bevestigt dit zelf" /
  "Price to be confirmed by Josie") tot Josie ze bevestigt.
- **Instagram/Facebook**: handle @josiestargazer als platte tekst, zonder link,
  tot het echte profiel bevestigd is.
- **Contactformulier**: concept — valideert, maar verstuurt niets.
- **Foto's**: 22 bestanden uit `bron/oude-site/fotos/` — 6 in de hoofdlayout
  (`assets/`), 16 als archief (`assets/archief/`).
- **Bronmateriaal**: `bron/oude-site/` met `inhoud.md`, `teksten/home.md` en
  `fotos/`.

## Verificatie: http.server-test (uitgevoerd en geslaagd)

Een eerdere testrun was afgebroken en is opnieuw uitgevoerd met:

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Alle 13 pagina's zijn getest met `curl` (statuscode, grootte, aanwezigheid van
sluitende `</html>`):

| URL-pad | HTTP | Grootte (bytes) | `</html>` |
| --- | --- | --- | --- |
| `/index.html` | 200 | 1627 | ✓ |
| `/nl/index.html` | 200 | 5240 | ✓ |
| `/nl/aanbod.html` | 200 | 5646 | ✓ |
| `/nl/over-josie.html` | 200 | 3263 | ✓ |
| `/nl/contact.html` | 200 | 5492 | ✓ |
| `/nl/privacy.html` | 200 | 3737 | ✓ |
| `/nl/bedankt.html` | 200 | 2310 | ✓ |
| `/en/index.html` | 200 | 5237 | ✓ |
| `/en/offerings.html` | 200 | 5590 | ✓ |
| `/en/about-josie.html` | 200 | 3235 | ✓ |
| `/en/contact.html` | 200 | 5498 | ✓ |
| `/en/privacy.html` | 200 | 3675 | ✓ |
| `/en/thank-you.html` | 200 | 2319 | ✓ |

Resultaat: **13/13 pagina's HTTP 200 met volledige HTML.**

Na de test is alleen het opgestarte `python -m http.server`-proces gestopt
(geen breed `taskkill` op alle python-processen).

Aanvullende statische controle: alle interne `href`/`src`-verwijzingen in de
13 pagina's wijzen naar bestaande bestanden (CSS, JS, afbeeldingen, taallinks) —
**0 kapotte verwijzingen**.

## Open punten (wachten op bevestiging door Josie)

1. **Prijzen** — bedragen uit de oude site (€77, €7, $7,77, "vanaf €7") zijn
   bewust niet overgenomen.
2. **Social-mediaprofielen** — echte links volgen na bevestiging.
3. **Contactformulier** — werkelijke verzending moet nog aangesloten worden
   (in WordPress-fase).

## Volgende stappen (buiten scope van deze fase)

- Teksten en prijzen laten bevestigen door Josie.
- Overschakelen naar WordPress; deze kernsite dient daarbij als referentie.
- Deploy pas na bevestiging — er staat niets live.

---

## Naslag: formuliercheck hersteld (tweede ronde)

**Probleem.** Het contactformulier (`nl/contact.html` en `en/contact.html`)
staat op `novalidate`, maar het oude JavaScript ging na `preventDefault` direct
naar de bedankpagina. Een lege testdoorgang kwam zo alsnog op
`bedankt.html` / `thank-you.html` terecht.

**Herstel (`app.js`).** Na `preventDefault` geldt nu:

1. Honeypot gevuld → stilzwijgend stoppen (bots), niets doen.
2. Vervolgens de verplichte velden controleren met de Constraint Validation
   API: soort sessie (select met lege standaardoptie), naam, geldig
   e-mailadres en de privacy-checkbox — alle vier zitten al als `required`
   in beide formulieren.
3. Ongeldig → `form.reportValidity()` toont de native validatie, de bezoeker
   blijft op de pagina, er wordt niets verstuurd.
4. Geldig én lege honeypot → doorgang naar de bedankpagina
   (`data-bedanktpagina` kenmerk).

**Verificatie.**

- Logicatest van de handler (kopie in een DOM-stub): leeg formulier en
  ongeldig e-mailadres → validatie tonen, geen navigatie; honeypot gevuld →
  geen navigatie, geen validatie; geldig formulier → navigatie naar
  `bedankt.html`. Alle gevallen gedragen zich zoals bedoeld.
- `node --check app.js` → syntaxis geldig.
- Beide formulieren hebben 4 verplichte velden (`required`).
- Geen `fetch`, geen netwerk, geen push, geen deploy — alleen lokaal
  gecommit.
