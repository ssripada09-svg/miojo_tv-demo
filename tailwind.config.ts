import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        // Deck palette — Miojo TV cream foundation
        ink: {
          DEFAULT: "#1F2A1F", // forest-tinted text on cream
          900: "#0E140E",
          800: "#13211A",
          700: "#1A2820",
          600: "#243124",
          500: "#3A4634",
        },
        forest: {
          DEFAULT: "#1B2820",
          soft: "#243124",
          deep: "#131C13",
        },
        cream: {
          DEFAULT: "#F2EBD8",
          50: "#FBF7E8",
          100: "#F5EFDC",
          200: "#EFE7CF",
          300: "#E8DFC9",
        },
        // Clay / brick red — italic display + conversion CTAs
        clay: {
          DEFAULT: "#9C2B28",
          strong: "#7E2320",
          deep: "#5E1A18",
          fire: "#C5462E",
        },
        // Sage olive — eyebrows / hairlines / system accent
        sage: {
          DEFAULT: "#828651",
          strong: "#6A6E2F",
          deep: "#545727",
        },
        // Peach blush — italic accent on forest
        peach: {
          DEFAULT: "#D9A88E",
          strong: "#C9947A",
        },
        // Legacy aliases — points to deck palette so prior usage flips automatically
        teal: {
          DEFAULT: "#828651",
          50: "#EEEFE0",
          100: "#DEDFC1",
          200: "#BFC289",
          300: "#A0A55E",
          400: "#828651",
          500: "#6A6E2F",
          600: "#545727",
          700: "#3F4319",
          800: "#2E3013",
          900: "#1E1F0C",
        },
        gold: {
          DEFAULT: "#9C2B28",
          50: "#F6E0DD",
          100: "#EEC1BD",
          200: "#DD8E89",
          300: "#C9554F",
          400: "#9C2B28",
          500: "#7E2320",
          600: "#5E1A18",
          700: "#421211",
          fire: "#C5462E",
        },
        // Muted greys for neutral surfaces
        mute: {
          100: "#E0DBC9",
          200: "#C2BDA7",
          300: "#9F9A85",
          400: "#75715F",
          500: "#4A4737",
        },
        live: "#9C2B28",
        success: "#5C7A3F",
        warn: "#B45309",
        danger: "#9C2B28",
        hairline: "rgba(31,42,31,0.10)",
        "hairline-strong": "rgba(31,42,31,0.18)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "20px",
        pill: "999px",
      },
      boxShadow: {
        xs: "0 1px 0 rgba(31,42,31,0.04)",
        sm: "0 1px 2px rgba(31,42,31,0.06)",
        md: "0 1px 2px rgba(31,42,31,0.05), 0 8px 24px rgba(31,42,31,0.10)",
        lg: "0 1px 2px rgba(31,42,31,0.06), 0 18px 60px rgba(31,42,31,0.14)",
        cta: "0 1px 0 rgba(126,35,32,0.5), 0 10px 28px rgba(156,43,40,0.32)",
        sage: "0 0 0 1px rgba(130,134,81,0.30), 0 10px 28px rgba(130,134,81,0.18)",
      },
      backgroundImage: {
        "grad-cinematic":
          "radial-gradient(ellipse 80% 60% at 25% 0%, rgba(217,168,142,0.18), transparent 60%), linear-gradient(180deg, #243124 0%, #1B2820 100%)",
        "grad-onair":
          "linear-gradient(120deg, rgba(130,134,81,0.16) 0%, rgba(27,40,32,0) 60%)",
        "grad-conversion":
          "linear-gradient(120deg, rgba(156,43,40,0.16) 0%, rgba(242,235,216,0) 60%)",
      },
      keyframes: {
        pulseLive: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.15)" },
        },
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        pulseLive: "pulseLive 1.6s ease-in-out infinite",
        ticker: "ticker 60s linear infinite",
      },
    },
  },
  plugins: [],
}

export default config
