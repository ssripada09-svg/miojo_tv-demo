"use client"

import { Play, Volume2 } from "lucide-react"
import { useNowMinute } from "@/lib/useNowMinute"
import { nowPlaying } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { getChannel } from "@/data/channels"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"

export function MiniPlayer() {
  const min = useNowMinute()
  const candidates = ["ch-beauty-live", "ch-wellness-reset", "ch-creators-rituals"]
  let item = null
  for (const c of candidates) {
    const found = nowPlaying(c, min)
    if (found) {
      item = { ...found }
      break
    }
  }
  if (!item) return null
  const program = getProgram(item.programId)
  const channel = getChannel(item.channelId)
  if (!program || !channel) return null

  const elapsed = min - item.startMin
  const total = item.endMin - item.startMin
  const progress = Math.max(0, Math.min(1, elapsed / total))

  return (
    <div className="fixed bottom-14 md:bottom-3 left-3 right-3 md:left-auto md:right-4 md:w-[420px] z-40">
      <div className="surface-card-raised rounded-lg shadow-lg overflow-hidden">
        <div className="flex items-stretch gap-3 p-2.5">
          <div
            className="w-14 h-14 rounded-md flex items-center justify-center shrink-0 surface-forest"
            data-on-forest=""
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(217,168,142,0.30), transparent 70%), linear-gradient(135deg, var(--forest-soft) 0%, var(--forest-deep) 100%)",
            }}
          >
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-[var(--peach)] text-[var(--forest-deep)] flex items-center justify-center"
              aria-label="Play"
            >
              <Play size={16} strokeWidth={2.2} fill="currentColor" />
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-[10px] mono uppercase tracking-[0.16em] text-ink/55">
              <ChannelMedallion number={channel.number} accent="teal" size="xs" />
              <span className="truncate">{channel.name}</span>
              {item.label === "live" ? (
                <span className="tag-status tag-live ml-auto">
                  <span className="dot-live" aria-hidden /> Live
                </span>
              ) : (
                <span className="tag-status ml-auto">{item.label}</span>
              )}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-ink truncate">
              {program.title}
            </div>
            <div className="mt-2 h-[3px] rounded-full bg-ink/10 overflow-hidden">
              <div
                className="h-full bg-[var(--clay)]"
                style={{ width: `${(progress * 100).toFixed(1)}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            className="w-9 h-14 rounded-md flex items-center justify-center text-ink/55 hover:text-ink"
            aria-label="Volume"
          >
            <Volume2 size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </div>
  )
}
