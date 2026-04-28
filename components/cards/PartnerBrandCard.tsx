import { compactNumber } from "@/lib/format"
import { packageLabel } from "@/data/brands"
import type { PartnerBrand } from "@/data/types"

export function PartnerBrandCard({ brand }: { brand: PartnerBrand }) {
  const codeTone =
    brand.miojoCode === "approved"
      ? "tag-loop"
      : brand.miojoCode === "pending"
        ? "tag-premiere"
        : "tag-partner"
  const codeLabel =
    brand.miojoCode === "approved"
      ? "Miojo Code · Approved"
      : brand.miojoCode === "pending"
        ? "Miojo Code · Pending"
        : "Miojo Code · Needs review"

  return (
    <article className="surface-ink rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-[var(--gold)]">
            {packageLabel(brand.packageTier)}
          </div>
          <h3 className="h3 mt-1.5">{brand.name}</h3>
          <div className="text-[11.5px] mono uppercase tracking-[0.16em] text-white/55 mt-1">
            {brand.category}
          </div>
        </div>
        <span className={`tag-status ${codeTone}`}>{codeLabel}</span>
      </div>
      <p className="text-[13.5px] text-white/70 mt-3 leading-relaxed">{brand.blurb}</p>
      <div className="mt-4 grid grid-cols-4 gap-2 text-[10.5px] mono uppercase tracking-[0.14em] text-white/50">
        <Stat label="Programs" value={brand.programsContributed} />
        <Stat label="Watch min" value={Math.round(brand.watchTime / 60)} />
        <Stat label="CTA clicks" value={brand.ctaClicks} compact />
        <Stat label="RSVPs" value={brand.rsvpAttribution} compact />
      </div>
    </article>
  )
}

function Stat({ label, value, compact }: { label: string; value: number; compact?: boolean }) {
  return (
    <div>
      <div className="text-white/40">{label}</div>
      <div className="text-white/85 text-[13px] mt-0.5 normal-case tracking-normal">
        {compact ? compactNumber(value) : value.toLocaleString()}
      </div>
    </div>
  )
}
