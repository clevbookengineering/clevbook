//import { useState } from "react";
//import { Button, SafeAreaView, StyleSheet, View } from "react-native";
import * as Device from "expo-device";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { userAccount } from "../scripts/Entity/accountCenter";
import SecurityCenter from "../scripts/security/keyStore";
import { styleTemplates } from "../scripts/templates/styleTemplates";

import { notificationEngine } from "../scripts/notification/notificationCenter";

//import About from '../../scripts/assistantai_components/About'
//import Engineering from '../../scripts/assistantai_components/engineering'
//import MenuList from '../../scripts/assistantai_components/Menu'

export default function Index() {
  const [account, setAccount] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [showHompage, setShowHomePage] = useState(false);
  const [showSigninForms, setShowSigninForms] = useState(false);
  const localAccount = false;
  async function AccountLookup() {
    //Look for accountLocally
    if (localAccount) {
      //Proceed to home
    } else {
      //Show signup/ registration forms
    }
  }

  async function androidKeyStoreManager() {
    const device = Device;
  }

  async function checkAccounts() {
    //Open database
    await userAccount.createAccountDatabase();
    await userAccount.createAccountTable();
    try {
      const accountData = await userAccount.returnAccountData();
      console.log(typeof accountData);
      const accountDetails = accountData[0];
      const usersObject = JSON.parse(accountDetails.data);
      for (let key in usersObject) {
        console.log(key + " :" + usersObject[key]);
      }
      if (loggedIn) {
        router.push("/menu");
        console.log("The user is logged inn");
      }
      setLoggedIn(true);
    } catch (e) {
      console.warn("connect to internet and sign in / register");
      setShowSigninForms(true);
    }
  }

  checkAccounts();
  useEffect(() => {
    //deb();
    SecurityCenter();
    notificationEngine.runNotificationDeviceConfig();
    notificationEngine.openRoutedNotification();
    //notificationEngine.cancelAllNotifications();
    notificationEngine.scheduleCalendarNotification(
      "Play Time",
      "Time too and stretch your muscles!",
      2026,
      7,
      7,
      15,
      47,
    );
  });
  const company = "Clevbook";

  return (
    <SafeAreaView>
      <View style={styleTemplates.containers.parentContainers.blocked}>
        {!showSigninForms && <Image source={require("../assets/logo.png")} />}
        {showSigninForms && (
          <View>
            <Text>Welcome to Clevbook</Text>
            <View style={styleTemplates.containers.parentContainers.blocked}>
              {!account && (
                <View
                  style={styleTemplates.containers.parentContainers.blocked}
                >
                  <Text>
                    {company} cant find your account, taking you to login/signup
                    page!
                  </Text>
                  <View>
                    <Pressable
                      style={[
                        styleTemplates.clickableElements.pressable,
                        { backgroundColor: "gold", marginBottom: 10 },
                      ]}
                      onPress={() => router.push("/phone")}
                    >
                      <Text>Signup</Text>
                    </Pressable>

                    <Pressable
                      style={[
                        styleTemplates.clickableElements.pressable,
                        { backgroundColor: "gold" },
                      ]}
                      onPress={() => router.push("/verifylogindetails")}
                    >
                      <Text>Signin</Text>
                    </Pressable>
                  </View>
                </View>
              )}

              {account && (
                <View>
                  <Text>Click your {company} account below to login</Text>
                  <Pressable style={styleTemplates.clickableElements.pressable}>
                    <Text>I can't see my account</Text>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
