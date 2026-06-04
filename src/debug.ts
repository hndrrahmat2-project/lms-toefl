
import Database from 'better-sqlite3';
const db = new Database('database/app.db');

try {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
  console.log(tables);
} catch (e) {
  console.log(e);
}
