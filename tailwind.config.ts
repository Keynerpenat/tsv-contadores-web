import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tsv: {
          purple: "#18092B",
          amethyst: "#2D124D",
          cyan: "#0284C7",
          cyanLight: "#38BDF8",
          gold: "#C5A059",
          goldLight: "#DFC286",
          alabaster: "#F8FAFC",
          slate: "#475569",
          steel: "#64748B",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "royal-gradient":
          "radial-gradient(circle at 80% 10%, rgba(45, 18, 77, 0.95) 0%, rgba(24, 9, 43, 1) 65%)",
        "gold-hairline":
          "linear-gradient(90deg, rgba(197,160,89,0) 0%, rgba(197,160,89,0.55) 50%, rgba(197,160,89,0) 100%)",
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(24, 9, 43, 0.14)",
        "luxury-dark": "0 25px 60px -15px rgba(8, 3, 16, 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
