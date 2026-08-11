/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#18181b", // Charcoal matte background like blueprintapps.io
        surface: "#222226",    // Dark matte card surface
        surfaceHover: "#2a2a30",
        cardBorder: "rgba(255, 255, 255, 0.09)",
        textPrimary: "#f7f5f2",// Warm off-white
        textMuted: "#929292",  // Blueprint muted gray
        accent: {
          lavender: "#c496ff", // Blueprint signature lavender accent
          purple: "#8942e4",
          mint: "#a1d8c0",
          light: "#f7f5f2"
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['Fira Code', 'Saans Mono', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      }
    },
  },
  plugins: [],
}
