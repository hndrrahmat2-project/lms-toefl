
const Database = require('better-sqlite3');
const db = new Database('database/app.sqlite');

try {
  const users = db.prepare("SELECT id, email, status, is_verified FROM users").all();
  console.log(JSON.stringify(users));
} catch (e) {
  console.log("Error querying users: " + e);
}
