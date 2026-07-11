import * as Device from "expo-device";
import { useEffect } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
//import { obtainDB } from "../../scripts/Entity/database";
//import { bioData } from "../../scripts/Entity/instance";
import deb from "../../scripts/Entity/testCenter";

function runApp() {
  useEffect(() => {
    /// obtainDB();
    // initializeDatabase();
    deb();

    // bioData();
  }, []);
}
const dataX = [223, 233, 444, 555, 667];

function getDevMenuHint() {
  <View>
    <Text>Kiprop Mayo</Text>
    <Text>Name</Text>
  </View>;
  if (Platform.OS === "web") {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <View>
        <ThemedText type="small">
          shake device or press <ThemedText type="code">m</ThemedText> in
          terminal
        </ThemedText>
      </View>
    );
  }
  const shortcut = Platform.OS === "android" ? "cmd+m (or ctrl+m0)" : "cmd+d";
  return (
    <View>
      <Text style={{ backgroundColor: "red" }}>Kiprop</Text>
      <ThemedText type="small">
        press <ThemedText type="code">{shortcut}</ThemedText>
      </ThemedText>
    </View>
  );
}

export default function HomeScreen() {
  useEffect(() => {
    deb();
  }, []);
  return (
    <View>
      <Text style={{ backgroundColor: "red", color: "red" }}>Kiprop</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: "stretch",
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
