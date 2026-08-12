import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#05070B",
          deep: "#030407",
          panel: "#0D1420",
        },
        cyan: {
          glow: "#00FFC2",
          dim: "#0A5C50",
        },
        violet: {
          glow: "#8B6BFF",
          dim: "#3A2E6B",
        },
        amber: {
          glow: "#FFB020",
          dim: "#6B4A0E",
        },
        ink: {
          primary: "#E8F4F2",
          dim: "#7C8B99",
          faint: "#3E4A56",
        },
      },
      fontFamily: {
        display: ["var(--font-chakra)", "sans-serif"],
        body: ["var(--font-rajdhani)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-overlay":
          "linear-gradient(rgba(0,255,194,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,194,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        "glow-cyan": "0 0 20px rgba(0,255,194,0.35), 0 0 2px rgba(0,255,194,0.8)",
        "glow-violet": "0 0 20px rgba(139,107,255,0.35), 0 0 2px rgba(139,107,255,0.8)",
        "glow-amber": "0 0 20px rgba(255,176,32,0.35), 0 0 2px rgba(255,176,32,0.8)",
      },
    },
  },
  plugins: [],
};
export default config;
