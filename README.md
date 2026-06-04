# README.md

# English Learning Ecosystem Platform

## Project Status

Planning & Architecture Phase

This document is the highest-priority governance document for all AI agents, developers, and contributors.

No implementation may violate this document.

---

# Vision

Build a scalable English Learning Ecosystem supporting:

* English Kids
* English Junior
* English Senior
* General English
* Grammar
* Listening
* Speaking
* TOEFL Preparation
* TOEFL Prediction Test

TOEFL is a premium service inside the ecosystem.

---

# Core Philosophy

Adopt what is mature.

Build only business value.

---

# Strategic Architecture

## Moodle

Role:

Academic Engine

Responsibilities:

* Course Management
* Learning Materials
* Video Learning
* Audio Learning
* Quiz
* CBT
* Learning Progress
* Certificate Generation

Moodle is NOT:

* Backend
* CMS
* Business Engine
* Payment Engine

---

## Backend

Role:

Business Engine
CMS Engine
Integration Engine

Responsibilities:

* User Management
* Authentication
* Membership
* Payment
* Enrollment
* CMS
* Analytics
* Certificate Registry

---

## Landing Page

Role:

Marketing Engine

Responsibilities:

* Branding
* Lead Generation
* Registration
* Program Promotion

Landing Page must consume data from Backend CMS.

No hardcoded content allowed.

---

# Database Policy

Backend Database:

SQLite First

Location:

database/app.db

Rules:

* No PostgreSQL migration discussion
* No MySQL migration discussion
* No Firebase migration discussion

until operational business workflows are proven stable.

Database migration must be justified by real operational needs.

---

# Development Order

The following order is mandatory:

1. Backend Foundation
2. Authentication
3. Profile Completion Engine
4. CMS
5. Landing Page
6. Moodle Integration
7. Payment Integration

Never reverse this order.

---

# User Registration Policy

Registration must remain lightweight.

Required:

* Full Name
* Email
* WhatsApp
* Password

No additional fields allowed during initial registration.

---

# Profile Completion Policy

Profile completion occurs after first login.

Profile data supports:

* Certificates
* Enrollment
* Membership
* Reports
* Alumni Database

Principle:

Input Once.
Use Many Times.

---

# System Separation Rules

Backend and Moodle must remain separated.

Backend must be operational even if Moodle is unavailable.

Moodle must be treated as an external academic subsystem.

---

# AI Agent Rules

AI acts as:

Junior Developer

AI must:

* Follow architecture
* Follow workflow
* Follow role matrix
* Follow database policy

AI must NOT:

* Redesign architecture
* Replace SQLite
* Introduce new frameworks
* Create LMS features already handled by Moodle

---

# Artifact First Policy

No implementation may begin before:

* Business workflow exists
* Domain map exists
* Permission matrix exists
* State definition exists

---

# Current Project Goal

Build a stable backend foundation before implementing LMS integration.

Backend stability is more important than LMS integration.

---

END OF FILE
