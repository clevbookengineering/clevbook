import * as SQLite from "expo-sqlite";
class DataMap {
  constructor(name, encryptionKey) {
    this.DBName = name;
    this.encryptionKey = encryptionKey;
    this.db = null;
  }

  async createDB() {
    console.warn(this.encryptionKey);
    if (!this.db) {
      console.warn(`Creating database ${this.DBName} as it does not exist`);
      this.db = await SQLite.openDatabaseAsync(this.DBName, {
        key: this.encryptionKey,
      });
    }
    //console.warn(`Opening database ${this.DBName}...`);
    //await this.db.execAsync(`PRAGMA key = ${this.encryptionKey}`);
    return this.db;
  }

  async createTable(name, parameters) {
    const str = parameters.join(",");

    const sql = `
    CREATE TABLE IF NOT EXISTS ${name} (
      ${str}
    )
  `;

    console.log(sql);

    const db = await this.createDB();
    await db.runAsync(sql, []);

    console.warn(
      `table ${name} created successfully on database ${this.DBName}`,
    );
  }

  async checkIfTableExists(tableName) {
    const DBSource = await this.createDB();
    let sql = "";
    sql = `SELECT * FROM sqlite_master WHERE TYPE=table`;
    const res = await DBSource.runAsync(sql, []);
    return await res;
  }

  async insertToTable(tableName, targetQuery, arrayOfColumns) {
    const DBSource = await this.createDB();
    let sql = "";
    sql = `INSERT INTO ${tableName}${targetQuery}`;
    console.log(sql);
    let res = await DBSource.runAsync(sql, ...arrayOfColumns);
    console.warn("new record has been added");
    return await res.lastInsertRowId;
  }

  async logCreateRes() {
    let loggedR = await this.insertToTable();
    console.log(loggedR);
  }

  async updateBios(tableName, columnsAndValues, condition, columnsArray) {
    const DBSource = await this.createDB();
    const formatUpdateColumns =
      typeof columnsAndValues === "string"
        ? columnsAndValues
        : columnsAndValues.join(",");
    let sql = "";
    sql = `UPDATE ${tableName} SET ${formatUpdateColumns} WHERE ${condition}`;
    console.log(sql);
    console.log(columnsArray);
    await DBSource.runAsync(sql, columnsArray);
    console.log(this.listAllBio(tableName));
    // console.warn(`update on ${tableName} succces!`);
  }

  async deleteBio(tableName, condition, columnArray) {
    const DBSource = await this.createDB();
    const sql = `DELETE FROM ${tableName} WHERE ${condition}`;
    console.log(sql);
    await DBSource.runAsync(sql, columnArray);
    console.warn("5 Record has beeen deleted!");
    console.log(this.listAllBio(tableName));
  }

  async listAllBio(name) {
    const DBSource = await this.createDB();
    let sql = `SELECT * FROM ${name}`;
    return await DBSource.getAllAsync(sql, []);
  }
  async dropTable(tableName) {
    const DBSource = await this.createDB();
    const sql = `DROP TABLE IF EXISTS ${tableName}`;
    await DBSource.runAsync(sql);
  }

  async seeAllTables(type = "table") {
    const DBSource = await this.createDB();
    const sql = `SELECT name FROM sqlite_master WHERE TYPE=${type}`;
    return await DBSource.getAllAsync(sql, []);
  }
}

//export default new DataMap();

export default function getEngine(name, encryptionKey) {
  const engineFrag = new DataMap(name, encryptionKey);
  return engineFrag;
}
