# AUTHENTICATION_ENGINE_BLUEPRINT.md

## Authentication Engine Blueprint

Status:
Drafting Phase

Purpose:

Define the business logic, workflows, and policies for the Authentication Engine.

No implementation (PHP, SQL, JS, etc.) is allowed from this document.

---

# 1. Registration Workflow
1. User submits: Full Name, Email, WhatsApp, Password.
2. System validates input.
3. System inserts user into `users` (status: 'PENDING_VERIFICATION').
4. System generates token, inserts into `verification_tokens`.
5. System triggers email with verification link.

# 2. Email Verification Workflow
1. User clicks link.
2. System validates token against `verification_tokens`.
3. System updates `users` (is_verified: 1, status: 'ACTIVE').
4. System removes token from `verification_tokens`.

# 3. Login Workflow
1. User submits: Email, Password.
2. System validates credentials (`password_hash` check).
3. System validates `users.status`.
4. If success: System creates entry in `user_sessions`, logs success to `login_logs`.
5. If failure: System logs failure to `login_logs`.

# 4. Logout Workflow
1. User initiates logout.
2. System expires/removes session from `user_sessions`.

# 5. Forgot Password Workflow
1. User submits: Email.
2. System validates email existence.
3. System generates token, inserts into `password_resets`.
4. System triggers email with reset link.

# 6. Reset Password Workflow
1. User submits: New Password via link.
2. System validates `password_resets` token.
3. System updates `users.password_hash`.
4. System expires `password_resets` token.

# 7. Session Management Workflow
* Session token stored in browser (or client side).
* Session duration is managed server-side (`expires_at` in `user_sessions`).
* System checks `user_sessions` on protected requests.

# 8. Login Audit Workflow
* Every login attempt (success/fail) is logged in `login_logs`.
* Audit fields include: `user_id`, `ip_address`, `status`.

# 9. Security Policy
* All passwords must be hashed using industry-standard algorithms.
* Use generic error messages for login ("Invalid email or password").
* All session tokens must be cryptographically secure.

# 10. Password Policy
* Minimum length: 8 characters.
* Complexity: Required (Uppercase, Lowercase, Number).

# 11. Rate Limiting Policy
* Limit login attempts per IP and per Email address to prevent brute force.

# 12. Error Handling Policy
* All failures must be logged in `audit_logs`.
* User-facing messages must be generic for security.

---

# Database Tables Used
* `users`
* `verification_tokens`
* `password_resets`
* `user_sessions`
* `login_logs`

---

# Workflow Details (Action/State/Rule Summary)

| Workflow | User Action | System Action | Validation Rule | Success Condition | Failure Condition |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Registration | Submit Registration | Insert `users`, `verification_tokens` | Email/WA unique, Password valid | User created, Email sent | Duplicate email/WA |
| Verification | Click Link | Update `users`, Delete token | Token exists & valid | Status='ACTIVE' | Token invalid/expired |
| Login | Submit Login | Insert `user_sessions`, `login_logs` | Credential match, Status active | Session created | Credential mismatch |
| Reset Pwd | Submit New Pwd | Update `users`, Expire token | Token valid, Pwd policy met | Pwd updated | Token invalid |

---

END OF FILE
