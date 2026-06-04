# AUTH_MODULE_STRUCTURE.md

# English Learning Ecosystem Platform

## Authentication Module Structure

Status:
Implementation Layer

Purpose:

Define the folder structure, responsibilities, and routing for the `modules/auth/` module.

---

# MODULE STRUCTURE

modules/auth/

├── controllers/
├── services/
├── repositories/
├── validators/
├── views/
└── routes.php

---

# FOLDER RESPONSIBILITIES

### controllers/
* **Purpose:** Request handling and response direction.
* **Responsibilities:**
    * Parse HTTP requests.
    * Call appropriate Authentication Services.
    * Return responses (JSON/View).
    * No business logic allowed.

### services/
* **Purpose:** Business logic layer.
* **Responsibilities:**
    * Execute core workflows defined in `AUTHENTICATION_ENGINE_BLUEPRINT.md`.
    * Handle state transitions (e.g., status changes).
    * Coordination (e.g., call Repository + Send Email).

### repositories/
* **Purpose:** Database access layer.
* **Responsibilities:**
    * Execute all SQL statements relative to auth tables.
    * Isolate the rest of the application from raw SQLite queries.

### validators/
* **Purpose:** Input validation layer.
* **Responsibilities:**
    * Enforce registration, login, and password reset constraints.
    * Return validation error messages.

### views/
* **Purpose:** User-facing templates (if applicable).
* **Responsibilities:**
    * Render authentication UI (Login, Register, Forgot Password forms).
    * *Note: If implementing as an API, this may remain largely empty or serve JSON responses.*

### routes.php
* **Purpose:** Route definitions for the module.
* **Responsibilities:**
    * Map endpoints to Controllers (e.g., `/register` -> `AuthController@register`).

---

# NAMING CONVENTION

### Controllers
* `AuthController.php`

### Services
* `AuthService.php`

### Repositories
* `AuthRepository.php`

### Validators
* `AuthValidator.php`

---

# SQLITE ACCESS POLICY

* **Controller** calls **Service**
* **Service** calls **Repository**
* **Repository** executes **SQLite**

Direct **Controller -> SQLite** is forbidden.

---

# COMPLIANCE

Implementation must strictly adhere to:
* `AUTHENTICATION_IMPLEMENTATION_GUIDE.md`
* `DATABASE_FREEZE_POLICY.md`

END OF FILE
