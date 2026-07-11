import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text>Back</Text>
      <Button title="Back" onPress={() => router.push("/menu")} />
      <Text>Kiprop Mathew</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "center",
    fontFamily: "cursive",
  },
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  buttons: {
    backgroundColor: "blue",
    height: 44,
    width: 200,
  },
  text: {
    fontFamily: "cursive",
  },
});
