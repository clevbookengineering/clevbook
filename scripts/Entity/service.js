import { obtainDB } from "./database";

export const initializeDatabase = async () => {
  const db = await obtainDB();
  console.warn(new Date());
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS bio (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      bio TEXT
    );
  `);
};
