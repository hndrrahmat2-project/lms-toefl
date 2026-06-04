# DATABASE_FREEZE_POLICY.md

# English Learning Ecosystem Platform

## Database Freeze Policy v1.0

Status:
APPROVED FOR IMPLEMENTATION

Purpose:

This document freezes database architecture decisions before SQLite schema generation.

No database redesign is allowed after this document without architecture approval.

---

# 1. DATABASE ENGINE POLICY

Development Database:

SQLite

Location:

database/app.db

Rules:

* SQLite First
* No MySQL migration discussion
* No PostgreSQL migration discussion
* No Firebase migration discussion

until MVP reaches operational validation.

---

# 2. ARCHITECTURE PRINCIPLES

Backend Role:

Business Engine
CMS Engine
Integration Engine

Moodle Role:

Academic Engine

Rules:

Backend must operate independently from Moodle.

Backend remains source of truth for:

* User
* Membership
* Payment
* Enrollment Records
* Certificate Registry
* CMS

---

# 3. PROFILE SINGLE SOURCE OF TRUTH

User data must only be stored once.

All modules must consume profile data from the profile domain.

Supported Consumers:

* Certificates
* Membership
* Payment
* Enrollment
* Reports
* Alumni

Principle:

Input Once.
Use Many Times.

---

# 4. APPROVED DATABASE DOMAINS

Identity

users

---

Authentication

verification_tokens
password_resets
user_sessions
login_logs

---

Profile

user_profiles
user_academic
user_addresses
user_guardians

---

Membership

packages
subscriptions
subscription_logs

---

CMS

site_settings
menus
hero_banners
programs
gallery
articles
article_categories
testimonials
faqs

---

Payment

payment_methods
payments
payment_proofs
invoices

---

Enrollment

enrollments
enrollment_logs

---

Certificate

certificate_templates
certificates

---

Analytics

analytics_cache
reports

---

System

audit_logs
system_settings
integration_settings
backup_logs

---

# 5. USER STATUS POLICY

User Status:

PENDING_VERIFICATION
ACTIVE
SUSPENDED
DELETED

User status must NOT contain:

Membership state
Enrollment state
Certificate state

---

# 6. PROFILE COMPLETION POLICY

Profile completion is independent.

Levels:

0%
25%
50%
75%
100%

Profile completion must not be represented by user status.

Profile completion may be stored as:

users.profile_completion_percentage

or equivalent implementation.

---

# 7. MEMBERSHIP POLICY

Membership must use:

packages
subscriptions

NOT:

memberships

Reason:

One user may own multiple products.

Examples:

English Kids

English Senior

TOEFL Premium

TOEFL Prediction

---

# 8. FILE STORAGE POLICY

Database stores paths only.

Examples:

uploads/profile/user_001.jpg

uploads/banners/banner_001.jpg

uploads/payments/proof_001.jpg

Rules:

Do not store binary files inside SQLite.

---

# 9. AUDIT FIELD POLICY

Business tables should support:

created_at
updated_at

Administrative tables should support:

created_by
updated_by

when applicable.

---

# 10. SOFT DELETE POLICY

Use:

deleted_at

instead of physical deletion.

Recommended For:

users
packages
programs
articles
payments
certificates

Reason:

Auditability
Reporting
Historical Records

---

# 11. IMPLEMENTATION ORDER

Phase 1

Core Identity

users

---

Phase 2

Authentication

verification_tokens
password_resets
user_sessions
login_logs

---

Phase 3

Profile

user_profiles
user_academic
user_addresses
user_guardians

---

Phase 4

Membership

packages
subscriptions
subscription_logs

---

Phase 5

CMS

site_settings
menus
hero_banners
programs
gallery
articles
article_categories
testimonials
faqs

---

Phase 6

Payment

payment_methods
payments
payment_proofs
invoices

---

Phase 7

Enrollment

enrollments
enrollment_logs

---

Phase 8

Certificate

certificate_templates
certificates

---

Phase 9

Analytics

analytics_cache
reports

---

Phase 10

System

audit_logs
system_settings
integration_settings
backup_logs

---

# 12. AUTHORIZED NEXT STEP

After this document:

Allowed:

schema.sql
sqlite_init.php
seed_minimal.sql
create_first_admin.php

Not Allowed:

Dashboard
Landing Page
Moodle Integration
Payment Gateway

until database implementation is complete.

---

# ARCHITECTURE STATUS

Governance:
APPROVED

Workflow:
APPROVED

Role Matrix:
APPROVED

Database Blueprint:
APPROVED

Database Implementation:
AUTHORIZED

END OF FILE
