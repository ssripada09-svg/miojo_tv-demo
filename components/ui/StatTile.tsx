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
        ? "bg-[rgba(130,134,81,0.10)] border border-[rgba(130,134,81,0.30)]"
        : variant === "gold"
          ? "bg-[rgba(156,43,40,0.06)] border border-[rgba(156,43,40,0.30)]"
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
      ? "text-[11px] mono uppercase tracking-[0.18em] text-[var(--ink-soft)]"
      : "text-[11px] mono uppercase tracking-[0.18em] text-ink/55"

  return (
    <div className={cn(containerCls, "rounded-lg p-5", className)}>
      <div className={valueCls}>{value}</div>
      <div className={`${labelCls} mt-2`}>{label}</div>
      {hint ? (
        <div
          className={
            variant === "cream"
              ? "text-[12px] text-[var(--ink-soft)] mt-2 leading-relaxed"
              : "text-[12px] text-ink/65 mt-2 leading-relaxed"
          }
        >
          {hint}
        </div>
      ) : null}
    </div>
  )
}
