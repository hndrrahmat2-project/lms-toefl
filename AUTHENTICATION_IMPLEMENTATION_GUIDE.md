# AUTHENTICATION_IMPLEMENTATION_GUIDE.md

# English Learning Ecosystem Platform

## Authentication Engine Implementation Guide

Status:
APPROVED FOR IMPLEMENTATION

Purpose:

This document connects all approved governance, architecture, workflow, and database artifacts into a single implementation reference for the Authentication Engine.

This document is the implementation entry point for Phase B.

---

# RELATED DOCUMENTS

Authentication implementation MUST comply with:

1. README.md
2. GLOBAL_TECHSTACK.md
3. IMPLEMENTATION_WORKFLOW.md
4. DATABASE_FREEZE_POLICY.md
5. ARTIFACT_001_DATABASE_DOMAIN_MAP.md
6. ARTIFACT_002_ROLE_PERMISSION_MATRIX.md
7. ARTIFACT_003_USER_LIFECYCLE.md
8. ARTIFACT_004_MEMBERSHIP_LIFECYCLE.md
9. ARTIFACT_005_SQLITE_PHYSICAL_SCHEMA_BLUEPRINT.md
10. BACKEND_MODULE_STRUCTURE.md
11. AUTHENTICATION_ENGINE_BLUEPRINT.md

No implementation may violate these documents.

---

# IMPLEMENTATION SCOPE

Current Phase:

Phase B

Current Module:

modules/auth/

Allowed Features:

* Registration
* Email Verification
* Login
* Logout
* Forgot Password
* Reset Password
* Session Management
* Login Audit

Not Allowed Yet:

* Google Login
* WhatsApp OTP
* Social Login
* Two Factor Authentication
* Moodle Integration
* Membership Integration
* Payment Integration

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

# DATABASE TABLES USED

Identity:

users

Authentication:

verification_tokens
password_resets
user_sessions
login_logs

System:

audit_logs

---

# USER STATUS RULES

Allowed Status:

PENDING_VERIFICATION
ACTIVE
SUSPENDED
DELETED

Login Access:

ACTIVE only

Denied Access:

PENDING_VERIFICATION
SUSPENDED
DELETED

---

# REGISTRATION IMPLEMENTATION

Input:

* Full Name
* Email
* WhatsApp
* Password

Validation:

* Email unique
* WhatsApp unique
* Password policy valid

System Actions:

1. Hash password
2. Insert users
3. Set status = PENDING_VERIFICATION
4. Generate verification token
5. Insert verification_tokens
6. Send email

Success:

Account created

Failure:

Validation error

---

# EMAIL VERIFICATION IMPLEMENTATION

Input:

Verification Link

Validation:

* Token exists
* Token not expired

System Actions:

1. Activate user
2. Delete token

Result:

status = ACTIVE

---

# LOGIN IMPLEMENTATION

Input:

Email
Password

Validation:

* User exists
* Password valid
* Status ACTIVE

System Actions:

1. Create session
2. Insert user_sessions
3. Insert login_logs

Result:

Authenticated session

---

# LOGOUT IMPLEMENTATION

System Actions:

1. Remove session
2. Invalidate current token

Result:

Session terminated

---

# PASSWORD RESET IMPLEMENTATION

Request Phase:

1. User submits email
2. Generate token
3. Insert password_resets
4. Send email

Reset Phase:

1. Validate token
2. Update password
3. Delete reset token
4. Invalidate all active sessions

Result:

User must login again

---

# PROFILE COMPLETION INTEGRATION

After successful login:

IF

profile_completion_percentage < 100

THEN

Redirect:

Profile Completion Wizard

Module:

modules/profiles/

This behavior is mandatory.

---

# SESSION POLICY

Session stored in:

user_sessions

Required Fields:

* user_id
* token
* expires_at
* created_at

Rules:

Expired sessions must be rejected.

---

# LOGIN AUDIT POLICY

Every login attempt:

SUCCESS
FAILURE

must be recorded.

Fields:

* user_id
* ip_address
* status
* created_at

---

# PASSWORD POLICY

Minimum:

8 characters

Required:

* Uppercase
* Lowercase
* Number

Recommended:

Special Character

---

# RATE LIMIT POLICY

Protect:

* Login
* Password Reset
* Registration

Purpose:

Prevent brute-force attacks.

---

# ERROR HANDLING POLICY

User Message:

Generic

Example:

Invalid email or password.

System Log:

Detailed

Stored in:

audit_logs

---

# TESTING CHECKLIST

Registration

[ ]

Email Verification

[ ]

Login Success

[ ]

Login Failure

[ ]

Logout

[ ]

Forgot Password

[ ]

Reset Password

[ ]

Session Expiry

[ ]

Login Audit

[ ]

Rate Limit

[ ]

---

# DEFINITION OF DONE

Authentication Engine is considered complete when:

* Registration works
* Email verification works
* Login works
* Logout works
* Password reset works
* Sessions work
* Audit logging works
* Profile redirect works

All checklist items passed.

---

# NEXT MODULE

After Authentication Engine:

modules/profiles/

(Profile Completion Engine)

END OF FILE
