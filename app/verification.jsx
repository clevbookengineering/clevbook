import { SafeAreaView } from "react-native-safe-area-context";
import VerificationCode from "../scripts/creations/createaccount/Verification";

export default function VerificationRouter() {
  return (
    <SafeAreaView>
      <VerificationCode />
    </SafeAreaView>
  );
}
