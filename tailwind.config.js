/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050505",
          900: "#0a0a0a",
          850: "#121212",
          800: "#1a1a1a",
          700: "#242424",
          600: "#2e2e2e",
        },
        gold: {
          100: "#fff9e0",
          200: "#f5d76e",
          300: "#e6c54e",
          400: "#d4af37",
          500: "#c9a227",
          600: "#a8861c",
          700: "#7a6215",
          800: "#4d3d0c",
        },
        blood: {
          500: "#8b0000",
          600: "#a30000",
          700: "#cc1111",
        },
        parchment: {
          50: "#fefbf0",
          100: "#f5e6c8",
          200: "#e8d5a8",
          300: "#d4c08a",
        },
        bronze: {
          400: "#a0734a",
          500: "#8b6239",
          600: "#6b4a2a",
        },
      },
      fontFamily: {
        display: ['"ZCOOL XiaoWei"', "serif"],
        seal: ['"Ma Shan Zheng"', "serif"],
        serif: ['"Noto Serif SC"', "serif"],
        cinzel: ['"Cinzel"', "serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #c9a227 100%)",
        "ink-gradient": "linear-gradient(180deg, #050505 0%, #1a1a1a 100%)",
        "radial-gold": "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212,175,55,0.3)",
        "gold-sm": "0 0 10px rgba(212,175,55,0.2)",
        "gold-lg": "0 0 40px rgba(212,175,55,0.4)",
        blood: "0 0 20px rgba(139,0,0,0.4)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "rise-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gold-pulse": {
          "0%,100%": { boxShadow: "0 0 10px rgba(212,175,55,0.2)" },
          "50%": { boxShadow: "0 0 25px rgba(212,175,55,0.5)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "banner-wave": {
          "0%,100%": { transform: "skewX(-2deg)" },
          "50%": { transform: "skewX(2deg)" },
        },
        "ember-flicker": {
          "0%,100%": { opacity: "0.8" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out",
        "rise-up": "rise-up 0.5s ease-out",
        "gold-pulse": "gold-pulse 2s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "banner-wave": "banner-wave 3s ease-in-out infinite",
        "ember-flicker": "ember-flicker 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
