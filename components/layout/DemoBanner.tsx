export function DemoBanner() {
  return (
    <div className="hidden lg:block w-full border-b hairline">
      <div className="container flex items-center justify-between py-2">
        <div className="flex items-center gap-3 text-[10.5px] mono uppercase tracking-[0.20em] text-white/55">
          <span className="dot-live" aria-hidden />
          <span>Investor Demo · Miojo TV · Phase 1</span>
        </div>
        <div className="text-[10.5px] mono uppercase tracking-[0.20em] text-white/40">
          Curated community network · channel system · audience intelligence
        </div>
      </div>
    </div>
  )
}
