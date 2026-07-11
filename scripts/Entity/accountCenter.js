import getEngine from "./Entity";
const encryptionKey =
  "i am always determined to be the best, i will never give up, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best";
const profileEngine = getEngine("account.db", encryptionKey);

async function openDatabase() {
  await profileEngine.createDB();
}

function tableName() {
  return "accounts";
}

async function checkIfTableExists(tableName) {
  const tableReasult = await profileEngine.checkIfTableExists(tableName);
  const indexCheck = await tableReasult.findIndex((item, index) => {
    return item === tableName;
  });
  return indexCheck;

  //If exists
  //if not exists
}

async function createTable() {
  const tableName = "accounts";
  const complementaryString = [
    "id INTEGER PRIMARY KEY AUTOINCREMENT",
    "data JSON",
  ];
  console.log("1 Creating table " + tableName);

  await profileEngine.createTable(tableName, complementaryString);
}

async function insertIntoTable(tableName, jsonData) {
  const TQ = "(data)VALUES(?)";
  //"VALUES(ceomathew,assistantaiengineer,Kapsokwony)";
  const columns = [jsonData];
  const insertResponse = await profileEngine.insertToTable(
    tableName,
    TQ,
    columns,
  );
  console.warn(JSON.stringify(insertResponse));
}

console.log("3 Logging create responses...");

async function updateData() {
  const columnsAndValues = ["username=? ", "location=?"];
  const condition = "id=6";
  const listOfUdateColumns = ["Mathew", "Mwamba"];
  await profileEngine.updateBios(
    tableName,
    columnsAndValues,
    condition,
    listOfUdateColumns,
  );
}

console.log("4 Listing all bio...");
async function returnData() {
  const allBio = async () => {
    const allDta = await profileEngine.listAllBio("accounts");
    return allDta;
  };
  return await allBio();
}

async function deleteAccount() {
  await profileEngine.deleteBio(tableName, "id=?", [8]);
}

async function droAccountTable() {
  await profileEngine.dropTable(tableName());
}

//Package and export functions
export const userAccount = {
  createAccountDatabase: openDatabase,
  checkIfTable: checkIfTableExists,
  createAccountTable: createTable,
  insertIntoAccountTable: insertIntoTable,
  updateAccountData: updateData,
  returnAccountData: returnData,
  deleteAccountData: deleteAccount,
  listAllTables: profileEngine.seeAllTables,
  dropTable: droAccountTable,
};
