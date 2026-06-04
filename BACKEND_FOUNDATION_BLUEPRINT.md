# BACKEND_FOUNDATION_BLUEPRINT.md

## Backend Foundation Blueprint

This blueprint outlines the architectural foundation for the backend engine, as authorized by the "SQLite First" and "Modular Architecture" governance policies.

### 1. Technology Stack
* **Language:** PHP Native (Minimalist approach for modularity)
* **Database:** SQLite (per policy)
* **Architecture:** Modular Architecture (Separation of concerns)

### 2. Core Modules
* **Authentication Engine:** User registration, login, email verification, password reset.
* **User Management:** Profile handling, completion status tracking, session management.
* **CMS Engine:** Dynamic management of branding, banners, menus, programs, gallery, articles, testimonials, FAQ.
* **Membership Engine:** Role and permission management, package purchase handling.

### 3. Database Schema Concept
* `users` (id, email, password_hash, full_name, whatsapp, is_verified, profile_complete)
* `user_profiles` (user_id, personal_data, academic_data, guardian_data, address_data)
* `cms_contents` (id, type, content_data, created_at, updated_at)
* `memberships` (id, user_id, tier, status)
* `payments` (id, user_id, amount, status, proof_url)

### 4. System Separation
* The backend engine operates strictly independently of the Moodle academic subsystem.
* Moodle integration is treated as a separate, downstream requirement.

---

END OF FILE
