
import express from "express";
import path from "path";
import fs from "fs";
import Database from "better-sqlite3";
import bcrypt from "bcrypt";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const db = new Database("database/app.db");

  // Run dynamic schema migrations for Profile Photo Foundation & Media Architecture
  try {
      const tableInfo = db.prepare("PRAGMA table_info(user_profiles)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      
      if (!columns.includes("profile_photo_path")) {
          db.prepare("ALTER TABLE user_profiles ADD COLUMN profile_photo_path TEXT").run();
          console.log("Migrated: added profile_photo_path to user_profiles");
      }
      if (!columns.includes("photo_status")) {
          db.prepare("ALTER TABLE user_profiles ADD COLUMN photo_status TEXT DEFAULT 'NONE'").run();
          console.log("Migrated: added photo_status to user_profiles");
      }
      if (!columns.includes("photo_uploaded_at")) {
          db.prepare("ALTER TABLE user_profiles ADD COLUMN photo_uploaded_at DATETIME").run();
          console.log("Migrated: added photo_uploaded_at to user_profiles");
      }
      if (!columns.includes("photo_updated_at")) {
          db.prepare("ALTER TABLE user_profiles ADD COLUMN photo_updated_at DATETIME").run();
          console.log("Migrated: added photo_updated_at to user_profiles");
      }
  } catch (err) {
      console.warn("Migration warning for profile photo: ", err);
  }

  // Run dynamic schema migrations for Programs (Blueprint Alignment)
  try {
      const tableInfo = db.prepare("PRAGMA table_info(programs)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      
      if (!columns.includes("program_code")) {
          db.prepare("ALTER TABLE programs ADD COLUMN program_code TEXT").run();
          console.log("Migrated: added program_code to programs");
      }
      if (!columns.includes("slug")) {
          db.prepare("ALTER TABLE programs ADD COLUMN slug TEXT").run();
          console.log("Migrated: added slug to programs");
      }
      if (!columns.includes("category")) {
          db.prepare("ALTER TABLE programs ADD COLUMN category TEXT").run();
          console.log("Migrated: added category to programs");
      }
      if (!columns.includes("description_short")) {
          db.prepare("ALTER TABLE programs ADD COLUMN description_short TEXT").run();
          console.log("Migrated: added description_short to programs");
      }
      if (!columns.includes("description_full")) {
          db.prepare("ALTER TABLE programs ADD COLUMN description_full TEXT").run();
          console.log("Migrated: added description_full to programs");
      }
      if (!columns.includes("duration_unit")) {
          db.prepare("ALTER TABLE programs ADD COLUMN duration_unit TEXT").run();
          console.log("Migrated: added duration_unit to programs");
      }
      if (!columns.includes("price_reference")) {
          db.prepare("ALTER TABLE programs ADD COLUMN price_reference REAL").run();
          console.log("Migrated: added price_reference to programs");
      }
      if (!columns.includes("status")) {
          db.prepare("ALTER TABLE programs ADD COLUMN status TEXT DEFAULT 'DRAFT'").run();
          console.log("Migrated: added status to programs");
      }
  } catch (err) {
      console.warn("Migration warning for programs table:", err);
  }

  // Seed sample programs if empty or key program missing
  try {
      const checkKids = db.prepare("SELECT 1 FROM programs WHERE program_code = 'PRG-KIDS-001' LIMIT 1").get();
      if (!checkKids) {
          const samplePrograms = [
              {
                  program_code: "PRG-KIDS-001",
                  title: "Kids English",
                  slug: "kids-english",
                  category: "KIDS",
                  duration: "6",
                  duration_unit: "Months",
                  price_reference: 1500000,
                  status: "PUBLISHED",
                  description_short: "English foundation for children aged 6-10 years.",
                  description_full: "Designed to introduce basic English vocabulary, simple conversations, songs, games, and storytelling activities. Focuses on confidence building and fun learning experiences."
              },
              {
                  program_code: "PRG-JUNIOR-001",
                  title: "Junior English",
                  slug: "junior-english",
                  category: "JUNIOR",
                  duration: "6",
                  duration_unit: "Months",
                  price_reference: 1800000,
                  status: "PUBLISHED",
                  description_short: "English development program for junior learners.",
                  description_full: "Focuses on grammar foundations, reading comprehension, speaking confidence, listening activities, and practical communication skills."
              },
              {
                  program_code: "PRG-SENIOR-001",
                  title: "Senior English",
                  slug: "senior-english",
                  category: "SENIOR",
                  duration: "6",
                  duration_unit: "Months",
                  price_reference: 2000000,
                  status: "PUBLISHED",
                  description_short: "Advanced English development for teenagers.",
                  description_full: "Develops academic reading, presentation skills, advanced grammar, writing ability, and communication confidence."
              },
              {
                  program_code: "PRG-CONV-001",
                  title: "Conversation Class",
                  slug: "conversation-class",
                  category: "CONVERSATION",
                  duration: "3",
                  duration_unit: "Months",
                  price_reference: 1200000,
                  status: "PUBLISHED",
                  description_short: "Practical speaking and communication program.",
                  description_full: "Concentrates on speaking fluency, pronunciation improvement, real-world conversations, role-play, and confidence building."
              },
              {
                  program_code: "PRG-BUS-001",
                  title: "Business English",
                  slug: "business-english",
                  category: "BUSINESS",
                  duration: "4",
                  duration_unit: "Months",
                  price_reference: 2500000,
                  status: "PUBLISHED",
                  description_short: "Professional English for workplace communication.",
                  description_full: "Covers business correspondence, meetings, presentations, negotiations, interviews, and workplace communication."
              },
              {
                  program_code: "PRG-TOEFL-001",
                  title: "TOEFL Preparation",
                  slug: "toefl-preparation",
                  category: "TOEFL",
                  duration: "3",
                  duration_unit: "Months",
                  price_reference: 3000000,
                  status: "PUBLISHED",
                  description_short: "Preparation program for TOEFL tests.",
                  description_full: "Covers Listening, Structure, Reading, test-taking strategies, simulation tests, and score improvement techniques."
              },
              {
                  program_code: "PRG-GEN-001",
                  title: "General English Beginner",
                  slug: "general-english-beginner",
                  category: "GENERAL",
                  duration: "4",
                  duration_unit: "Months",
                  price_reference: 1400000,
                  status: "PUBLISHED",
                  description_short: "English for everyday communication.",
                  description_full: "Builds practical communication skills through vocabulary, grammar, listening, speaking, reading, and writing exercises."
              },
              {
                  program_code: "PRG-GEN-002",
                  title: "General English Intermediate",
                  slug: "general-english-intermediate",
                  category: "GENERAL",
                  duration: "4",
                  duration_unit: "Months",
                  price_reference: 1700000,
                  status: "PUBLISHED",
                  description_short: "Intermediate English communication skills.",
                  description_full: "Improves fluency, comprehension, discussion skills, and confidence in various daily situations."
              },
              {
                  program_code: "PRG-GEN-003",
                  title: "General English Advanced",
                  slug: "general-english-advanced",
                  category: "GENERAL",
                  duration: "4",
                  duration_unit: "Months",
                  price_reference: 2200000,
                  status: "PUBLISHED",
                  description_short: "Advanced English proficiency development.",
                  description_full: "Develops critical thinking, advanced communication, academic discussion, and presentation skills."
              },
              {
                  program_code: "PRG-TEST-001",
                  title: "Demo Program",
                  slug: "demo-program",
                  category: "CUSTOM",
                  duration: "1",
                  duration_unit: "Month",
                  price_reference: 0,
                  status: "DRAFT",
                  description_short: "Internal testing program.",
                  description_full: "Used for development, testing, demonstration, and QA activities."
              }
          ];

          const insert = db.prepare(`
              INSERT INTO programs (
                  program_code, title, slug, category, duration, duration_unit, price_reference, price, status, description_short, description_full
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);

          for (const p of samplePrograms) {
              insert.run(
                  p.program_code, p.title, p.slug, p.category, p.duration, p.duration_unit, p.price_reference, p.price_reference, p.status, p.description_short, p.description_full
              );
          }
          console.log("Successfully seeded 10 programs dataset into SQlite.");
      }
  } catch (err) {
      console.warn("Seeding warn for programs: ", err);
  }

  // Ensure upload folders & storage content folders exist
  const uploadsDir = path.join(process.cwd(), "uploads");
  const profilesDir = path.join(uploadsDir, "profiles");
  const programsDir = path.join(uploadsDir, "programs");
  if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
  }
  if (!fs.existsSync(profilesDir)) {
      fs.mkdirSync(profilesDir, { recursive: true });
  }
  if (!fs.existsSync(programsDir)) {
      fs.mkdirSync(programsDir, { recursive: true });
  }

  const storageDir = path.join(process.cwd(), "storage");
  const contentDir = path.join(storageDir, "content");
  const galleryDir = path.join(contentDir, "gallery");
  const articlesDir = path.join(contentDir, "articles");
  const testimonialsDir = path.join(contentDir, "testimonials");
  if (!fs.existsSync(storageDir)) fs.mkdirSync(storageDir, { recursive: true });
  if (!fs.existsSync(contentDir)) fs.mkdirSync(contentDir, { recursive: true });
  if (!fs.existsSync(galleryDir)) fs.mkdirSync(galleryDir, { recursive: true });
  if (!fs.existsSync(articlesDir)) fs.mkdirSync(articlesDir, { recursive: true });
  if (!fs.existsSync(testimonialsDir)) fs.mkdirSync(testimonialsDir, { recursive: true });

  // Write a dummy pixel or simple image physically to the gallery to make sure the seeded gallery item resolves fine
  try {
      const sampleFile = path.join(galleryDir, "sample_activity.jpg");
      if (!fs.existsSync(sampleFile)) {
          // Write a 1x1 transparent spacer gif buffer
          const placeholderHex = "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
          fs.writeFileSync(sampleFile, Buffer.from(placeholderHex, "base64"));
      }
  } catch (err) {
      console.warn("Could not create sample_activity.jpg file", err);
  }

  // Schema migrations for Content Domain MVP
  try {
      const tableInfo = db.prepare("PRAGMA table_info(testimonials)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      if (tableInfo.length === 0 || !columns.includes("user_role")) {
          db.prepare("DROP TABLE IF EXISTS testimonials").run();
          db.prepare(`
              CREATE TABLE testimonials (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_name TEXT NOT NULL,
                  user_role TEXT,
                  photo TEXT,
                  testimonial_text TEXT,
                  rating INTEGER DEFAULT 5,
                  is_featured INTEGER DEFAULT 0,
                  status TEXT DEFAULT 'DRAFT',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
          console.log("Initialized testimonials table schema.");
      }
  } catch (err) {
      console.warn("Testimonials schema check failed:", err);
  }

  try {
      const tableInfo = db.prepare("PRAGMA table_info(faqs)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      if (tableInfo.length === 0 || !columns.includes("sort_order")) {
          db.prepare("DROP TABLE IF EXISTS faqs").run();
          db.prepare(`
              CREATE TABLE faqs (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  question TEXT NOT NULL,
                  answer TEXT NOT NULL,
                  sort_order INTEGER DEFAULT 0,
                  status TEXT DEFAULT 'DRAFT',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
          console.log("Initialized faqs table schema.");
      }
  } catch (err) {
      console.warn("Faqs schema check failed:", err);
  }

  try {
      const tableInfo = db.prepare("PRAGMA table_info(articles)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      if (tableInfo.length === 0 || !columns.includes("excerpt")) {
          db.prepare("DROP TABLE IF EXISTS articles").run();
          db.prepare(`
              CREATE TABLE articles (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  slug TEXT UNIQUE NOT NULL,
                  thumbnail TEXT,
                  excerpt TEXT,
                  content TEXT,
                  author TEXT,
                  category TEXT DEFAULT 'EDUCATION',
                  status TEXT DEFAULT 'DRAFT',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  published_at DATETIME
              )
          `).run();
          console.log("Initialized articles table schema.");
      }
  } catch (err) {
      console.warn("Articles schema check failed:", err);
  }

  try {
      const tableInfo = db.prepare("PRAGMA table_info(gallery)").all() as any[];
      const columns = tableInfo.map(c => c.name);
      if (tableInfo.length === 0 || !columns.includes("gallery_category")) {
          db.prepare("DROP TABLE IF EXISTS gallery").run();
          db.prepare(`
              CREATE TABLE gallery (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT,
                  description TEXT,
                  image TEXT NOT NULL,
                  media_type TEXT DEFAULT 'IMAGE',
                  gallery_category TEXT DEFAULT 'BANNER',
                  status TEXT DEFAULT 'DRAFT',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
          console.log("Initialized gallery table schema.");
      }
  } catch (err) {
      console.warn("Gallery schema check failed:", err);
  }

  // Seed content dummy data to match criteria
  try {
      const count = (db.prepare("SELECT COUNT(*) as count FROM testimonials").get() as any).count;
      if (count === 0) {
          db.prepare(`
              INSERT INTO testimonials (user_name, user_role, rating, testimonial_text, status, is_featured)
              VALUES ('Kinanti Aulia', 'Student', 5, 'Belajar bahasa Inggris menjadi lebih menyenangkan dan percaya diri.', 'PUBLISHED', 1),
                     ('Galuh Aradea', 'Student', 5, 'Materi mudah dipahami dan pengajar sangat membantu.', 'PUBLISHED', 1)
          `).run();
          console.log("Seeded sample testimonials.");
      }
  } catch (err) {
      console.warn("Seed testimonials failed:", err);
  }

  try {
      const count = (db.prepare("SELECT COUNT(*) as count FROM faqs").get() as any).count;
      if (count === 0) {
          db.prepare(`
              INSERT INTO faqs (question, answer, sort_order, status)
              VALUES ('Apakah tersedia kelas online?', 'Ya. Kelas tersedia secara online maupun offline.', 1, 'PUBLISHED'),
                     ('Apakah tersedia sertifikat?', 'Ya. Sertifikat diberikan sesuai ketentuan program.', 2, 'PUBLISHED'),
                     ('Bagaimana cara pendaftaran?', 'Pendaftaran dapat dilakukan melalui portal atau admin.', 3, 'PUBLISHED')
          `).run();
          console.log("Seeded sample faqs.");
      }
  } catch (err) {
      console.warn("Seed faqs failed:", err);
  }

  try {
      const count = (db.prepare("SELECT COUNT(*) as count FROM articles").get() as any).count;
      if (count === 0) {
          db.prepare(`
              INSERT INTO articles (title, slug, category, excerpt, content, status, author, published_at)
              VALUES ('5 Tips Meningkatkan Kemampuan Speaking', '5-tips-meningkatkan-kemampuan-speaking', 'EDUCATION', 'Cara sederhana meningkatkan kemampuan berbicara bahasa Inggris setiap hari.', 'Belajar bahasa Inggris bisa dimulai dari hal kecil seperti menonton film, merekam suara sendiri, dan berbicara di depan cermin agar melatih kemampuan speaking.', 'PUBLISHED', 'Tim Akademik', CURRENT_TIMESTAMP),
                     ('Pembukaan Program TOEFL Preparation', 'pembukaan-program-toefl-preparation', 'ANNOUNCEMENT', 'Pendaftaran kelas TOEFL Preparation kini telah dibuka.', 'Lembaga kami membuka pendaftaran untuk kelas intensif TOEFL Preparation guna mencapai target score maksimal.', 'PUBLISHED', 'Admin Akademik', CURRENT_TIMESTAMP)
          `).run();
          console.log("Seeded sample articles.");
      }
  } catch (err) {
      console.warn("Seed articles failed:", err);
  }

  try {
      const count = (db.prepare("SELECT COUNT(*) as count FROM gallery").get() as any).count;
      if (count === 0) {
          db.prepare(`
              INSERT INTO gallery (title, description, image, media_type, gallery_category, status)
              VALUES ('Belajar Seru di Kelas Kids', 'Dokumentasi keseruan murid belajar bahasa Inggris kelompok Kids Level 1.', '/storage/content/gallery/sample_activity.jpg', 'IMAGE', 'ACTIVITY', 'PUBLISHED')
          `).run();
          console.log("Seeded sample gallery.");
      }
  } catch (err) {
      console.warn("Seed gallery failed:", err);
  }

  // Schema creation and seeding for Packages, Enrollments, Classes, Subscriptions, Payments, and Settings
  try {
      db.prepare(`
          CREATE TABLE IF NOT EXISTS packages (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              program_id INTEGER,
              package_code TEXT UNIQUE NOT NULL,
              package_name TEXT NOT NULL,
              description TEXT,
              duration INTEGER NOT NULL,
              duration_unit TEXT NOT NULL,
              price REAL NOT NULL,
              max_students INTEGER,
              status TEXT NOT NULL DEFAULT 'ACTIVE',
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();
      
      const pkgInfo = db.prepare("PRAGMA table_info(packages)").all() as any[];
      const pkgCols = pkgInfo.map(c => c.name);
      if (!pkgCols.includes("package_code")) {
          db.prepare("DROP TABLE IF EXISTS packages").run();
          db.prepare(`
              CREATE TABLE packages (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  program_id INTEGER,
                  package_code TEXT UNIQUE NOT NULL,
                  package_name TEXT NOT NULL,
                  description TEXT,
                  duration INTEGER NOT NULL,
                  duration_unit TEXT NOT NULL,
                  price REAL NOT NULL,
                  max_students INTEGER,
                  status TEXT NOT NULL DEFAULT 'ACTIVE',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
      }

      db.prepare(`
          CREATE TABLE IF NOT EXISTS enrollments (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              package_id INTEGER NOT NULL,
              enrollment_code TEXT UNIQUE NOT NULL,
              enrollment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
              status TEXT NOT NULL DEFAULT 'PENDING',
              notes TEXT,
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();
      const enrollInfo = db.prepare("PRAGMA table_info(enrollments)").all() as any[];
      const enrollCols = enrollInfo.map(c => c.name);
      if (!enrollCols.includes("enrollment_code")) {
          db.prepare("DROP TABLE IF EXISTS enrollments").run();
          db.prepare(`
              CREATE TABLE enrollments (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER NOT NULL,
                  package_id INTEGER NOT NULL,
                  enrollment_code TEXT UNIQUE NOT NULL,
                  enrollment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                  status TEXT NOT NULL DEFAULT 'PENDING',
                  notes TEXT,
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
      }

      db.prepare(`
          CREATE TABLE IF NOT EXISTS classes (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              class_code TEXT UNIQUE NOT NULL,
              class_name TEXT NOT NULL,
              program_id INTEGER NOT NULL,
              teacher_name TEXT NOT NULL,
              capacity INTEGER NOT NULL,
              status TEXT NOT NULL DEFAULT 'ACTIVE',
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();

      db.prepare(`
          CREATE TABLE IF NOT EXISTS subscriptions (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              user_id INTEGER NOT NULL,
              package_id INTEGER NOT NULL,
              start_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
              end_date DATETIME NOT NULL,
              status TEXT NOT NULL DEFAULT 'ACTIVE',
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();
      const subInfo = db.prepare("PRAGMA table_info(subscriptions)").all() as any[];
      const subCols = subInfo.map(c => c.name);
      if (!subCols.includes("package_id")) {
          db.prepare("DROP TABLE IF EXISTS subscriptions").run();
          db.prepare(`
              CREATE TABLE subscriptions (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER NOT NULL,
                  package_id INTEGER NOT NULL,
                  start_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                  end_date DATETIME NOT NULL,
                  status TEXT NOT NULL DEFAULT 'ACTIVE',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
      }

      db.prepare(`
          CREATE TABLE IF NOT EXISTS payments (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              invoice_number TEXT UNIQUE NOT NULL,
              user_id INTEGER NOT NULL,
              package_id INTEGER NOT NULL,
              amount REAL NOT NULL,
              proof_image TEXT,
              payment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
              status TEXT NOT NULL DEFAULT 'PENDING',
              created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();
      const payInfo = db.prepare("PRAGMA table_info(payments)").all() as any[];
      const payCols = payInfo.map(c => c.name);
      if (!payCols.includes("invoice_number")) {
          db.prepare("DROP TABLE IF EXISTS payments").run();
          db.prepare(`
              CREATE TABLE payments (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  invoice_number TEXT UNIQUE NOT NULL,
                  user_id INTEGER NOT NULL,
                  package_id INTEGER NOT NULL,
                  amount REAL NOT NULL,
                  proof_image TEXT,
                  payment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                  status TEXT NOT NULL DEFAULT 'PENDING',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
              )
          `).run();
      }

      db.prepare(`
          CREATE TABLE IF NOT EXISTS system_settings (
              id INTEGER PRIMARY KEY AUTOINCREMENT,
              key TEXT UNIQUE NOT NULL,
              value TEXT,
              updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
      `).run();

      console.log("Academic & Membership schemas verified.");
  } catch (err) {
      console.error("Failed to run table migrations:", err);
  }

  // Seeding default settings and dummy data
  try {
      const settingsCount = (db.prepare("SELECT COUNT(*) as count FROM system_settings").get() as any).count;
      if (settingsCount === 0) {
          const defaultSettings = [
              { key: 'org_name', value: 'English Learning Ecosystem' },
              { key: 'org_tagline', value: 'Mastering English, Empowering Futures' },
              { key: 'org_address', value: 'Jl. Jenderal Sudirman No. 123, Jakarta' },
              { key: 'org_phone', value: '+62215551234' },
              { key: 'org_whatsapp', value: '+6281234567890' },
              { key: 'org_email', value: 'info@englishlearning.com' },
              { key: 'org_website', value: 'https://englishlearning.example.com' },
              { key: 'brand_logo', value: '/logo.png' },
              { key: 'brand_logo_dark', value: '/logo_dark.png' },
              { key: 'brand_favicon', value: '/favicon.ico' },
              { key: 'brand_primary_color', value: '#4f46e5' },
              { key: 'brand_secondary_color', value: '#10b981' },
              { key: 'brand_accent_color', value: '#f59e0b' },
              { key: 'landing_hero_title', value: 'Accelerate Your English Mastery Today' },
              { key: 'landing_hero_subtitle', value: 'Interactive classes, certified professional teachers, and custom study plans tailored to your learning goals.' },
              { key: 'landing_cta_label', value: 'Explore Programs' },
              { key: 'landing_cta_url', value: '/app/programs' },
              { key: 'social_instagram', value: 'https://instagram.com/englishlearning' },
              { key: 'social_facebook', value: 'https://facebook.com/englishlearning' },
              { key: 'social_youtube', value: 'https://youtube.com/englishlearning' },
              { key: 'social_tiktok', value: 'https://tiktok.com/@englishlearning' },
              { key: 'media_max_upload_size', value: '15MB' },
              { key: 'media_allowed_formats', value: 'JPG, PNG, PDF' },
              { key: 'media_image_quality', value: 'High' },
              { key: 'media_thumbnail_quality', value: 'Medium' },
              { key: 'academic_default_enrollment_status', value: 'PENDING' },
              { key: 'academic_default_student_role', value: 'ROLE_STUDENT' },
              { key: 'academic_profile_completion_req', value: '100%' },
              { key: 'email_smtp_host', value: 'smtp.mailtrap.io' },
              { key: 'email_smtp_port', value: '2525' },
              { key: 'email_smtp_username', value: 'smtp_placeholder_user' },
              { key: 'email_smtp_sender_name', value: 'Academic Admin Engine' }
          ];
          const insertSet = db.prepare("INSERT INTO system_settings (key, value) VALUES (?, ?)");
          for (const s of defaultSettings) {
              insertSet.run(s.key, s.value);
          }
          console.log("Seeded system_settings.");
      }

      // Ensure mock users exist
      const checkUser = db.prepare("SELECT id FROM users WHERE email = ?");
      let kinanti = checkUser.get("kinanti@example.com") as any;
      if (!kinanti) {
          const passHash = await bcrypt.hash("password123", 10);
          const res = db.prepare(`
              INSERT INTO users (email, whatsapp, password_hash, full_name, status, role, profile_completion_percentage)
              VALUES ('kinanti@example.com', '081234567891', ?, 'Kinanti Aulia', 'ACTIVE', 'ROLE_STUDENT', 100)
          `).run(passHash);
          kinanti = { id: res.lastInsertRowid };
          db.prepare("INSERT INTO user_profiles (user_id, gender) VALUES (?, ?)").run(kinanti.id, 'Female');
      }

      let galuh = checkUser.get("galuh@example.com") as any;
      if (!galuh) {
          const passHash = await bcrypt.hash("password123", 10);
          const res = db.prepare(`
              INSERT INTO users (email, whatsapp, password_hash, full_name, status, role, profile_completion_percentage)
              VALUES ('galuh@example.com', '081234567892', ?, 'Galuh Prasetyo', 'ACTIVE', 'ROLE_STUDENT', 80)
          `).run(passHash);
          galuh = { id: res.lastInsertRowid };
          db.prepare("INSERT INTO user_profiles (user_id, gender) VALUES (?, ?)").run(galuh.id, 'Male');
      }

      let teacherDemo = checkUser.get("teacher@example.com") as any;
      if (!teacherDemo) {
          const passHash = await bcrypt.hash("password123", 10);
          const res = db.prepare(`
              INSERT INTO users (email, whatsapp, password_hash, full_name, status, role, profile_completion_percentage)
              VALUES ('teacher@example.com', '081234567893', ?, 'Teacher Demo', 'ACTIVE', 'ROLE_TEACHER', 100)
          `).run(passHash);
          teacherDemo = { id: res.lastInsertRowid };
          db.prepare("INSERT INTO user_profiles (user_id, gender) VALUES (?, ?)").run(teacherDemo.id, 'Male');
      }

      const kidsProg = db.prepare("SELECT id FROM programs WHERE program_code = 'PRG-KIDS-001' OR title = 'Kids English'").get() as any;
      const kidsProgId = kidsProg ? kidsProg.id : 1;

      const toeflProg = db.prepare("SELECT id FROM programs WHERE program_code = 'PRG-TOEFL-001' OR title = 'TOEFL Preparation'").get() as any;
      const toeflProgId = toeflProg ? toeflProg.id : 6;

      const pkgsCount = (db.prepare("SELECT COUNT(*) as count FROM packages").get() as any).count;
      if (pkgsCount === 0) {
          const mockPackages = [
              { program_id: toeflProgId, code: 'PKG-TOEFL-REG', name: 'TOEFL Regular', desc: 'Siswa regular TOEFL', duration: 3, unit: 'Months', price: 3000000, max: 15, status: 'ACTIVE' },
              { program_id: toeflProgId, code: 'PKG-TOEFL-INT', name: 'TOEFL Intensive', desc: 'Persiapan TOEFL Intensif', duration: 1, unit: 'Months', price: 4500000, max: 10, status: 'ACTIVE' },
              { program_id: toeflProgId, code: 'PKG-TOEFL-PVT', name: 'TOEFL Private', desc: 'Bimbingan 1-on-1 TOEFL privat.', duration: 1, unit: 'Months', price: 7000000, max: 1, status: 'ACTIVE' },
              { program_id: kidsProgId, code: 'PKG-KIDS-REG', name: 'Kids Regular', desc: 'Kelas reguler Kids', duration: 3, unit: 'Months', price: 1500000, max: 20, status: 'ACTIVE' },
              { program_id: kidsProgId, code: 'PKG-KIDS-PRE', name: 'Kids Premium', desc: 'Kelas premium Kids dengan storytelling.', duration: 6, unit: 'Months', price: 2500000, max: 12, status: 'ACTIVE' }
          ];
          const insertPkg = db.prepare(`
              INSERT INTO packages (program_id, package_code, package_name, description, duration, duration_unit, price, max_students, status)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);
          for (const p of mockPackages) {
              insertPkg.run(p.program_id, p.code, p.name, p.desc, p.duration, p.unit, p.price, p.max, p.status);
          }
          console.log("Seeded mock packages.");
      }

      const enrollsCount = (db.prepare("SELECT COUNT(*) as count FROM enrollments").get() as any).count;
      if (enrollsCount === 0) {
          const toeflRegPkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-TOEFL-REG'").get() as any;
          const kidsPrePkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-KIDS-PRE'").get() as any;

          if (toeflRegPkg && kidsPrePkg) {
              db.prepare(`
                  INSERT INTO enrollments (user_id, package_id, enrollment_code, status, notes)
                  VALUES (?, ?, 'ENR-TOEFL-001', 'ACTIVE', 'Siswa regular TOEFL mendaftar via transfer.')
              `).run(kinanti.id, toeflRegPkg.id);

              db.prepare(`
                  INSERT INTO enrollments (user_id, package_id, enrollment_code, status, notes)
                  VALUES (?, ?, 'ENR-KIDS-001', 'PENDING', 'Siswa premium Kids menunggu review pembayaran.')
              `).run(galuh.id, kidsPrePkg.id);
              
              console.log("Seeded mock enrollments.");
          }
      }

      const classesCount = (db.prepare("SELECT COUNT(*) as count FROM classes").get() as any).count;
      if (classesCount === 0) {
          const insertClass = db.prepare(`
              INSERT INTO classes (class_code, class_name, program_id, teacher_name, capacity, status)
              VALUES (?, ?, ?, ?, ?, ?)
          `);
          insertClass.run('CLS-KIDS-A', 'Kids A', kidsProgId, 'Teacher Demo', 20, 'ACTIVE');
          insertClass.run('CLS-KIDS-B', 'Kids B', kidsProgId, 'Teacher Demo', 20, 'ACTIVE');
          insertClass.run('CLS-TOEFL-WE', 'TOEFL Weekend', toeflProgId, 'Teacher Demo', 15, 'ACTIVE');
          console.log("Seeded mock classes.");
      }

      const subsCount = (db.prepare("SELECT COUNT(*) as count FROM subscriptions").get() as any).count;
      if (subsCount === 0) {
          const toeflRegPkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-TOEFL-REG'").get() as any;
          const kidsPrePkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-KIDS-PRE'").get() as any;

          if (toeflRegPkg && kidsPrePkg) {
              const d3 = new Date(); d3.setMonth(d3.getMonth() + 3);
              const d6 = new Date(); d6.setMonth(d6.getMonth() + 6);

              db.prepare(`
                  INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status)
                  VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'ACTIVE')
              `).run(kinanti.id, toeflRegPkg.id, d3.toISOString());

              db.prepare(`
                  INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status)
                  VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'PENDING')
              `).run(galuh.id, kidsPrePkg.id, d6.toISOString());

              console.log("Seeded mock subscriptions.");
          }
      }

      const payCount = (db.prepare("SELECT COUNT(*) as count FROM payments").get() as any).count;
      if (payCount === 0) {
          const toeflRegPkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-TOEFL-REG'").get() as any;
          const kidsPrePkg = db.prepare("SELECT id FROM packages WHERE package_code = 'PKG-KIDS-PRE'").get() as any;

          if (toeflRegPkg && kidsPrePkg) {
              db.prepare(`
                  INSERT INTO payments (invoice_number, user_id, package_id, amount, proof_image, status)
                  VALUES ('INV-0001', ?, ?, 3000000.0, '/uploads/proofs/inv-0001.jpg', 'PAID')
              `).run(kinanti.id, toeflRegPkg.id);

              db.prepare(`
                  INSERT INTO payments (invoice_number, user_id, package_id, amount, proof_image, status)
                  VALUES ('INV-0002', ?, ?, 2500000.0, '/uploads/proofs/inv-0002.jpg', 'PENDING')
              `).run(galuh.id, kidsPrePkg.id);

              console.log("Seeded mock payments.");
          }
      }
  } catch (err) {
      console.warn("Seeding warn for MVP modules: ", err);
  }

  app.use(express.json({ limit: "15mb" }));
  app.use("/uploads", express.static(uploadsDir));
  app.use("/storage", express.static(storageDir));

  // Helper for security (Audit Logs)
  function logAuditEvent(userId: number | null, action: string, details: string) {
      db.prepare("INSERT INTO audit_logs (user_id, event, details, created_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)").run(userId, action, details);
  }

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/admin/dashboard", (req, res) => {
      try {
          const total = db.prepare("SELECT count(*) as count FROM users").get() as any;
          const completed = db.prepare("SELECT count(*) as count FROM users WHERE profile_completion_percentage = 100").get() as any;
          const incomplete = db.prepare("SELECT count(*) as count FROM users WHERE profile_completion_percentage < 100").get() as any;
          const verified = db.prepare("SELECT count(*) as count FROM users WHERE is_verified = 1").get() as any;
          const pending = db.prepare("SELECT count(*) as count FROM users WHERE status = 'PENDING_VERIFICATION'").get() as any;

          // Users by role
          const rolesData = db.prepare("SELECT role, COUNT(*) as count FROM users GROUP BY role").all() as any[];
          const byRole: Record<string, number> = {};
          rolesData.forEach(row => {
              const r = row.role || "ROLE_STUDENT";
              byRole[r] = (byRole[r] || 0) + row.count;
          });

          // Recent registrants
          const recent = db.prepare(`
              SELECT id, full_name, email, whatsapp, role, profile_completion_percentage, status, created_at 
              FROM users 
              ORDER BY id DESC 
              LIMIT 5
          `).all();

          res.json({
              total: total.count,
              completed: completed.count,
              incomplete: incomplete.count,
              verified: verified.count,
              pending: pending.count,
              byRole,
              recent
          });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // User Management MVP API Routes
  app.get("/api/users", (req, res) => {
      try {
          const { search, role, status } = req.query;
          let query = "SELECT id, email, whatsapp, full_name, is_verified, status, profile_completion_percentage, created_at, role FROM users WHERE 1=1";
          const params: any[] = [];
          
          if (search) {
              query += " AND (full_name LIKE ? OR email LIKE ? OR whatsapp LIKE ?)";
              const searchWild = `%${search}%`;
              params.push(searchWild, searchWild, searchWild);
          }
          if (role) {
              query += " AND role = ?";
              params.push(role);
          }
          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          
          query += " ORDER BY id DESC";
          const users = db.prepare(query).all(...params);
          res.json(users);
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/users/:id", (req, res) => {
      try {
          const { id } = req.params;
          const user = db.prepare("SELECT id, email, whatsapp, full_name, is_verified, status, profile_completion_percentage, created_at, role FROM users WHERE id = ?").get(id) as any;
          if (!user) {
              return res.status(404).json({ error: "User not found" });
          }
          
          const profile = db.prepare("SELECT birth_date, gender, profile_photo_path, photo_status, photo_uploaded_at, photo_updated_at FROM user_profiles WHERE user_id = ?").get(id) || null;
          const academic = db.prepare("SELECT latest_education, institution, major FROM user_academic WHERE user_id = ?").get(id) || null;
          const guardian = db.prepare("SELECT name, relationship, whatsapp FROM user_guardians WHERE user_id = ?").get(id) || null;
          const address = db.prepare("SELECT street, city, province, postal_code FROM user_addresses WHERE user_id = ?").get(id) || null;
          
          res.json({
              user,
              profile,
              academic,
              guardian,
              address
          });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/users/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { full_name, email, whatsapp, role, status } = req.body;
          
          db.prepare(`
              UPDATE users 
              SET full_name = ?, email = ?, whatsapp = ?, role = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(full_name, email, whatsapp, role || 'ROLE_STUDENT', status || 'ACTIVE', id);
          
          logAuditEvent(Number(id), 'ADMIN_UPDATE_USER', `Admin updated user options: ${JSON.stringify({full_name, email, whatsapp, role, status})}`);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/users", async (req, res) => {
      try {
          const { full_name, email, whatsapp, password, role, status } = req.body;
          if (!full_name || !email || !whatsapp || !password) {
              return res.status(400).json({ error: "Missing required fields (full_name, email, whatsapp, password)" });
          }
          
          // Check if exists
          const existing = db.prepare("SELECT id FROM users WHERE email = ? OR whatsapp = ?").get(email, whatsapp);
          if (existing) {
              return res.status(400).json({ error: "User with this email or WhatsApp number already exists." });
          }

          const passwordHash = await bcrypt.hash(password, 10);
          const result = db.prepare(`
              INSERT INTO users (email, whatsapp, password_hash, full_name, status, role, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(email, whatsapp, passwordHash, full_name, status || 'ACTIVE', role || 'ROLE_STUDENT');
          
          const userId = result.lastInsertRowid;
          logAuditEvent(Number(userId), 'ADMIN_CREATE_USER', `Admin created a new user with role: ${role}`);
          res.json({ success: true, id: userId });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/users/:id", (req, res) => {
      try {
          const { id } = req.params;
          // Delete auxiliary records to standardise clean audit transitions
          db.prepare("DELETE FROM user_profiles WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM user_academic WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM user_guardians WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM user_addresses WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM user_sessions WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM verification_tokens WHERE user_id = ?").run(id);
          db.prepare("DELETE FROM audit_logs WHERE user_id = ?").run(id);
          
          db.prepare("DELETE FROM users WHERE id = ?").run(id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // Program CRUD Routes
  app.get("/api/programs", (req, res) => {
      try {
          const { search, category, status } = req.query;
          let query = "SELECT * FROM programs WHERE deleted_at IS NULL";
          const params: any[] = [];
          
          if (search) {
              query += " AND (title LIKE ? OR program_code LIKE ?)";
              params.push(`%${search}%`, `%${search}%`);
          }
          if (category) {
              query += " AND category = ?";
              params.push(category);
          }
          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          
          query += " ORDER BY id DESC";
          const programs = db.prepare(query).all(...params);
          res.json(programs);
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/programs/:id", (req, res) => {
      try {
          const { id } = req.params;
          const program = db.prepare("SELECT * FROM programs WHERE id = ? AND deleted_at IS NULL").get(id);
          if (!program) {
              return res.status(404).json({ error: "Program tidak ditemukan" });
          }
          res.json(program);
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/programs", (req, res) => {
      try {
          const { 
              program_code, title, slug, category, description_short, description_full, 
              duration, duration_unit, thumbnail, banner, price_reference, status 
          } = req.body;

          if (!program_code || !title || !slug || !category) {
              return res.status(400).json({ error: "Kolom kode program, judul, slug, dan kategori wajib diisi." });
          }

          // Check duplicate key
          const existing = db.prepare("SELECT id FROM programs WHERE program_code = ? AND deleted_at IS NULL").get(program_code);
          if (existing) {
              return res.status(400).json({ error: "Kode program sudah digunakan." });
          }

          const result = db.prepare(`
              INSERT INTO programs (
                  program_code, title, slug, category, description_short, description_full, 
                  duration, duration_unit, thumbnail, banner, price_reference, price, status, created_at, updated_at
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(
              program_code, title, slug, category, description_short, description_full, 
              duration, duration_unit, thumbnail, banner, price_reference || 0, price_reference || 0, status || 'DRAFT'
          );

          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/programs/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { 
              program_code, title, slug, category, description_short, description_full, 
              duration, duration_unit, thumbnail, banner, price_reference, status 
          } = req.body;

          if (!program_code || !title || !slug || !category) {
              return res.status(400).json({ error: "Kolom kode program, judul, slug, dan kategori wajib diisi." });
          }

          const existing = db.prepare("SELECT id FROM programs WHERE program_code = ? AND id != ? AND deleted_at IS NULL").get(program_code, id);
          if (existing) {
              return res.status(400).json({ error: "Kode program ini sudah digunakan oleh program lain." });
          }

          db.prepare(`
              UPDATE programs 
              SET program_code = ?, title = ?, slug = ?, category = ?, description_short = ?, description_full = ?, 
                  duration = ?, duration_unit = ?, thumbnail = ?, banner = ?, price_reference = ?, price = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(
              program_code, title, slug, category, description_short, description_full, 
              duration, duration_unit, thumbnail, banner, price_reference || 0, price_reference || 0, status, id
          );

          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/programs/:id", (req, res) => {
      try {
          const { id } = req.params;
          // Soft delete program
          db.prepare("UPDATE programs SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?").run(id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // Base64 Program Photo handler (Media Upload for Program thumbnails and banners)
  app.post("/api/programs/media", (req, res) => {
      try {
          const { image, prefix } = req.body;
          if (!image) {
              return res.status(400).json({ error: "No image content provided" });
          }

          const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
          if (!matches || matches.length !== 3) {
              return res.status(400).json({ error: "Format gambar tidak didukung/salah." });
          }

          const mimeType = matches[1];
          const base64Data = matches[2];
          const dataBuffer = Buffer.from(base64Data, 'base64');

          if (dataBuffer.length > 5 * 1024 * 1024) {
              return res.status(400).json({ error: "Ukuran gambar tidak boleh melebihi 5MB." });
          }

          let extension = "";
          if (mimeType === "image/png") extension = ".png";
          else if (mimeType === "image/jpeg" || mimeType === "image/jpg") extension = ".jpg";
          else if (mimeType === "image/webp") extension = ".webp";
          else {
              return res.status(400).json({ error: "Format tidak didukung. Gunakan PNG, JPG, JPEG, WEBP." });
          }

          const pref = prefix === 'banner' ? 'banner' : 'thumb';
          const filename = `prog_${pref}_${Date.now()}${extension}`;
          const filepath = path.join(process.cwd(), 'uploads', 'programs', filename);

          fs.writeFileSync(filepath, dataBuffer);

          const dbPath = `/uploads/programs/${filename}`;
          res.json({ success: true, path: dbPath });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    const { full_name, email, whatsapp, password } = req.body;
    
    // Validation
    if (!full_name || !email || !whatsapp || !password) {
        return res.status(400).json({ status: 'error', message: 'Missing fields' });
    }

    try {
        // Check exists
        const existing = db.prepare("SELECT id FROM users WHERE email = ? OR whatsapp = ?").get(email, whatsapp);
        if (existing) {
            return res.status(400).json({ status: 'error', message: 'User already exists' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);
        
        // Create user
        const stmt = db.prepare("INSERT INTO users (email, whatsapp, password_hash, full_name, status) VALUES (?, ?, ?, ?, 'PENDING_VERIFICATION')");
        const result = stmt.run(email, whatsapp, passwordHash, full_name);
        const userId = result.lastInsertRowid;

        // Create token
        const token = Math.random().toString(36).substring(2);
        const tokenHash = await bcrypt.hash(token, 10);
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        
        db.prepare("INSERT INTO verification_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)").run(userId, tokenHash, expiresAt);
        
        logAuditEvent(userId as number, 'REGISTER', 'User registered');

        res.json({ status: 'success', message: 'Account created', token }); 
    } catch (e) {
        res.status(500).json({ status: 'error', message: String(e) });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
        
        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({ status: 'error', message: 'Invalid credentials' });
        }
        
        if (user.status !== 'ACTIVE') {
            return res.status(401).json({ status: 'error', message: 'Account not active' });
        }

        const token = Math.random().toString(36).substring(2);
        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
        db.prepare("INSERT INTO user_sessions (user_id, session_token, expires_at) VALUES (?, ?, ?)").run(user.id, token, expiresAt);
        
        logAuditEvent(user.id, 'LOGIN', 'User logged in');
        
        res.json({ status: 'success', data: { token, profile_completion_percentage: user.profile_completion_percentage, role: user.role } });
    } catch (e) {
        res.status(500).json({ status: 'error', message: String(e) });
    }
  });


  // Profile API Routes
  const getUserIdFromToken = (token: string) => {
      const session = db.prepare("SELECT user_id FROM user_sessions WHERE session_token = ?").get(token) as any;
      return session ? session.user_id : null;
  };

  const updateCompletionPercentage = (userId: number) => {
      let completed = 0;
      if (db.prepare("SELECT 1 FROM user_profiles WHERE user_id = ?").get(userId)) completed += 25;
      if (db.prepare("SELECT 1 FROM user_academic WHERE user_id = ?").get(userId)) completed += 25;
      if (db.prepare("SELECT 1 FROM user_guardians WHERE user_id = ?").get(userId)) completed += 25;
      if (db.prepare("SELECT 1 FROM user_addresses WHERE user_id = ?").get(userId)) completed += 25;
      
      db.prepare("UPDATE users SET profile_completion_percentage = ? WHERE id = ?").run(completed, userId);
  };

  app.post("/api/profile/personal", (req, res) => {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ status: 'error', message: 'Unauthorized' });
      const userId = getUserIdFromToken(token);
      if (!userId) return res.status(401).json({ status: 'error', message: 'Unauthorized' });

      const { birth_date, gender } = req.body;
      db.prepare("INSERT INTO user_profiles (user_id, birth_date, gender) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET birth_date=excluded.birth_date, gender=excluded.gender").run(userId, birth_date, gender);
      
      updateCompletionPercentage(userId);
      res.json({ status: 'success' });
  });

  app.post("/api/profile/academic", (req, res) => {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ status: 'error', message: 'Unauthorized' });
      const userId = getUserIdFromToken(token);
      if (!userId) return res.status(401).json({ status: 'error', message: 'Unauthorized' });

      const { latest_education, institution, major } = req.body;
      db.prepare("INSERT INTO user_academic (user_id, latest_education, institution, major) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET latest_education=excluded.latest_education, institution=excluded.institution, major=excluded.major").run(userId, latest_education, institution, major);
      
      updateCompletionPercentage(userId);
      res.json({ status: 'success' });
  });

  app.post("/api/profile/guardian", (req, res) => {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ status: 'error', message: 'Unauthorized' });
      const userId = getUserIdFromToken(token);
      if (!userId) return res.status(401).json({ status: 'error', message: 'Unauthorized' });

      const { name, relationship, whatsapp } = req.body;
      db.prepare("INSERT INTO user_guardians (user_id, name, relationship, whatsapp) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET name=excluded.name, relationship=excluded.relationship, whatsapp=excluded.whatsapp").run(userId, name, relationship, whatsapp);
      
      updateCompletionPercentage(userId);
      res.json({ status: 'success' });
  });

  app.post("/api/profile/address", (req, res) => {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) return res.status(401).json({ status: 'error', message: 'Unauthorized' });
      const userId = getUserIdFromToken(token);
      if (!userId) return res.status(401).json({ status: 'error', message: 'Unauthorized' });

      const { street, city, province, postal_code } = req.body;
      db.prepare("INSERT INTO user_addresses (user_id, street, city, province, postal_code) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET street=excluded.street, city=excluded.city, province=excluded.province, postal_code=excluded.postal_code").run(userId, street, city, province, postal_code);
      
      updateCompletionPercentage(userId);
      res.json({ status: 'success' });
  });

  // GET /api/profile - current user data
  app.get("/api/profile", (req, res) => {
      try {
          const token = req.headers.authorization?.split(' ')[1];
          if (!token) return res.status(401).json({ error: 'Unauthorized' });
          const userId = getUserIdFromToken(token);
          if (!userId) return res.status(401).json({ error: 'Unauthorized' });

          const user = db.prepare("SELECT id, email, whatsapp, full_name, is_verified, status, profile_completion_percentage, created_at, role FROM users WHERE id = ?").get(userId) as any;
          if (!user) {
              return res.status(404).json({ error: "User not found" });
          }
          
          const profile = db.prepare("SELECT birth_date, gender, profile_photo_path, photo_status, photo_uploaded_at, photo_updated_at FROM user_profiles WHERE user_id = ?").get(userId) || null;
          const academic = db.prepare("SELECT latest_education, institution, major FROM user_academic WHERE user_id = ?").get(userId) || null;
          const guardian = db.prepare("SELECT name, relationship, whatsapp FROM user_guardians WHERE user_id = ?").get(userId) || null;
          const address = db.prepare("SELECT street, city, province, postal_code FROM user_addresses WHERE user_id = ?").get(userId) || null;
          
          res.json({
              user,
              profile,
              academic,
              guardian,
              address
          });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // POST /api/profile/photo - self photo upload
  app.post("/api/profile/photo", (req, res) => {
      try {
          const token = req.headers.authorization?.split(' ')[1];
          if (!token) return res.status(401).json({ error: 'Unauthorized' });
          const userId = getUserIdFromToken(token);
          if (!userId) return res.status(401).json({ error: 'Unauthorized' });

          const { image } = req.body;
          if (!image) {
              return res.status(400).json({ error: "No image content provided" });
          }

          const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
          if (!matches || matches.length !== 3) {
              return res.status(400).json({ error: "Invalid image format. Must be a valid Base64 Data URI" });
          }

          const mimeType = matches[1];
          const base64Data = matches[2];
          const dataBuffer = Buffer.from(base64Data, 'base64');

          if (dataBuffer.length > 2 * 1024 * 1024) {
              return res.status(400).json({ error: "Image file size exceeds limit of 2MB" });
          }

          let extension = "";
          if (mimeType === "image/png") extension = ".png";
          else if (mimeType === "image/jpeg" || mimeType === "image/jpg") extension = ".jpg";
          else if (mimeType === "image/webp") extension = ".webp";
          else {
              return res.status(400).json({ error: "Unsupported image format. Allowed: PNG, JPG, JPEG, WEBP" });
          }

          const filename = `profile_user_${userId}_${Date.now()}${extension}`;
          const filepath = path.join(profilesDir, filename);

          fs.writeFileSync(filepath, dataBuffer);

          const profileExists = db.prepare("SELECT 1 FROM user_profiles WHERE user_id = ?").get(userId);
          if (!profileExists) {
              db.prepare("INSERT INTO user_profiles (user_id, photo_status) VALUES (?, 'APPROVED')").run(userId);
          }

          const dbPath = `/uploads/profiles/${filename}`;
          db.prepare(`
              UPDATE user_profiles 
              SET profile_photo_path = ?, photo_status = 'APPROVED', photo_uploaded_at = CURRENT_TIMESTAMP, photo_updated_at = CURRENT_TIMESTAMP
              WHERE user_id = ?
          `).run(dbPath, userId);

          logAuditEvent(Number(userId), 'PHOTO_UPLOAD', `Uploaded profile photo for self`);

          res.json({ success: true, path: dbPath });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // POST /api/users/:id/photo - admin upload for specific user ID
  app.post("/api/users/:id/photo", (req, res) => {
      try {
          const { id } = req.params;
          const { image } = req.body;
          if (!image) {
              return res.status(400).json({ error: "No image content provided" });
          }

          const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
          if (!matches || matches.length !== 3) {
              return res.status(400).json({ error: "Invalid image format. Must be a valid Base64 Data URI" });
          }

          const mimeType = matches[1];
          const base64Data = matches[2];
          const dataBuffer = Buffer.from(base64Data, 'base64');

          if (dataBuffer.length > 2 * 1024 * 1024) {
              return res.status(400).json({ error: "Image file size exceeds limit of 2MB" });
          }

          let extension = "";
          if (mimeType === "image/png") extension = ".png";
          else if (mimeType === "image/jpeg" || mimeType === "image/jpg") extension = ".jpg";
          else if (mimeType === "image/webp") extension = ".webp";
          else {
              return res.status(400).json({ error: "Unsupported image format. Allowed: PNG, JPG, JPEG, WEBP" });
          }

          const filename = `profile_user_${id}_${Date.now()}${extension}`;
          const filepath = path.join(profilesDir, filename);

          fs.writeFileSync(filepath, dataBuffer);

          const profileExists = db.prepare("SELECT 1 FROM user_profiles WHERE user_id = ?").get(id);
          if (!profileExists) {
              db.prepare("INSERT INTO user_profiles (user_id, photo_status) VALUES (?, 'APPROVED')").run(id);
          }

          const dbPath = `/uploads/profiles/${filename}`;
          db.prepare(`
              UPDATE user_profiles 
              SET profile_photo_path = ?, photo_status = 'APPROVED', photo_uploaded_at = CURRENT_TIMESTAMP, photo_updated_at = CURRENT_TIMESTAMP
              WHERE user_id = ?
          `).run(dbPath, id);

          logAuditEvent(Number(id), 'PHOTO_UPDATE', `Admin uploaded profile photo for user ID ${id}`);

          res.json({ success: true, path: dbPath });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // DELETE /api/users/:id/photo - admin or user delete profile photo
  app.delete("/api/users/:id/photo", (req, res) => {
      try {
          const { id } = req.params;
          const profile = db.prepare("SELECT profile_photo_path FROM user_profiles WHERE user_id = ?").get(id) as any;
          
          if (profile && profile.profile_photo_path) {
              const relativePath = profile.profile_photo_path;
              const absolutePath = path.join(process.cwd(), relativePath.startsWith('/') ? relativePath.substring(1) : relativePath);
              if (fs.existsSync(absolutePath)) {
                  try {
                      fs.unlinkSync(absolutePath);
                  } catch (fsErr) {
                      console.warn("Could not delete from disk:", fsErr);
                  }
              }
          }

          db.prepare(`
              UPDATE user_profiles 
              SET profile_photo_path = NULL, photo_status = 'NONE', photo_uploaded_at = NULL, photo_updated_at = CURRENT_TIMESTAMP
              WHERE user_id = ?
          `).run(id);

          logAuditEvent(Number(id), 'PHOTO_DELETE', `Deleted profile photo for user ID ${id}`);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // POST /api/users/:id/photo/status - approve / reject a profile photo
  app.post("/api/users/:id/photo/status", (req, res) => {
      try {
          const { id } = req.params;
          const { status } = req.body; // 'APPROVED' or 'REJECTED'
          if (!['APPROVED', 'REJECTED', 'PENDING_REVIEW', 'NONE'].includes(status)) {
              return res.status(400).json({ error: "Invalid status value" });
          }

          db.prepare(`
              UPDATE user_profiles 
              SET photo_status = ?, photo_updated_at = CURRENT_TIMESTAMP
              WHERE user_id = ?
          `).run(status, id);

          const eventName = status === 'APPROVED' ? 'PHOTO_APPROVED' : 'PHOTO_REJECTED';
          logAuditEvent(Number(id), eventName, `Admin updated user photo status to ${status}`);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // ==========================================
  // CONTENT DOMAIN MVP - REST BACKEND SERVICES
  // ==========================================

  // POST /api/content/media - Base64 Image Upload to storage/content/:preset
  app.post("/api/content/media", (req, res) => {
      try {
          const { image, preset } = req.body; // preset: 'gallery', 'articles', 'testimonials'
          if (!image) {
              return res.status(400).json({ error: "No image content provided" });
          }

          const targetPreset = ['gallery', 'articles', 'testimonials'].includes(preset) ? preset : 'gallery';

          const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
          if (!matches || matches.length !== 3) {
              return res.status(400).json({ error: "Format gambar tidak didukung atau salah." });
          }

          const mimeType = matches[1];
          const base64Data = matches[2];
          const dataBuffer = Buffer.from(base64Data, 'base64');

          if (dataBuffer.length > 5 * 1024 * 1024) {
              return res.status(400).json({ error: "Ukuran gambar tidak boleh melebihi 5MB." });
          }

          let extension = "";
          if (mimeType === "image/png") extension = ".png";
          else if (mimeType === "image/jpeg" || mimeType === "image/jpg") extension = ".jpg";
          else if (mimeType === "image/webp") extension = ".webp";
          else {
              return res.status(400).json({ error: "Format tidak didukung. Gunakan PNG, JPG, JPEG, atau WEBP." });
          }

          const filename = `content_${targetPreset}_${Date.now()}${extension}`;
          const filepath = path.join(process.cwd(), 'storage', 'content', targetPreset, filename);

          fs.writeFileSync(filepath, dataBuffer);

          const dbPath = `/storage/content/${targetPreset}/${filename}`;
          res.json({ success: true, path: dbPath });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // TESTIMONIALS CRUD
  app.get("/api/testimonials", (req, res) => {
      try {
          const { status, is_featured, search } = req.query;
          let query = "SELECT * FROM testimonials WHERE 1=1";
          const params: any[] = [];

          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          if (is_featured !== undefined) {
              query += " AND is_featured = ?";
              params.push(Number(is_featured));
          }
          if (search) {
              query += " AND (user_name LIKE ? OR testimonial_text LIKE ? OR user_role LIKE ?)";
              params.push(`%${search}%`, `%${search}%`, `%${search}%`);
          }

          query += " ORDER BY id DESC";
          const list = db.prepare(query).all(...params);
          res.json({ success: true, count: list.length, data: list });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/testimonials/:id", (req, res) => {
      try {
          const item = db.prepare("SELECT * FROM testimonials WHERE id = ?").get(req.params.id);
          if (!item) return res.status(404).json({ error: "Testimonial not found" });
          res.json({ success: true, data: item });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/testimonials", (req, res) => {
      try {
          const { user_name, user_role, photo, testimonial_text, rating, is_featured, status } = req.body;
          if (!user_name || !testimonial_text) {
              return res.status(400).json({ error: "Nama user dan isi testimoni wajib diisi." });
          }
          const result = db.prepare(`
              INSERT INTO testimonials (user_name, user_role, photo, testimonial_text, rating, is_featured, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(
              user_name, 
              user_role || '', 
              photo || '', 
              testimonial_text, 
              Number(rating !== undefined ? rating : 5), 
              Number(is_featured ? 1 : 0), 
              status || 'DRAFT'
          );
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/testimonials/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { user_name, user_role, photo, testimonial_text, rating, is_featured, status } = req.body;
          if (!user_name || !testimonial_text) {
              return res.status(400).json({ error: "Nama user dan isi testimoni wajib diisi." });
          }
          db.prepare(`
              UPDATE testimonials 
              SET user_name = ?, user_role = ?, photo = ?, testimonial_text = ?, rating = ?, is_featured = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(
              user_name, 
              user_role || '', 
              photo || '', 
              testimonial_text, 
              Number(rating !== undefined ? rating : 5), 
              Number(is_featured ? 1 : 0), 
              status, 
              id
          );
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/testimonials/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM testimonials WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // FAQs CRUD
  app.get("/api/faqs", (req, res) => {
      try {
          const { status, search } = req.query;
          let query = "SELECT * FROM faqs WHERE 1=1";
          const params: any[] = [];

          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          if (search) {
              query += " AND (question LIKE ? OR answer LIKE ?)";
              params.push(`%${search}%`, `%${search}%`);
          }

          query += " ORDER BY sort_order ASC, id DESC";
          const list = db.prepare(query).all(...params);
          res.json({ success: true, count: list.length, data: list });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/faqs/:id", (req, res) => {
      try {
          const item = db.prepare("SELECT * FROM faqs WHERE id = ?").get(req.params.id);
          if (!item) return res.status(404).json({ error: "FAQ tidak ditemukan." });
          res.json({ success: true, data: item });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/faqs", (req, res) => {
      try {
          const { question, answer, sort_order, status } = req.body;
          if (!question || !answer) {
              return res.status(400).json({ error: "Pertanyaan dan jawaban wajib diisi." });
          }
          const result = db.prepare(`
              INSERT INTO faqs (question, answer, sort_order, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(question, answer, Number(sort_order || 0), status || 'DRAFT');
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/faqs/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { question, answer, sort_order, status } = req.body;
          if (!question || !answer) {
              return res.status(400).json({ error: "Pertanyaan dan jawaban wajib diisi." });
          }
          db.prepare(`
              UPDATE faqs 
              SET question = ?, answer = ?, sort_order = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(question, answer, Number(sort_order || 0), status, id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/faqs/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM faqs WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // ARTICLES CRUD
  app.get("/api/articles", (req, res) => {
      try {
          const { status, category, search } = req.query;
          let query = "SELECT * FROM articles WHERE 1=1";
          const params: any[] = [];

          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          if (category) {
              query += " AND category = ?";
              params.push(category);
          }
          if (search) {
              query += " AND (title LIKE ? OR excerpt LIKE ? OR content LIKE ? OR author LIKE ?)";
              params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
          }

          query += " ORDER BY id DESC";
          const list = db.prepare(query).all(...params);
          res.json({ success: true, count: list.length, data: list });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/articles/:id", (req, res) => {
      try {
          const item = db.prepare("SELECT * FROM articles WHERE id = ?").get(req.params.id);
          if (!item) return res.status(404).json({ error: "Artikel tidak ditemukan." });
          res.json({ success: true, data: item });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/articles/slug/:slug", (req, res) => {
      try {
          const item = db.prepare("SELECT * FROM articles WHERE slug = ?").get(req.params.slug);
          if (!item) return res.status(404).json({ error: "Artikel tidak ditemukan." });
          res.json({ success: true, data: item });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/articles", (req, res) => {
      try {
          let { title, slug, thumbnail, excerpt, content, author, category, status } = req.body;
          if (!title || !content) {
              return res.status(400).json({ error: "Judul dan isi artikel wajib diisi." });
          }
          if (!slug) {
              slug = title.toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, '')
                  .replace(/\s+/g, '-')
                  .replace(/-+/g, '-');
          }
          const existing = db.prepare("SELECT id FROM articles WHERE slug = ?").get(slug);
          if (existing) {
              slug = `${slug}-${Date.now().toString().slice(-4)}`;
          }

          const published_at = status === 'PUBLISHED' ? new Date().toISOString() : null;

          const result = db.prepare(`
              INSERT INTO articles (title, slug, thumbnail, excerpt, content, author, category, status, published_at, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(title, slug, thumbnail || '', excerpt || '', content, author || 'Admin', category || 'EDUCATION', status || 'DRAFT', published_at);
          
          res.json({ success: true, id: result.lastInsertRowid, slug });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/articles/:id", (req, res) => {
      try {
          const { id } = req.params;
          let { title, slug, thumbnail, excerpt, content, author, category, status } = req.body;
          if (!title || !content) {
              return res.status(400).json({ error: "Judul dan isi artikel wajib diisi." });
          }
          if (!slug) {
              slug = title.toLowerCase()
                  .replace(/[^a-z0-9\s-]/g, '')
                  .replace(/\s+/g, '-')
                  .replace(/-+/g, '-');
          }

          const existing = db.prepare("SELECT id FROM articles WHERE slug = ? AND id != ?").get(slug, id);
          if (existing) {
              slug = `${slug}-${Date.now().toString().slice(-4)}`;
          }

          const current = db.prepare("SELECT status, published_at FROM articles WHERE id = ?").get(id) as any;
          let published_at = current?.published_at;
          if (status === 'PUBLISHED' && (!published_at || current?.status !== 'PUBLISHED')) {
              published_at = new Date().toISOString();
          } else if (status !== 'PUBLISHED') {
              published_at = null;
          }

          db.prepare(`
              UPDATE articles 
              SET title = ?, slug = ?, thumbnail = ?, excerpt = ?, content = ?, author = ?, category = ?, status = ?, published_at = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(title, slug, thumbnail || '', excerpt || '', content, author || 'Admin', category || 'EDUCATION', status, published_at, id);
          
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/articles/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM articles WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // GALLERY CRUD
  app.get("/api/gallery", (req, res) => {
      try {
          const { status, category, search } = req.query;
          let query = "SELECT * FROM gallery WHERE 1=1";
          const params: any[] = [];

          if (status) {
              query += " AND status = ?";
              params.push(status);
          }
          if (category) {
              query += " AND gallery_category = ?";
              params.push(category);
          }
          if (search) {
              query += " AND (title LIKE ? OR description LIKE ?)";
              params.push(`%${search}%`, `%${search}%`);
          }

          query += " ORDER BY id DESC";
          const list = db.prepare(query).all(...params);
          res.json({ success: true, count: list.length, data: list });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/gallery/:id", (req, res) => {
      try {
          const item = db.prepare("SELECT * FROM gallery WHERE id = ?").get(req.params.id);
          if (!item) return res.status(404).json({ error: "Gallery item not found" });
          res.json({ success: true, data: item });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/gallery", (req, res) => {
      try {
          const { title, description, image, media_type, gallery_category, status } = req.body;
          if (!image) {
              return res.status(400).json({ error: "Gambar galeri wajib diunggah." });
          }
          const result = db.prepare(`
              INSERT INTO gallery (title, description, image, media_type, gallery_category, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(title || '', description || '', image, media_type || 'IMAGE', gallery_category || 'ACTIVITY', status || 'DRAFT');
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/gallery/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { title, description, image, media_type, gallery_category, status } = req.body;
          if (!image) {
              return res.status(400).json({ error: "Gambar galeri wajib diunggah." });
          }
          db.prepare(`
              UPDATE gallery 
              SET title = ?, description = ?, image = ?, media_type = ?, gallery_category = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(title || '', description || '', image, media_type || 'IMAGE', gallery_category || 'ACTIVITY', status, id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/gallery/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM gallery WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // CONTENT STATISTICS
  app.get("/api/content/statistics", (req, res) => {
      try {
          const articlesStats = db.prepare("SELECT COUNT(*) as count FROM articles").get() as any;
          const galleryStats = db.prepare("SELECT COUNT(*) as count FROM gallery").get() as any;
          const testimonialsStats = db.prepare("SELECT COUNT(*) as count FROM testimonials").get() as any;
          const faqsStats = db.prepare("SELECT COUNT(*) as count FROM faqs").get() as any;

          // Published calculations
          const publishedArticles = db.prepare("SELECT COUNT(*) as count FROM articles WHERE status = 'PUBLISHED'").get() as any;
          const publishedGallery = db.prepare("SELECT COUNT(*) as count FROM gallery WHERE status = 'PUBLISHED'").get() as any;
          const publishedTestimonials = db.prepare("SELECT COUNT(*) as count FROM testimonials WHERE status = 'PUBLISHED'").get() as any;
          const publishedFaqs = db.prepare("SELECT COUNT(*) as count FROM faqs WHERE status = 'PUBLISHED'").get() as any;

          // Draft calculations
          const draftArticles = db.prepare("SELECT COUNT(*) as count FROM articles WHERE status = 'DRAFT'").get() as any;
          const draftGallery = db.prepare("SELECT COUNT(*) as count FROM gallery WHERE status = 'DRAFT'").get() as any;
          const draftTestimonials = db.prepare("SELECT COUNT(*) as count FROM testimonials WHERE status = 'DRAFT'").get() as any;
          const draftFaqs = db.prepare("SELECT COUNT(*) as count FROM faqs WHERE status = 'DRAFT'").get() as any;

          // Fetch recent activity logs across content domains
          const recentArticles = db.prepare("SELECT id, title, category, status, created_at, 'article' as type FROM articles ORDER BY id DESC LIMIT 2").all();
          const recentGallery = db.prepare("SELECT id, title, gallery_category as category, status, created_at, 'gallery' as type FROM gallery ORDER BY id DESC LIMIT 2").all();
          const recentTestimonials = db.prepare("SELECT id, user_name as title, rating as category, status, created_at, 'testimonial' as type FROM testimonials ORDER BY id DESC LIMIT 2").all();
          const recentFaqs = db.prepare("SELECT id, question as title, sort_order as category, status, created_at, 'faq' as type FROM faqs ORDER BY id DESC LIMIT 2").all();

          // Combine and sort recent items
          const recentContent = [
              ...recentArticles,
              ...recentGallery,
              ...recentTestimonials,
              ...recentFaqs
          ].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 5);

          res.json({
              success: true,
              statistics: {
                  articlesCount: articlesStats.count,
                  galleryCount: galleryStats.count,
                  testimonialsCount: testimonialsStats.count,
                  faqsCount: faqsStats.count,
                  publishedCount: publishedArticles.count + publishedGallery.count + publishedTestimonials.count + publishedFaqs.count,
                  draftCount: draftArticles.count + draftGallery.count + draftTestimonials.count + draftFaqs.count
              },
              recentContent
          });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // =========================================================================
  // MVP SIDEBAR MODULES (Packages, Enrollments, Classes, Subscriptions, Payments, Settings)
  // =========================================================================

  // 1. DASHBOARD STATISTICS (CUSTOMIZED ROLE DASHBOARD REQ)
  app.get("/api/dashboard/statistics", (req, res) => {
      try {
          const totalUsers = db.prepare("SELECT COUNT(*) as count FROM users").get().count;
          const totalPrograms = db.prepare("SELECT COUNT(*) as count FROM programs WHERE deleted_at IS NULL").get().count;
          const totalPackages = db.prepare("SELECT COUNT(*) as count FROM packages").get().count;
          
          const totalEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments").get().count;
          const activeEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments WHERE status = 'ACTIVE'").get().count;
          const pendingEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments WHERE status = 'PENDING'").get().count;
          const completedEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments WHERE status = 'COMPLETED'").get().count;
          const cancelledEnrollments = db.prepare("SELECT COUNT(*) as count FROM enrollments WHERE status = 'CANCELLED'").get().count;

          const totalClasses = db.prepare("SELECT COUNT(*) as count FROM classes").get().count;
          const activeClasses = db.prepare("SELECT COUNT(*) as count FROM classes WHERE status = 'ACTIVE'").get().count;

          const totalSubscriptions = db.prepare("SELECT COUNT(*) as count FROM subscriptions").get().count;
          const activeSubscriptions = db.prepare("SELECT COUNT(*) as count FROM subscriptions WHERE status = 'ACTIVE'").get().count;
          const expiredSubscriptions = db.prepare("SELECT COUNT(*) as count FROM subscriptions WHERE status = 'EXPIRED'").get().count;
          const pendingSubscriptions = db.prepare("SELECT COUNT(*) as count FROM subscriptions WHERE status = 'PENDING'").get().count;

          const totalPayments = db.prepare("SELECT COUNT(*) as count FROM payments").get().count;
          const paidPayments = db.prepare("SELECT COUNT(*) as count FROM payments WHERE status = 'PAID'").get().count;
          const pendingPayments = db.prepare("SELECT COUNT(*) as count FROM payments WHERE status = 'PENDING'").get().count;
          const rejectedPayments = db.prepare("SELECT COUNT(*) as count FROM payments WHERE status = 'REJECTED'").get().count;
          
          const revRow = db.prepare("SELECT SUM(amount) as total FROM payments WHERE status = 'PAID'").get() as any;
          const revenueTotal = revRow && revRow.total ? revRow.total : 0;

          const totalArticles = db.prepare("SELECT COUNT(*) as count FROM articles").get().count;
          const totalGallery = db.prepare("SELECT COUNT(*) as count FROM gallery").get().count;
          const totalTestimonials = db.prepare("SELECT COUNT(*) as count FROM testimonials").get().count;
          const totalFaqs = db.prepare("SELECT COUNT(*) as count FROM faqs").get().count;

          res.json({
              success: true,
              data: {
                  users: { total: totalUsers },
                  programs: { total: totalPrograms },
                  packages: { total: totalPackages },
                  enrollments: {
                      total: totalEnrollments,
                      active: activeEnrollments,
                      pending: pendingEnrollments,
                      completed: completedEnrollments,
                      cancelled: cancelledEnrollments
                  },
                  classes: {
                      total: totalClasses,
                      active: activeClasses
                  },
                  subscriptions: {
                      total: totalSubscriptions,
                      active: activeSubscriptions,
                      expired: expiredSubscriptions,
                      pending: pendingSubscriptions
                  },
                  payments: {
                      total: totalPayments,
                      paid: paidPayments,
                      pending: pendingPayments,
                      rejected: rejectedPayments,
                      revenue: revenueTotal
                  },
                  cms: {
                      articles: totalArticles,
                      gallery: totalGallery,
                      testimonials: totalTestimonials,
                      faqs: totalFaqs
                  }
              }
          });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 2. PACKAGES API
  app.get("/api/packages", (req, res) => {
      try {
          const pkgs = db.prepare(`
              SELECT packages.*, programs.title as program_name, programs.program_code as program_code 
              FROM packages 
              LEFT JOIN programs ON packages.program_id = programs.id
              ORDER BY packages.id DESC
          `).all();
          res.json({ success: true, data: pkgs });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.get("/api/packages/:id", (req, res) => {
      try {
          const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(req.params.id);
          if (!pkg) return res.status(404).json({ error: "Package tidak ditemukan" });
          res.json({ success: true, data: pkg });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/packages", (req, res) => {
      try {
          const { program_id, package_code, package_name, description, duration, duration_unit, price, max_students, status } = req.body;
          if (!package_code || !package_name || !duration || !duration_unit || price === undefined) {
              return res.status(400).json({ error: "Kolom kode, nama, durasi, unit durasi, dan harga wajib diisi." });
          }
          const result = db.prepare(`
              INSERT INTO packages (program_id, package_code, package_name, description, duration, duration_unit, price, max_students, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(program_id || null, package_code, package_name, description || '', duration, duration_unit, price, max_students || null, status || 'ACTIVE');
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/packages/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { program_id, package_code, package_name, description, duration, duration_unit, price, max_students, status } = req.body;
          db.prepare(`
              UPDATE packages 
              SET program_id = ?, package_code = ?, package_name = ?, description = ?, duration = ?, duration_unit = ?, price = ?, max_students = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(program_id || null, package_code, package_name, description || '', duration, duration_unit, price, max_students || null, status, id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/packages/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM packages WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 3. ENROLLMENTS API
  app.get("/api/enrollments", (req, res) => {
      try {
          const enrollments = db.prepare(`
              SELECT enrollments.*, users.full_name as student_name, users.email as student_email, users.whatsapp as student_whatsapp, packages.package_name, packages.package_code 
              FROM enrollments 
              LEFT JOIN users ON enrollments.user_id = users.id 
              LEFT JOIN packages ON enrollments.package_id = packages.id
              ORDER BY enrollments.id DESC
          `).all();
          res.json({ success: true, data: enrollments });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/enrollments", (req, res) => {
      try {
          const { user_id, package_id, enrollment_code, status, notes } = req.body;
          if (!user_id || !package_id) {
              return res.status(400).json({ error: "Siswa dan Paket wajib dipilih." });
          }
          const code = enrollment_code || `ENR-${Date.now().toString().slice(-6)}`;
          const result = db.prepare(`
              INSERT INTO enrollments (user_id, package_id, enrollment_code, status, notes, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(user_id, package_id, code, status || 'PENDING', notes || '');

          // If status is immediately set to ACTIVE, automatically activate subscription!
          if (status === 'ACTIVE') {
              const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(package_id) as any;
              if (pkg) {
                  const end = new Date();
                  if (pkg.duration_unit === 'Months') end.setMonth(end.getMonth() + pkg.duration);
                  else if (pkg.duration_unit === 'Days') end.setDate(end.getDate() + pkg.duration);
                  else end.setMonth(end.getMonth() + 1); // standard default fallback

                  // insert active subscription
                  db.prepare(`
                      INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status, created_at, updated_at)
                      VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                  `).run(user_id, package_id, end.toISOString());
              }
          }

          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/enrollments/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { user_id, package_id, enrollment_code, status, notes } = req.body;
          
          // Get original status
          const original = db.prepare("SELECT * FROM enrollments WHERE id = ?").get(id) as any;

          db.prepare(`
              UPDATE enrollments 
              SET user_id = ?, package_id = ?, enrollment_code = ?, status = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(user_id, package_id, enrollment_code, status, notes || '', id);

          // Work flow connection: if the enrollment is updated to ACTIVE, activate associated subscription dynamically!
          if (status === 'ACTIVE' && original && original.status !== 'ACTIVE') {
              const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(package_id) as any;
              if (pkg) {
                  const end = new Date();
                  if (pkg.duration_unit === 'Months') end.setMonth(end.getMonth() + pkg.duration);
                  else if (pkg.duration_unit === 'Days') end.setDate(end.getDate() + pkg.duration);
                  else end.setMonth(end.getMonth() + 1);

                  // Update or Insert subscriptions
                  const existSub = db.prepare("SELECT id FROM subscriptions WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (existSub) {
                      db.prepare(`
                          UPDATE subscriptions 
                          SET status = 'ACTIVE', start_date = CURRENT_TIMESTAMP, end_date = ?, updated_at = CURRENT_TIMESTAMP
                          WHERE id = ?
                      `).run(end.toISOString(), existSub.id);
                  } else {
                      db.prepare(`
                          INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status, created_at, updated_at)
                          VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(user_id, package_id, end.toISOString());
                  }

                  // Also check if paid, make sure there's at least an active invoice
                  const existPay = db.prepare("SELECT id FROM payments WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (!existPay) {
                      db.prepare(`
                          INSERT INTO payments (invoice_number, user_id, package_id, amount, status, created_at, updated_at)
                          VALUES (?, ?, ?, ?, 'PAID', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(`INV-AUTO-${Date.now().toString().slice(-4)}`, user_id, package_id, pkg.price);
                  }
              }
          }
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/enrollments/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM enrollments WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 4. CLASSES API
  app.get("/api/classes", (req, res) => {
      try {
          const classes = db.prepare(`
              SELECT classes.*, programs.title as program_name 
              FROM classes 
              LEFT JOIN programs ON classes.program_id = programs.id
              ORDER BY classes.id DESC
          `).all();
          res.json({ success: true, data: classes });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/classes", (req, res) => {
      try {
          const { class_code, class_name, program_id, teacher_name, capacity, status } = req.body;
          if (!class_code || !class_name || !program_id || !teacher_name || !capacity) {
              return res.status(400).json({ error: "Kolom kode, nama kelas, program, pengajar, dan kapasitas wajib diisi." });
          }
          const result = db.prepare(`
              INSERT INTO classes (class_code, class_name, program_id, teacher_name, capacity, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(class_code, class_name, program_id, teacher_name, capacity, status || 'ACTIVE');
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/classes/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { class_code, class_name, program_id, teacher_name, capacity, status } = req.body;
          db.prepare(`
              UPDATE classes 
              SET class_code = ?, class_name = ?, program_id = ?, teacher_name = ?, capacity = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(class_code, class_name, program_id, teacher_name, capacity, status, id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/classes/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM classes WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 5. SUBSCRIPTIONS API
  app.get("/api/subscriptions", (req, res) => {
      try {
          const subscriptions = db.prepare(`
              SELECT subscriptions.*, users.full_name as student_name, users.email as student_email, packages.package_name, packages.package_code 
              FROM subscriptions 
              LEFT JOIN users ON subscriptions.user_id = users.id 
              LEFT JOIN packages ON subscriptions.package_id = packages.id
              ORDER BY subscriptions.id DESC
          `).all();
          res.json({ success: true, data: subscriptions });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/subscriptions", (req, res) => {
      try {
          const { user_id, package_id, start_date, end_date, status } = req.body;
          if (!user_id || !package_id || !end_date) {
              return res.status(400).json({ error: "Siswa, Paket, dan Tanggal Berakhir wajib diisi." });
          }
          const result = db.prepare(`
              INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(user_id, package_id, start_date || new Date().toISOString(), end_date, status || 'ACTIVE');
          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/subscriptions/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { user_id, package_id, start_date, end_date, status } = req.body;
          db.prepare(`
              UPDATE subscriptions 
              SET user_id = ?, package_id = ?, start_date = ?, end_date = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(user_id, package_id, start_date, end_date, status, id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/subscriptions/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM subscriptions WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 6. PAYMENTS API WITH SEAMLESS TRIGGERS
  app.get("/api/payments", (req, res) => {
      try {
          const payments = db.prepare(`
              SELECT payments.*, users.full_name as student_name, users.email as student_email, packages.package_name, packages.price as package_price
              FROM payments 
              LEFT JOIN users ON payments.user_id = users.id 
              LEFT JOIN packages ON payments.package_id = packages.id
              ORDER BY payments.id DESC
          `).all();
          res.json({ success: true, data: payments });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/payments", (req, res) => {
      try {
          const { invoice_number, user_id, package_id, amount, proof_image, status } = req.body;
          if (!user_id || !package_id || !amount) {
              return res.status(400).json({ error: "Siswa, Paket, dan Nominal wajib diisi." });
          }
          const inv = invoice_number || `INV-${Date.now().toString().slice(-6)}`;
          const result = db.prepare(`
              INSERT INTO payments (invoice_number, user_id, package_id, amount, proof_image, status, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
          `).run(inv, user_id, package_id, amount, proof_image || '', status || 'PENDING');

          // Trigger pipeline if PAID immediately
          if (status === 'PAID') {
              const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(package_id) as any;
              if (pkg) {
                  // Activate enrollment
                  const enroll = db.prepare("SELECT id FROM enrollments WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (enroll) {
                      db.prepare("UPDATE enrollments SET status = 'ACTIVE', updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(enroll.id);
                  } else {
                      db.prepare(`
                          INSERT INTO enrollments (user_id, package_id, enrollment_code, status, notes, created_at, updated_at)
                          VALUES (?, ?, ?, 'ACTIVE', 'Auto activated via paid invoice', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(user_id, package_id, `ENR-${Date.now().toString().slice(-6)}`);
                  }

                  // Active subscription
                  const end = new Date();
                  if (pkg.duration_unit === 'Months') end.setMonth(end.getMonth() + pkg.duration);
                  else if (pkg.duration_unit === 'Days') end.setDate(end.getDate() + pkg.duration);
                  else end.setMonth(end.getMonth() + 1);

                  const sub = db.prepare("SELECT id FROM subscriptions WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (sub) {
                      db.prepare(`
                          UPDATE subscriptions 
                          SET status = 'ACTIVE', start_date = CURRENT_TIMESTAMP, end_date = ?, updated_at = CURRENT_TIMESTAMP
                          where id = ?
                      `).run(end.toISOString(), sub.id);
                  } else {
                      db.prepare(`
                          INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status, created_at, updated_at)
                          VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(user_id, package_id, end.toISOString());
                  }
              }
          }

          res.json({ success: true, id: result.lastInsertRowid });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.put("/api/payments/:id", (req, res) => {
      try {
          const { id } = req.params;
          const { invoice_number, user_id, package_id, amount, proof_image, status } = req.body;
          
          db.prepare(`
              UPDATE payments 
              SET invoice_number = ?, user_id = ?, package_id = ?, amount = ?, proof_image = ?, status = ?, updated_at = CURRENT_TIMESTAMP
              WHERE id = ?
          `).run(invoice_number, user_id, package_id, amount, proof_image || '', status, id);

          // Flow Trigger: If payment status successfully changes to PAID, activate corresponding enrollment and active subscription seamlessly.
          if (status === 'PAID') {
              const pkg = db.prepare("SELECT * FROM packages WHERE id = ?").get(package_id) as any;
              if (pkg) {
                  // Activate enrollment
                  const enroll = db.prepare("SELECT id FROM enrollments WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (enroll) {
                      db.prepare("UPDATE enrollments SET status = 'ACTIVE', updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(enroll.id);
                  } else {
                      db.prepare(`
                          INSERT INTO enrollments (user_id, package_id, enrollment_code, status, notes, created_at, updated_at)
                          VALUES (?, ?, ?, 'ACTIVE', 'Auto activated via verification of paid invoice', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(user_id, package_id, `ENR-${Date.now().toString().slice(-6)}`);
                  }

                  // Active subscription
                  const end = new Date();
                  if (pkg.duration_unit === 'Months') end.setMonth(end.getMonth() + pkg.duration);
                  else if (pkg.duration_unit === 'Days') end.setDate(end.getDate() + pkg.duration);
                  else end.setMonth(end.getMonth() + 1);

                  const sub = db.prepare("SELECT id FROM subscriptions WHERE user_id = ? AND package_id = ?").get(user_id, package_id) as any;
                  if (sub) {
                      db.prepare(`
                          UPDATE subscriptions 
                          SET status = 'ACTIVE', start_date = CURRENT_TIMESTAMP, end_date = ?, updated_at = CURRENT_TIMESTAMP
                          where id = ?
                      `).run(end.toISOString(), sub.id);
                  } else {
                      db.prepare(`
                          INSERT INTO subscriptions (user_id, package_id, start_date, end_date, status, created_at, updated_at)
                          VALUES (?, ?, CURRENT_TIMESTAMP, ?, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
                      `).run(user_id, package_id, end.toISOString());
                  }
              }
          }

          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.delete("/api/payments/:id", (req, res) => {
      try {
          db.prepare("DELETE FROM payments WHERE id = ?").run(req.params.id);
          res.json({ success: true });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // 7. SYSTEM SETTINGS API
  app.get("/api/settings", (req, res) => {
      try {
          const settings = db.prepare("SELECT key, value FROM system_settings").all() as any[];
          const settingsMap: Record<string, string> = {};
          settings.forEach(s => {
              settingsMap[s.key] = s.value;
          });
          res.json({ success: true, data: settingsMap });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  app.post("/api/settings", (req, res) => {
      try {
          const settingsBody = req.body || {};
          const upsert = db.prepare(`
              INSERT INTO system_settings (key, value, updated_at) 
              VALUES (?, ?, CURRENT_TIMESTAMP)
              ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at
          `);
          
          const transact = db.transaction((settings: any) => {
              for (const [key, value] of Object.entries(settings)) {
                  upsert.run(key, String(value));
              }
          });
          
          transact(settingsBody);
          res.json({ success: true, message: "Settings updated successfully." });
      } catch (e) {
          res.status(500).json({ error: String(e) });
      }
  });

  // Vite middleware / SPA fallback
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
