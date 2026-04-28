import { mediaLibrary } from "@/data/intake"
import { formatMinutes } from "@/lib/format"
import type { RightsStatus, SourceType } from "@/data/types"

export function MediaLibraryTable() {
  return (
    <div className="surface-ink rounded-lg overflow-hidden">
      <div className="px-5 py-3 border-b hairline text-[10.5px] mono uppercase tracking-[0.18em] text-white/55 grid grid-cols-[1.6fr_1fr_1fr_0.6fr_0.8fr_0.8fr] gap-3">
        <div>Asset</div>
        <div>Source</div>
        <div>Rights</div>
        <div>Duration</div>
        <div>Processing</div>
        <div>Channel</div>
      </div>
      <div className="divide-y hairline">
        {mediaLibrary.map((m) => (
          <div
            key={m.id}
            className="px-5 py-3.5 grid grid-cols-[1.6fr_1fr_1fr_0.6fr_0.8fr_0.8fr] gap-3 items-center hover:bg-white/[0.02]"
          >
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold leading-tight truncate">
                {m.programId}
              </div>
              <div className="text-[10.5px] mono uppercase tracking-[0.16em] text-white/45 mt-0.5 truncate">
                {m.uploader} · {m.createdAt}
              </div>
            </div>
            <div className="text-[12px] text-white/75">
              {sourceLabel(m.sourceType)}
            </div>
            <div>
              <span className={`tag-status ${rightsTone(m.rightsStatus)}`}>{rightsLabel(m.rightsStatus)}</span>
            </div>
            <div className="text-[12px] text-white/75 mono">{formatMinutes(m.duration)}</div>
            <div className="text-[11px] mono uppercase tracking-[0.16em] text-white/55">
              {m.processingStatus.replace("_", " ")}
              <div className="text-[10.5px] text-white/45 mt-0.5">caption · {m.transcriptStatus}</div>
            </div>
            <div className="text-[12px] text-white/75 truncate">{m.channelAssignment}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function sourceLabel(s: SourceType) {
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
function rightsLabel(r: RightsStatus) {
  switch (r) {
    case "owned":
      return "Owned"
    case "partner_approved":
      return "Partner approved"
    case "creator_licensed":
      return "Creator licensed"
    case "embed_only":
      return "Embed only"
    case "needs_review":
      return "Needs review"
    case "mock_only":
      return "Mock only"
  }
}
function rightsTone(r: RightsStatus) {
  switch (r) {
    case "owned":
      return "tag-loop"
    case "partner_approved":
      return "tag-partner"
    case "creator_licensed":
      return "tag-loop"
    case "embed_only":
      return "tag-members"
    case "needs_review":
      return "tag-premiere"
    case "mock_only":
      return "tag-members"
  }
}
