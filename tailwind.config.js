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
        custom_yellow: "#FFFF00",
        custom_brown: "#FF9900",
      },
      fontFamily: {
        archivoRegular: ["ArchivoNarrow-Regular"],
        archivoMedium: ["ArchivoNarrow-Medium"],
        archivoSemiBold: ["ArchivoNarrow-SemiBold"],
        archivoBold: ["ArchivoNarrow-Bold"],
        jetBrainsMonoRegular: ["JetBrainsMono-Regular"],
        jetBrainsMonoMedium: ["JetBrainsMono-Medium"],
        jetBrainsMonoSemiBold: ["JetBrainsMono-SemiBold"],
        jetBrainsMonoBold: ["JetBrainsMono-Bold"],
      },
    },
  },
  plugins: [],
};
