
import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';

const db = new Database('database/app.db');

try {
  const hash = bcrypt.hashSync("admin123", 10);
  db.prepare("INSERT INTO users (email, whatsapp, password_hash, full_name, status, is_verified) VALUES (?, ?, ?, ?, ?, ?)").run("admin@admin.com", "08123456789", hash, "Admin", "ACTIVE", 1);
  console.log("Admin created.");
} catch (e) {
  console.log(e);
}
