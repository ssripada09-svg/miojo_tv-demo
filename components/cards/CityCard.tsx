import { compactNumber } from "@/lib/format"
import type { CityCommunity } from "@/data/types"

export function CityCard({ city }: { city: CityCommunity }) {
  return (
    <article className="surface-ink rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
            City Circle
          </div>
          <h3 className="h3 mt-1.5">{city.name}</h3>
          <div className="text-[12px] mono uppercase tracking-[0.16em] text-white/45 mt-1.5">
            Hosted by {city.hostName}
          </div>
        </div>
        {city.ambassadorOpen ? (
          <span className="tag-status tag-loop">Ambassadors open</span>
        ) : (
          <span className="tag-status">Closed</span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] mono uppercase tracking-[0.16em] text-white/55">
        <div>
          <div className="text-white/40">Members</div>
          <div className="text-white/90 text-[14px] mt-0.5">{compactNumber(city.members)}</div>
        </div>
        <div>
          <div className="text-white/40">Upcoming events</div>
          <div className="text-white/90 text-[14px] mt-0.5">{city.upcomingEvents}</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t hairline">
        <div className="text-[11px] mono uppercase tracking-[0.16em] text-white/45">Featured</div>
        <div className="text-[14px] font-semibold mt-1.5">{city.featuredEvent.title}</div>
        <div className="text-[12px] text-white/65 mt-1">
          {city.featuredEvent.date} · {city.featuredEvent.venue}
        </div>
        <div className="mt-2 text-[11px] mono uppercase tracking-[0.16em] text-[var(--gold)]">
          {compactNumber(city.featuredEvent.rsvps)} RSVPs · save your seat
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {city.topInterests.map((i) => (
          <span
            key={i}
            className="text-[10.5px] mono uppercase tracking-[0.16em] px-2 py-0.5 rounded-pill border hairline text-white/65"
          >
            {i}
          </span>
        ))}
      </div>
    </article>
  )
}
