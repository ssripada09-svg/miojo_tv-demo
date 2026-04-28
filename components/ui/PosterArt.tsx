import { cn } from "@/lib/cn"
import type { Program } from "@/data/types"

const TONES: Record<NonNullable<Program["posterTone"]>, string> = {
  deep:
    "from-[#0F1A1B] via-[#0B1414] to-[#06090A]",
  warm:
    "from-[#3A2718] via-[#21130A] to-[#0E0805]",
  sage:
    "from-[#13312F] via-[#0C1F1E] to-[#050D0C]",
  rose:
    "from-[#3B1F22] via-[#22101A] to-[#100509]",
  clay:
    "from-[#3B1A11] via-[#1F0B07] to-[#0A0302]",
  ink:
    "from-[#16191D] via-[#0D1013] to-[#050708]",
  gold:
    "from-[#3D2410] via-[#1F1207] to-[#0A0502]",
}

export function PosterArt({
  program,
  size = "lg",
  className,
}: {
  program: Pick<Program, "title" | "posterTone" | "tags" | "familySlug">
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}) {
  const aspect =
    size === "xl"
      ? "aspect-[16/9]"
      : size === "lg"
        ? "aspect-[16/9]"
        : size === "md"
          ? "aspect-[5/3]"
          : "aspect-[4/3]"
  const grad = TONES[program.posterTone] ?? TONES.deep
  const accent =
    program.familySlug === "beauty"
      ? "rgba(230,138,63,0.45)"
      : program.familySlug === "wellness"
        ? "rgba(31,182,184,0.45)"
        : program.familySlug === "fashion"
          ? "rgba(247,244,238,0.30)"
          : program.familySlug === "food"
            ? "rgba(245,158,11,0.42)"
            : program.familySlug === "cities"
              ? "rgba(31,182,184,0.40)"
              : program.familySlug === "brand-worlds"
                ? "rgba(230,138,63,0.42)"
                : program.familySlug === "creators"
                  ? "rgba(31,182,184,0.32)"
                  : "rgba(247,244,238,0.22)"
  return (
    <div
      className={cn(
        aspect,
        "relative w-full overflow-hidden rounded-lg",
        "bg-gradient-to-br",
        grad,
        className,
      )}
    >
      {/* atmospheric blooms */}
      <div
        className="absolute -top-12 -left-10 w-[60%] h-[60%] blur-3xl opacity-70"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 60%)` }}
      />
      <div
        className="absolute -bottom-16 -right-10 w-[55%] h-[55%] blur-3xl opacity-60"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 65%)` }}
      />
      {/* hairline grid */}
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* editorial mark */}
      <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] mono uppercase tracking-[0.20em] text-white/70">
            {program.familySlug.replace("-", " · ")}
          </span>
        </div>
        <div className="text-white/95 font-serif italic text-2xl md:text-[1.85rem] leading-[1.05] max-w-[18ch] drop-shadow">
          {program.title}
        </div>
      </div>
    </div>
  )
}
