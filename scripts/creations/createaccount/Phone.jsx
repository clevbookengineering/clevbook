import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Button,
    KeyboardAvoidingView,
    StyleSheet,
    TextInput,
    View,
} from "react-native";
import StandardHttpRequest from "../../network/standardHttpRequest";

export default function Phone() {
  console.warn("PHONE LOGS");
  // FetchData();
  const [keyboard, setKeyboard] = useState("phone-pad");
  const [tempPhone, setTempPhone] = useState();
  const [tempEmail, setTempEmail] = useState("");
  const [phone, setPhone] = useState();
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("phone");
  const [showMobileForm, setShowMobileForm] = useState(true);
  const [showEmailForm, setShowEmailForm] = useState(false);

  //Send verification code to server
  const [sendPhoneCode, setSendPhoneCode] = useState(false);

  const [switchInput, setSwitchInput] = useState("I want to use email instead");
  const [inputFieldValue, setInputFieldValue] = useState();
  function changeToEmailKeyboard() {
    if (keyboard === "phone-pad") {
      setKeyboard("email");
      // setPhone();
      // setInputFieldValue();
      setShowEmailForm(true);
      setShowMobileForm(false);
      setAccountType("email");
      setSwitchInput("I want to use phone instead");
    } else {
      setShowEmailForm(false);
      setShowMobileForm(true);
      setKeyboard("phone-pad");
      setPhone();
      // setInputFieldValue(0);
      setSwitchInput("I want to use email instead");
    }
  }

  function listenToPhoneInput(input) {
    setPhone(input);
  }

  function listenToEmailInput(input) {
    setEmail(input);
  }

  async function validatePhone() {
    //To be sent by the server
    const phoneVerificationCode = 876543; //replace value with http response
    //Validation
    if (phoneVerificationCode) {
      return true;
    }
    return false;
  }

  async function validateEmail() {
    //To be sent by the server
    const EmailVerificationCode = 876543; //replace value with http response
    //Validation
    if (0 === 1) {
      return true;
    }
    return false;
  }

  function sanitizePhoneAndEmail() {
    if (accountType === "phone") {
      return phone.length === 9;
    } else {
      const emailRegExp =
        /[a-zA-Z]{1,}[0-9]*(@|!){1}((gmail)|(yahoo)|(outlook)|([a-z]{1,})){1}.((com)|(support)|(info)|(mil)|([a-z]{1,})){1}(.(?=[a-z]{1,}))?(.(?=[a-z]{1,}))?/gim;
      return emailRegExp.test(email);
    }
    return false;
  }

  async function savePhoneBoundAccount() {
    let url = "";
    let emailOrPhone = "";
    if (accountType === "phone") {
      url = "http://192.168.100.6:8085/auth/check/phone";
      emailOrPhone = phone;
    } else {
      url = "http://192.168.100.6:8085/auth/check/email";
      emailOrPhone = email;
    }

    //processing phone number
    if (accountType === "phone") {
      emailOrPhone = phone;
      if (sanitizePhoneAndEmail()) {
        const response = await StandardHttpRequest(url, {
          phone: emailOrPhone,
        });
        //console.log("Response tracker phone");

        if (response) {
          if (response.msg === "exists") {
            Alert.alert(
              "This email address is already registered, please use another email or contact Clevcook for assistance!",
            );
          } else if (response.msg === "notregistered") {
            Alert.alert("Proceding to email verification!");
            //Process code reasult
            console.warn("TEST " + emailOrPhone);
            if (!emailOrPhone) {
              // throw new error("Cannnot forward an empty variable");
            } else {
              router.push({
                pathname: "/verification",
                params: {
                  phone: phone,
                  accountType: "phone",
                },
              });
            }

            //End
          } else {
            Alert.alert(
              "Something went wrong, report this to engineering team!",
            );
          }

          //decoy replace it with response.ok
          Alert.alert("Opening password form!");
        } else {
          Alert.alert("Unable to make request now, try again letter!");
        }

        Alert.alert("Saving...");
      } else {
        Alert.alert("Please enter a valid email address to proceess!");
      }
      //processing email
    } else if (accountType === "email") {
      emailOrPhone = email;
      //beginning orf email sanitation
      //Check validation
      console.warn(emailOrPhone);
      if (sanitizePhoneAndEmail()) {
        const response = await StandardHttpRequest(url, {
          email: emailOrPhone,
        });
        //console.log("Response tracker phone");

        if (response) {
          if (response.msg === "exists") {
            Alert.alert(
              "This email address is already registered, please use another email or contact Clevcook for assistance!",
            );
          } else if (response.msg === "notregistered") {
            Alert.alert("Proceding to email verification!");
            //Process code reasult

            router.push({
              pathname: "/verification",
              params: {
                email: emailOrPhone,
                accountType,
              },
            });

            //End
          } else {
            Alert.alert(
              "Something went wrong, report this to engineering team!",
            );
          }

          //decoy replace it with response.ok
          Alert.alert("Opening password form!");
        } else {
          Alert.alert("Unable to make request now, try again letter!");
        }

        Alert.alert("Saving...");
      } else {
        Alert.alert("Please enter a valid email address to proceess!");
      }

      //Warn if cannot select account type
    } else {
      console.warn("Cannot select account type, contact mayotrics support!");
    }
  }

  return (
    <View>
      <KeyboardAvoidingView>
        <Button
          title="Back"
          onPress={() => router.back()}
          style={styles.buttons}
        />

        {showMobileForm && (
          <View>
            <TextInput
              placeholder="e.g +254xxxxxxx"
              onChangeText={(input) => listenToPhoneInput(input)}
              keyboardType={keyboard}
              value={phone}
            />

            <Button
              title="Next"
              onPress={savePhoneBoundAccount}
              style={styles.buttons}
            />
          </View>
        )}

        {showEmailForm && (
          <View>
            <TextInput
              placeholder="e.g haley@gmail.com"
              onChangeText={(input) => listenToEmailInput(input)}
              keyboardType={keyboard}
              value={inputFieldValue}
            />

            <Button
              title="Next"
              onPress={savePhoneBoundAccount}
              style={styles.buttons}
            />
          </View>
        )}

        <Button
          title={switchInput}
          onPress={changeToEmailKeyboard}
          style={styles.buttons}
        />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "contents",
    margin: 30,
  },
  main: {
    display: "contents",
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },
  buttons: {
    padding: 5,
    alignItems: "center",
    backgroundColor: "blue",
    height: 44,
    borderRadius: 20,
    borderBlockColor: "black",
    marginBottom: 10,
  },
  text: {
    color: "black",
  },
});
