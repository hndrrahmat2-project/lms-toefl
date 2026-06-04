
import Database from 'better-sqlite3';
import fs from 'fs';
const db = new Database('database/app.db');

try {
  const schema = fs.readFileSync('database/schema.sql', 'utf8');
  db.exec(schema);
  console.log("Database initialized successfully.");
  
  const seed = fs.readFileSync('database/seed_minimal.sql', 'utf8');
  db.exec(seed);
  console.log("Database seeded successfully.");
} catch (e) {
  console.log(e);
}
