import type { Config } from "tailwindcss";

const config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF1ED",
          100: "#FFE0D6",
          500: "#F0442E",
          600: "#E0321E",
          700: "#B82315"
        },
        ink: {
          900: "#0F172A",
          850: "#111827",
          700: "#334155"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(15, 23, 42, 0.12)",
        glow: "0 18px 40px rgba(240, 68, 46, 0.22)"
      },
      backgroundImage: {
        "service-grid":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
