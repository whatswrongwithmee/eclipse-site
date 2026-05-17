import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0a",
        surface: "#111114",
        "surface-2": "#161618",
        line: "rgba(255,255,255,0.07)",
        "line-2": "rgba(255,255,255,0.10)",
        muted: "rgba(255,255,255,0.55)",
        "muted-2": "rgba(255,255,255,0.40)",
        success: "#22c55e",
        danger: "#ef4444",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
        eyebrow: "0.32em",
      },
      keyframes: {
        heroDrift: {
          "0%":   { transform: "translate3d(0,0,0) scale(1)" },
          "100%": { transform: "translate3d(-24px,-10px,0) scale(1.06)" },
        },
        heroHaze: {
          "0%":   { transform: "translate3d(-12%,0,0)", opacity: "0.6" },
          "50%":  { transform: "translate3d(6%,-3%,0)", opacity: "1" },
          "100%": { transform: "translate3d(14%,2%,0)", opacity: "0.5" },
        },
        heroPulse: {
          "0%,100%": { opacity: "0.45", transform: "scale(1)" },
          "50%":     { opacity: "1",    transform: "scale(1.2)" },
        },
        twinkle: {
          "0%,100%": { opacity: "0.2" },
          "50%":     { opacity: "0.9" },
        },
      },
      animation: {
        "hero-drift": "heroDrift 18s ease-in-out infinite alternate",
        "hero-haze":  "heroHaze 12s ease-in-out infinite alternate",
        "hero-pulse": "heroPulse 5s ease-in-out infinite",
        twinkle:      "twinkle 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
