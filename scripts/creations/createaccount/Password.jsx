import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { userAccount } from "../../Entity/accountCenter";

//
import { useLocalSearchParams } from "expo-router";
import StandardHttpRequest from "../../network/standardHttpRequest";
//
//const phoneVar = 9366353;
export default function Password() {
  console.log("PASSWORD LOGS");
  const { phone, email, accountType, jwtToken } = useLocalSearchParams();
  const [password, setPassword] = useState();
  //enable password authorization using either phone number or email
  const [accountBind, setAccountBing] = useState();
  //const [accountType, setAccountType] = useState();
  const [confirmPassword, setConfirmPassword] = useState();
  const [reasult, setReasult] = useState("");

  function listenToPasswordInput(e) {
    setPassword(e);
    if (confirmPassword) {
      if (confirmPassword === e) {
        setReasult("");
      } else {
        setReasult("Your passwords are not matching");
      }
    } else {
      setReasult("");
    }
  }

  function validatePassword() {
    if (password && password.length >= 6) {
      return true;
    }
    return false;
  }

  async function registerAccount() {
    let url = "";
    let accountObject = {};
    if (validatePassword()) {
      if (accountType === "email") {
        //for local network
        url = "http://localhost:8085/auth/create/email"; //"http://192.168.100.6:8085/auth/create/email";//
        accountObject = {
          email: email,
          password: password,
        };
      } else {
        url = "http://localhost:8085/auth/create/phone";
        accountObject = {
          phone: phone,
          password: password,
        };
      }
      const response = await StandardHttpRequest(url, accountObject);

      if (response) {
        if (response.status) {
          console.log(response.data);
          Alert.alert("Account created successfully!!");
          await userAccount.createAccountTable();
          await userAccount.insertIntoAccountTable(
            "accounts",
            JSON.stringify(response.data),
          );
          router.push({
            pathname: "/profilesetupscreen",
          });
        } else {
          Alert.alert("Something went wrong, report this to engineering team!");
        }
      } else {
        Alert.alert(
          "Unable to make request now, please check your internet connection!",
        );
      }
    } else {
      Alert.alert("Your password needs to have atleast 6 characters long!");
    }
  }

  function listenToConfirmPasswordInput(confirmInput) {
    setConfirmPassword(confirmInput);
    if (password) {
      if (password === confirmInput) {
        //Do nothing
        setReasult("");
      } else {
        setReasult("Your passwords do not match!");
        console.log(
          "password:" + password + " confirm password" + confirmPassword,
        );
      }
    } else {
      //Do nothing
    }
  }

  return (
    <View>
      <Button
        title="Back"
        onPress={() => router.back()}
        style={styles.buttons}
      />
      <Text>Create your Clavebook password</Text>
      <TextInput
        placeholder="Enter password"
        onChangeText={(input) => listenToPasswordInput(input)}
        value={password || ""}
        keyboardType="default"
      />

      <TextInput
        placeholder="Repeat Password"
        onChangeText={(confirmInput) =>
          listenToConfirmPasswordInput(confirmInput)
        }
        value={confirmPassword || ""}
        keyboardType="default"
      />
      <Text>{reasult}</Text>
      <Button
        title="Register"
        onPress={registerAccount}
        style={styles.buttons}
      />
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
