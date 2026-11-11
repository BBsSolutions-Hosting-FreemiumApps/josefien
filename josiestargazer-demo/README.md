# Josie Stargazer — local concept demo

A static, browser-only demonstration for BenBuilds Solutions / OyOy.oNLine. It is tailored to the verified public service details in the project brief and does not alter, connect to, or deploy the original WordPress site.

## Run locally

From this directory, run:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser. Stop the server with Ctrl+C. The demo has no build step, framework, package installation, or runtime service.

## What this demo does—and does not do

- Presents reading and meditation formats, a request-preparation wizard, and a deterministic local FAQ helper.
- Keeps typed form details in the page only. Nothing is posted, emailed, booked, paid for, or saved to browser storage. Refreshing clears the form.
- Does not check availability, create calendar invitations, provide a reading, or make predictions.
- Uses local system fonts and local SVG placeholders. It does not load external fonts, images, embeds, analytics, trackers, or APIs.
- Includes no live social, payment, newsletter, or server-side AI integrations. `config.example.js` keeps integrations disabled and demo mode enabled.
- Includes a draft privacy page that is not legal advice and does not claim GDPR compliance.
- Is marked `noindex, nofollow`; it has no production canonical URL or invented domain.

The form intentionally asks for only a service, format, preferred date/time and time zone, name, email, and an optional practical note. It warns visitors not to include sensitive personal information. The FAQ helper only gives predefined practical answers; unknown questions are directed to Josie.

## Owner verification checklist before any publication

- [ ] Approve the biography replacing `[OWNER-APPROVED BIO]`.
- [ ] Supply and approve a portrait; supply any other image only with confirmed usage rights. Replace the local placeholders and retain accurate alt text.
- [ ] Confirm which services and formats are currently offered, their delivery details, and online availability outside the Netherlands. Confirm face-to-face readings remain Netherlands-only and provide a location only if approved.
- [ ] Confirm all current prices and currencies, session durations, any optional ritual, and meditation pricing. Ben provided: €7.77 (short video reading, 1-3 cards), €77 (session, 30-60 min, live/videocall), donation-based for low incomes. Source-listed rates in the config are unconfirmed and hidden by default.
- [ ] Confirm the contact email and provide the exact Instagram and Facebook profile URLs before enabling social links; do not infer them from the conflicting handles or WordPress archive links.
- [ ] Approve all public wording and confirm there are no unsupported testimonials, credentials, outcomes, business details, availability, or legal claims.
- [ ] Complete `[CONTROLLER]`, `[CONTACT]`, `[PROCESSORS]`, `[RETENTION]`, and `[LEGAL BASIS TO VERIFY]` with qualified privacy/legal review. Decide which visitor data is necessary and how it is protected before enabling any real form.
- [ ] Choose a deployment route only after checking current platform features, account permissions, content/media ownership, domain and DNS control, mail continuity, SSL, and rollback needs. See `wordpress-options.md`.
- [ ] If a real request system is separately approved, define its validation, private storage, notification, acknowledgement, retention/deletion, timezone, spam protections, processors, and manual confirmation first. See `automation-plan.md`.
- [ ] Keep the demo noindex until the owner has approved a real production domain and publication. A canonical URL, if later needed, must use that verified domain.

No person or business has been contacted, and nothing has been published.

## Honest checks

See [`tests.md`](tests.md) for executable and manual checks with results. Only checks actually run are marked passed.
