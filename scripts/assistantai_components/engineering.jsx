import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Engineering() {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.text}>
          Login using your mayotrics engineering credentials
        </Text>
        <Button
          style={styles.buttons}
          title="Back"
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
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
