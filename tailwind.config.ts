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
        // Deck palette — Miojo TV charcoal foundation
        ink: {
          DEFAULT: "#0B0F12", // primary near-black
          900: "#0B0F12",
          800: "#14181C",
          700: "#1A1D21",
          600: "#22262B",
          500: "#2C3036",
        },
        // Editorial off-cream surfaces
        cream: {
          DEFAULT: "#F7F4EE",
          50: "#FBF9F4",
          100: "#F7F4EE",
          200: "#EFEAE0",
          300: "#E6DFD0",
        },
        // Miojo / Pharos teal — system, live, intelligence
        teal: {
          DEFAULT: "#1FB6B8",
          50: "#E6F7F7",
          100: "#C0EBEC",
          200: "#92DDDF",
          300: "#5DCBCD",
          400: "#1FB6B8",
          500: "#149FA1",
          600: "#0D8587",
          700: "#0A6D6F",
          800: "#08585A",
          900: "#063D3F",
        },
        // Warm orange / gold — conversion, high-value CTA
        gold: {
          DEFAULT: "#E68A3F",
          50: "#FBEFE2",
          100: "#F6DBBC",
          200: "#F0C28C",
          300: "#E9A65F",
          400: "#E68A3F",
          500: "#D67226",
          600: "#B35C1A",
          700: "#8C4715",
          fire: "#F59E0B", // selective high-value CTA
        },
        // Muted greys
        mute: {
          100: "#CCCCCC",
          200: "#A0A0A0",
          300: "#888888",
          400: "#6B6F73",
          500: "#4A4E53",
        },
        // Status
        live: "#22C55E",
        success: "#22C55E",
        warn: "#F59E0B",
        danger: "#EF4444",
        // Hairline
        hairline: "rgba(255,255,255,0.08)",
        "hairline-strong": "rgba(255,255,255,0.14)",
        "hairline-ink": "rgba(11,15,18,0.10)",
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
        xs: "0 1px 0 rgba(0,0,0,0.04)",
        sm: "0 1px 2px rgba(0,0,0,0.06)",
        md: "0 6px 24px rgba(0,0,0,0.18)",
        lg: "0 18px 60px rgba(0,0,0,0.28)",
        cta: "0 1px 0 rgba(0,0,0,0.4), 0 10px 30px rgba(230,138,63,0.32)",
        teal: "0 0 0 1px rgba(31,182,184,0.30), 0 10px 28px rgba(31,182,184,0.18)",
      },
      backgroundImage: {
        "grad-cinematic":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(31,182,184,0.18), transparent 55%), linear-gradient(180deg, #14181C 0%, #0B0F12 100%)",
        "grad-onair":
          "linear-gradient(120deg, rgba(31,182,184,0.18) 0%, rgba(11,15,18,0.0) 60%)",
        "grad-conversion":
          "linear-gradient(120deg, rgba(230,138,63,0.18) 0%, rgba(11,15,18,0.0) 60%)",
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
