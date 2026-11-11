# Josie Stargazer — tweetalige kernsite (mix-demo)

Lokale, tweetalige kernsite (NL + EN) voor Josie Stargazer, gebouwd op branch `kernsite-mix-demo`.
Deze versie combineert de visuele vormgeving, design tokens en componenten uit de eerdere demo (`132abab`) met de authentieke teksten en originele foto's van Josie's website (`https://josiestargazer.wordpress.com/`).

**Testsite:** op 12 november 2026 is deze branch gedeployd naar de bestaande Netlify-testsituatie <http://voluble-tiramisu-4bd43a.netlify.app> (uitsluitend de sitebestanden, gepubliceerd vanuit `site-dist/`). Josies eigen domein en DNS zijn onaangetast, GitHub Pages is niet gewijzigd, en alle pagina's dragen nog `noindex, nofollow` tot de site bewust live gaat.

## Lokaal openen en bekijken

Vanuit deze map:

```bash
# Optie A: via Node.js
npx serve .

# Optie B: via Python
python -m http.server 8080 --bind 127.0.0.1
```

Open daarna <http://localhost:8080> (of open `index.html` rechtstreeks in je browser — alle paden werken ook via `file://`).

- `index.html` (root) bevat een taalkeuzekaart met portretfoto en onthoudt je keuze lokaal (`localStorage`, geen cookies).
- Nederlands: `/nl/` — Home, Aanbod, Over Josie, Contact, Bedankt (concept), Privacy (concept).
- English: `/en/` — Home, Offerings, About Josie, Contact, Thank you (concept), Privacy (concept).

## Wat zit er in deze mix

1. **Design tokens en typografie**:
   - Rustig kleurenpalet (`--paper: #f7f3ed`, `--surface: #fffdfa`, `--plum: #4b344d`, `--plum-soft: #eee7ee`, `--gold: #775b22`, `--gold-line: #b7a16d`, `--border: #ded6dc`).
   - Typografie met systeemserifs (`Georgia, serif`) voor koppen en woordmerk, en schone schreefloze letters voor broodtekst. Geen externe webfonts of CDN-aanroepen.
2. **Componenten uit de demo**:
   - `.demo-banner` bovenaan elke pagina (*"Concept — er wordt niets verstuurd."* / *"Concept — no requests are sent."*).
   - `.eyebrow` in goudkleurige kapitalen.
   - `.service-card` met genummerde volgorde (`01` t/m `07`), prijslabels en brontoelichting.
   - `.process-band` (*"Kiezen → Aanvragen → Josie bevestigt"* met rustige uitleg).
   - `.faq-grid` met 5 uitklapbare vragen (`<details>`) over aanvragen, buitenlandse sessies, tarieven, donaties en privacy.
   - `.request-layout` met gevoeligheidsmelding (`.sensitive-warning`), duidelijke formuliervelden en vooraf-invullen via URL (`?sessie=...`).
3. **Josie's eigen teksten en foto's**:
   - Hero-titel: *"Bringing you clarity, perspective and positivity in the golden age"* / *"Helderheid, perspectief en positiviteit, voor jou, in het gouden tijdperk"*.
   - Merkverhaal: `Helen · Spelen · Delen` / `Heal · Play · Share`.
   - Originele foto's uit `assets/` (`img_7761.jpg`, `20200902_132150.jpg`, `zen-2040340_1920.jpg`, `woman-865021_1920-1.jpg`, `friendship-2156174_1920-1.jpg`, `dreams-2904682_1280.jpg`).
   - Contactgegevens: e-mail `stargazerjosie@gmail.com` als mailto, Instagram `@josiestargazer` als platte tekst (zonder URL), YouTube en Facebook gemarkeerd als *"link volgt, nog te bevestigen"*.
4. **Prijzen en donatieregeling**:
   - Tarieven met verplichte caveat: `€7,77` voor korte video-reading en `€77` voor een sessie van 30–60 min (live of videocall) met *"Josie bevestigt dit zelf."* / *"Josie confirms this herself."*.
   - Donatiekaart (`07`): *"Sessies op donatiebasis"* voor lagere inkomens via overleg op Instagram/YouTube (zonder formulierlink).
   - Brontoelichting: *"Deze bedragen komen uit eerdere gegevens en zijn nog niet door Josie bevestigd als actueel. Hier wordt niets betaald."*

## Git-afspraken

- Branch: `kernsite-mix-demo` (aangemaakt vanaf commit `7322b34` op `kernsite-oude-inhoud`).
- Status: 100% lokaal. Geen push naar remote en geen merge met `main`.
