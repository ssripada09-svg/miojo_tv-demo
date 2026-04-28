import type { ProgramStatus } from "@/data/types"
import { cn } from "@/lib/cn"

export function StatusTag({
  status,
  className,
}: {
  status: ProgramStatus | string
  className?: string
}) {
  let label = ""
  let cls = ""
  switch (status) {
    case "live":
      label = "Live"
      cls = "tag-live"
      break
    case "loop":
      label = "Loop"
      cls = "tag-loop"
      break
    case "premiere":
      label = "Premiere"
      cls = "tag-premiere"
      break
    case "partner":
      label = "Partner"
      cls = "tag-partner"
      break
    case "members":
      label = "Members"
      cls = "tag-members"
      break
    case "scheduled":
      label = "Scheduled"
      break
    case "draft":
      label = "Draft"
      break
    case "review":
      label = "Needs Review"
      cls = "tag-premiere"
      break
    default:
      label = String(status)
  }
  return (
    <span className={cn("tag-status", cls, className)}>
      {status === "live" ? <span className="dot-live" aria-hidden /> : null}
      {label}
    </span>
  )
}
