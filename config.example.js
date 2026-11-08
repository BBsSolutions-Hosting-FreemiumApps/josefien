/**
 * Josie Stargazer - Configuration
 * 
 * This file contains demo configuration settings.
 * DO NOT include any live endpoints, API keys, or credentials.
 * 
 * To use:
 * 1. Copy this file to config.js
 * 2. Update the values as needed
 * 3. Include config.js in your HTML before app.js
 */

// Demo mode - always true for this demonstration
window.DEMO_CONFIG = {
  
  // Demo mode flag - if true, no data is sent or stored
  DEMO_MODE: true,
  
  // Price display configuration
  // When false, all prices show as "Price to be confirmed"
  // When true, source-listed rates are displayed with verification status
  showUnconfirmedPrices: false,
  
  // Verified social media URLs
  // Keep null until owner confirms
  verifiedInstagramUrl: null, // e.g., 'https://instagram.com/josiestargazer'
  verifiedFacebookUrl: null,  // e.g., 'https://facebook.com/josiestargazer'
  
  // Source-listed rates with verification status
  // These are from the source inspection, NOT verified current prices
  // Owner must verify and set verified: true for each rate
  sourceListedRates: {
    'video-call': {
      price: '€77',
      duration: '30-60 minutes',
      verified: false
    },
    'prerecorded': {
      price: '€7 or US$7.77',
      duration: '1-2 minutes',
      verified: false
    },
    'face-to-face': {
      price: '€77',
      duration: '30-60 minutes',
      location: 'Netherlands only',
      verified: false
    },
    'meditation': {
      price: 'on request',
      verified: false
    }
  },
  
  // Optional ritual add-on (mentioned in source)
  optionalRitual: {
    price: '€7',
    verified: false
  },
  
  // Payment methods mentioned in source (not verified)
  mentionedPaymentMethods: ['PayPal', 'Tikkie'],
  
  // External integrations (all disabled by default)
  externalIntegrations: {
    analytics: false,
    socialEmbeds: false,
    paymentProcessing: false,
    calendarIntegration: false,
    aiFaq: false
  },
  
  // Future server-side configuration (for documentation only)
  // These would be environment variables in a real implementation
  futureServerConfig: {
    // Example: process.env.AI_FAQ_API_KEY
    // Example: process.env.CALENDAR_API_KEY
    // Example: process.env.PAYMENT_PROVIDER_KEY
    // NEVER include actual keys in client-side JavaScript
    keysInEnvironment: true,
    keysInClientJs: false
  }
};

// ===================================================================
// Validation Check
// ===================================================================

// Ensure DEMO_MODE is always true for this demo
if (window.DEMO_CONFIG.DEMO_MODE !== true) {
  console.warn('DEMO_MODE must be true for this demonstration');
  window.DEMO_CONFIG.DEMO_MODE = true;
}

// Ensure no external integrations are enabled
Object.keys(window.DEMO_CONFIG.externalIntegrations).forEach(key => {
  if (window.DEMO_CONFIG.externalIntegrations[key] === true) {
    console.warn(`External integration "${key}" should be disabled in demo mode`);
    window.DEMO_CONFIG.externalIntegrations[key] = false;
  }
});
