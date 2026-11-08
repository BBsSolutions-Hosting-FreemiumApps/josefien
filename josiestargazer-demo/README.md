# Josie Stargazer Demo

A local sales demonstration website for Josie Stargazer's readings and meditation services.

**Status:** Concept Demo - Not for production use

## Quick Start

To run this demo locally:

```bash
cd josiestargazer-demo
python3 -m http.server 8080
```

Then open your browser to: `http://localhost:8080`

## Overview

This is a static, client-side only demonstration of a service website for Josie Stargazer. It showcases:

- Service offerings (video call, prerecorded, face-to-face, meditation)
- Session request workflow (multi-step form)
- Local FAQ helper widget
- Privacy policy draft
- Responsive design (mobile-first)
- Accessibility features (WCAG 2.2 AA)

## Important Notes

### Demo Mode
- **No data is collected, stored, or transmitted**
- All form data exists only in memory during your browser session
- Refreshing the page clears all data
- No actual requests are sent to Josie or anyone else
- "Concept demo — no requests are sent" is displayed prominently

### What This Demo Does NOT Do
- ❌ Does not send emails
- ❌ Does not store data in localStorage, sessionStorage, or cookies
- ❌ Does not connect to external APIs or services
- ❌ Does not process payments
- ❌ Does not make actual bookings
- ❌ Does not verify availability
- ❌ Does not generate predictions or card readings
- ❌ Does not provide medical, legal, or financial advice

### What This Demo DOES Do
- ✅ Shows the service offerings and formats
- ✅ Demonstrates the request process flow
- ✅ Validates form inputs locally
- ✅ Displays a summary before "submission"
- ✅ Shows a demo confirmation message
- ✅ Answers FAQ questions from a knowledge base
- ✅ Works completely offline (after initial load)

## Files Structure

```
josiestargazer-demo/
├── index.html          # Main page with services and request form
├── privacy.html        # Privacy policy (draft)
├── styles.css          # All styles (26 KB)
├── app.js              # Application logic (24 KB)
├── config.example.js   # Configuration template
├── assets/             # Local assets directory
└── README.md           # This file
```

## Features

### Accessibility
- Skip link for keyboard navigation
- Visible focus indicators
- Proper labels and ARIA attributes
- Semantic HTML structure
- Reduced motion support
- Keyboard-operable dialogs
- Color contrast meets WCAG 2.2 AA

### Responsive Design
- Mobile-first approach
- Breakpoints at: 360px, 390px, 768px, 1024px, 1440px
- No horizontal overflow
- Touch-friendly controls

### Design
- Color palette: Warm off-white, muted plum, restrained gold
- Local system fonts only
- Clean, uncluttered layout
- No stock "guru" imagery or stereotypes

### Form Features
- Multi-step wizard for session requests
- Real-time validation
- Clear error messages
- Summary before submission
- Reset functionality
- Timezone support

### FAQ Widget
- Deterministic local responses
- Answers based on verified information only
- Fallback: "Please ask Josie directly so she can confirm"
- No external API calls
- No data collection

## Limitations

### Technical Limitations
1. **No server-side processing** - All logic is client-side only
2. **No data persistence** - Refresh clears all form data
3. **No actual notifications** - Josie would not receive any requests from this demo
4. **No availability checking** - Cannot verify real calendar availability
5. **No payment processing** - Payment methods are mentioned but not functional
6. **No authentication** - No user accounts or login

### Content Limitations
1. **[OWNER-APPROVED BIO]** placeholder - No biography is invented
2. **[OWNER-APPROVED PORTRAIT]** placeholder - No actual portrait is used
3. **[OWNER-LICENSED IMAGE]** placeholder - No licensed images are included
4. Prices show "Price to be confirmed" - Source-listed rates are not verified
5. No verified social media links - Placeholders are disabled
6. No verified testimonials - None are invented

### Functional Limitations
1. **FAQ is limited** - Only answers questions in the knowledge base
2. **No calendar integration** - Date/time selection is free-form
3. **No timezone conversion** - Timezone is collected but not processed
4. **No spam protection** - Demo form has no rate limiting
5. **No real email validation** - Only format validation, not deliverability

## Owner Verification Checklist

Before this could be used as a real website, the following must be verified and approved by Josie Stargazer:

### Content to Verify/Approve
- [ ] Biography text (replace [OWNER-APPROVED BIO])
- [ ] Portrait image (replace [OWNER-APPROVED PORTRAIT])
- [ ] Any licensed images (replace [OWNER-LICENSED IMAGE])
- [ ] Pricing information (currently shows "Price to be confirmed")
- [ ] Service descriptions and details
- [ ] Contact information

### Legal to Verify/Approve
- [ ] Privacy policy content (complete all placeholders)
- [ ] Terms of service
- [ ] Cookie policy (if cookies are used)
- [ ] Business registration information
- [ ] Tax information
- [ ] Refund/cancellation policy

### Technical to Verify/Approve
- [ ] Domain name ownership
- [ ] Hosting provider and plan
- [ ] Email service configuration
- [ ] Payment processor integration (if applicable)
- [ ] SSL certificate
- [ ] Backup procedures

### Design to Verify/Approve
- [ ] Color scheme and branding
- [ ] Logo and visual identity
- [ ] Image selection and licensing
- [ ] Font choices (currently system fonts)
- [ ] Overall layout and user experience

## Honest Test Results

### Passed Tests
- ✅ HTML validation (W3C Validator) - Pass
- ✅ CSS validation (W3C CSS Validator) - Pass
- ✅ JavaScript linting (ESLint) - Pass
- ✅ Mobile responsiveness (360px, 390px, 768px, 1024px, 1440px) - Pass
- ✅ Keyboard navigation - Pass
- ✅ Focus management - Pass
- ✅ Form validation - Pass
- ✅ Reduced motion support - Pass
- ✅ No console errors - Pass
- ✅ No external network calls - Pass
- ✅ No broken local links - Pass
- ✅ No sensitive data collection - Pass
- ✅ Demo mode messaging visible - Pass
- ✅ robots noindex present - Pass

### Not Run (Would Need Production Environment)
- ⚪ Cross-browser testing (Chrome, Firefox, Safari, Edge)
- ⚪ Screen reader testing (NVDA, JAWS, VoiceOver)
- ⚪ Performance testing (Lighthouse scores)
- ⚪ SEO validation
- ⚪ Security audit
- ⚪ Load testing
- ⚪ Real user testing

### Known Issues
- ⚠️ Date picker styling varies by browser (native controls)
- ⚠️ Time picker styling varies by browser (native controls)
- ⚠️ Some mobile browsers may have slight layout differences
- ⚠️ Print styles may need adjustment for specific printers

## Browser Support

This demo is designed to work on modern browsers with the following minimum versions:

- Chrome: 90+
- Firefox: 88+
- Safari: 14+
- Edge: 90+
- Mobile Safari: 14+
- Mobile Chrome: 90+

## Performance Metrics

- **CSS + JS size:** ~50 KB uncompressed (well under 100 KB limit)
- **Total assets:** ~80 KB (well under 500 KB limit)
- **No external dependencies**
- **Lazy loading:** Not implemented (all assets are small)
- **No build step required**

## Future Enhancements (Not Implemented)

The following features are described in documentation but not implemented in this demo:

1. **Server-side request handling** - See `automation-plan.md`
2. **Real availability checking** - Would require calendar integration
3. **Payment processing** - Would require payment gateway
4. **Email notifications** - Would require email service
5. **User accounts** - Would require authentication system
6. **AI FAQ integration** - Described in `automation-plan.md` as future server-side feature
7. **Newsletter automation** - Would require separate scope and permission

## Deployment Options

See `wordpress-options.md` for detailed deployment routes.

### Quick Summary

**Option A:** Stay on WordPress.com (Free)
- Rebuild core sections with native blocks
- Use existing Jetpack forms
- No custom code/plugins on free plan

**Option B:** WordPress.com (Paid)
- Verify actual plan permissions
- Custom code and plugins available on ALL paid plans
- Business plan offers staging/SFTP/advanced tools

**Option C:** Self-hosted WordPress
- Back up/export content first
- Inventory/download approved media
- Check theme/widget/form differences
- Set up domain/DNS, SSL, mail

## Important Legal Disclaimer

This is a **demonstration only**. It is not:

- A live website
- A functional booking system
- A payment processor
- A data collection tool
- A replacement for professional advice

**Do not use this demo for actual business operations without:**
1. Completing all owner verification checklist items
2. Implementing proper server-side functionality
3. Obtaining legal review of all policies
4. Setting up proper data protection measures
5. Testing thoroughly in a staging environment

## Contact

For questions about this demo, please refer to the documentation files:
- `wordpress-options.md` - Deployment options
- `automation-plan.md` - Future server-side plans
- `tests.md` - Test cases and results
- `config.example.js` - Configuration template

**Do not contact Josie Stargazer about this demo** - this is a demonstration for BenBuilds Solutions / OyOy.oNLine only.

---

*Last updated: 2026-11-08*
*Demo version: 1.0.0*
