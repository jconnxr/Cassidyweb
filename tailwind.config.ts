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
        brand: {
          sage: "#6B8F7B",
          "sage-dark": "#4A6B5A",
          "sage-light": "#8FB09F",
          cream: "#F7F0E8",
          "cream-dark": "#EDE3D5",
          coral: "#D4896A",
          "coral-dark": "#B8704F",
          warmWhite: "#FDFBF7",
          charcoal: "#3A3330",
          muted: "#6B6560",
          "light-gray": "#F0EBE5",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "Georgia",
          "serif",
        ],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
