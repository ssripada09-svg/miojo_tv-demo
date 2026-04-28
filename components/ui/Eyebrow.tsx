import { cn } from "@/lib/cn"

export function Eyebrow({
  num,
  children,
  tone = "teal",
  className,
}: {
  num?: string
  children: React.ReactNode
  tone?: "teal" | "mute" | "gold"
  className?: string
}) {
  if (num) {
    return (
      <div className={cn("eyebrow-num", className)} data-num={num}>
        {children}
      </div>
    )
  }
  return (
    <div
      className={cn(
        tone === "teal" ? "eyebrow" : tone === "gold" ? "eyebrow text-[var(--gold)]" : "eyebrow-mute",
        className,
      )}
      style={tone === "gold" ? { color: "var(--gold)" } : undefined}
    >
      {children}
    </div>
  )
}
