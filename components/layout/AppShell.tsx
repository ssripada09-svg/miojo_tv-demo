import { TopNav } from "./TopNav"
import { BottomNav } from "./BottomNav"
import { MiniPlayer } from "./MiniPlayer"
import { DemoBanner } from "./DemoBanner"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--cream)] text-ink/90">
      <DemoBanner />
      <TopNav />
      <main className="pb-32 md:pb-24">{children}</main>
      <MiniPlayer />
      <BottomNav />
    </div>
  )
}
