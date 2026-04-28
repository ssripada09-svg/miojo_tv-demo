"use client"

import { useNowMinute } from "@/lib/useNowMinute"
import { nowPlaying, nextOn } from "@/data/schedule"
import { getProgram } from "@/data/programs"
import { getChannel } from "@/data/channels"
import { getCta } from "@/data/conversionTargets"
import { ChannelMedallion } from "./ChannelMedallion"
import { StatusTag } from "./StatusTag"
import { Eyebrow } from "./Eyebrow"
import { ritualLabels } from "@/lib/rituals"
import { formatMinutes, timeFromMinuteOfDay } from "@/lib/format"
import { Play, Bookmark, Share2, ArrowUpRight } from "lucide-react"
import type { Program } from "@/data/types"

export function HeroPlayer({
  preferredChannelId,
  fallbackProgramId,
  ledeOverride,
}: {
  preferredChannelId?: string
  fallbackProgramId?: string
  ledeOverride?: string
}) {
  const min = useNowMinute()
  const candidates = preferredChannelId
    ? [preferredChannelId, "ch-beauty-live", "ch-wellness-reset", "ch-creators-rituals"]
    : ["ch-beauty-live", "ch-wellness-reset", "ch-creators-rituals"]

  let item = null
  for (const c of candidates) {
    const f = nowPlaying(c, min)
    if (f) {
      item = f
      break
    }
  }

  let program: Program | undefined
  let label: string = "scheduled"
  if (item) {
    program = getProgram(item.programId)
    label = item.label
  }
  if (!program && fallbackProgramId) {
    program = getProgram(fallbackProgramId)
    label = program?.status ?? "scheduled"
  }
  if (!program) return null

  const channel = getChannel(program.channelId)
  const cta = getCta(program.ctaId)
  const next = channel ? nextOn(channel.id, min) : undefined
  const nextProgram = next ? getProgram(next.programId) : undefined

  const elapsed = item ? min - item.startMin : 0
  const total = item ? item.endMin - item.startMin : program.durationSeconds / 60
  const progress = item ? Math.max(0, Math.min(1, elapsed / total)) : 0.32

  return (
    <section className="relative bg-cinematic rounded-xl overflow-hidden border hairline">
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-0">
        {/* Player surface */}
        <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[520px] overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#1F2A2A] via-[#0F1417] to-[#06090A]"
            aria-hidden
          />
          <div
            className="absolute -top-20 -left-16 w-[60%] h-[70%] blur-3xl opacity-80"
            style={{ background: "radial-gradient(circle, rgba(31,182,184,0.45), transparent 60%)" }}
            aria-hidden
          />
          <div
            className="absolute -bottom-16 -right-16 w-[55%] h-[55%] blur-3xl opacity-70"
            style={{ background: "radial-gradient(circle, rgba(230,138,63,0.40), transparent 60%)" }}
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-[0.10]"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="absolute inset-0 p-6 md:p-8 flex flex-col">
            <div className="flex items-center gap-3">
              <span className="tag-status tag-live">
                <span className="dot-live" /> {label === "live" ? "Live · On Air" : "On Air"}
              </span>
              <span className="text-[11px] mono uppercase tracking-[0.20em] text-white/55">
                {channel?.name}
              </span>
            </div>
            <div className="mt-auto">
              <div className="text-[12px] mono uppercase tracking-[0.20em] text-white/65">
                {program.familySlug.replace("-", " · ")}
              </div>
              <h1 className="font-serif italic text-white text-[2.6rem] md:text-[3.4rem] leading-[1.0] tracking-[-0.020em] mt-2.5 max-w-[18ch] drop-shadow">
                {program.title}
              </h1>
              <div className="mt-4 flex items-center gap-3">
                <button className="inline-flex items-center gap-2 rounded-pill bg-[var(--teal)] text-[#0B0F12] text-[13px] font-semibold px-4 py-2.5 shadow-teal hover:translate-y-[-1px] transition-transform">
                  <Play size={14} fill="currentColor" /> Watch
                </button>
                <button className="inline-flex items-center gap-2 rounded-pill border border-[var(--hairline-strong)] text-[12px] font-medium text-white/85 px-3.5 py-2 hover:bg-white/[0.05]">
                  <Bookmark size={13} /> Save
                </button>
                <button className="inline-flex items-center gap-2 rounded-pill border border-[var(--hairline-strong)] text-[12px] font-medium text-white/85 px-3.5 py-2 hover:bg-white/[0.05]">
                  <Share2 size={13} /> Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial side */}
        <div className="p-6 md:p-8 flex flex-col">
          <Eyebrow num="01">Now · the Miojo world</Eyebrow>
          <p className="lede mt-3 max-w-[50ch]">
            {ledeOverride ??
              "A living channel system for beauty, wellness, style, food, and the communities around them. Curated, programmed, and quietly intelligent."}
          </p>

          <div className="mt-5 surface-ink-raised rounded-lg p-4">
            <div className="flex items-center gap-3">
              {channel ? <ChannelMedallion number={channel.number} accent="teal" /> : null}
              <div className="min-w-0 flex-1">
                <div className="text-[11px] mono uppercase tracking-[0.18em] text-white/55">
                  {channel?.name}
                </div>
                <div className="text-[14px] font-semibold mt-0.5 truncate">
                  {program.title}
                </div>
              </div>
              <StatusTag status={label} />
            </div>
            <div className="mt-3 h-[3px] bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-[var(--teal)]" style={{ width: `${(progress * 100).toFixed(1)}%` }} />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[10.5px] mono uppercase tracking-[0.16em] text-white/45">
              <span>
                {item
                  ? `${timeFromMinuteOfDay(item.startMin)} · ${timeFromMinuteOfDay(item.endMin)}`
                  : `${formatMinutes(program.durationSeconds)} program`}
              </span>
              <span className="truncate text-right">
                Up next · {nextProgram ? nextProgram.title : "—"}
              </span>
            </div>
          </div>

          <div className="mt-5 border-t hairline pt-4">
            <div className="text-[11px] mono uppercase tracking-[0.18em] text-white/55">
              Why this matters now
            </div>
            <p className="text-[14px] text-white/85 mt-2 leading-relaxed">
              {program.curatorNote ?? program.description}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-[11px] mono uppercase tracking-[0.16em] text-white/55">
            <Tile label="Source" value={sourceLabel(program.sourceType)} />
            <Tile label="Rights" value={rightsLabel(program.rightsStatus)} />
            <Tile label="Ritual" value={ritualLabels[program.rituals[0] ?? "morning-reset"]} />
          </div>

          {cta ? (
            <div className="mt-5 flex items-center justify-between gap-3 surface-cream rounded-lg p-4">
              <div className="min-w-0">
                <div className="text-[11px] mono uppercase tracking-[0.18em] text-[#3a3a3a]">
                  {cta.type.toUpperCase()}
                </div>
                <div className="text-[14px] font-semibold text-[var(--ink)] mt-1 truncate">{cta.label}</div>
              </div>
              <button className="inline-flex items-center gap-1.5 rounded-pill bg-[var(--gold)] text-[#0B0F12] text-[12px] font-semibold tracking-[0.04em] px-3.5 py-2 shadow-cta">
                Take me there <ArrowUpRight size={13} />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-white/40">{label}</div>
      <div className="text-white/85 text-[12px] normal-case tracking-normal mt-0.5">
        {value}
      </div>
    </div>
  )
}

function sourceLabel(s: Program["sourceType"]) {
  switch (s) {
    case "miojo_original":
      return "Miojo Original"
    case "beauty_days_archive":
      return "Beauty Days Archive"
    case "partner_upload":
      return "Partner Upload"
    case "creator_submission":
      return "Creator Submission"
    case "youtube_embed":
      return "YouTube Embed"
    case "external_embed":
      return "External Embed"
    case "mock_demo":
      return "Mock · Demo"
  }
}

function rightsLabel(r: Program["rightsStatus"]) {
  switch (r) {
    case "owned":
      return "Owned"
    case "partner_approved":
      return "Partner Approved"
    case "creator_licensed":
      return "Creator Licensed"
    case "embed_only":
      return "Embed Only"
    case "needs_review":
      return "Needs Review"
    case "mock_only":
      return "Mock Only"
  }
}
