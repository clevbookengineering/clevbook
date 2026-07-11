import { SafeAreaView } from "react-native-safe-area-context";
import ProfileSetupScreen from "../scripts/creations/createaccount/ProfileSetupWidget";
export default function ProfileSetupScreenRouter() {
  return (
    <SafeAreaView>
      <ProfileSetupScreen />
    </SafeAreaView>
  );
}
