import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { styleTemplates } from "../../templates/styleTemplates";

export default function VerificationCode() {
  console.warn("VERIFICATION LOGS");
  //Get phone number passed by search params
  const { phone, email, accountType } = useLocalSearchParams();

  const [rawCode, setRawCode] = useState([]);
  const [maximumCodeLength, setMaximumCodeLength] = useState(6);
  const [reasult, setReasult] = useState("");

  //Set token once it arrives from the server after a http request
  const [jwtToken, setJwtToken] = useState("");
  //const [accountType, setAccountType] = useState();
  const [verCode, setVerCode] = useState();
  console.warn(
    "phone " + phone + " email " + email + " accountType " + accountType,
  );

  async function verifyPhone(url, body, stringify = true) {
    let postRes = "";
    if (stringify) body = JSON.stringify(body);
    const getProtocol = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: body,
    };
    try {
      console.warn("100 Get profile tracker");
      const getResponse = await fetch(url, getProtocol);
      if (getResponse.ok) {
        const objectResponse = await getResponse.json();
        postRes = objectResponse;
      }
    } catch (e) {
      if (e) {
        console.warn(e.message);
        postRes = null;
      }
    }
    return postRes;
  }

  async function processPhoneCode() {
    let requestPayload = {};
    console.log("Running!");
    let verificationURL = "";
    if (accountType === "phone") {
      requestPayload.phone = phone;
      requestPayload.verificationCode = verCode;
      verificationURL = "http://192.168.100.6:8085/auth/verify/phone";
    } else {
      verificationURL = "http://192.168.100.6:8085/auth/verify/email";
      requestPayload.email = email;
      requestPayload.verificationCode = verCode;
    }
    const verificationReasult = await verifyPhone(
      verificationURL,
      requestPayload,
    );
    if (verificationReasult) {
      console.log(verificationReasult);
      setJwtToken(verificationReasult.token);
      if (verificationReasult.msg === "okay") {
        setReasult("Your mobile phone has been verified");
        let objParams = {};
        if (accountType === "phone") {
          objParams = {
            phone: phone,
            accountType,
            jwtToken: jwtToken,
          };
        } else {
          objParams = {
            email: email,
            accountType,
            jwtToken: jwtToken,
          };
        }

        router.push({
          pathname: "password",
          params: objParams,
        });
      } else if (verificationReasult.msg === "wrongcode") {
        setReasult("Wrong verification code, please try again!");
      } else {
        //Do nothing
        Alert.alert("Fatal error");
      }
    }
    //End of process phone reasult
  }

  function manuallySendCode() {
    try {
      if (verCode) {
        if (verCode.length === maximumCodeLength) {
          processPhoneCode();
        } else {
          console.warn("code too short");
        }
      } else {
        console.warn("Enter code the click to submit button");
      }
    } catch (e) {
      if (e) {
        console.warn(e.message);
      }
    }
  }

  function handleCodeChange(e) {
    setVerCode(e);
    checkCodeLength(verCode);
  }

  function checkCodeLength(codeState) {
    try {
      if (codeState !== null || undefined) {
        if (codeState.length === maximumCodeLength) {
          console.warn("Maximum code length reached!");
          processPhoneCode();
        } else {
          //Do niothing
        }
      } else {
        //Do nothing
      }
    } catch (e) {
      if (e) {
        console.warn(e.message);
      }
    }
  }

  return (
    <View>
      <View style={styles.container}>
        {1 === 0 && (
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            maxLength={1}
            onKeyPress={({ nativeEvent }) => {
              if (nativeEvent.key === "Backspace") {
                if (rawCode.length !== 0) {
                  setRawCode(rawCode.pop());
                } else {
                  //Do nothing
                }
              }
            }}
          />
        )}
      </View>
      <Text>Enter 6 digit Clavebook code bellow</Text>
      <TextInput
        onChangeText={(e) => handleCodeChange(e)}
        value={verCode}
        placeholder="Enter code"
        maxLength={maximumCodeLength}
        keyboardType="phone-pad"
      />

      <Pressable
        onPress={manuallySendCode}
        style={[
          styleTemplates.clickableElements.pressable,
          { backgroundColor: "gold" },
        ]}
      >
        <Text>Submit</Text>
      </Pressable>
      <Text>{reasult}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 40,
  },
  input: {
    width: 50,
    height: 50,
    borderWidth: 1,
    marginHorizontal: 5,
    textAlign: "center",
    fontSize: 20,
    borderRadius: 8,
  },
  resWarning: {
    color: "red",
  },
  resOkay: {
    color: "blue",
  },
});
