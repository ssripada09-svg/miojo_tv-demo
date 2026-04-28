import { conversionTargets } from "@/data/conversionTargets"
import { ConversionCard } from "@/components/cards/ConversionCard"

export function ConversionBand() {
  const ids = ["cta-rsvp-beauty-days", "cta-join-reset-circle", "cta-rsvp-dinner", "cta-partner-with-miojo"]
  const cards = ids.map((id) => conversionTargets.find((c) => c.id === id)).filter(Boolean)
  const variants = ["gold", "dark", "dark", "cream"] as const
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((cta, i) => (cta ? <ConversionCard key={cta.id} cta={cta} variant={variants[i]} /> : null))}
    </div>
  )
}
