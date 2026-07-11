import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { Text, useColorScheme, View } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";

import { ExecProfile } from "../../scripts/screen/ExecProfile";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <View style={{ backgroundColor: "red" }}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <AnimatedSplashOverlay />
        <AppTabs />
      </ThemeProvider>
      <ExecProfile />
      <Text style={{ backgroundColor: "red" }}>Kiprop</Text>
    </View>
  );
}
