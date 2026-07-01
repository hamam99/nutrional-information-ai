/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        custom_accent: "#39FF14",
        custom_charcoal: "#4C4546",
        custom_neutral: "#E2E2E2",
        custom_danger: "#FF0000",
        custom_surface: "#EEEEEE",
      },
    },
  },
  plugins: [],
};
