import { cn } from "@/lib/cn"

type Accent = "teal" | "gold" | "ink" | "cream"

export function ChannelMedallion({
  number,
  accent = "ink",
  size = "md",
}: {
  number: string
  accent?: Accent
  size?: "xs" | "sm" | "md" | "lg"
}) {
  const sizeClass =
    size === "lg"
      ? "w-12 h-12 text-[13px]"
      : size === "md"
        ? "w-9 h-9 text-[11px]"
        : size === "sm"
          ? "w-7 h-7 text-[10px]"
          : "w-5 h-5 text-[9px]"
  const accentClass =
    accent === "teal"
      ? "medallion-teal"
      : accent === "gold"
        ? "medallion-gold"
        : ""
  return (
    <span className={cn("medallion", sizeClass, accentClass)} style={{ width: undefined, height: undefined }}>
      {number}
    </span>
  )
}
