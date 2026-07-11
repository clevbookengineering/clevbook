//import { useState } from "react";
//import { Button, SafeAreaView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MenuList from "../scripts/assistantai_components/Menu";

export default function MenuScreen() {
  return (
    <SafeAreaView>
      <MenuList />
    </SafeAreaView>
  );
}
