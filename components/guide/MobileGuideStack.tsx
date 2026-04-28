"use client"

import { useMemo, useState } from "react"
import { channels } from "@/data/channels"
import { schedule, nowPlaying } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { useNowMinute } from "@/lib/useNowMinute"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { StatusTag } from "@/components/ui/StatusTag"
import { timeFromMinuteOfDay } from "@/lib/format"
import { ritualLabels, ritualOrder } from "@/lib/rituals"
import { cn } from "@/lib/cn"
import type { Ritual } from "@/data/types"

export function MobileGuideStack() {
  const min = useNowMinute()
  const [ritualFilter, setRitualFilter] = useState<Ritual | "all">("all")

  const visibleChannels = useMemo(() => channels, [])

  return (
    <div className="md:hidden">
      <div className="surface-ink rounded-lg p-4 mb-4">
        <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/45 mb-2">
          Filter by ritual
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", ...ritualOrder] as (Ritual | "all")[]).map((r) => (
            <button
              key={r}
              onClick={() => setRitualFilter(r)}
              className={cn(
                "px-3 py-1.5 rounded-pill text-[10.5px] mono uppercase tracking-[0.16em] border",
                ritualFilter === r
                  ? "bg-[var(--teal)] text-[#0B0F12] border-[var(--teal)]"
                  : "border hairline text-white/65",
              )}
            >
              {r === "all" ? "All" : ritualLabels[r]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visibleChannels.map((channel) => {
          const current = nowPlaying(channel.id, min)
          const upcoming = schedule
            .filter((s) => s.channelId === channel.id && s.startMin > min)
            .sort((a, b) => a.startMin - b.startMin)
            .slice(0, 2)
          const currentProgram = current ? getProgram(current.programId) : undefined
          if (
            ritualFilter !== "all" &&
            !(currentProgram?.rituals ?? []).includes(ritualFilter) &&
            !upcoming.some((u) => (getProgram(u.programId)?.rituals ?? []).includes(ritualFilter))
          ) {
            return null
          }
          return (
            <article key={channel.id} className="surface-ink rounded-lg p-4">
              <div className="flex items-center gap-3">
                <ChannelMedallion number={channel.number} accent="teal" size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold leading-tight truncate">
                    {channel.name}
                  </div>
                  <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/45 mt-0.5">
                    {channel.familySlug.replace("-", " · ")}
                  </div>
                </div>
                {current ? <StatusTag status={current.label} /> : null}
              </div>
              {currentProgram ? (
                <div className="mt-3">
                  <div className="text-[11px] mono uppercase tracking-[0.16em] text-white/45">
                    On air now · {current ? timeFromMinuteOfDay(current.endMin) : ""}
                  </div>
                  <div className="text-[14px] font-semibold mt-1 leading-snug">
                    {currentProgram.title}
                  </div>
                </div>
              ) : (
                <div className="mt-3 text-[12px] text-white/55">Off air. Up next:</div>
              )}
              {upcoming.length > 0 ? (
                <div className="mt-3 pt-3 border-t hairline space-y-2">
                  {upcoming.map((u) => {
                    const p = getProgram(u.programId)
                    if (!p) return null
                    return (
                      <div key={`${u.startMin}-${u.programId}`} className="flex items-center gap-3 text-[12.5px]">
                        <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/55 w-16 shrink-0">
                          {timeFromMinuteOfDay(u.startMin)}
                        </span>
                        <span className="truncate text-white/85">{p.title}</span>
                      </div>
                    )
                  })}
                </div>
              ) : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}
