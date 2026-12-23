export type Package = {
  id: string
  name: string
  /** Base price, before tax and card fee. Same as the salon price. */
  price: number
  /** Base price + 3% card fee, before tax. New York requires posting the card price. */
  cardPrice: string
  /**
   * What the client pays online: base price + 8% (5% tax, 3% card fee).
   * Square's checkout shows this as one price, so it must match exactly.
   */
  checkoutTotal: number
  tagline: string
  accentColor: "rose" | "amber" | "violet"
  includes: string[]
  /** Square payment link for the "(Online)" version of the package. */
  squareUrl: string
}

// ─── Prepaid packages (Brows & Lashes, Upper East Side only) ──────────────────
// These are sold through the Brows & Lashes Square account, so they can't be
// redeemed at Eyebrow Shape (Ridgewood), which is a separate Square account.
// If a price or link changes in Square, update it here too.
export const PACKAGES: Package[] = [
  {
    id: "5-eyebrow-threadings",
    name: "5 Eyebrow Threadings",
    price: 50,
    cardPrice: "51.50",
    checkoutTotal: 54,
    tagline: "Five brow visits, paid once",
    accentColor: "rose",
    includes: ["5 prepaid Eyebrow Thread visits"],
    squareUrl: "https://square.link/u/GNUx8ijw",
  },
  {
    id: "5-brow-upper-lip-threadings",
    name: "5 Brow + Upper Lip Threadings",
    price: 100,
    cardPrice: "103",
    checkoutTotal: 108,
    tagline: "Brows and upper lip, every visit",
    accentColor: "amber",
    includes: ["5 prepaid visits", "Eyebrow Thread and Upper Lip Thread at each visit"],
    squareUrl: "https://square.link/u/FyaiSrfH",
  },
  {
    id: "4-brazilian-waxes",
    name: "4 Brazilian Waxes",
    price: 200,
    cardPrice: "206",
    checkoutTotal: 216,
    tagline: "Regular or CBD wax, your choice",
    accentColor: "violet",
    includes: ["4 prepaid visits", "Regular Brazilian Wax or Brazilian CBD Wax"],
    squareUrl: "https://square.link/u/O5YlZ45F",
  },
]
