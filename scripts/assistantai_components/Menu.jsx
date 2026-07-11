//import { useState } from "react";
//import { Button, SafeAreaView, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

//import About from '../../scripts/assistantai_components/About'
//import Engineering from '../../scripts/assistantai_components/engineering'
//import MenuList from '../../scripts/assistantai_components/Menu'

export default function MenuList() {
  return (
    <SafeAreaView>
      <Text>Welcome to Mayotrics</Text>
      <View style={styles.container}>
        <Pressable
          style={styles.buttons}
          onPress={() => router.push("/engine")}
        >
          <Text>Mayotrics for engineers</Text>
        </Pressable>

        <Pressable style={styles.buttons} onPress={() => router.push("/home")}>
          <Text>Home</Text>
        </Pressable>

        <Pressable style={styles.buttons} onPress={() => router.push("/about")}>
          <Text>About Mayotrics</Text>
        </Pressable>

        <Pressable
          style={styles.buttons}
          onPress={() => router.push("/profile")}
        >
          <Text>Profile</Text>
        </Pressable>

        <Pressable style={styles.buttons} onPress={() => router.back()}>
          <Text>Go back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: "#fff",
    justifyContent: "space-around",
    flexDirection: "column",
  },
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttons: {
    flexDirection: "column",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    marginVertical: 5,
    backgroundColor: "gold",
    borderRadius: 20,
    height: 44,
  },
});
