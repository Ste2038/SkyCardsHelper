import Database from 'better-sqlite3';

const db = new Database('database.db', { verbose: console.log });

const createUserTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    telegram_id INTEGER,
    is_admin INTEGER
  )
`);

createUserTable.run();

const createPlaneSpotTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS plane_spots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    icao TEXT,
    user_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )
`);

createPlaneSpotTable.run();

const createAirportSpotTable = db.prepare(`
  CREATE TABLE IF NOT EXISTS airport_spots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    airport_code TEXT,
    user_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )
`);

createAirportSpotTable.run();

export default db;
