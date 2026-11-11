# Josie Stargazer — Website Strategie, Content Archief & Demo

Projectrepository voor de vernieuwing en herpositionering van de website van **Josie Stargazer** door **BBsS (Ben Builds Solutions)**.

## 1. Strategie, EGM Goldfish-Review & Oude Website Archief

### Strategie & EGM Goldfish-Review
* [`concepts_brief.md`](./concepts_brief.md) — Het volledige strategiedocument en de gesynthetiseerde EGM Goldfish-review (inclusief het onderscheid tussen bevestigde kaders van BBsS, voorlopige klantinformatie, Taalvariant A vs. B, en de 5 openstaande verificatievragen voor Josie).
* [`docs/designs/josie-stargazer-website-strategy.md`](./docs/designs/josie-stargazer-website-strategy.md) — Gepubliceerde RFC-versie van het strategiedocument.

### Archief Oude Website (`https://josiestargazer.wordpress.com/`)
* [`old_website_content/overzicht_oude_website.md`](./old_website_content/overzicht_oude_website.md) — Alle originele teksten en gekoppelde afbeeldingsnamen van de bestaande WordPress.com-website.
* [`old_website_content/pages/home.md`](./old_website_content/pages/home.md) & [`home.html`](./old_website_content/pages/home.html) — De volledige tekst en originele blok-HTML van de huidige pagina.
* [`old_website_content/images/`](./old_website_content/images/) — Alle 6 originele foto's in volledige resolutie van de huidige website:
  * `20200902_132150.jpg` (Portretfoto van Josie bij de contactsectie, 2472×3296 px)
  * `img_7761.jpg` (Hero-achtergrondafbeelding bovenaan de pagina, 5616×3744 px)
  * `zen-2040340_1920.jpg` (Afbeelding bij *Readings Online and Face to Face*, 1920×868 px)
  * `woman-865021_1920-1.jpg` (Afbeelding bij *Face to face reading session*, 1920×1281 px)
  * `friendship-2156174_1920-1.jpg` (Afbeelding bij *Online Readings*, 1920×1280 px)
  * `dreams-2904682_1280.jpg` (Afbeelding bij *Meditation*, 1280×720 px)

---

## 2. Bestaande Concept Demo Website (`index.html`)

A static, accessible demonstration website for Josie Stargazer's spiritual readings and meditation services.

### Demo Status

**This is a concept demo only.** No requests are sent, no bookings are made, and no data is collected or stored.

### Quick Start (Local Development)

1. **Clone or download** this repository
2. **Navigate** to the project directory:
   ```bash
   cd josefien
   ```
3. **Start a local server**:
   ```bash
   python3 -m http.server 8080
   ```
4. **Open in browser**: Visit `http://localhost:8080`

### Project Structure

```
josefien/
├── concepts_brief.md             # EGM Brainstorm & Goldfish-reviewed strategy brief
├── docs/designs/                 # Published RFC strategy documents
├── old_website_content/          # Full texts & 6 original high-res photos from josiestargazer.wordpress.com
├── index.html                    # Main landing page (concept demo)
├── privacy.html                  # Privacy policy page
├── styles.css                    # All styles (mobile-first, responsive)
├── app.js                        # Application logic (form, FAQ, navigation)
├── config.example.js             # Configuration template
├── README.md                     # This file
├── wordpress-options.md          # WordPress deployment options
├── automation-plan.md            # Future automation architecture
├── tests.md                      # Test cases and results
└── assets/                       # Local assets (SVG placeholders, etc.)
```

### WordPress Integration & Future Enhancements
* See [`wordpress-options.md`](./wordpress-options.md) for deployment routes to WordPress.com or self-hosted WordPress.
* See [`automation-plan.md`](./automation-plan.md) for planned server-side functionality.
