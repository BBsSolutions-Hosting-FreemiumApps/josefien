# Josie Stargazer — tweetalige kernsite (concept)

Lokale, statische kernsite (NL + EN) voor Josie Stargazer, gebouwd als tussenstap
naar WordPress: Josie kan de teksten daarlater visueel aanpassen.
**Niets staat live.** Er is niet gedeployd, niet gepusht en er is geen DNS gewijzigd.

## Lokaal openen

Vanuit deze map:

```bash
python -m http.server 8080
```

Open daarna <http://localhost:8080> (of dubbelklik `index.html` — alles werkt ook via `file://`).

- `index.html` (root) stuurt door naar de laatst gekozen taal en onthoudt die
  keuze alleen lokaal in de browser (localStorage, geen tracking).
- Nederlands: `/nl/` — Home, Aanbod, Over Josie, Contact, Bedankt, Privacy (concept).
- English: `/en/` — Home, Offerings, About Josie, Contact, Thank you, Privacy (concept).

## Wat er in zit

- Statische HTML + CSS + een klein stukje vanilla JS (`app.js`). Geen framework,
  geen externe fonts/CDN, geen trackers, geen cookies.
- Foto's: 22 bestanden uit `bron/oude-site/fotos/` — 6 in de hoofdlayout
  (`assets/`), 16 als archief (`assets/archief/`).
- Contactformulier: **concept** — het valideert, maar verstuurt niets. Er staat
  duidelijk bij: "Concept — er wordt niets verstuurd."
- Prijzen: bewust niet ingevuld, overal staat
  "Prijs volgt — Josie bevestigt dit zelf" / "Price to be confirmed by Josie."
- Bronmateriaal (oude site): `bron/oude-site/` met `inhoud.md`,
  `teksten/home.md` en `fotos/`.

## Open punten (niet bevestigd, bewust weggelaten)

- **Prijzen** — de bedragen van de oude site (€77, €7, $7,77, "vanaf €7") zijn
  gepasseerd tot Josie ze zelf bevestigt.
- **Instagram/Facebook** — het handle @josiestargazer staat als platte tekst,
  zonder instagram.com/facebook.com-link, tot het echte profiel bevestigd is.
- **YouTube** — genoemd in het interne plan, niet op de oude site gevonden.
- **Donatieroute** — nog niet op de site; pas na bevestiging door Josie.
- **Drenthe** — op de site staat nu "in Nederland, in de natuur"; de vermelding
  van Drenthe (uit het interne plan) wacht op bevestiging.
- **Privacyverklaring** — concept met nog in te vullen plaatsen
  ([VERANTWOORDELIJKE], [E-MAILADRES], [TERMIJN], [DATUM]).
- **Foto's** — sommige bestanden uit de oude site zijn groot (tot ~5 MB, 5616 px);
  voor livegang eerst comprimeren/herschalen.

## Repo-afspraken

- Branch voor deze klus: `kernsite-oude-inhoud`.
- Commits: lokaal-only. Geen push, geen deploy.
- Het opdrachtbestand `josefien-kernsite-prompt.md`, `.env`-bestanden en
  sleutels zijn uitgesloten van versionering (via `.gitignore`).
