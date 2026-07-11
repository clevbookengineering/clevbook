import KeyStoreEngine from "./KeysCenter";
export default async function SecurityCenter() {
  /*
  console.warn("SECURITY CENTER LOGS");
  console.warn("SecurityType :" + JSON.stringify(Keychain.SECURITY_LEVEL));
  //Store credentials
  let myObj = {};

  myObj.username = "clevbook";
  myObj.password = "Sierra7z1";
  myObj.role = "admin";

  myObj = JSON.stringify(myObj);
  await Keychain.setGenericPassword("clevbook", JSON.stringify({}), {
    accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
  });

  //access credentials
  const credentials = await Keychain.getGenericPassword();
  console.log(credentials.password);
  */

  const KeyStoreInstance = KeyStoreEngine("clevbook");
  KeyStoreInstance.enableDefaultConfigurations();

  KeyStoreInstance.addObjectToKeyStore("login", {
    username: "ceoclevbook",
    password: "Sierra7z1&",
  });

  KeyStoreInstance.addObjectToKeyStore(
    "jwt",
    "bhbfbjbebfehhbfkw2u73hr8g38bbfei38og43tfvr632v7379182y7v3r4ee73",
  );
  KeyStoreInstance.removeObjectFromKeyStore("jwt");
  KeyStoreInstance.addObjectToKeyStore(
    "jwt",
    "bhbfbjbebfehhbfkw2u73hr8g38bbfei38og43tfvr632v7379182y7v3r4ee73",
  );
  KeyStoreInstance.printGenericPassword();
  //await Keychain.resetGenericPassword();
  //const chechState = await Keychain.hasGenericPassword();
  // console.log(chechState);
  // console.log("GETTING ITEM BY NAME");
  const loginItem = await KeyStoreInstance.getItemByName("login");
  console.log(loginItem.username);

  let securityLevel = await KeyStoreInstance.getSecurityLevel();
  console.log("Security Level: " + securityLevel);
  // const jwtObject = await KeyStoreInstance.getItemByName("login");
  //  console.log("Retrieved item: " + JSON.stringify(jwtObject));

  /*
  if (credentials) {
    const parsedCredentials = JSON.parse(credentials.password);
    console.warn(
      "Credentials successfully loaded for user " + parsedCredentials.username,
    );
  } else {
    console.warn("No credentials stored");
  }

  console.log(await Keychain.getGenericPassword);

  //Remove everything from the keychain
  //await Keychain.resetGenericPassword();// use with caution, this will remove all credentials from the keychain

  //Check if the keychain has something stored
  const isKeychainAvailable = await Keychain.getGenericPassword();
  console.log(isKeychainAvailable);
  */
}
