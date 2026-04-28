import { cn } from "@/lib/cn"

export function StatTile({
  value,
  label,
  hint,
  variant = "dark",
  className,
}: {
  value: string
  label: string
  hint?: string
  variant?: "dark" | "cream" | "teal" | "gold"
  className?: string
}) {
  const containerCls =
    variant === "cream"
      ? "surface-cream"
      : variant === "teal"
        ? "bg-[rgba(31,182,184,0.06)] border border-[rgba(31,182,184,0.24)]"
        : variant === "gold"
          ? "bg-[rgba(230,138,63,0.06)] border border-[rgba(230,138,63,0.24)]"
          : "surface-ink"
  const valueCls =
    variant === "cream"
      ? "stat !text-[var(--ink)]"
      : variant === "teal"
        ? "stat !text-[var(--teal)]"
        : variant === "gold"
          ? "stat !text-[var(--gold)]"
          : "stat"
  const labelCls =
    variant === "cream"
      ? "text-[11px] mono uppercase tracking-[0.18em] text-[#3a3a3a]"
      : "text-[11px] mono uppercase tracking-[0.18em] text-white/55"

  return (
    <div className={cn(containerCls, "rounded-lg p-5", className)}>
      <div className={valueCls}>{value}</div>
      <div className={`${labelCls} mt-2`}>{label}</div>
      {hint ? (
        <div
          className={
            variant === "cream"
              ? "text-[12px] text-[#3a3a3a] mt-2 leading-relaxed"
              : "text-[12px] text-white/65 mt-2 leading-relaxed"
          }
        >
          {hint}
        </div>
      ) : null}
    </div>
  )
}
