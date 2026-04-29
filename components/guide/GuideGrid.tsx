"use client"

import { useMemo, useState } from "react"
import { channels } from "@/data/channels"
import { schedule } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { channelFamilies } from "@/data/channelFamilies"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { useNowMinute } from "@/lib/useNowMinute"
import { ritualLabels, ritualOrder } from "@/lib/rituals"
import { timeFromMinuteOfDay } from "@/lib/format"
import { cn } from "@/lib/cn"
import type { FamilySlug, Ritual } from "@/data/types"

type Daypart = "now" | "tonight" | "weekend" | "week"

const DAYPARTS: { id: Daypart; label: string; range: [number, number] }[] = [
  { id: "now", label: "Now", range: [0, 24 * 60] },
  { id: "tonight", label: "Tonight", range: [17 * 60, 24 * 60] },
  { id: "weekend", label: "Weekend", range: [0, 24 * 60] },
  { id: "week", label: "This Week", range: [0, 24 * 60] },
]

export function GuideGrid() {
  const min = useNowMinute()
  const [daypart, setDaypart] = useState<Daypart>("now")
  const [familyFilter, setFamilyFilter] = useState<FamilySlug | "all">("all")
  const [ritualFilter, setRitualFilter] = useState<Ritual | "all">("all")

  const range = useMemo(() => {
    if (daypart === "now") return [Math.max(0, min - 30), Math.min(24 * 60, min + 4 * 60)] as const
    if (daypart === "tonight") return [17 * 60, 24 * 60] as const
    return [6 * 60, 24 * 60] as const
  }, [daypart, min])

  const visibleChannels = channels.filter((c) =>
    familyFilter === "all" ? true : c.familySlug === familyFilter,
  )

  const totalSpan = range[1] - range[0]
  const PX_PER_MIN = 6.5 // tighter than 8 to fit more

  return (
    <div>
      {/* Filters */}
      <div className="surface-ink rounded-lg p-4 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-ink/45 mr-2">
            Time
          </span>
          {DAYPARTS.map((d) => (
            <button
              key={d.id}
              onClick={() => setDaypart(d.id)}
              className={cn(
                "px-3 py-1.5 rounded-pill text-[11px] mono uppercase tracking-[0.16em] border transition-colors",
                daypart === d.id
                  ? "bg-[var(--sage)] text-[var(--ink-on-forest)] border-[var(--sage)]"
                  : "border hairline text-ink/65 hover:text-ink",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t hairline flex items-center gap-2 flex-wrap">
          <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-ink/45 mr-2">
            Ritual
          </span>
          {(["all", ...ritualOrder] as (Ritual | "all")[]).map((r) => (
            <button
              key={r}
              onClick={() => setRitualFilter(r)}
              className={cn(
                "px-3 py-1.5 rounded-pill text-[11px] mono uppercase tracking-[0.16em] border transition-colors",
                ritualFilter === r
                  ? "bg-[var(--forest)] text-[var(--ink-on-forest)] border-[var(--forest)]"
                  : "border hairline text-ink/65 hover:text-ink",
              )}
            >
              {r === "all" ? "All Rituals" : ritualLabels[r]}
            </button>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t hairline flex items-center gap-2 flex-wrap">
          <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-ink/45 mr-2">
            Family
          </span>
          {(["all", ...channelFamilies.map((f) => f.slug)] as (FamilySlug | "all")[]).map((slug) => (
            <button
              key={slug}
              onClick={() => setFamilyFilter(slug)}
              className={cn(
                "px-3 py-1.5 rounded-pill text-[11px] mono uppercase tracking-[0.16em] border transition-colors",
                familyFilter === slug
                  ? "bg-[var(--clay)] text-[var(--ink-on-forest)] border-[var(--clay)]"
                  : "border hairline text-ink/65 hover:text-ink",
              )}
            >
              {slug === "all"
                ? "All families"
                : channelFamilies.find((f) => f.slug === slug)?.shortName ?? slug}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="surface-ink rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <div
            className="relative"
            style={{ minWidth: `${280 + totalSpan * PX_PER_MIN}px` }}
          >
            {/* Time header */}
            <div
              className="grid items-center sticky top-0 z-10 bg-[var(--cream-300)] border-b hairline text-[10.5px] mono uppercase tracking-[0.16em] text-ink/55"
              style={{ gridTemplateColumns: `260px 1fr` }}
            >
              <div className="px-4 py-3 border-r hairline">Channel</div>
              <TimeAxis range={range} pxPerMin={PX_PER_MIN} />
            </div>

            {/* Rows */}
            {visibleChannels.map((channel) => {
              const items = schedule.filter(
                (s) =>
                  s.channelId === channel.id && s.endMin > range[0] && s.startMin < range[1],
              )
              return (
                <div
                  key={channel.id}
                  className="grid border-b hairline hover:bg-ink/[0.04]"
                  style={{ gridTemplateColumns: `260px 1fr` }}
                >
                  <div className="px-4 py-3 border-r hairline flex items-center gap-3">
                    <ChannelMedallion number={channel.number} accent="teal" size="sm" />
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold leading-tight truncate">{channel.name}</div>
                      <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-ink/45 mt-0.5 truncate">
                        {channelFamilies.find((f) => f.slug === channel.familySlug)?.shortName}
                      </div>
                    </div>
                  </div>
                  <div className="relative h-[58px]">
                    {items.map((item, idx) => {
                      const program = getProgram(item.programId)
                      if (!program) return null
                      const ritualMatch =
                        ritualFilter === "all" || program.rituals.includes(ritualFilter)
                      const start = Math.max(item.startMin, range[0])
                      const end = Math.min(item.endMin, range[1])
                      const left = (start - range[0]) * PX_PER_MIN
                      const width = (end - start) * PX_PER_MIN
                      const labelTone =
                        item.label === "live"
                          ? "border-[rgba(156,43,40,0.45)] bg-[rgba(156,43,40,0.10)]"
                          : item.label === "partner"
                            ? "border-[rgba(156,43,40,0.40)] bg-[rgba(156,43,40,0.08)]"
                            : item.label === "premiere"
                              ? "border-[rgba(197,70,46,0.45)] bg-[rgba(197,70,46,0.10)]"
                              : item.label === "members"
                                ? "border-[rgba(31,42,31,0.20)] bg-[rgba(31,42,31,0.04)]"
                                : "border-[rgba(130,134,81,0.40)] bg-[rgba(130,134,81,0.10)]"
                      return (
                        <div
                          key={idx}
                          className={cn(
                            "absolute top-1.5 bottom-1.5 rounded-md border px-2.5 py-1.5 overflow-hidden transition-opacity",
                            labelTone,
                            !ritualMatch && "opacity-25",
                          )}
                          style={{ left, width: Math.max(40, width) }}
                          title={program.title}
                        >
                          <div className="text-[10.5px] mono uppercase tracking-[0.14em] text-ink/55 flex items-center gap-1.5">
                            {item.label === "live" ? <span className="dot-live" /> : null}
                            <span>{item.label}</span>
                          </div>
                          <div className="text-[12px] font-semibold leading-tight truncate text-ink/90">
                            {program.title}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            {/* Current time indicator */}
            {min >= range[0] && min <= range[1] ? (
              <div
                className="absolute top-0 bottom-0 pointer-events-none"
                style={{ left: 260 + (min - range[0]) * PX_PER_MIN }}
              >
                <div className="absolute inset-y-0 w-px bg-[var(--teal)] opacity-90" />
                <div className="absolute -top-1 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--teal)]" />
                <div className="absolute top-2 -translate-x-1/2 px-2 py-0.5 rounded-pill bg-[var(--teal)] text-[10px] mono uppercase tracking-[0.16em] text-[var(--ink-on-forest)] font-semibold whitespace-nowrap">
                  Now · {timeFromMinuteOfDay(min)}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function TimeAxis({ range, pxPerMin }: { range: readonly [number, number]; pxPerMin: number }) {
  const start = Math.ceil(range[0] / 30) * 30
  const ticks: number[] = []
  for (let m = start; m <= range[1]; m += 30) ticks.push(m)
  return (
    <div className="relative h-[44px]">
      {ticks.map((m) => (
        <div
          key={m}
          className="absolute top-0 bottom-0 border-l hairline px-1.5 pt-3 text-ink/55"
          style={{ left: (m - range[0]) * pxPerMin }}
        >
          {timeFromMinuteOfDay(m)}
        </div>
      ))}
    </div>
  )
}
