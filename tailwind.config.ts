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
          navy: "#093E67",       // Azul marino del cubo original TSV (tinta principal y autoridad)
          cyan: "#0096D6",       // Azul corporativo TSV (protagonista de marca)
          sky: "#00A8E8",        // Azul cielo vibrante del isotipo T
          ice: "#EBF6FC",        // Fondo azul muy claro luminoso
          sand: "#F6F3EE",       // Beige arena sutil cálido
          ink: "#0F172A",        // Tinta profunda de lectura
          slate: "#475569",      // Gris ejecutivo secundario
        },
      },
      fontFamily: {
        serif: ["var(--font-bodoni)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
