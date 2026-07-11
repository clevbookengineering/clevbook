import getEngine from "./Entity";
const encryptionKey =
  "i am always determined to be the best, i will never give up, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best, i will always be the best";
const profileEngine = getEngine("bio.db", encryptionKey);
export default async function deb() {
  await profileEngine.createDB();

  const tableName = "bio";
  const complementaryString = [
    "id INTEGER PRIMARY KEY AUTOINCREMENT",
    "username TEXT unique",
    "bio TEXT NOT NULL",
    "location TEXT NOT NULL",
  ];
  console.log("1 Creating table...");

  await profileEngine.createTable(tableName, complementaryString);

  /* const TQ = "(username,bio,location)VALUES(?,?,?)";
  //"VALUES(ceomathew,assistantaiengineer,Kapsokwony)";
  const columns = ["techdir", "assistantaiengineer", "Kapsokwony cbd"];
  const insertResponse = await profileEngine.insertToTable(
    tableName,
    TQ,
    columns,
  );
  console.log("2 Inserting to table...");
  console.warn(JSON.stringify(insertResponse));
  */

  console.log("3 Logging create responses...");

  let res = async () => await profileEngine.logCreateRes();
  await res().catch((e) => console.warn(e));
  const allBio = async () => {
    const allDta = await profileEngine.listAllBio("bio");
    return allDta;
  };

  const columnsAndValues = ["username=? ", "location=?"];
  const condition = "id=6";
  const listOfUdateColumns = ["Mathew", "Mwamba"];

  await profileEngine.updateBios(
    tableName,
    columnsAndValues,
    condition,
    listOfUdateColumns,
  );

  console.log("4 Listing all bio...");
  console.log(await allBio());
  let rawData = await allBio();

  for (let k = 0; k < rawData.length; k++) {
    console.log(rawData[k].username + " ");
    console.log();
  }
  await profileEngine.deleteBio(tableName, "id=?", [8]);
}
