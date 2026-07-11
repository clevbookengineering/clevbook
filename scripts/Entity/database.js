import * as SQLite from "expo-sqlite";

let db = false;
export const obtainDB = async () => {
  if (!db) {
    console.warn("initializzing a database as it does not exist!");
    db = SQLite.openDatabaseAsync("profile.db");
  }
  console.warn("opening database...");
  return db;
};
