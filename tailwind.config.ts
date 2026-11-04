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
        paper: {
          DEFAULT: "#fbf8f3",
          card: "#ffffff",
          muted: "#f4efe6",
          dark: "#ede6d8",
          border: "#e7e0d3",
        },
        terracotta: {
          50: "#fdf7f4",
          100: "#fbece6",
          200: "#f7d6cb",
          300: "#f0b6a2",
          400: "#e3886d",
          500: "#b85026",
          600: "#a6411b",
          700: "#893415",
          800: "#702c16",
          900: "#5d2716",
        },
        ink: {
          DEFAULT: "#181513",
          light: "#2b2724",
          muted: "#59544e",
          soft: "#78726b",
          border: "#2f2a26",
        },
        obsidian: {
          DEFAULT: "#161311",
          card: "#1f1b18",
          border: "#2b2622",
          muted: "#3d3630",
        },
      },
      fontFamily: {
        serif: ["Newsreader", "Playfair Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Menlo", "monospace"],
      },
      backgroundImage: {
        "grid-pattern": "linear-gradient(to right, rgba(160, 140, 120, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(160, 140, 120, 0.12) 1px, transparent 1px)",
        "dark-grid": "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-sm": "24px 24px",
        "grid-md": "32px 32px",
      },
    },
  },
  plugins: [],
};

export default config;
