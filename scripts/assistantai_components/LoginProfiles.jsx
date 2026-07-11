import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function LoginProfiles() {
  return (
    <View>
      <Button title="Back" onPress={() => router.back()} />
      <Text>Click on a profile to get logged inn</Text>
    </View>
  );
}
