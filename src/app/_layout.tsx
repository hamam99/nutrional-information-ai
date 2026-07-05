import "../global.css";

import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";

export default function TabLayout() {
  useFonts({
    "ArchivoNarrow-Bold": require("@/assets/fonts/ArchivoNarrow-Bold.ttf"),
    "ArchivoNarrow-Italic": require("@/assets/fonts/ArchivoNarrow-Italic.ttf"),
    "ArchivoNarrow-Medium": require("@/assets/fonts/ArchivoNarrow-Medium.ttf"),
    "ArchivoNarrow-Regular": require("@/assets/fonts/ArchivoNarrow-Regular.ttf"),
    "ArchivoNarrow-SemiBold": require("@/assets/fonts/ArchivoNarrow-SemiBold.ttf"),
    "JetBrainsMono-Bold": require("@/assets/fonts/JetBrainsMono-Bold.ttf"),
    "JetBrainsMono-Medium": require("@/assets/fonts/JetBrainsMono-Medium.ttf"),
    "JetBrainsMono-Regular": require("@/assets/fonts/JetBrainsMono-Regular.ttf"),
    "JetBrainsMono-SemiBold": require("@/assets/fonts/JetBrainsMono-SemiBold.ttf"),
  });

  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
