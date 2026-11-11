# Tests and verification record

This repository had no existing test infrastructure. Checks below use existing tools only; manual and browser checks are reported separately and are not represented as automated test coverage.

## Executable checks

Run these commands from `josiestargazer-demo/`:

```sh
node --check app.js
node --check config.example.js
```

Results: **PASS** — both JavaScript syntax checks completed successfully in the local environment.

```sh
python3 - <<'PY'
from html.parser import HTMLParser
from pathlib import Path
import re

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.local_refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            assert attrs["id"] not in self.ids, f"duplicate id: {attrs['id']}"
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            value = attrs.get(key, "")
            if value and not value.startswith(("#", "mailto:", "data:")):
                self.local_refs.append(value)

root = Path(".")
for path in (root / "index.html", root / "privacy.html"):
    parser = Page()
    parser.feed(path.read_text())
    for ref in parser.local_refs:
        assert (root / ref).is_file(), f"{path}: missing local file {ref}"
    assert re.search(r'<html lang="en">', path.read_text())
    assert 'name="robots" content="noindex, nofollow"' in path.read_text()
print("HTML ids, local file references, language, and noindex checks passed")
PY
```

Result: **PASS** — local HTML structure and asset references were checked after implementation.


### Donation Feature

- [ ] Donation-based sessions card added to services
- [ ] FAQ updated with donation information
- [ ] Social media links updated (Instagram, YouTube - unverified)
- [ ] Config updated with donation pricing option


## Manual/browser checks

| Check | Result | Notes |
|---|---|---|
| Keyboard navigation, skip link, focus visibility, semantic landmarks | **PASS** | Verified in local browser by keyboard and accessibility snapshot. |
| Form required-field errors and error associations | **PASS** | Empty form and invalid email showed inline associated errors. |
| Time-zone detection, preferred-time summary, and daylight-saving gap rejection | **PASS** | Browser time zone appeared with the selected preferred time; a nonexistent Europe/Amsterdam local time was rejected. |
| Reset and start-over behavior | **PASS** | Both reset paths cleared entered details; no persistent storage was used. |
| Refresh clears entered form data | **PASS** | Entered a temporary value, reloaded, and confirmed the field was blank. |
| FAQ helper supported answers and unknown-question fallback | **PASS** | Checked local-format answer and required fallback wording. |
| No external network requests / no console errors | **PASS** | Local browser network and console inspection. |
| Mobile widths 360, 390, 768, and 1440 px; no horizontal overflow | **PASS** | Checked viewport widths in local browser. |
| Reduced-motion preference | **PASS** | Verified the stylesheet's reduced-motion media rule is present; device-emulation behavior **NOT RUN**. |
| Production submission, booking, payments, external APIs | **NOT RUN / NOT IMPLEMENTED** | No live endpoints or integrations exist by design. |
| Screen-reader testing and formal WCAG conformance audit | **NOT RUN** | No certification or compliance claim is made. |

If a check above has not been run in a later revision, change its result rather than assuming it still passes.
