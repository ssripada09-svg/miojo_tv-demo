"use client"

import { ritualLabels, ritualOrder } from "@/lib/rituals"
import type { Ritual } from "@/data/types"
import { cn } from "@/lib/cn"

export function RitualChips({
  active,
  onChange,
}: {
  active: Ritual | "all"
  onChange: (r: Ritual | "all") => void
}) {
  const items: (Ritual | "all")[] = ["all", ...ritualOrder]
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((r) => (
        <button
          key={r}
          type="button"
          onClick={() => onChange(r)}
          className={cn(
            "px-3 py-1.5 rounded-pill text-[11px] mono uppercase tracking-[0.16em] border transition-colors",
            active === r
              ? "bg-[var(--sage)] text-[var(--ink-on-forest)] border-[var(--sage)]"
              : "border hairline text-ink/65 hover:text-ink hover:border-ink/30",
          )}
        >
          {r === "all" ? "All Rituals" : ritualLabels[r]}
        </button>
      ))}
    </div>
  )
}
