window.JOSIE_DEMO_CONFIG = Object.freeze({
  DEMO_MODE: true,
  showUnconfirmedPrices: false,
  prices: Object.freeze({
    faceToFaceReading: {
      amount: 77,
      currency: "EUR",
      sourceListing: "€77 for roughly 30–60 minutes; optional ritual listed at €7 extra",
      verificationStatus: "unconfirmed"
    },
    prerecordedReading: {
      amount: 7,
      currency: "EUR",
      alternativeListing: "US$7.77",
      sourceListing: "One-card/one-minute reading",
      verificationStatus: "unconfirmed"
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
    }
  }),
  integrations: Object.freeze({
    payments: false,
    social: false,
    analytics: false,
    externalFaq: false,
    requestEndpoint: false
  })
});
