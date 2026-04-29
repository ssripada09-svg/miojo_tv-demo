import { ArrowUpRight } from "lucide-react"
import type { ConversionTarget } from "@/data/types"

export function ConversionCard({
  cta,
  variant = "dark",
  detail,
  eyebrow,
}: {
  cta?: ConversionTarget
  variant?: "dark" | "cream" | "gold"
  detail?: string
  eyebrow?: string
}) {
  if (!cta) return null
  // Variants:
  //   - "gold"  → forest panel with peach-italic accent, used for high-value conversions
  //   - "cream" → sand-cream card on the cream page
  //   - "dark"  → warmest cream raised card (default), forest text
  const isForest = variant === "gold"
  const containerCls = isForest
    ? "surface-forest bg-gradient-to-br from-[var(--forest-soft)] to-[var(--forest-deep)]"
    : variant === "cream"
      ? "surface-cream"
      : "surface-card-raised"

  const titleCls = isForest ? "h3 leading-snug !text-[var(--ink-on-forest)]" : "h3 leading-snug"
  const detailCls = isForest
    ? "text-[14px] mt-1.5 text-[rgba(242,235,216,0.78)]"
    : variant === "cream"
      ? "text-[14px] mt-1.5 text-[var(--ink-soft)]"
      : "text-[14px] mt-1.5 text-ink/70"
  const inventoryCls = isForest
    ? "text-[11px] mono uppercase tracking-[0.18em] text-[rgba(242,235,216,0.65)]"
    : variant === "cream"
      ? "text-[11px] mono uppercase tracking-[0.18em] text-[var(--ink-soft)]"
      : "text-[11px] mono uppercase tracking-[0.18em] text-ink/55"
  const buttonCls = isForest
    ? "text-[var(--peach)] border border-[rgba(217,168,142,0.55)] hover:bg-[rgba(217,168,142,0.10)]"
    : variant === "cream"
      ? "text-[var(--ink)] border border-[rgba(31,42,31,0.20)] hover:bg-[rgba(31,42,31,0.05)]"
      : "text-[var(--clay)] border border-[rgba(156,43,40,0.40)] hover:bg-[rgba(156,43,40,0.07)]"

  return (
    <div
      className={`${containerCls} rounded-lg p-5 flex flex-col gap-3`}
      data-on-forest={isForest ? "" : undefined}
    >
      <div className={`text-[11px] mono uppercase tracking-[0.18em] ${
        isForest ? "text-[var(--peach)]" : variant === "cream" ? "text-[var(--ink-soft)]" : "text-[var(--clay)]"
      }`}>
        {eyebrow ?? cta.type.toUpperCase().replace("_", " ")}
      </div>
      <div>
        <div className={titleCls}>{cta.label}</div>
        <p className={detailCls}>{detail ?? cta.detail}</p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-3">
        <div className={inventoryCls}>
          {cta.inventoryRemaining ?? (cta.city ? cta.city : cta.family ?? "All channels")}
        </div>
        <button
          className={`inline-flex items-center gap-1.5 rounded-pill px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.04em] ${buttonCls}`}
        >
          {ctaActionLabel(cta.type)}
          <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  )
}


function ctaActionLabel(type: ConversionTarget["type"]): string {
  switch (type) {
    case "rsvp":
      return "RSVP"
    case "join":
      return "Join"
    case "shop":
      return "Shop"
    case "book":
      return "Reserve"
    case "partner":
      return "Apply"
    case "save":
      return "Save"
    case "subscribe":
      return "Subscribe"
    case "apply":
      return "Apply"
    case "inquire":
      return "Inquire"
  }
}
