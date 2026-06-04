# BACKEND_MODULE_STRUCTURE.md

# English Learning Ecosystem Platform

## Backend Module Structure v1.0

Status:
Architecture Layer

Purpose:

Define backend folder structure, module boundaries, naming conventions, and storage policies before implementation.

No PHP code allowed in this document.

---

# ROOT STRUCTURE

backend/

├── bootstrap/
├── config/
├── database/
├── modules/
├── public/
├── storage/
├── logs/
├── docs/
└── vendor/

---

# BOOTSTRAP

Purpose:

System startup layer.

Contents:

bootstrap/
├── app.php
├── database.php
├── session.php
└── helpers.php

Responsibilities:

* Load configuration
* Initialize SQLite connection
* Initialize session
* Load shared helpers

---

# CONFIG

Purpose:

Application configuration.

config/
├── app.php
├── database.php
├── auth.php
├── storage.php
└── mail.php

Rules:

No business logic allowed.

---

# DATABASE

Purpose:

Database resources.

database/
├── app.db
├── schema.sql
├── seed_minimal.sql
└── migrations/

Rules:

SQLite only.

---

# MODULES

Purpose:

Business domain separation.

modules/

├── auth/
├── users/
├── profiles/
├── memberships/
├── cms/
├── payments/
├── enrollments/
├── certificates/
├── analytics/
└── system/

---

# MODULE INTERNAL STRUCTURE

Example:

modules/auth/

├── controllers/
├── services/
├── repositories/
├── validators/
├── views/
└── routes.php

---

# CONTROLLER RESPONSIBILITY

Purpose:

Receive requests.

Rules:

Controllers must not contain business logic.

Controllers call services only.

---

# SERVICE RESPONSIBILITY

Purpose:

Business logic layer.

Examples:

Register User

Verify Email

Reset Password

Calculate Profile Completion

Membership Upgrade

---

# REPOSITORY RESPONSIBILITY

Purpose:

Database access layer.

Rules:

All SQLite queries must be placed here.

No direct queries in controllers.

---

# VALIDATOR RESPONSIBILITY

Purpose:

Input validation.

Examples:

Email Validation

Password Rules

Profile Validation

---

# STORAGE

Purpose:

User uploaded files.

storage/

├── profile/
├── banners/
├── gallery/
├── payments/
├── certificates/
└── temp/

Rules:

Database stores file paths only.

No binary storage in SQLite.

---

# PUBLIC

Purpose:

Public entry point.

public/

├── index.php
├── assets/
└── uploads/

Rules:

Only public resources allowed.

---

# LOGS

Purpose:

System logging.

logs/

├── app.log
├── auth.log
├── payment.log
└── error.log

---

# MODULE NAMING CONVENTION

Modules:

Singular business domain name not allowed.

Use plural form.

Examples:

users
profiles
memberships
payments

---

# FILE NAMING CONVENTION

Controllers:

UserController.php

AuthController.php

PaymentController.php

Services:

UserService.php

AuthService.php

PaymentService.php

Repositories:

UserRepository.php

PaymentRepository.php

---

# SQLITE ACCESS POLICY

Allowed:

Controller
↓
Service
↓
Repository
↓
SQLite

Forbidden:

Controller
↓
SQLite

---

# IMPLEMENTATION ORDER

Phase 1

auth

---

Phase 2

profiles

---

Phase 3

memberships

---

Phase 4

cms

---

Phase 5

payments

---

Phase 6

enrollments

---

Phase 7

certificates

---

Phase 8

analytics

---

Phase 9

system

---

# APPROVED NEXT STEP

After this document:

Authentication Engine

Profile Completion Engine

Membership Engine

CMS Engine

END OF FILE
