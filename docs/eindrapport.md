# Eindrapport — Kernsite Mix-Demo Josie Stargazer

Datum: 12 november 2026  
Branch: `kernsite-mix-demo` (afgeleid van `kernsite-oude-inhoud` @ `7322b34`)  
Status: **afgerond** — branch gepusht naar `origin/kernsite-mix-demo`; gedeployd naar de bestaande Netlify-testsituatie `voluble-tiramisu-4bd43a.netlify.app` (op uitdrukkelijk verzoek van Ben, 12 november 2026). Niet gemerged met `main`, Josies domein en DNS onaangetast, `noindex, nofollow` staat nog op alle pagina's.

---

## 1. Wat is er opgeleverd

Een verfijnde, tweetalige statische kernsite waarin de sterke kanten van de twee eerdere richtingen zijn samengebracht:
1. **Van de eerdere demo (`132abab:josiestargazer-demo`)**:
   - De complete set CSS-design tokens (`--paper: #f7f3ed`, `--surface: #fffdfa`, `--plum: #4b344d`, `--plum-soft: #eee7ee`, `--gold: #775b22`, `--gold-line: #b7a16d`, `--border: #ded6dc`, enz.).
   - Typografie op basis van neutrale systeemfonts (`Georgia` voor koppen en woordmerk; schreefloos voor lopende tekst; geen externe webfonts).
   - Componenten: `.demo-banner` bovenaan elke pagina, `.eyebrow` in goudkapitalen, `.service-card` met genummerde stappen `01` t/m `07`, `.process-band` (*"Kiezen → Aanvragen → Josie bevestigt"*), `.faq-grid` met 5 `<details>`-vragen, en `.request-layout` met `.sensitive-warning` infostrip.
2. **Van de authentieke kernsite (`kernsite-oude-inhoud`)**:
   - Alle 13 pagina's (`index.html`, `/nl/` en `/en/`) met volledige statische HTML.
   - Josie's eigen teksten: hero-titel (*"Bringing you clarity, perspective and positivity in the golden age"* / *"Helderheid, perspectief en positiviteit, voor jou, in het gouden tijdperk"*), het merkverhaal *Helen · Spelen · Delen* / *Heal · Play · Share*, en nuchtere werkgrenzen (geen medische claims).
   - Originele beelden uit `assets/` (Josie's echte portret `img_7761.jpg` in de hero en op de taalkaart, `20200902_132150.jpg` op de Over Josie-pagina, en de sfeerfoto's).
   - Veilige sociale vermeldingen: e-mail `stargazerjosie@gmail.com` als mailto, Instagram `@josiestargazer` als platte tekst (geen aannames over URLs), YouTube/Facebook als *"link volgt, nog te bevestigen"*.
3. **Prijzen en donatieroute**:
   - Indicatieve prijzen uit eerdere aantekeningen met verplichte caveat: `€7,77` voor korte videoreading en `€77` voor een sessie van 30–60 min (live of videocall) vergezeld van *"Josie bevestigt dit zelf."* / *"Josie confirms this herself."*.
   - Donatiekaart (`07`): *"Sessies op donatiebasis"* voor lagere inkomens via overleg op Instagram/YouTube (zonder formulierlink).
   - Duidelijke bronnotitie onder het aanbod: *"Deze bedragen komen uit eerdere gegevens en zijn nog niet door Josie bevestigd als actueel. Hier wordt niets betaald."*.
4. **Formulierkoppeling en query-parameter**:
   - Kaarten 01 t/m 06 linken naar `contact.html?sessie=...`.
   - `app.js` leest deze query-parameter uit en selecteert direct het juiste sessietype in het formulier.
   - Constraint validation en honeypot-check blijven actief vóór doorsturen naar `bedankt.html` / `thank-you.html`. Er wordt geen data over het netwerk verzonden.

---

## 2. Pagina-overzicht (13 bestanden)

| Bestand | Taal | Doel & Inhoud |
| --- | --- | --- |
| `index.html` | Meertalig | Taalkeuzekaart met portret `assets/img_7761.jpg` en knoppen naar NL en EN |
| `nl/index.html` | NL | Home: hero, aanbod-overzicht (5 kaarten incl. donatie), procesband, over-preview, 5 FAQ-items |
| `nl/aanbod.html` | NL | Aanbod: alle 7 genummerde kaarten (`01` t/m `07`), bronnotitie, toekomstplannen, procesband, FAQ |
| `nl/over-josie.html` | NL | Over Josie: portretfoto, verhaal, Helen/Spelen/Delen, rustige werkgrenzen |
| `nl/contact.html` | NL | Contact: uitleg, sociale kanalen, gevoeligheidsmelding, aanvraagformulier, FAQ |
| `nl/bedankt.html` | NL | Bedankpagina (conceptmelding dat er niets is verzonden) |
| `nl/privacy.html` | NL | Privacy & werkgrenzen (geen cookies, doelbinding, geen medische zorg) |
| `en/index.html` | EN | Home: hero, offerings overview, process band, about preview, 5 FAQ items |
| `en/offerings.html` | EN | Offerings: all 7 numbered cards (`01` to `07`), source note, future plans, process band, FAQ |
| `en/about-josie.html` | EN | About Josie: photo, story, Heal/Play/Share, clear boundaries |
| `en/contact.html` | EN | Contact: details, social notes, sensitive warning, request form, FAQ |
| `en/thank-you.html` | EN | Thank you page (concept preview notice) |
| `en/privacy.html` | EN | Privacy & scope of sessions |

---

## 3. Verificatie & Technische controle

1. **Robots-instructie**:
   - Alle 13 HTML-bestanden bevatten `<meta name="robots" content="noindex, nofollow">`.
2. **Conceptbanner**:
   - Alle 13 HTML-bestanden bevatten de zichtbare banner `.demo-banner`: *"Concept — er wordt niets verstuurd."* / *"Concept — no requests are sent."*.
3. **Links en bronbestanden**:
   - Geautomatiseerde controle uitgevoerd op alle interne `href`- en `src`-attributen over alle 13 bestanden: 0 gebroken verwijzingen.
3b. **Lokale servertest (12 november 2026, herhaald)**:
   - `python -m http.server 8080 --bind 127.0.0.1` gestart vanuit de JOSEFien-map.
   - Alle 13 pagina's + 2 varianten met query-parameter
     (`nl/contact.html?sessie=hoopdance`, `en/contact.html?sessie=meditatie`)
     getest met `curl`: 15/15 maal HTTP 200 met volledige HTML (sluitende
     `</html>`).
   - Spot-check van `assets/img_7761.jpg`, `assets/20200902_132150.jpg`,
     `assets/zen-2040340_1920.jpg`, `styles.css` en `app.js`: allemaal HTTP 200.
   - Na de test is alleen het opgestarte serverproces gestopt (gericht op het
     proces-ID, geen brede `taskkill` op python.exe).
4. **JavaScript syntaxis & functionaliteit**:
   - `node --check app.js` zonder waarschuwingen of fouten geslaagd.
   - Formuliervalidatie (`checkValidity()`, `reportValidity()`), honeypot-bescherming en query parameter pre-selectie (`?sessie=...`) geverifieerd.
5. **Veiligheidsafspraken**:
   - Branch `kernsite-mix-demo` gepusht naar GitHub (op verzoek van Ben); `main` niet gewijzigd, geen merge.
   - `josefien-mix-prompt.md`, `josefien-kernsite-prompt.md`, `.env`, `concepts_brief.md` en `docs/designs/` zijn uitgesloten via `.gitignore`; `site-dist/` en `.netlify/` eveneens.

---

## 4. Deploy naar Netlify (12 november 2026, op verzoek van Ben)

- Doel: de bestaande Netlify-projectsite **voluble-tiramisu-4bd43a**
  (`http://voluble-tiramisu-4bd43a.netlify.app`), dev-plan, géén custom domein —
  dus Josies eigen domein, DNS en `main` blijven onaangetast. GitHub Pages is
  niet gewijzigd.
- Wat er gedept is: uitsluitend de sitebestanden. Via `netlify.toml` wordt de
  publicatiemap `site-dist/` (kopie van `index.html`, `styles.css`, `app.js`,
  `assets/`, `nl/`, `en/`) uitgerold; `bron/`, `docs/`, README, zip-bestand en
  de promptbestanden zitten niet in de publicatiemap.
- Verificatie na deploy (deployId `6af5004a6a7f7092287e196b`, state ready):
  - 13 pagina's + `styles.css` + `app.js` + hoofd- en archieffoto's: allemaal
    HTTP 200 en de juiste mixinhoud (prijzen met voorbehoud, donatiekaart,
    conceptbanner).
  - Op de live testsite geven `josefien-mix-prompt.md`,
    `josefien-kernsite-prompt.md`, `bron/oude-site/inhoud.md`,
    `docs/eindrapport.md`, `oude-site.zip` en `README.md` allemaal HTTP 404:
    niets buiten de sitebestanden is gepubliceerd.
  - `noindex, nofollow` staat nog op alle pagina's, tot bewust live gang.
