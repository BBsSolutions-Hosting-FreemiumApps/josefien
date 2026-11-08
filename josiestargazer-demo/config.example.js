/**
 * Josie Stargazer Demo Configuration
 * This file contains demo-only settings. Do not use in production without review.
 */

const DEMO_CONFIG = {
  // Demo mode - always true for this demonstration
  DEMO_MODE: true,
  
  // Owner information - verified from source
  OWNER_NAME: "Josie Stargazer",
  OWNER_EMAIL: "stargazerjosie@gmail.com",
  
  // Pricing display settings
  // Source-listed rates are NOT verified current prices
  // Default to showing "Price to be confirmed" unless owner approves
  showUnconfirmedPrices: false,
  
  // Source-listed rates (for reference only - not verified)
  // These are from the WordPress source inspection, not confirmed current prices
  sourceListedRates: {
    faceToFace: { currency: "EUR", amount: 77, note: "Netherlands only, 30-60 minutes" },
    ritualAddon: { currency: "EUR", amount: 7, note: "Optional" },
    oneCardPrerecorded: { currency: "EUR", amount: 7, note: "One card/one minute" },
    oneCardPrerecordedUSD: { currency: "USD", amount: 7.77, note: "One card/one minute" },
    onlineSessionsFrom: { currency: "EUR", amount: 7, note: "From" },
    meditation: { currency: "TBD", amount: null, note: "Prices on request" }
  },
  
  // Service availability
  faceToFaceLocation: "Netherlands only",
  onlineAvailable: true,
  internationalOnline: true,
  
  // Social media - NOT verified, disabled by default
  VERIFIED_INSTAGRAM_URL: null,  // Disabled until confirmed
  VERIFIED_FACEBOOK_URL: null,   // Disabled until confirmed
  
  // Form settings
  formSubmissionEnabled: false,   // Demo only - never true in this demo
  dataStorageEnabled: false,     // No localStorage or server storage
  
  // External integrations - all disabled
  analyticsEnabled: false,
  socialEmbedsEnabled: false,
  paymentProcessingEnabled: false,
  
  // Demo messaging
  DEMO_DISCLAIMER: "Concept demo — no requests are sent",
  DEMO_CONFIRMATION: "Demo only — nothing has been sent or booked",
  
  // Privacy settings
  privacyPolicyRequired: true,
  cookiesUsed: false,  // No nonessential cookies
  
  // SEO settings
  noindex: true,       // Demo should not be indexed
  
  // Future features (disabled by default)
  aiFaqEnabled: false,  // Future server-side only, never client-side
  
  // Version
  version: "1.0.0-demo",
  lastUpdated: "2026-11-08"
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DEMO_CONFIG;
}
