import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#F3F4F0",
          100: "#E5E6DF",
          200: "#CBCDC2",
          300: "#AEB1A2",
          DEFAULT: "#8D8F7E",
          400: "#8D8F7E",
          500: "#747666",
          600: "#5F6153",
          700: "#494B40",
          800: "#35372E",
          900: "#23241E",
        },
        cream: {
          50: "#FAF8F6",
          100: "#F4F1ED",
          200: "#EAE5E0",
          DEFAULT: "#DDD8D3",
          300: "#DDD8D3",
          400: "#C8C1BA",
          500: "#B0A89F",
          600: "#91887F",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jost)", "system-ui", "sans-serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        arabic: ["var(--font-amiri)", "serif"],
      },
      letterSpacing: {
        editorial: "0.22em",
        widest: "0.28em",
      },
      boxShadow: {
        editorial: "0 14px 40px -16px rgba(53, 55, 46, 0.14)",
        card: "0 6px 24px -10px rgba(53, 55, 46, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
