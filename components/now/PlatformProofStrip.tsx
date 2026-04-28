import { Eyebrow } from "@/components/ui/Eyebrow"
import { Sparkles, Compass, Database, ArrowRightCircle } from "lucide-react"

const ITEMS = [
  {
    icon: Compass,
    eyebrow: "Taste-led curation",
    title: "Ciarra's eye is the editorial standard",
    body:
      "Every channel, program, partner, and creator passes the Miojo Code before it enters the schedule. Curation is the product.",
  },
  {
    icon: Sparkles,
    eyebrow: "AI-assisted programming",
    title: "Tech scales the playbook",
    body:
      "AI tags, summarises, suggests channel fit, surfaces gaps, and drafts sponsor reports — every recommendation gets a human pass.",
  },
  {
    icon: Database,
    eyebrow: "First-party community data",
    title: "Watching becomes intelligence",
    body:
      "Saves, RSVPs, follows, and shop clicks compound into the Miojo Interest Graph — a private, audience-shaped data layer.",
  },
  {
    icon: ArrowRightCircle,
    eyebrow: "Conversion loops",
    title: "Attention routes into action",
    body:
      "Beauty Days RSVPs, Soft Life joins, residency reservations, partner shop, advisory inquiries — every channel has a conversion job.",
  },
]

export function PlatformProofStrip() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
      {ITEMS.map((it) => {
        const Icon = it.icon
        return (
          <article key={it.eyebrow} className="surface-ink rounded-lg p-5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[rgba(31,182,184,0.10)] border border-[rgba(31,182,184,0.40)] flex items-center justify-center text-[var(--teal)]">
                <Icon size={13} strokeWidth={1.8} />
              </span>
              <Eyebrow>{it.eyebrow}</Eyebrow>
            </div>
            <h4 className="text-[15px] font-semibold mt-3 leading-snug">{it.title}</h4>
            <p className="text-[13px] text-white/65 mt-2 leading-relaxed">{it.body}</p>
          </article>
        )
      })}
    </div>
  )
}
