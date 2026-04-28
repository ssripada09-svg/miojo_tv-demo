import { Sparkles } from "lucide-react"
import { maturityLabel, statusLabel } from "@/data/aiRecommendations"
import type { AIRecommendation } from "@/data/types"

export function AIRecommendationCard({ rec }: { rec: AIRecommendation }) {
  const statusTone =
    rec.status === "approved" || rec.status === "applied"
      ? "tag-loop"
      : rec.status === "rejected"
        ? "tag-partner"
        : rec.status === "reviewed"
          ? "tag-members"
          : "tag-premiere"
  return (
    <article className="surface-ink-raised rounded-lg p-5 border border-[rgba(31,182,184,0.18)]">
      <div className="flex items-center gap-2.5">
        <span className="w-7 h-7 rounded-full bg-[rgba(31,182,184,0.10)] border border-[rgba(31,182,184,0.40)] flex items-center justify-center text-[var(--teal)]">
          <Sparkles size={13} />
        </span>
        <div className="text-[10.5px] mono uppercase tracking-[0.18em] text-[var(--teal)]">
          AI · {rec.type.replace("_", " ")}
        </div>
        <span className="ml-auto text-[10px] mono uppercase tracking-[0.16em] text-white/40">
          {maturityLabel(rec.maturity)}
        </span>
      </div>
      <h3 className="text-[15px] font-semibold mt-3 leading-snug">{rec.title}</h3>
      <p className="text-[13px] text-white/70 mt-2 leading-relaxed">{rec.body}</p>
      <p className="text-[12px] text-white/50 mt-3 leading-relaxed">
        <span className="text-white/65 font-medium">Rationale · </span>
        {rec.rationale}
      </p>
      <div className="mt-4 pt-3 border-t hairline flex items-center justify-between text-[10.5px] mono uppercase tracking-[0.16em] text-white/50">
        <span>Confidence · {(rec.confidence * 100).toFixed(0)}%</span>
        <span className={`tag-status ${statusTone}`}>
          {statusLabel(rec.status)}
          {rec.reviewer ? ` · ${rec.reviewer}` : ""}
        </span>
      </div>
    </article>
  )
}
