import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        amber: "rgb(var(--amber) / <alpha-value>)",
        cyan: "rgb(var(--cyan) / <alpha-value>)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "72ch",
      },
      keyframes: {
        "orbit-spin": {
          to: { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "0.6",
            filter: "drop-shadow(0 0 2px rgb(var(--amber) / 0.5))",
          },
          "50%": {
            opacity: "1",
            filter: "drop-shadow(0 0 9px rgb(var(--amber) / 0.9))",
          },
        },
      },
      animation: {
        "orbit-slow": "orbit-spin 80s linear infinite",
        "orbit-slow-rev": "orbit-spin 110s linear infinite reverse",
        "pulse-glow": "pulse-glow 3.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
