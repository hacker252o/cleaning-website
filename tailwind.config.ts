import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blossom: {
          50: "#FFF8FB",
          100: "#FFE4EE",
          200: "#FFC1D9",
          400: "#FF6FAE",
          500: "#F64C98"
        },
        ink: "#2E2E2E",
        success: "#22C55E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-playfair)", "Playfair Display", "serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(255, 111, 174, 0.24)",
        soft: "0 18px 48px rgba(46, 46, 46, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
