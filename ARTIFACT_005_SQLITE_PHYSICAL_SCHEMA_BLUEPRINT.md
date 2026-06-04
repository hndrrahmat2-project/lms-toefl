# ARTIFACT_005_SQLITE_PHYSICAL_SCHEMA_BLUEPRINT.md

## SQLite Physical Schema Blueprint

This blueprint defines the physical database structure for the backend engine. It constitutes a blueprint for authorization only — **no SQL implementation is allowed from this document.**

### Domains & Tables Overview

#### 1. Identity
* **Table Name**: `users`
* **Purpose**: Store root identity information.
* **Columns**: `id`, `email`, `whatsapp`, `password_hash`, `full_name`, `is_verified`, `status`, `last_login_at`, `profile_completion_percentage`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `email` (unique), `whatsapp` (unique)
* **Audit Fields**: `created_at`, `updated_at`

#### 2. Authentication
* **Table Name**: `verification_tokens`
* **Purpose**: Manage email verification tokens.
* **Columns**: `id`, `user_id`, `token_hash`, `expires_at`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

* **Table Name**: `password_resets`
* **Purpose**: Manage password reset requests.
* **Columns**: `id`, `user_id`, `token_hash`, `expires_at`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

* **Table Name**: `user_sessions`
* **Purpose**: Manage active sessions.
* **Columns**: `id`, `user_id`, `session_token`, `expires_at`, `ip_address`, `user_agent`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

* **Table Name**: `login_logs`
* **Purpose**: Audit login attempts.
* **Columns**: `id`, `user_id`, `ip_address`, `status`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

#### 3. Profile
* **Table Name**: `user_profiles`
* **Purpose**: Basic profile data.
* **Columns**: `id`, `user_id`, `birth_date`, `gender`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: `user_id` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `user_academic`
* **Purpose**: Academic background information.
* **Columns**: `id`, `user_id`, `latest_education`, `institution`, `major`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: `user_id` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `user_addresses`
* **Purpose**: Detailed address information.
* **Columns**: `id`, `user_id`, `street`, `city`, `province`, `postal_code`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: `user_id` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `user_guardians`
* **Purpose**: Guardian contact/identity data.
* **Columns**: `id`, `user_id`, `name`, `relationship`, `whatsapp`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: `user_id` (unique)
* **Audit Fields**: `created_at`, `updated_at`

#### 4. Membership
* **Table Name**: `packages`
* **Purpose**: Define available membership/product packages.
* **Columns**: `id`, `name`, `slug`, `price`, `description`, `duration_days`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `slug` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `subscriptions`
* **Purpose**: Manage active subscriptions.
* **Columns**: `id`, `user_id`, `package_id`, `status`, `expires_at`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`, `package_id` -> `packages(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `subscription_logs`
* **Purpose**: History of subscription changes.
* **Columns**: `id`, `subscription_id`, `action`, `details`.
* **Primary Key**: `id`
* **Foreign Keys**: `subscription_id` -> `subscriptions(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

#### 5. CMS
* **Table Name**: `site_settings`
* **Purpose**: Global site configurations.
* **Columns**: `id`, `key`, `value`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `key` (unique)
* **Audit Fields**: `updated_at`

* **Table Name**: `menus`
* **Purpose**: Manage navigation menus.
* **Columns**: `id`, `label`, `url`, `parent_id`, `order`.
* **Primary Key**: `id`
* **Foreign Keys**: `parent_id` -> `menus(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `hero_banners`
* **Purpose**: Management of landing page banners.
* **Columns**: `id`, `image_url`, `title`, `subtitle`, `is_active`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `programs`
* **Purpose**: Manage academic programs.
* **Columns**: `id`, `title`, `description`, `price`, `type`, `thumbnail`, `banner`, `duration`, `is_active`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `gallery`
* **Purpose**: Manage media gallery content.
* **Columns**: `id`, `title`, `image_url`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `article_categories`
* **Purpose**: Manage categories for articles.
* **Columns**: `id`, `name`, `slug`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `slug` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `articles`
* **Purpose**: Manage articles/posts.
* **Columns**: `id`, `category_id`, `title`, `slug`, `content`, `is_published`.
* **Primary Key**: `id`
* **Foreign Keys**: `category_id` -> `article_categories(id)`
* **Unique Constraints**: `slug` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `testimonials`
* **Purpose**: Manage user reviews.
* **Columns**: `id`, `user_name`, `content`, `rating`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `faqs`
* **Purpose**: Manage FAQ entries.
* **Columns**: `id`, `question`, `answer`, `order`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

#### 6. Payment
* **Table Name**: `payment_methods`
* **Purpose**: Manage payment methods.
* **Columns**: `id`, `name`, `details`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `name` (unique)
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `payments`
* **Purpose**: Track payment transactions.
* **Columns**: `id`, `subscription_id`, `amount`, `payment_method_id`, `status`.
* **Primary Key**: `id`
* **Foreign Keys**: `subscription_id` -> `subscriptions(id)`, `payment_method_id` -> `payment_methods(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `payment_proofs`
* **Purpose**: Store images of manual transfers.
* **Columns**: `id`, `payment_id`, `proof_url`.
* **Primary Key**: `id`
* **Foreign Keys**: `payment_id` -> `payments(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

* **Table Name**: `invoices`
* **Purpose**: Store payment invoices.
* **Columns**: `id`, `payment_id`, `invoice_number`, `pdf_url`.
* **Primary Key**: `id`
* **Foreign Keys**: `payment_id` -> `payments(id)`
* **Unique Constraints**: `invoice_number` (unique)
* **Audit Fields**: `created_at`

#### 7. Enrollment
* **Table Name**: `enrollments`
* **Purpose**: Bridge user to program enrollment.
* **Columns**: `id`, `user_id`, `program_id`, `status`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`, `program_id` -> `programs(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

#### 8. Certificate
* **Table Name**: `certificate_templates`
* **Purpose**: Store certificate design templates.
* **Columns**: `id`, `name`, `html_template`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`, `updated_at`

* **Table Name**: `certificates`
* **Purpose**: Registry of generated certificates.
* **Columns**: `id`, `user_id`, `template_id`, `certificate_number`, `issued_at`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`, `template_id` -> `certificate_templates(id)`
* **Unique Constraints**: `certificate_number` (unique)
* **Audit Fields**: `created_at`

#### 9. Analytics
* **Table Name**: `analytics_cache`
* **Purpose**: Store aggregated metrics for dashboard.
* **Columns**: `id`, `metric_name`, `value`, `period`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `updated_at`

* **Table Name**: `reports`
* **Purpose**: Store generated reports.
* **Columns**: `id`, `report_name`, `data`, `generated_at`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

#### 10. System
* **Table Name**: `audit_logs`
* **Purpose**: Audit trail of system events.
* **Columns**: `id`, `event`, `user_id`, `ip_address`, `details`.
* **Primary Key**: `id`
* **Foreign Keys**: `user_id` -> `users(id)`
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

* **Table Name**: `system_settings`
* **Purpose**: System-level configuration.
* **Columns**: `id`, `key`, `value`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `key` (unique)
* **Audit Fields**: `updated_at`

* **Table Name**: `integration_settings`
* **Purpose**: Manage API/Service integrations (e.g. Moodle).
* **Columns**: `id`, `service_name`, `api_key`, `endpoint_url`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: `service_name` (unique)
* **Audit Fields**: `updated_at`

* **Table Name**: `backup_logs`
* **Purpose**: Store logs of database backups.
* **Columns**: `id`, `filename`, `status`.
* **Primary Key**: `id`
* **Foreign Keys**: None
* **Unique Constraints**: None
* **Audit Fields**: `created_at`

---

END OF FILE
