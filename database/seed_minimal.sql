-- Seed Minimal Data

-- Payment Methods
INSERT INTO payment_methods (name, details) VALUES ('Manual Transfer', 'Transfer to BCA 1234567890');
INSERT INTO payment_methods (name, details) VALUES ('Midtrans', 'Payment Gateway');

-- Article Categories
INSERT INTO article_categories (name, slug) VALUES ('General', 'general');
INSERT INTO article_categories (name, slug) VALUES ('Course Update', 'course-update');

-- System Settings
INSERT INTO system_settings (key, value) VALUES ('site_name', 'English Learning Ecosystem');
INSERT INTO system_settings (key, value) VALUES ('contact_whatsapp', '+628123456789');
