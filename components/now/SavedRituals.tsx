import Link from "next/link"
import { ProgramCard } from "@/components/cards/ProgramCard"
import { programs } from "@/data/programs"
import { Eyebrow } from "@/components/ui/Eyebrow"
import { Bookmark } from "lucide-react"

export function SavedRituals() {
  // A pinned editorial lane — feels intentional, not algorithmic.
  const pinned = [
    "prog-wellness-1",
    "prog-beauty-2",
    "prog-food-4",
    "prog-signal-1",
  ]
    .map((id) => programs.find((p) => p.id === id))
    .filter(Boolean)

  return (
    <section className="surface-ink-raised rounded-lg p-5 md:p-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <Eyebrow num="02">Saved rituals</Eyebrow>
          <h3 className="h3 mt-2 max-w-[28ch]">Your pinned lane — not a feed</h3>
          <p className="lede mt-2 max-w-[58ch]">
            Saved rituals, favorite channels, and recent programs live here. The
            Miojo Interest Graph quietly learns from this lane — but Ciarra's
            edit is what gets in.
          </p>
        </div>
        <Link
          href="/community"
          className="inline-flex items-center gap-2 text-[12px] mono uppercase tracking-[0.18em] text-white/65 hover:text-white"
        >
          <Bookmark size={14} /> Open my lane →
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {pinned.map((p) => (p ? <ProgramCard key={p.id} program={p} variant="compact" /> : null))}
      </div>
    </section>
  )
}
