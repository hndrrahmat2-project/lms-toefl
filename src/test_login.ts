
import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';

const db = new Database('database/app.db');

try {
  const email = "admin@admin.com";
  const password = "admin123";
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
  console.log("User:", user);
  if (!user) {
      console.log("FAIL: User not found");
  } else {
      const match = await bcrypt.compare(password, user.password_hash);
      console.log("Match:", match);
      if (!match) console.log("FAIL: Password mismatch");
  }
} catch (e) {
  console.log("FAIL: Exception", e);
}
