
import Database from 'better-sqlite3';

const db = new Database('database/app.db');

try {
  const users = db.prepare('SELECT email FROM users').all();
  console.log(users);
} catch (e) {
  console.log(e);
}
