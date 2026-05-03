/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FAF8F6",
          surface: "#F5F2EF",
          white: "#FFFFFF",
          champagne: "#F0D5A8",
          nude: "#E8D0BC",
          burgundy: "#7B1D35",
          slate: "#4A6B8A",
          charcoal: "#2D3142",
          muted: "#9A8F8F",
          border: "#E2DBD5",
          dark: "#1A1A2E",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [],
};
