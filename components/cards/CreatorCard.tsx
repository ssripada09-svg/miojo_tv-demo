import { compactNumber } from "@/lib/format"
import { ritualLabels } from "@/lib/rituals"
import type { Creator } from "@/data/types"

export function CreatorCard({ creator }: { creator: Creator }) {
  const codeLabel =
    creator.miojoCode === "approved"
      ? "Miojo Code · Approved"
      : creator.miojoCode === "pending"
        ? "Miojo Code · Pending"
        : "Miojo Code · Needs review"
  const codeTone =
    creator.miojoCode === "approved"
      ? "tag-loop"
      : creator.miojoCode === "pending"
        ? "tag-premiere"
        : "tag-partner"

  return (
    <article className="surface-ink rounded-lg p-5 flex flex-col">
      <div className="flex items-center gap-3">
        <div
          aria-hidden
          className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1F2A2A] to-[#0B0F12] border hairline flex items-center justify-center text-white/85 font-serif italic text-lg"
        >
          {creator.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold leading-tight truncate">{creator.name}</div>
          <div className="text-[11px] mono uppercase tracking-[0.16em] text-white/55 mt-0.5 truncate">
            {creator.category}
          </div>
        </div>
      </div>
      <p className="text-[13px] text-white/70 mt-3.5 leading-relaxed line-clamp-3">
        {creator.blurb}
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] mono uppercase tracking-[0.16em] text-white/50">
        <div>
          <div className="text-white/40">City</div>
          <div className="text-white/85 text-[12px] mt-0.5">{creator.city}</div>
        </div>
        <div>
          <div className="text-white/40">Audience</div>
          <div className="text-white/85 text-[12px] mt-0.5">{compactNumber(creator.audience)}</div>
        </div>
        <div>
          <div className="text-white/40">Programs</div>
          <div className="text-white/85 text-[12px] mt-0.5">{creator.programs}</div>
        </div>
      </div>
      <div className="mt-4 pt-3 border-t hairline flex items-center justify-between gap-3">
        <span className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/55">
          Top ritual · {ritualLabels[creator.topRitual]}
        </span>
        <span className={`tag-status ${codeTone}`}>{codeLabel}</span>
      </div>
    </article>
  )
}
