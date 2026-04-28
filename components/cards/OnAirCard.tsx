"use client"

import { useNowMinute } from "@/lib/useNowMinute"
import { nowPlaying, nextOn } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { StatusTag } from "@/components/ui/StatusTag"
import type { Channel } from "@/data/types"
import { timeFromMinuteOfDay } from "@/lib/format"

export function OnAirCard({ channel }: { channel: Channel }) {
  const min = useNowMinute()
  const current = nowPlaying(channel.id, min)
  const next = nextOn(channel.id, min)
  const program = current ? getProgram(current.programId) : undefined
  const nextProgram = next ? getProgram(next.programId) : undefined

  const elapsed = current ? min - current.startMin : 0
  const total = current ? current.endMin - current.startMin : 1
  const progress = current ? Math.max(0, Math.min(1, elapsed / total)) : 0

  return (
    <article className="surface-ink rounded-lg p-4 hover:border-[var(--hairline-strong)] transition-colors">
      <div className="flex items-center gap-3">
        <ChannelMedallion number={channel.number} accent="teal" />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] mono uppercase tracking-[0.18em] text-white/55 truncate">
            {channel.name}
          </div>
          <div className="text-[14px] font-semibold text-white mt-0.5 truncate">
            {program ? program.title : nextProgram ? nextProgram.title : "Off air"}
          </div>
        </div>
        {current ? (
          <StatusTag status={current.label} />
        ) : (
          <span className="text-[10px] mono uppercase tracking-[0.18em] text-white/45">
            Next · {next ? timeFromMinuteOfDay(next.startMin) : "—"}
          </span>
        )}
      </div>
      <div className="mt-3 h-[3px] rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-[var(--teal)]"
          style={{ width: `${(progress * 100).toFixed(1)}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-[10.5px] mono uppercase tracking-[0.16em] text-white/45">
        <span>
          {current
            ? `${timeFromMinuteOfDay(current.startMin)} · ${timeFromMinuteOfDay(current.endMin)}`
            : "—"}
        </span>
        <span className="truncate text-right">
          Up next · {nextProgram ? nextProgram.title : "—"}
        </span>
      </div>
    </article>
  )
}
