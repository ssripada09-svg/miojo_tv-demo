import { cn } from "@/lib/cn"
import type { Program } from "@/data/types"

// Deck-aligned poster gradients — forest base with peach / clay / sage washes.
const TONES: Record<NonNullable<Program["posterTone"]>, string> = {
  deep:  "from-[#243124] via-[#1B2820] to-[#0F1614]", // forest core
  warm:  "from-[#3A2114] via-[#1F140A] to-[#0F0805]", // warm bark
  sage:  "from-[#3A4023] via-[#23270F] to-[#0F1107]", // sage olive deep
  rose:  "from-[#3A1B1A] via-[#1F100E] to-[#0F0504]", // rose-bark
  clay:  "from-[#3A1A12] via-[#1E0A07] to-[#0E0303]", // clay-fire
  ink:   "from-[#1A2620] via-[#0F1814] to-[#06080A]", // ink forest
  gold:  "from-[#3A2516] via-[#1E140A] to-[#0E0703]", // warm gold-bark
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
      ? "rgba(217,168,142,0.50)"     // peach
      : program.familySlug === "wellness"
        ? "rgba(130,134,81,0.50)"   // sage
        : program.familySlug === "fashion"
          ? "rgba(217,168,142,0.42)" // peach blush
          : program.familySlug === "food"
            ? "rgba(197,70,46,0.45)" // fire
            : program.familySlug === "cities"
              ? "rgba(130,134,81,0.42)" // sage
              : program.familySlug === "brand-worlds"
                ? "rgba(156,43,40,0.45)" // clay
                : program.familySlug === "creators"
                  ? "rgba(217,168,142,0.36)" // peach soft
                  : "rgba(217,168,142,0.35)" // miojo signal · peach
  return (
    <div
      data-on-forest=""
      className={cn(
        aspect,
        "relative w-full overflow-hidden rounded-lg",
        "bg-gradient-to-br",
        grad,
        className,
      )}
    >
      <div
        className="absolute -top-12 -left-10 w-[60%] h-[60%] blur-3xl opacity-70"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 60%)` }}
      />
      <div
        className="absolute -bottom-16 -right-10 w-[55%] h-[55%] blur-3xl opacity-60"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 65%)` }}
      />
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(217,168,142,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(217,168,142,0.55) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div className="absolute inset-0 p-4 md:p-5 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[10px] mono uppercase tracking-[0.20em] text-[rgba(242,235,216,0.78)]">
            {program.familySlug.replace("-", " · ")}
          </span>
        </div>
        <div className="text-[var(--peach)] font-serif italic text-2xl md:text-[1.85rem] leading-[1.05] max-w-[18ch] drop-shadow">
          {program.title}
        </div>
      </div>
    </div>
  )
}
