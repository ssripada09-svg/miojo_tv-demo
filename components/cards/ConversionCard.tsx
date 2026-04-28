import { ArrowUpRight } from "lucide-react"
import type { ConversionTarget } from "@/data/types"
import { Eyebrow } from "@/components/ui/Eyebrow"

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
  const containerCls =
    variant === "cream"
      ? "surface-cream"
      : variant === "gold"
        ? "bg-gradient-to-br from-[#3A2410] to-[#0B0F12] border border-[rgba(230,138,63,0.30)]"
        : "surface-ink-raised"

  const labelCls =
    variant === "cream"
      ? "text-[var(--ink)]"
      : variant === "gold"
        ? "text-[var(--gold)]"
        : "text-[var(--gold)]"

  return (
    <div className={`${containerCls} rounded-lg p-5 flex flex-col gap-3`}>
      <Eyebrow tone={variant === "cream" ? "mute" : "gold"}>
        {eyebrow ?? cta.type.toUpperCase().replace("_", " ")}
      </Eyebrow>
      <div>
        <div className={`h3 leading-snug ${variant === "cream" ? "!text-[var(--ink)]" : ""}`}>
          {cta.label}
        </div>
        <p className={variant === "cream" ? "text-[14px] mt-1.5 text-[#3a3a3a]" : "text-[14px] mt-1.5 text-white/70"}>
          {detail ?? cta.detail}
        </p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-3">
        <div
          className={
            variant === "cream"
              ? "text-[11px] mono uppercase tracking-[0.18em] text-[#3a3a3a]"
              : "text-[11px] mono uppercase tracking-[0.18em] text-white/55"
          }
        >
          {cta.inventoryRemaining ?? (cta.city ? cta.city : cta.family ?? "All channels")}
        </div>
        <button
          className={`inline-flex items-center gap-1.5 rounded-pill px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.04em] ${labelCls} ${
            variant === "cream"
              ? "border border-[rgba(11,15,18,0.20)]"
              : "border border-[rgba(230,138,63,0.40)] hover:bg-[rgba(230,138,63,0.10)]"
          }`}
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
