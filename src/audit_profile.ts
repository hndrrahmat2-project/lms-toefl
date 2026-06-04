
import Database from 'better-sqlite3';

const db = new Database('database/app.db');

try {
  const profiles = db.prepare('SELECT * FROM user_profiles').all();
  const academic = db.prepare('SELECT * FROM user_academic').all();
  const guardians = db.prepare('SELECT * FROM user_guardians').all();
  const addresses = db.prepare('SELECT * FROM user_addresses').all();
  const users = db.prepare('SELECT id, email, profile_completion_percentage FROM users').all();

  console.log("--- user_profiles ---");
  console.log(profiles);
  console.log("\n--- user_academic ---");
  console.log(academic);
  console.log("\n--- user_guardians ---");
  console.log(guardians);
  console.log("\n--- user_addresses ---");
  console.log(addresses);
  console.log("\n--- users (completion percentage) ---");
  console.log(users);
} catch (e) {
  console.log(e);
}
