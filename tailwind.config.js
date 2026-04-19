/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#f7f9fb",
        primary: "#06B6D4",
        "primary-container": "#53ddfc",
        secondary: "#4a4bd7",
        "surface-container-low": "#f0f4f7",
        "surface-container-lowest": "#ffffff",
        "surface-container-high": "#e3e9ed",
        "surface-container-highest": "#dce4e8",
        "on-surface": "#2c3437",
        "on-surface-variant": "#596064",
        "outline-variant": "#acb3b7",
        "white": "#ffffff"
      },
      fontFamily: {
        sans: ["PlusJakartaSans_400Regular", "sans-serif"],
        medium: ["PlusJakartaSans_500Medium", "sans-serif"],
        semibold: ["PlusJakartaSans_600SemiBold", "sans-serif"],
        bold: ["PlusJakartaSans_700Bold", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.5rem",
      }
    },
  },
  plugins: [],
}
