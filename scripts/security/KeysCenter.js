import * as Keychain from "react-native-keychain";

class KeyStore {
  constructor(username = "assistantai", item = {}, options) {
    this.username = username;
    this.password = item;
    this.options = options;
    this.storedEntity = null;
    this.isKeyStoreIntialized = false;
    this.secureAcessOptions = options;

    //SELECT SECURITY LEVEL
    this.deviceSecurityLevel = Keychain.SECURITY_LEVEL;
    //GET SUPPORTED BIOMETRY TYPE
    this.authenticationType = Keychain.getSupportedBiometryType;
  }

  async enableDefaultConfigurations() {
    console.warn("Enabling default configurations for KeyStore");
    const securityLevel = await Keychain.getSecurityLevel();
    console.log("Security Level: " + securityLevel);
    const supportedBiometryType = await Keychain.getSupportedBiometryType();
    console.log("Supported Biometry Type: " + supportedBiometryType);
    this.setOptions();
    this.checkKeyStore();
    this.initializeKeyStore();
    this.extractGenericPassword();
    this.printGenericPassword();
  }

  async setOptions() {
    this.options = {
      securityLevel:
        Keychain.SECURITY_LEVEL.SECURE_HARDWARE ||
        Keychain.SECURITY_LEVEL.SECURE_SOFTWARE ||
        Keychain.SECURITY_LEVEL.ANY,
      authenticationPrompt: {
        title: "Authentication Required",
        message: "Touch the fingerprint sensor to proceed",
      },
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_ANY_OR_DEVICE_PASSCODE,
    };
  }

  async initializeKeyStore() {
    if (this.isKeyStoreIntialized !== true) {
      await Keychain.setGenericPassword(
        this.username,
        JSON.stringify(this.password),
        this.options,
      );
    } else {
      console.warn("1 No need to initialize storage as it is not empty!");
    }
  }

  //Mutator function
  async extractGenericPassword() {
    if (this.isKeyStoreIntialized === true) {
      const allData = Keychain.getGenericPassword(this.secureAcessOptions);
      this.password = JSON.parse(allData.password);
    } else {
      console.warn("Key Store is empty!");
    }
  }

  async checkKeyStore() {
    const hasGenericPassword = await Keychain.hasGenericPassword();
    if (hasGenericPassword === true) {
      this.storedEntity = await Keychain.getGenericPassword(
        this.secureAcessOptions,
      );
      this.isKeyStoreIntialized = true;
    } else {
      this.isKeyStoreIntialized = false;
    }
  }

  async printGenericPassword() {
    console.log("KEYSTORE LOGS");
    console.log(JSON.stringify(this.password));
  }

  async keyToJSON() {
    return JSON.stringify(this.password);
  }

  async keyToObject() {
    return JSON.parse(this.password);
  }

  async addObjectToKeyStore(itemName, itemObject) {
    if (!itemName || !itemObject) {
      console.warn("Item name or item object is missing");
      return;
    } else {
      let isItemDuplicate = false;
      for (let keys in this.password) {
        if (keys === itemName) {
          isItemDuplicate = true;
        }
      }
      if (!isItemDuplicate) {
        this.password[itemName] = itemObject;
        this.updateKeyStore();
      } else {
        console.warn("Item not added as it is is already stored");
      }
    }
  }

  async removeObjectFromKeyStore(itemName) {
    console.log("GET ITEM BY NAME");
    const cachedPasswordObject = this.password;
    this.password = {};
    for (let keys in cachedPasswordObject) {
      if (keys !== itemName) {
        this.password[keys] = { keys: cachedPasswordObject[keys] };
      }
    }
    await this.updateKeyStore();
  }

  async updateKeyStore() {
    await Keychain.setGenericPassword(
      this.username,
      JSON.stringify(this.password),
      this.options,
    );
  }

  async getItemByName(itemName) {
    let item = "";
    const cachedPasswordObject = this.password;
    for (let keys in cachedPasswordObject) {
      if (keys === itemName) {
        item = cachedPasswordObject[keys]["keys"];
        return item;
      }
    }
  }

  async resetKeyStore() {
    await Keychain.resetGenericPassword();
  }

  async getSecurityLevel() {
    const securityLevel = await Keychain.getSecurityLevel();
    return securityLevel;
  }
}

export default function KeyStoreEngine(
  username = "assistantai",
  item = {},
  options,
) {
  const keyInstance = new KeyStore(username, item, options);
  return keyInstance;
}
