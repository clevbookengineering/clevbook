import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import StandardHttpRequest from "../../network/standardHttpRequest";
import { styleTemplates } from "../../templates/styleTemplates";

export default function VerifyLoginDetails() {
  const [details, setDetails] = useState("");
  const [keyBoard, setKeyBoard] = useState("phone-pad");
  const [inputType, setInputType] = useState("phone");
  const [usePhone, setUsePhone] = useState(true);
  const [useEmail, setUseEmail] = useState(false);
  function listenToPhoneInput(e) {
    setDetails(e);
  }

  function listenToEmailInput(e) {
    setDetails(e);
  }

  function switchInputType() {
    if (inputType === "phone") {
      setInputType("email");
      setUsePhone(false);
      setUseEmail(true);
      setKeyBoard("email");
      setDetails("");
    } else {
      setInputType("phone");
      setUseEmail(false);
      setUsePhone(true);
      setKeyBoard("phone-pad");
      setDetails("");
    }
  }

  function inputValidation() {
    if (inputType === "phone") {
      return details.length === 9;
    } else {
      const emailRegExp =
        /[a-zA-Z]{1,}[0-9]*(@|!){1}((gmail)|(yahoo)|(outlook)|([a-z]{1,})){1}.((com)|(support)|(info)|(mil)|([a-z]{1,})){1}(.(?=[a-z]{1,}))?(.(?=[a-z]{1,}))?/gim;
      return emailRegExp.test(details);
    }
    return false;
  }
  /*
 //verify details, phone and password
    url="http://localhost:8085/auth/verify/details

    //login with phone
    url="http://localhost:8085/auth/login/phone

    //login with phone
    url="http://localhost:8085/auth/login/email
  */

  async function submitPhoneOrPassword() {
    let url = "http://192.168.100.6:8085/auth/verify/details";
    let input = {};
    if (inputValidation()) {
      if (inputType === "phone") {
        input.phone = details;
      } else {
        input.email = details;
      }
      //Request response field
      try {
        console.log(input);
        const response = await StandardHttpRequest(url, input);
        if (response) {
          console.log(response);
        }
      } catch (e) {
        console.warn(e.message);
      }

      //end of request response filed
    } else {
      Alert.alert("Please enter a valid " + inputType);
    }
  }
  return (
    <View
      style={
        styleTemplates.containers.parentContainers.flexed.mutlilinear.flexible
      }
    >
      <View>
        <Text>Welcome back</Text>
        <KeyboardAvoidingView>
          {usePhone && (
            <View>
              <TextInput
                onChangeText={(e) => listenToPhoneInput(e)}
                placeholder="e.g +254xxxxxxx"
                value={details || ""}
                keyboardType={keyBoard}
              />
            </View>
          )}

          {useEmail && (
            <View>
              <TextInput
                onChangeText={(e) => listenToEmailInput(e)}
                placeholder="e.g haley@gmail.com"
                value={details || ""}
                keyboardType={keyBoard}
              />
            </View>
          )}
          <Pressable onPress={submitPhoneOrPassword}>
            <Text>Submit</Text>
          </Pressable>
          <Pressable onPress={switchInputType}>
            <Text>use {inputType === "phone" ? "email" : "phone"}</Text>
          </Pressable>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
}
