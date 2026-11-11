window.JOSIE_DEMO_CONFIG = Object.freeze({
  DEMO_MODE: true,
  showUnconfirmedPrices: false,
  // Pricing from Ben (BBsS) on 2026-11-10, not yet verified with Josie
  prices: Object.freeze({
    faceToFaceReading: {
      amount: 77,
      currency: "EUR",
      sourceListing: "€77 for roughly 30–60 minutes; optional ritual listed at €7 extra",
      verificationStatus: "unconfirmed"
    },
    prerecordedReading: {
      amount: 7.77,
      currency: "EUR",
      alternativeListing: "US$7.77",
      sourceListing: "Short prerecorded video reading (1-3 cards)",
      verificationStatus: "unconfirmed",
      benNote: "Updated 2026-11-10: €7.77 for short video reading (1-3 cards)"
    },
    liveOrVideoCallSession: {
      amount: 77,
      currency: "EUR",
      sourceListing: "Session of 30-60 minutes, live or via videocall",
      verificationStatus: "unconfirmed",
      benNote: "Updated 2026-11-10: €77 applies to both live and videocall sessions"
    },
    onlineSession: {
      amountFrom: 7,
      currency: "EUR",
      sourceListing: "Online sessions from €7",
      verificationStatus: "unconfirmed"
    },
    meditation: {
      sourceListing: "Price on request",
      verificationStatus: "unconfirmed"
    },
    donationBased: {
      currency: "Donation",
      sourceListing: "For low incomes via Instagram and YouTube",
      verificationStatus: "unconfirmed",
      benNote: "Updated 2026-11-10: Donation-based sessions available"
    }
  }),
  integrations: Object.freeze({
    payments: false,
    social: false,
    analytics: false,
    externalFaq: false,
    requestEndpoint: false
  }),
  // Social media - handles mentioned but not verified
  // Instagram: @josiestargazer or @josiestargzer (conflicting spelling)
  // YouTube: mentioned but link not verified
  socialMedia: Object.freeze({
    instagram: null,
    youtube: null,
    facebook: null
  }),
  version: "1.1.0-demo",
  lastUpdated: "2026-11-11"
});
