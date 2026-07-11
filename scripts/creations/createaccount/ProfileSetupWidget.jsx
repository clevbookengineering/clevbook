import { router } from "expo-router";
import { Alert, Pressable, Text, View } from "react-native";
import { styleTemplates } from "../../templates/styleTemplates";

export default function ProfileSetupScreen() {
  function goToProfileUpdate() {
    Alert.alert("Opening profile update center!");
  }

  function skipProfileUpdate() {
    router.push("/menu");
  }
  return (
    <View
      style={
        styleTemplates.containers.parentContainers.flexed.mutlilinear.fixed
      }
    >
      <Text>You need to setup your profile</Text>
      <View style={styleTemplates.containers.parentContainers.flexed.linear}>
        <Pressable
          onPress={goToProfileUpdate}
          style={[
            styleTemplates.clickableElements.pressable,
            { backgroundColor: "gold" },
          ]}
        >
          <Text>Yes</Text>
        </Pressable>

        <Pressable
          onPress={skipProfileUpdate}
          style={[
            styleTemplates.clickableElements.pressable,
            { backgroundColor: "gey" },
          ]}
        >
          <Text>I will update Later</Text>
        </Pressable>
      </View>
    </View>
  );
}
