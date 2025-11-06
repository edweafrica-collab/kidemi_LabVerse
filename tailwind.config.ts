import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#4A90E2",
        secondary: "#50E3C2",
        accent: "#F7B500",
        "text-primary": "#344054",
        "text-secondary": "#667085",
        "background-light": "#F4F7F9",
        "background-dark": "#101922",
        "border-light": "#D0D5DD",
        "border-dark": "#344054",
        "accent-green": "#7CFC00",
        "accent-yellow": "#FFD700",
        "soft-gray": "#F0F0F0",
        success: "#7ED321",
        warning: "#FFD166",
        danger: "#EF476F",
        "card-light": "#E8EAF6",
        "card-dark": "#192734",
        "text-light": "#4A4A4A",
        "text-dark": "#E0E0E0",
        "text-muted-light": "#6c757d",
        "text-muted-dark": "#adb5bd",
      },
      fontFamily: {
        display: ["Space Grotesk", "Nunito", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
export default config;
