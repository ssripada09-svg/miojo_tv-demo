import Link from "next/link"
import { compactNumber } from "@/lib/format"
import type { ChannelFamily } from "@/data/types"
import { ArrowUpRight } from "lucide-react"

export function ChannelFamilyCard({ family }: { family: ChannelFamily }) {
  const accentBar =
    family.accent === "gold"
      ? "from-[rgba(156,43,40,0.65)] to-[rgba(156,43,40,0)]"
      : family.accent === "teal"
        ? "from-[rgba(130,134,81,0.65)] to-[rgba(130,134,81,0)]"
        : family.accent === "cream"
          ? "from-[rgba(217,168,142,0.65)] to-[rgba(217,168,142,0)]"
          : family.accent === "fire"
            ? "from-[rgba(197,70,46,0.65)] to-[rgba(197,70,46,0)]"
            : "from-[rgba(84,87,39,0.65)] to-[rgba(84,87,39,0)]"

  const glyphTone =
    family.accent === "gold"
      ? "text-[var(--clay)]"
      : family.accent === "teal"
        ? "text-[var(--sage-deep)]"
        : family.accent === "fire"
          ? "text-[var(--fire)]"
          : family.accent === "cream"
            ? "text-[var(--peach-strong)]"
            : "text-ink/85"

  return (
    <Link
      href={`/channels/${family.slug}`}
      className="group surface-ink rounded-lg overflow-hidden hover:border-[var(--hairline-strong)] transition-colors block"
    >
      <div className={`h-[3px] bg-gradient-to-r ${accentBar}`} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] mono uppercase tracking-[0.18em] text-ink/55">
              Channel Family
            </div>
            <h3 className="text-[18px] font-semibold mt-1.5 leading-snug">{family.name}</h3>
          </div>
          <span className={`text-2xl ${glyphTone}`} aria-hidden>
            {family.glyph}
          </span>
        </div>
        <p className="text-[13.5px] text-ink/70 mt-3 leading-relaxed">
          {family.description}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-[11px] mono uppercase tracking-[0.16em] text-ink/50">
          <div>
            <div className="text-ink/40">Subchannels</div>
            <div className="text-ink/85 mt-0.5 text-[12px]">{family.subchannelCount}</div>
          </div>
          <div>
            <div className="text-ink/40">Followers</div>
            <div className="text-ink/85 mt-0.5 text-[12px]">{compactNumber(family.followers)}</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t hairline flex items-center justify-between text-[11px] mono uppercase tracking-[0.16em] text-ink/55">
          <span className="truncate">{family.primaryConversion}</span>
          <ArrowUpRight size={14} className="opacity-70 group-hover:opacity-100 group-hover:text-[var(--teal)] transition-colors" />
        </div>
      </div>
    </Link>
  )
}
