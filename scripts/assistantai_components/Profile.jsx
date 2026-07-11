import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Pressable, Text, TextInput, View } from "react-native";
import { userAccount } from "../Entity/accountCenter";
import { styleTemplates } from "../templates/styleTemplates";

export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [lists, setLists] = useState({});
  const [securePasswordField, setSecurePasswordField] = useState(true);
  useEffect(() => {
    checkAccounts();
  });
  const [account, setAccount] = useState(false);

  async function initDb() {
    await userAccount.createAccountDatabase();
  }

  async function deleteAccountTable() {
    Alert.alert(
      "This action will require you to sign in using internet connection!",
    );
    if (lists) {
      await userAccount.dropTable();
      Alert.alert("Account found");
    } else {
      Alert.alert("Account not found");
    }
  }

  let userObject = [];
  async function checkAccounts() {
    //Open database
    // await userAccount.createAccountDatabase();
    // await userAccount.createAccountTable();

    try {
      const accountData = await userAccount.returnAccountData();
      const accountDetails = accountData[0];
      const usersObject = JSON.parse(accountDetails.data);
      setLists(usersObject);
    } catch (e) {
      console.warn("Something went wrong!");
    }
  }

  function controlPasswordVisibility() {
    if (securePasswordField) {
      setSecurePasswordField(false);
    } else {
      setSecurePasswordField(true);
    }
  }

  return (
    <View style={styleTemplates.containers.parentContainers.blocked}>
      <Text>Back</Text>
      <Button title="Back" onPress={() => router.back()} />
      <Text>Welcome to Clevbook</Text>
      {lists && (
        <View>
          <View style={styleTemplates.containers.childContainers.linear}>
            <TextInput
              value={lists.password}
              secureTextEntry={securePasswordField}
              readOnly={true}
            />
            <Pressable
              onPress={controlPasswordVisibility}
              style={[
                styleTemplates.clickableElements.pressable,
                { backgroundColor: "gold" },
              ]}
            >
              <Text>🔓</Text>
            </Pressable>
          </View>
          <Text>Id: {lists.id}</Text>
          <Text>Email: {lists.email ? lists.email : "Not set"}</Text>
          <Text>Phone: {lists.phone}</Text>
          <Text>Password: {lists.password}</Text>
          <Text>Passcode: {lists.verificationCode}</Text>
        </View>
      )}

      <Pressable
        style={[
          styleTemplates.clickableElements.pressable,
          { backgroundColor: "red" },
        ]}
        onPress={deleteAccountTable}
      >
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
}
