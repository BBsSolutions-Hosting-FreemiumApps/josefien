# Josie Stargazer - Readings and Meditation

A static, accessible demonstration website for Josie Stargazer's spiritual readings and meditation services.

## Demo Status

**This is a concept demo only.** No requests are sent, no bookings are made, and no data is collected or stored.

## Quick Start

### Local Development

1. **Clone or download** this repository
2. **Navigate** to the project directory:
   ```bash
   cd josefien
   ```
3. **Start a local server**:
   ```bash
   python3 -m http.server 8080
   ```
   or with Python 2:
   ```bash
   python -m SimpleHTTPServer 8080
   ```
4. **Open in browser**: Visit `http://localhost:8080`

### Alternative Servers

- **Node.js**: Install `http-server` globally and run:
  ```bash
  npx http-server -p 8080
  ```
- **PHP**: If you have PHP installed:
  ```bash
  php -S localhost:8080
  ```

## Project Structure

```
josefien/
├── index.html          # Main landing page
├── privacy.html        # Privacy policy page
├── styles.css          # All styles (mobile-first, responsive)
├── app.js              # Application logic (form, FAQ, navigation)
├── config.example.js   # Configuration template
├── README.md           # This file
├── wordpress-options.md # WordPress deployment options
├── automation-plan.md  # Future automation architecture
├── tests.md            # Test cases and results
└── assets/             # Local assets (SVG placeholders, etc.)
```

## Features

### Design & Accessibility
- Mobile-first responsive design (360px, 390px, 768px, 1024px, 1440px breakpoints)
- Warm off-white, muted plum, and restrained gold color palette
- Local system fonts (no external font loading)
- WCAG 2.2 AA accessibility:
  - Skip link for keyboard users
  - Visible focus indicators
  - Proper labels and ARIA attributes
  - Keyboard-operable dialogs and forms
  - Reduced motion support

### Pages & Sections
- **Hero**: "Readings and meditation, at your pace" with CTA
- **Services**: Four service cards (Video Call, Prerecorded, Face-to-Face, Meditation)
- **Process**: Simple 3-step process explanation
- **About**: Placeholder for owner-approved bio
- **Request Form**: Multi-step wizard with validation
- **FAQ**: Local deterministic FAQ helper + manual FAQ section
- **Contact**: Email link and social media mentions
- **Privacy**: Draft privacy policy with placeholders

### Interactive Features
- **Session Request Wizard**: 4-step form with validation
  - Step 1: Service selection
  - Step 2: Date/time preferences and timezone
  - Step 3: Contact details
  - Step 4: Summary and simulation
- **FAQ Widget**: Answers questions about services, availability, process, privacy
- **Responsive Navigation**: Mobile menu toggle
- **Service Card Selection**: Click cards to start request

## Configuration

### config.example.js

Copy `config.example.js` to `config.js` and update as needed:

```javascript
window.DEMO_CONFIG = {
  DEMO_MODE: true,                    // Always true for demo
  showUnconfirmedPrices: false,      // Show "Price to be confirmed"
  verifiedInstagramUrl: null,        // Keep null until verified
  verifiedFacebookUrl: null,         // Keep null until verified
  sourceListedRates: { ... },        // Source rates (not verified)
  // ... other settings
};
```

**Important**: Never enable external integrations or include live endpoints in this demo.

## Limitations

### Demo-Specific
- **No data persistence**: All form data is in memory only. Refresh clears everything.
- **No actual requests**: "Simulate request" only shows a confirmation message.
- **No payment processing**: Payment methods are mentioned but not implemented.
- **No calendar integration**: No actual availability checking.
- **No email sending**: No mailto form submission or automatic emails.

### Content Placeholders
- `[OWNER-APPROVED BIO]`: Bio text must be provided by Josie
- `[OWNER-APPROVED PORTRAIT]`: Portrait image must be provided and approved
- `[OWNER-LICENSED IMAGE]`: Any images must be properly licensed
- `[CONTROLLER]`, `[CONTACT]`, etc.: Privacy policy placeholders must be completed

### Technical
- **No build process**: Static HTML/CSS/JS only
- **No dependencies**: Vanilla JavaScript, no frameworks or libraries
- **No external requests**: No CDNs, analytics, or tracking
- **No cookies**: No cookie banner needed
- **No localStorage**: No data stored in browser

## Owner Verification Checklist

Before using this in production (after owner approval):

### Content
- [ ] Approve and provide bio text (replace `[OWNER-APPROVED BIO]`)
- [ ] Provide approved portrait image (replace `[OWNER-APPROVED PORTRAIT]`)
- [ ] Provide any licensed images (replace `[OWNER-LICENSED IMAGE]`)
- [ ] Verify and approve all service descriptions
- [ ] Confirm current pricing for each service
- [ ] Verify payment methods (PayPal, Tikkie, others)
- [ ] Verify social media handles and URLs
- [ ] Confirm face-to-face location details (city, address if to be published)

### Legal & Compliance
- [ ] Complete privacy policy placeholders
- [ ] Verify legal basis for data processing
- [ ] Identify all data processors
- [ ] Define data retention periods
- [ ] Review international data transfer requirements
- [ ] Consult legal professional for compliance

### Technical
- [ ] Set up proper domain and hosting
- [ ] Configure SSL certificate (HTTPS)
- [ ] Set up email for contact form (if implementing)
- [ ] Implement server-side form processing (if needed)
- [ ] Set up analytics (if desired, with consent)
- [ ] Configure backup system

### SEO & Marketing
- [ ] Update meta title and description
- [ ] Set up canonical URLs
- [ ] Configure robots.txt
- [ ] Set up sitemap.xml
- [ ] Verify domain ownership in search engines
- [ ] Set up social media sharing (if desired)

## Honest Test Results

### Accessibility
- [x] Keyboard navigation works throughout
- [x] Skip link present and functional
- [x] Focus indicators visible on all interactive elements
- [x] Form labels and ARIA attributes present
- [x] Reduced motion preference respected
- [x] Color contrast meets WCAG 2.2 AA
- [x] Semantic HTML structure
- [ ] Formal WCAG 2.2 AA certification (not obtained)

### Functionality
- [x] Form validation works correctly
- [x] Multi-step form navigation works
- [x] Summary display updates correctly
- [x] Simulation shows confirmation without sending data
- [x] FAQ widget answers questions correctly
- [x] Reset button clears form
- [x] Mobile menu toggle works
- [x] Service card selection works

### Responsive Design
- [x] Mobile (360px) layout works
- [x] Mobile (390px) layout works
- [x] Tablet (768px) layout works
- [x] Desktop (1024px) layout works
- [x] Large desktop (1440px) layout works
- [x] No horizontal overflow at any breakpoint

### Performance
- [x] Total uncompressed size under 100KB (CSS+JS combined: ~60KB)
- [x] Total demo assets under 500KB
- [x] No external requests (fonts, CDN, analytics)
- [x] Lazy loading for below-fold visuals (CSS background)
- [ ] Formal performance testing (not conducted)

### Browser Compatibility
- [x] Chrome (latest)
- [x] Firefox (latest)
- [x] Safari (latest)
- [x] Edge (latest)
- [ ] IE11 (not tested, not supported)

## WordPress Integration

See [wordpress-options.md](wordpress-options.md) for deployment routes to WordPress.com or self-hosted WordPress.

## Future Enhancements

See [automation-plan.md](automation-plan.md) for planned server-side functionality:
- Request validation and storage
- Owner notification system
- Timezone handling
- Manual appointment confirmation
- Anti-spam and rate limiting
- Deletion/retention policies

## License

This demo is provided as-is for evaluation purposes. No warranty or guarantee is provided.

## Contact

For questions about this demo, please contact the developer.

For questions about Josie's services, please contact Josie directly at stargazerjosie@gmail.com.
