import Link from "next/link"
import { PosterArt } from "@/components/ui/PosterArt"
import { StatusTag } from "@/components/ui/StatusTag"
import { ChannelMedallion } from "@/components/ui/ChannelMedallion"
import { getChannel } from "@/data/channels"
import { ritualLabels } from "@/lib/rituals"
import { formatMinutes } from "@/lib/format"
import type { Program } from "@/data/types"
import { Bookmark, Play } from "lucide-react"

export function ProgramCard({
  program,
  variant = "compact",
}: {
  program: Program
  variant?: "compact" | "tile" | "wide"
}) {
  const channel = getChannel(program.channelId)
  const wrapperBase =
    "group relative surface-ink rounded-lg overflow-hidden hover:border-[var(--hairline-strong)] transition-colors"
  if (variant === "wide") {
    return (
      <article className={wrapperBase}>
        <div className="grid grid-cols-1 md:grid-cols-[44%_1fr] gap-0">
          <PosterArt program={program} size="md" />
          <div className="p-5 flex flex-col">
            <div className="flex items-center gap-2 flex-wrap">
              {channel ? (
                <>
                  <ChannelMedallion number={channel.number} accent="teal" size="sm" />
                  <span className="text-[11px] mono uppercase tracking-[0.18em] text-ink/55">
                    {channel.name}
                  </span>
                </>
              ) : null}
              <StatusTag status={program.status} className="ml-auto" />
            </div>
            <h3 className="h3 mt-3">{program.title}</h3>
            <p className="body mt-2 line-clamp-3">{program.description}</p>
            <div className="mt-3 flex items-center gap-3 text-[11px] mono uppercase tracking-[0.16em] text-ink/55">
              <span>{formatMinutes(program.durationSeconds)}</span>
              <span aria-hidden>·</span>
              <span>{program.rituals.map((r) => ritualLabels[r]).slice(0, 2).join(" · ")}</span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button className="inline-flex items-center gap-2 rounded-pill bg-[var(--forest)] text-[var(--ink-on-forest)] text-[12px] font-semibold px-3.5 py-2 hover:bg-[var(--forest-soft)]">
                <Play size={14} fill="currentColor" /> Watch
              </button>
              <button className="inline-flex items-center gap-2 rounded-pill border border-[var(--hairline-strong)] text-[12px] font-medium text-ink/85 px-3.5 py-2 hover:bg-ink/[0.04]">
                <Bookmark size={14} /> Save
              </button>
            </div>
          </div>
        </div>
      </article>
    )
  }

  if (variant === "tile") {
    return (
      <article className={wrapperBase}>
        <div className="relative">
          <PosterArt program={program} size="lg" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <StatusTag status={program.status} />
          </div>
          <div className="absolute bottom-3 right-3">
            <button className="w-9 h-9 rounded-full bg-[var(--forest)] text-[var(--ink-on-forest)] flex items-center justify-center shadow-md">
              <Play size={14} fill="currentColor" />
            </button>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 text-[11px] mono uppercase tracking-[0.18em] text-ink/55">
            {channel ? <ChannelMedallion number={channel.number} accent="teal" size="xs" /> : null}
            <span className="truncate">{channel?.name}</span>
          </div>
          <h3 className="text-[15px] font-semibold mt-2 leading-snug">{program.title}</h3>
          <p className="text-[13px] mt-1.5 text-ink/65 line-clamp-2">{program.description}</p>
          <div className="mt-3 flex items-center gap-2 text-[11px] mono uppercase tracking-[0.16em] text-ink/45">
            <span>{formatMinutes(program.durationSeconds)}</span>
            <span aria-hidden>·</span>
            <span className="truncate">{ritualLabels[program.rituals[0] ?? "morning-reset"]}</span>
          </div>
        </div>
      </article>
    )
  }

  // compact
  return (
    <article className={`${wrapperBase} flex flex-col`}>
      <PosterArt program={program} size="md" />
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] mono uppercase tracking-[0.18em] text-ink/55 truncate">
            {channel?.name}
          </span>
          <StatusTag status={program.status} />
        </div>
        <h3 className="text-[14px] font-semibold mt-1.5 leading-snug line-clamp-2">{program.title}</h3>
        <div className="mt-2 text-[10.5px] mono uppercase tracking-[0.16em] text-ink/45">
          {formatMinutes(program.durationSeconds)} · {ritualLabels[program.rituals[0] ?? "morning-reset"]}
        </div>
      </div>
    </article>
  )
}
