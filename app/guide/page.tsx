import { GuideGrid } from "@/components/guide/GuideGrid"
import { MobileGuideStack } from "@/components/guide/MobileGuideStack"
import { Eyebrow } from "@/components/ui/Eyebrow"

export const metadata = {
  title: "Guide · Miojo TV",
  description:
    "The Miojo TV channel guide — channel families, ritual filters, and the current-time indicator across the Miojo world.",
}

export default function GuidePage() {
  return (
    <div className="container pt-6 md:pt-10 pb-12">
      <header className="mb-6 max-w-[60ch]">
        <Eyebrow num="01">Channel guide</Eyebrow>
        <h1 className="h1 mt-3">The Miojo world, on a single grid.</h1>
        <p className="lede mt-3">
          Twenty channels across eight families. Filter by time, ritual, or
          family — the guide rebuilds itself around the way you actually live
          today. The teal line is right now.
        </p>
      </header>

      <div className="hidden md:block">
        <GuideGrid />
      </div>

      <MobileGuideStack />
    </div>
  )
}
