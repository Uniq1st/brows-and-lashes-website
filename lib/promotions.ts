export type Promo = {
  id: string
  active: boolean
  message: string
  promoCode?: string
  promoBookingUrls?: Record<string, string>
  ctaText: string
  ctaHref: string
}

// ─────────────────────────────────────────────────────────────────────────────
// SEASONAL PROMO SYSTEM
// Set active: true on the promo you want to display.
// Only the FIRST active promo will be shown in the banner.
// Set all to false to hide the banner entirely.
// ─────────────────────────────────────────────────────────────────────────────
export const PROMOTIONS: Promo[] = [
  {
    id: "welcome",
    active: false,
    message: "10% off your first visit — mention this website when you book.",
    ctaText: "Book now →",
    ctaHref: "/#locations",
  },
  {
    id: "packages",
    active: false,
    message: "🌟 New! Prepaid threading and waxing packages from $50 ($51.50 with card fee), plus tax. Upper East Side only.",
    ctaText: "See packages →",
    ctaHref: "/packages",
  },
  {
    id: "mothers-day",
    active: false,
    message: "🌸 Mother's Day — 20% off gift cards this week only.",
    ctaText: "Gift now →",
    ctaHref: "/packages",
  },
  {
    id: "valentines",
    active: false,
    message: "💕 Valentine's Week — treat yourself or someone you love.",
    ctaText: "Gift cards →",
    ctaHref: "/packages",
  },
  {
    id: "july4",
    active: false,
    message: "🎆 4th of July Special — 15% off Full Leg & Brazilian Wax. July 1–7 only. Limited spots!",
    ctaText: "Book now →",
    ctaHref: "/#book",
  },
  {
    id: "summer",
    active: false,
    message: "☀️ Summer Glow — 15% off all waxing services this month. Book online or walk in.",
    promoCode: "SUMMERGLOW",
    promoBookingUrls: {
      "eyebrow-shape": "https://eyebrow-shape-by-uniqswek-inc.square.site?cc=SUMMERGLOW",
    },
    ctaText: "Book now →",
    ctaHref: "/#book",
  },
  {
    id: "holiday",
    active: false,
    message: "🎁 Holiday Gift Cards — give the gift of beauty this season.",
    ctaText: "Buy now →",
    ctaHref: "/packages",
  },
  {
    id: "new-year",
    active: false,
    message: "✨ New Year, New You — buy a package and glow all year.",
    ctaText: "See packages →",
    ctaHref: "/packages",
  },
]

export function getActivePromo(): Promo | null {
  return PROMOTIONS.find((p) => p.active) ?? null
}
