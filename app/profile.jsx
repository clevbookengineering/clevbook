import { SafeAreaView } from "react-native-safe-area-context";
import Profile from "../scripts/assistantai_components/Profile";

export default function WrapProfile() {
  return (
    <SafeAreaView>
      <Profile />
    </SafeAreaView>
  );
}
