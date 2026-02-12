import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "rgb(var(--color-base) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        brand: "rgb(var(--color-brand) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)"
      },
      boxShadow: {
        card: "0 12px 32px -16px rgba(4, 46, 58, 0.4)",
        glow: "0 0 0 1px rgba(255,255,255,0.15), 0 20px 50px -20px rgba(9, 116, 121, 0.55)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      animation: {
        "fade-up": "fade-up 550ms ease-out both"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: [],
};

export default config;
