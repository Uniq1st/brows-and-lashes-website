"use client"

import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Package } from "@/lib/packages"
import { trackPackageClick } from "@/lib/analytics"

const accentStyles: Record<Package["accentColor"], {
  card: string
  badge: string
  check: string
}> = {
  rose:   { card: "border-rose-200 hover:border-rose-300",     badge: "bg-rose-100 text-rose-700",     check: "text-rose-500" },
  amber:  { card: "border-amber-200 hover:border-amber-300",   badge: "bg-amber-100 text-amber-700",   check: "text-amber-500" },
  violet: { card: "border-violet-200 hover:border-violet-300", badge: "bg-violet-100 text-violet-700", check: "text-violet-500" },
}

export function PackageCards({ packages }: { packages: Package[] }) {
  return (
    <div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => {
          const styles = accentStyles[pkg.accentColor]
          const perVisit = (pkg.price / pkg.visits).toFixed(2).replace(/\.00$/, "")

          return (
            <div
              key={pkg.id}
              className={cn("border-2 p-8 flex flex-col transition-all duration-300", styles.card)}
            >
              <h2
                className={cn(
                  "self-start font-[family-name:var(--font-montserrat)] text-xs tracking-wider uppercase px-3 py-1 rounded-full mb-4",
                  styles.badge
                )}
              >
                {pkg.name}
              </h2>

              <div className="mb-2">
                <span className="text-5xl font-light">${pkg.price}</span>
                <span className="font-[family-name:var(--font-montserrat)] text-sm ml-2 text-muted-foreground">
                  tax included
                </span>
              </div>
              <p className="font-[family-name:var(--font-montserrat)] text-sm font-light mb-6 text-muted-foreground">
                {pkg.tagline}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {[...pkg.includes, `$${perVisit} per visit`, "Use within 12 months"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className={cn("w-4 h-4 mt-0.5 shrink-0", styles.check)} />
                    <span className="font-[family-name:var(--font-montserrat)] text-sm font-light text-foreground">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={pkg.squareUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buy ${pkg.name} for $${pkg.price}`}
                onClick={() => trackPackageClick(pkg.name, pkg.price)}
                className="w-full font-[family-name:var(--font-montserrat)] text-sm tracking-wider uppercase py-3 px-6 transition-colors flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Buy <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          )
        })}
      </div>

      <p className="text-center font-[family-name:var(--font-montserrat)] text-sm text-muted-foreground mt-8">
        One payment, no subscription. Non-refundable. Cannot be combined with other offers.
      </p>
      <p className="text-center font-[family-name:var(--font-montserrat)] text-sm text-muted-foreground mt-2">
        Not sure which package fits you?{" "}
        <a href="tel:+19173882434" className="text-primary hover:underline">
          Call us
        </a>{" "}
        and we&apos;ll help you choose.
      </p>
    </div>
  )
}
