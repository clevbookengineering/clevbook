import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
export default function About() {
  return (
    <View style={styles.container}>
      <Text>Learning assistant maker</Text>
      <Button
        title="Back"
        onPress={() => router.back()}
        style={styles.buttons}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "center",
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
    color: "black",
  },
});
