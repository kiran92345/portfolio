import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: "#030712",
        bgSecondary: "#0B0F19",
        bgCard: "rgba(15, 23, 42, 0.4)",
        primary: "#38BDF8",
        accent: "#8B5CF6",
        success: "#22C55E",
        textMain: "#F8FAFC",
        textMuted: "#94A3B8",
        glassBorder: "rgba(255, 255, 255, 0.07)",
        glassBorderHover: "rgba(56, 189, 248, 0.35)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        shimmer: "shimmer 2.5s linear infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.4)",
        buttonGlow: "0 0 20px -3px rgba(56, 189, 248, 0.4)",
        accentGlow: "0 0 25px -3px rgba(139, 92, 246, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
