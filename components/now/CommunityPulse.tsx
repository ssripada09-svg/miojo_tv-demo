import { compactNumber } from "@/lib/format"
import { cityCommunities } from "@/data/communities"
import { Eyebrow } from "@/components/ui/Eyebrow"

export function CommunityPulse() {
  return (
    <div className="surface-ink rounded-lg p-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <Eyebrow num="04">Community pulse</Eyebrow>
          <h3 className="h3 mt-2">Where the Miojo world is gathering</h3>
        </div>
        <span className="text-[11px] mono uppercase tracking-[0.16em] text-[var(--teal)]">
          Live · five city circles
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {cityCommunities.map((c) => (
          <div key={c.id} className="surface-ink-raised rounded-lg p-4">
            <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
              {c.name}
            </div>
            <div className="text-[14px] font-semibold mt-1.5 leading-snug">
              {c.featuredEvent.title}
            </div>
            <div className="text-[12px] text-white/65 mt-1.5 leading-relaxed">
              {c.featuredEvent.date}
            </div>
            <div className="mt-3 pt-3 border-t hairline flex items-center justify-between text-[11px] mono uppercase tracking-[0.16em] text-white/55">
              <span>{compactNumber(c.members)} members</span>
              <span className="text-[var(--gold)]">
                {compactNumber(c.featuredEvent.rsvps)} RSVPs
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
