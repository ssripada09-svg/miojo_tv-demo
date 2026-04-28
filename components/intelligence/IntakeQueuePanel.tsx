import { intakeQueue } from "@/data/intake"

export function IntakeQueuePanel() {
  return (
    <div className="surface-ink rounded-lg overflow-hidden">
      <div className="px-5 py-3 border-b hairline text-[10.5px] mono uppercase tracking-[0.18em] text-white/55 flex items-center gap-3">
        Content intake queue · {intakeQueue.length} items
        <span className="ml-auto text-[var(--gold)]">3 awaiting Miojo Code</span>
      </div>
      <div className="divide-y hairline">
        {intakeQueue.map((it) => {
          const sourceLabel = it.source.replace(/_/g, " ")
          const statusTone =
            it.status === "approved"
              ? "tag-loop"
              : it.status === "rejected"
                ? "tag-partner"
                : it.status === "miojo_code_pending"
                  ? "tag-premiere"
                  : "tag-members"
          const statusLabel =
            it.status === "approved"
              ? "Approved"
              : it.status === "rejected"
                ? "Rejected"
                : it.status === "miojo_code_pending"
                  ? "Miojo Code · pending"
                  : "Needs review"
          const rightsLabel =
            it.rightsStatus === "owned"
              ? "Owned"
              : it.rightsStatus === "partner_approved"
                ? "Partner approved"
                : it.rightsStatus === "creator_licensed"
                  ? "Creator licensed"
                  : it.rightsStatus === "embed_only"
                    ? "Embed only"
                    : it.rightsStatus === "needs_review"
                      ? "Needs review"
                      : "Mock only"
          return (
            <div
              key={it.id}
              className="px-5 py-4 grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_140px] gap-3 items-center"
            >
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold leading-tight truncate">{it.title}</div>
                <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/55 mt-0.5">
                  {sourceLabel} · {it.contributor} · {it.submittedAt}
                </div>
              </div>
              <div className="text-[11.5px] text-white/65 leading-snug">{it.notes}</div>
              <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/55">
                Family · {it.proposedFamily.replace("-", " · ")}
                <div className="text-white/45 mt-0.5">Rights · {rightsLabel}</div>
              </div>
              <div className="flex md:justify-end">
                <span className={`tag-status ${statusTone}`}>{statusLabel}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
