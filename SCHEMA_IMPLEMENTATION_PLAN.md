# SCHEMA_IMPLEMENTATION_PLAN.md

## Schema Implementation Plan

This document outlines the phased implementation order for the database schema, ensuring all foreign key dependencies are respected.

---

### Phase 1: Core Tables
* **Table Name**: `users`
* **Creation Order**: 1
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

---

### Phase 2: Authentication Tables
* **Table Name**: `verification_tokens`
* **Creation Order**: 2
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `password_resets`
* **Creation Order**: 3
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `user_sessions`
* **Creation Order**: 4
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `login_logs`
* **Creation Order**: 5
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

---

### Phase 3: Profile Tables
* **Table Name**: `user_profiles`
* **Creation Order**: 6
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `user_academic`
* **Creation Order**: 7
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `user_addresses`
* **Creation Order**: 8
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `user_guardians`
* **Creation Order**: 9
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

---

### Phase 4: Membership Tables
* **Table Name**: `packages`
* **Creation Order**: 10
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `subscriptions`
* **Creation Order**: 11
* **Dependency Order**: Depends on `users`, `packages`
* **Foreign Key Dependencies**: `users(id)`, `packages(id)`

* **Table Name**: `subscription_logs`
* **Creation Order**: 12
* **Dependency Order**: Depends on `subscriptions`
* **Foreign Key Dependencies**: `subscriptions(id)`

---

### Phase 5: CMS Tables
* **Table Name**: `site_settings`
* **Creation Order**: 13
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `menus`
* **Creation Order**: 14
* **Dependency Order**: Self-referential
* **Foreign Key Dependencies**: `menus(id)` (optional)

* **Table Name**: `hero_banners`
* **Creation Order**: 15
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `programs`
* **Creation Order**: 16
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `gallery`
* **Creation Order**: 17
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `article_categories`
* **Creation Order**: 18
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `articles`
* **Creation Order**: 19
* **Dependency Order**: Depends on `article_categories`
* **Foreign Key Dependencies**: `article_categories(id)`

* **Table Name**: `testimonials`
* **Creation Order**: 20
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `faqs`
* **Creation Order**: 21
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

---

### Phase 6: Payment Tables
* **Table Name**: `payment_methods`
* **Creation Order**: 22
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `payments`
* **Creation Order**: 23
* **Dependency Order**: Depends on `subscriptions`, `payment_methods`
* **Foreign Key Dependencies**: `subscriptions(id)`, `payment_methods(id)`

* **Table Name**: `payment_proofs`
* **Creation Order**: 24
* **Dependency Order**: Depends on `payments`
* **Foreign Key Dependencies**: `payments(id)`

* **Table Name**: `invoices`
* **Creation Order**: 25
* **Dependency Order**: Depends on `payments`
* **Foreign Key Dependencies**: `payments(id)`

---

### Phase 7: Enrollment Tables
* **Table Name**: `enrollments`
* **Creation Order**: 26
* **Dependency Order**: Depends on `users`, `programs`
* **Foreign Key Dependencies**: `users(id)`, `programs(id)`

---

### Phase 8: Certificate Tables
* **Table Name**: `certificate_templates`
* **Creation Order**: 27
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `certificates`
* **Creation Order**: 28
* **Dependency Order**: Depends on `users`, `certificate_templates`
* **Foreign Key Dependencies**: `users(id)`, `certificate_templates(id)`

---

### Phase 9: Analytics Tables
* **Table Name**: `analytics_cache`
* **Creation Order**: 29
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `reports`
* **Creation Order**: 30
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

---

### Phase 10: System Tables
* **Table Name**: `audit_logs`
* **Creation Order**: 31
* **Dependency Order**: Depends on `users`
* **Foreign Key Dependencies**: `users(id)`

* **Table Name**: `system_settings`
* **Creation Order**: 32
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `integration_settings`
* **Creation Order**: 33
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

* **Table Name**: `backup_logs`
* **Creation Order**: 34
* **Dependency Order**: None
* **Foreign Key Dependencies**: None

---

END OF FILE
