/* ==========================================================================
   CLUB ALPHA VOYAGE GHANA — SITE SETTINGS
   Edit the values below with your real business details. Everything on the
   website (WhatsApp buttons, emails, footer, contact page) reads from here.
   ========================================================================== */
window.SITE = {
  name: "Club Alpha Voyage",
  tagline: "Ghana · Travel · Tours · Visas",

  // Main WhatsApp number: digits only, with country code (0205075892 → 233205075892).
  // Quote requests and the green floating button go to this number.
  whatsapp: "233205075892",
  // Main phone number as visitors see it
  phoneDisplay: "+233 20 507 5892",
  phoneTel: "+233205075892",
  // Every number visitors can call, text (SMS) or WhatsApp. The first is the main line.
  // To add another, copy a line and change the digits.
  phones: [
    { display: "+233 20 507 5892", tel: "+233205075892", whatsapp: "233205075892" },
    { display: "+233 59 277 9208", tel: "+233592779208", whatsapp: "233592779208" }
  ],
  email: "clubalphavoyageghana@gmail.com",
  // Office location (Google Plus Code) and map coordinates
  address: "MV22+2PF, Accra, Ghana",
  mapLat: 5.6500520,
  mapLng: -0.1481890,
  // TODO: confirm your opening hours
  hours: "Mon – Sat · 8:00am – 6:00pm GMT",

  // Currencies clients can choose for budgets and the cost estimator.
  // [code, name, symbol]. The first one, or `defaultCurrency`, is selected at first.
  defaultCurrency: "GHS",
  currencies: [
    ["GHS", "Ghana cedi", "GH₵"],
    ["USD", "US dollar", "$"],
    ["EUR", "Euro", "€"],
    ["GBP", "British pound", "£"],
    ["CAD", "Canadian dollar", "CA$"],
    ["NGN", "Nigerian naira", "₦"],
    ["ZAR", "South African rand", "R"],
    ["AED", "UAE dirham", "AED "],
    ["XOF", "West African CFA franc", "CFA "]
  ],
  // The estimator fetches live exchange rates. These are only used if that fails.
  // Approximate units per 1 US dollar. Update them now and then.
  fallbackRates: { USD: 1, GHS: 11, EUR: 0.86, GBP: 0.75, CAD: 1.38, NGN: 1500, ZAR: 18, AED: 3.67, XOF: 565 },

  // Social media links (leave "" to hide an icon)
  socialHandle: "@clubalphavoyageghana",
  social: {
    instagram: "https://www.instagram.com/clubalphavoyageghana",
    tiktok: "https://www.tiktok.com/@clubalphavoyageghana",
    snapchat: "https://www.snapchat.com/add/clubalphavoyageghana",
    facebook: "",
    x: ""
  }
};
