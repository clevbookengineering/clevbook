import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
//import FetchData from "../network/remote";
//import App from "../navigator/navigator";
import FetchProfile from "../network/FetchProfile";

export const ExecProfile = () => {
  useEffect(() => {
    // FetchData();
    FetchProfile(6);
  });
  const [allow, setAllow] = useState(false);
  const [res, setRes] = useState("Waiting for user response!");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState({});
  const [confirmInfor, setConfirmInfo] = useState(
    "Submit when you are done typing!",
  );
  const [disabled, setDisabled] = useState(true);
  const [loading, setLoading] = useState(true);

  const specs = Platform;
  const testRay = [23, 34, 55];
  let emRay = [];
  for (let key in specs) {
    emRay = [...emRay, { key: Platform[key] }];
  }

  let nullArray = [];

  for (let key in specs) {
    if (typeof specs[key] === "object") {
      for (let okeys in specs[key]) {
        nullArray = [...nullArray, { okeys: specs[key][okeys] }];
      }
    } else {
      nullArray = [...nullArray, { key: specs[key] }];
    }
  }

  console.log("This is the processed list!");
  console.log(nullArray);

  function processPassword(e) {
    if (e.length > 8) {
      setPassword(e);
      setConfirmInfo("Submit when you are done typing!");
      if (username) setDisabled(false);
    } else {
      setConfirmInfo("your password must be above 8 characters long");
      setDisabled(true);
    }
  }

  function processUsername(e) {
    if (e.length) {
      setUsername(e);
      setConfirmInfo("Submit when you are done typing!");
      if (password) setDisabled(false);
    } else {
      setDisabled(true);
    }
  }

  const handleClick = () => {
    let loginObject = {};
    if (username && password) {
      loginObject = { username: username, password: password };
    } else {
      setConfirmInfo("Please fill all the required!");
    }

    setLogin(loginObject);
    setConfirmInfo(JSON.stringify(login));
    setRes(
      `Please wait ${username}, sending request to the local spring server...`,
    );
  };
  return (
    <View style={[styles.containers]}>
      <Text>Chief system administrator</Text>
      <Text>Kiprop M.</Text>
      <ActivityIndicator size="large" color="gold" animating={loading} />

      <Switch
        value={allow}
        onValueChange={setAllow}
        style={[allow && { backgroundColor: "green" }]}
        trackColor={{ false: "red", true: "green" }}
        thumbColor={allow ? "green" : "white"}
      />
      {!allow ? (
        <Text>Pending security override</Text>
      ) : (
        <Text>Security override succcessful</Text>
      )}
      <FlatList
        data={[10, 20, 30, 40, 50, 60, 70]}
        renderItem={({ item, index }) => <Text key={index + item}>{item}</Text>}
        keyExtractor={(index) => index}
      />
      <FlatList
        data={["Mathew", "K"]}
        renderItem={({ item, index }) =>
          index < 6 ? <Text>{item}</Text> : null
        }
        keyExtractor={(index) => index.toString()}
        style={styles.flatList}
      />

      <FlatList
        data={nullArray}
        renderItem={({ item, index }) =>
          index < 3 && (
            <View key={index}>
              <Text>Item value: {JSON.stringify(item)}</Text>
            </View>
          )
        }
        keyExtractor={(item, index) => index.toString()}
      />
      <ScrollView>
        {["Larry", "Jeff", "Tony", "Kipsang"].map((x, y) => (
          <Text key={x}>{x}</Text>
        ))}
      </ScrollView>
      <View
        style={styles.form}
        accessibilityLabel="Login to assistantai"
        accessibilityHint="fill the forms below to sign in"
      >
        <Text>{confirmInfor}</Text>
        <KeyboardAvoidingView>
          <TextInput
            placeholder="Enter your username"
            maxLength={10}
            onChangeText={(e) => processUsername(e)}
            onBlur={() => Keyboard.dismiss()}
            keyboardType="email-address"
          />

          <TextInput
            placeholder="Enter your password"
            maxLength={10}
            onChangeText={(e) => processPassword(e)}
            keyboardType="number-pad"
          />
        </KeyboardAvoidingView>
      </View>

      <Pressable
        disabled={disabled}
        onPressIn={(e) => handleClick(e)}
        style={styles.buttons}
        hitSlop={{
          top: 10,
          bottom: 0,
          left: 10,
          right: 10,
        }}
      >
        <Text>Submit</Text>
      </Pressable>
      <Text>{res}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  containers: { backgroundColor: "aqua", padding: 40 },
  form: {
    backgroundColor: "rgb(33, 20, 216)",
  },
  buttons: {
    backgroundColor: "blue",
    flex: 1,
    minHeight: 44,
    minWidth: 44,
  },
  flatList: {
    backgroundColor: "grey",
  },
});
