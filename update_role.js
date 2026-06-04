import Database from 'better-sqlite3';
const db = new Database('database/app.db');

try {
  try {
    db.prepare("ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'STUDENT'").run();
    console.log("Column 'role' added.");
  } catch (e) {
    console.log("Column 'role' might already exist or error: " + e);
  }

  db.prepare("UPDATE users SET role = ? WHERE email = ?").run('ROLE_SUPER_ADMIN', 'admin@admin.com');
  console.log("User updated.");
} catch (e) {
  console.error(e);
}
