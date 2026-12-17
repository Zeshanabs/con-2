import type { Config } from "tailwindcss";

/**
 * BRAND COLOURS & TOKENS — change them here and the whole site follows.
 *  ivory  #F6F1E7  dominant background
 *  white  #FFFFFF  cards and header
 *  navy   #082B36  text, primary buttons
 *  bronze #AA784E  accent, search button
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1320px" } },
    extend: {
      colors: {
        ivory: { DEFAULT: "#F6F1E7", 50: "#FBF8F2", 100: "#F6F1E7", 200: "#EDE4D3", 300: "#E2D5BD" },
        navy: { DEFAULT: "#082B36", 50: "#E7EEF0", 100: "#C9D8DC", 400: "#2C5562", 600: "#0B3A48", 700: "#082B36", 900: "#041A21" },
        bronze: { DEFAULT: "#AA784E", 50: "#F7EFE7", 100: "#EEDCCB", 300: "#C99A6B", 500: "#AA784E", 600: "#936440", 700: "#7A5233" },
        line: "#E8DFCF",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "14px", soft: "10px" },
      boxShadow: {
        soft: "0 24px 60px rgba(8,43,54,.12)",
        card: "0 8px 24px rgba(8,43,54,.07)",
        lift: "0 28px 70px rgba(8,43,54,.18)",
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        pinDrop: {
          "0%": { transform: "translateY(-30px)", opacity: "0" },
          "60%": { transform: "translateY(4px)", opacity: "1" },
          "80%": { transform: "translateY(-2px)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.4s infinite",
        pinDrop: "pinDrop .6s cubic-bezier(.3,1.4,.5,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
