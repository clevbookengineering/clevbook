import { useEffect } from "react";
//import { Button, SafeAreaView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Home from "../scripts/assistantai_components/Home";
import FetchData from "../scripts/network/remote";
export default function HomeScreen() {
  useEffect(() => {
    FetchData();
  });
  return (
    <SafeAreaView>
      <Home />
    </SafeAreaView>
  );
}
