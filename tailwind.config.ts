import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EEF4FC",
          100: "#DCE7F8",
          200: "#B6CDF0",
          500: "#2B63C2",
          600: "#1F4FA0",
          700: "#183F82",
          800: "#132F61",
          900: "#0D2145",
        },
        leaf: {
          50: "#EEF8F0",
          100: "#D8EFDC",
          500: "#36A048",
          600: "#2E8B3C",
          700: "#246E30",
        },
        pulse: { 500: "#E12A2A", 600: "#C21F1F" },
        ink: "#0F1B2D",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,27,45,.04), 0 8px 24px -8px rgba(15,27,45,.10)",
        lift: "0 2px 4px rgba(15,27,45,.04), 0 20px 40px -16px rgba(31,79,160,.28)",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
