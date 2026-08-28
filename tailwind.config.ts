import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF7F1",
        night: "#0E0C0A",
        claret: {
          50: "#FAF4F2",
          100: "#F3E5E1",
          200: "#E7CCC5",
          300: "#D6ABA1",
          400: "#C08377",
          500: "#A65F53",
          600: "#8C4A40",
          700: "#743D36",
          800: "#5F3330",
          900: "#4F2C2A",
          950: "#2C1615",
        },
      },
      fontFamily: {
        serif: [
          '"Iowan Old Style"',
          '"Palatino Linotype"',
          "Palatino",
          '"Book Antiqua"',
          "Georgia",
          "Cambria",
          "serif",
        ],
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Inter",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,25,23,0.05), 0 1px 3px rgba(28,25,23,0.06)",
        lift: "0 10px 30px -12px rgba(28,25,23,0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.45s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
