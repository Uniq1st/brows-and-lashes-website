import type { Metadata } from "next"
import { ArrowRight, Sparkles, Gift } from "lucide-react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PackageCards } from "@/components/package-cards"
import { PACKAGES } from "@/lib/packages"
import { STORES, GIFT_CARD_URL } from "@/lib/stores"

export const metadata: Metadata = {
  title: "Threading & Waxing Packages | UniqSwek Beauty Studios NYC",
  description:
    "Prepaid eyebrow threading, upper lip threading and Brazilian wax packages from $50 plus tax and card fee. Buy online and use at Brows & Lashes on the Upper East Side.",
}

const faqItems = [
  {
    q: "How do packages work?",
    a: "You pay once and get a set number of visits. There's no subscription and no monthly charge.",
  },
  {
    q: "What will I pay at checkout?",
    a: "The package price plus 8%, which is 5% tax and a 3% card fee. Square's checkout shows the total as one price, so a $50 package appears as $54.",
  },
  {
    q: "Where can I use my package?",
    a: "Packages are for our Upper East Side studio, Brows & Lashes, at 1240 Lexington Avenue. They can't be used at our Ridgewood studio.",
  },
  {
    q: "How do I use a visit?",
    a: "Book your service as usual, or walk in. At checkout, tell us you have a package and give us the phone number or email you used to buy it.",
  },
  {
    q: "How long do I have to use it?",
    a: "Use all of your visits within 12 months of buying the package.",
  },
  {
    q: "Can I get a refund?",
    a: "Packages are paid in full when you buy them and are non-refundable. They can't be combined with other offers.",
  },
]

export default function PackagesPage() {
  const studio = STORES[0]

  return (
    <>
      <Navigation />
      <main className="pt-20">

        {/* ── Hero ── */}
        <section className="py-20 md:py-28 bg-card text-center">
          <div className="max-w-4xl mx-auto px-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="font-[family-name:var(--font-montserrat)] text-xs tracking-wider uppercase font-medium">
                Prepaid Packages
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-light leading-tight mb-6">
              Pay once,
              <span className="block italic">visit all year</span>
            </h1>
            <p className="font-[family-name:var(--font-montserrat)] text-muted-foreground font-light text-lg max-w-2xl mx-auto mb-8">
              Buy your threading or waxing visits together, then come in whenever you need them.
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-sm text-muted-foreground">
              Brows &amp; Lashes, Upper East Side only · One payment · No subscription
            </p>
          </div>
        </section>

        {/* ── Package Cards ── */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <PackageCards packages={PACKAGES} />
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-20 bg-card">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="font-[family-name:var(--font-montserrat)] text-sm tracking-[0.3em] uppercase text-primary mb-4">
                Simple Process
              </p>
              <h2 className="text-4xl font-light">How packages work</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-10 text-center">
              {[
                {
                  step: "01",
                  title: "Choose your package",
                  body: "Pick the visits that match your routine. Each one shows its price and your total at checkout.",
                },
                {
                  step: "02",
                  title: "Pay through Square",
                  body: "One secure payment. Nothing renews and there are no monthly charges.",
                },
                {
                  step: "03",
                  title: "Book & enjoy",
                  body: "Book online or walk in to our Upper East Side studio. We take one visit off your package at checkout.",
                },
              ].map((item) => (
                <div key={item.step}>
                  <p className="text-5xl font-light text-primary/30 mb-4">{item.step}</p>
                  <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-muted-foreground font-light text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 bg-background">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-light mb-4">Package FAQs</h2>
            </div>
            <div className="space-y-4">
              {faqItems.map((item) => (
                <div key={item.q} className="border border-border p-6">
                  <h3 className="font-medium mb-2">{item.q}</h3>
                  <p className="font-[family-name:var(--font-montserrat)] text-muted-foreground font-light text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gift Card Spotlight ── */}
        <section className="py-20 bg-background">
          <div className="max-w-5xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-0 overflow-hidden border border-border">
              {/* Photo */}
              <div className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[520px]">
                <Image
                  src="/images/gift-card-model.jpg"
                  alt="Brows and Lashes by UniqSwek gift card"
                  fill
                  className="object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="bg-card flex flex-col justify-center p-12 lg:p-16">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 w-fit">
                  <Gift className="w-4 h-4" />
                  <span className="font-[family-name:var(--font-montserrat)] text-xs tracking-wider uppercase font-medium">
                    Gift Cards
                  </span>
                </div>
                <h2 className="text-4xl font-light leading-tight mb-6">
                  Give the gift of
                  <span className="block italic">beautiful brows</span>
                </h2>
                <p className="font-[family-name:var(--font-montserrat)] text-muted-foreground font-light leading-relaxed mb-4">
                  Not sure what to give? Our gift cards are the perfect present — redeemable for any service at either studio, with no expiration.
                </p>
                <p className="font-[family-name:var(--font-montserrat)] text-muted-foreground font-light leading-relaxed mb-10">
                  Birthdays, anniversaries, Mother's Day, or just because — a little beauty goes a long way.
                </p>
                <a
                  href={GIFT_CARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-[family-name:var(--font-montserrat)] text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors w-fit"
                >
                  <Gift className="w-4 h-4" />
                  Buy a Gift Card
                </a>
                <p className="font-[family-name:var(--font-montserrat)] text-xs text-muted-foreground mt-4">
                  Valid at both Upper East Side & Ridgewood studios · No expiration
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Bottom CTA ── */}
        <section className="py-20 bg-primary text-primary-foreground text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl font-light mb-4">Ready to start?</h2>
            <p className="font-[family-name:var(--font-montserrat)] text-primary-foreground/80 font-light mb-8">
              Buy a package above, then book your first visit at our Upper East Side studio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={studio.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-primary-foreground/40 px-8 py-4 font-[family-name:var(--font-montserrat)] text-sm tracking-wider uppercase hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                Book at {studio.name}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <p className="font-[family-name:var(--font-montserrat)] text-xs text-primary-foreground/50 mt-6">
              Looking for a gift?{" "}
              <a
                href={GIFT_CARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80"
              >
                Buy a gift card →
              </a>
            </p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
