import { partnerBrands, packageLabel } from "@/data/brands"
import { compactNumber } from "@/lib/format"

export function PartnerPerformanceTable() {
  return (
    <div className="surface-ink rounded-lg overflow-hidden">
      <div className="px-5 py-3 border-b hairline grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_0.7fr_0.7fr] gap-3 text-[10.5px] mono uppercase tracking-[0.18em] text-white/55">
        <div>Partner</div>
        <div>Package</div>
        <div>Programs</div>
        <div>Watch min</div>
        <div>CTA clicks</div>
        <div>RSVPs</div>
      </div>
      <div className="divide-y hairline">
        {partnerBrands.map((b) => (
          <div
            key={b.id}
            className="px-5 py-3.5 grid grid-cols-[1.4fr_1fr_0.7fr_0.7fr_0.7fr_0.7fr] gap-3 items-center hover:bg-white/[0.02]"
          >
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold leading-tight truncate">{b.name}</div>
              <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/45 mt-0.5 truncate">
                {b.category}
              </div>
            </div>
            <div className="text-[11.5px] text-[var(--gold)] mono uppercase tracking-[0.14em]">
              {packageLabel(b.packageTier)}
            </div>
            <div className="text-[13px] tabular-nums">{b.programsContributed}</div>
            <div className="text-[13px] tabular-nums">{compactNumber(Math.round(b.watchTime / 60))}</div>
            <div className="text-[13px] tabular-nums">{compactNumber(b.ctaClicks)}</div>
            <div className="text-[13px] tabular-nums">{b.rsvpAttribution}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
