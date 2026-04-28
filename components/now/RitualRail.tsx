"use client"

import { useMemo, useState } from "react"
import { ProgramCard } from "@/components/cards/ProgramCard"
import { RitualChips } from "@/components/ui/RitualChips"
import { programs } from "@/data/programs"
import type { Ritual } from "@/data/types"
import { useNowMinute } from "@/lib/useNowMinute"
import { ritualForMinute } from "@/lib/rituals"

export function RitualRail() {
  const min = useNowMinute()
  const initial = ritualForMinute(min)
  const [active, setActive] = useState<Ritual | "all">(initial)

  const filtered = useMemo(() => {
    if (active === "all") return programs.slice(0, 8)
    return programs.filter((p) => p.rituals.includes(active)).slice(0, 8)
  }, [active])

  return (
    <div>
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div className="text-[14px] text-white/65 max-w-[60ch]">
          Ritual rails are how Miojo TV programs around behavior, not feeds.
          Pick a ritual — the channel system rebuilds itself around it.
        </div>
        <RitualChips active={active} onChange={setActive} />
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <ProgramCard key={p.id} program={p} variant="compact" />
        ))}
      </div>
    </div>
  )
}
