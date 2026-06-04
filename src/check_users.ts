
import Database from 'better-sqlite3';
const db = new Database('database/app.db');

const users = db.prepare("SELECT id, email, status, is_verified FROM users").all();
console.log(users);
