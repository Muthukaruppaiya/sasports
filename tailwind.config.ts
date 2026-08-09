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
        background: "var(--background)",
        foreground: "var(--foreground)",
        sky: {
          DEFAULT: "#4DB8E8",
          light: "#7CCCF0",
          dark: "#2B9FD4",
        },
        navy: {
          DEFAULT: "#0D2B5C",
          mid: "#1A3A6B",
        },
        "blue-mid": "#2B7BBF",
        ice: "#F3F9FC",
        "ball-red": "#D32F2F",
        "bat-orange": "#FF8A1F",
        ink: "#0D1B2A",
        muted: "#5A6B7D",
        // legacy aliases mapped to new palette
        turf: {
          DEFAULT: "#2B9FD4",
          light: "#4DB8E8",
        },
        offwhite: "#F3F9FC",
        gold: "#FF8A1F",
        "accent-red": "#D32F2F",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      screens: {
        xs: "375px",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(13, 43, 92, 0.18)",
        card: "0 8px 28px -10px rgba(43, 123, 191, 0.22)",
        glow: "0 0 32px rgba(77, 184, 232, 0.35)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
