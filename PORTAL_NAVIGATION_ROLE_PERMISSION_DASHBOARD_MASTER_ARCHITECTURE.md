# English Learning Ecosystem Platform

## Master Portal Architecture

## Navigation, Roles, Permissions, Dashboard & Future Expansion

Status:
ARCHITECTURE FREEZE

Priority:
MANDATORY

Version:
1.0

Purpose:

Provide a long-term architecture for:

* Unified Portal
* Sidebar Navigation
* Role Management
* Permission Management
* Dashboard Registry
* Module Registry
* Future Expansion

This document shall serve as the authoritative reference for all future implementation.

Implementation details remain the responsibility of the development agent.

---

# CURRENT PROJECT STATUS

Completed:

Authentication Engine

Profile Completion Engine

Unified Portal

Admin Dashboard

Role Foundation

User Management MVP

SQLite Foundation

---

# CORE PRINCIPLE

ONE LOGIN

ONE PORTAL

ONE SIDEBAR FRAMEWORK

ONE MODULE REGISTRY

MULTIPLE ROLES

MULTIPLE PERMISSIONS

ROLE-SPECIFIC DASHBOARDS

NO SEPARATE APPLICATIONS

NO DUPLICATED ARCHITECTURES

---

# LOGIN ARCHITECTURE

Route:

/login

All users authenticate through the same entry point.

Supported Roles:

ROLE_SUPER_ADMIN

ROLE_OWNER

ROLE_TEACHER

ROLE_STUDENT

ROLE_PARENT

Future Roles

---

# PORTAL ARCHITECTURE

Authenticated users enter:

/app

Main dashboard:

/app/dashboard

All modules live under:

/app/*

Examples:

/app/users

/app/programs

/app/packages

/app/reports

/app/settings

---

# SIDEBAR ARCHITECTURE

STATUS:
FROZEN

Sidebar structure shall remain stable.

Role determines visibility.

Sidebar categories:

Dashboard

Platform

Learning

Users

Commerce

Communication

Reports

System

Future

---

# PLATFORM DOMAIN

Purpose:

Marketing & Public Presence

Modules:

Programs Showcase

Articles

Gallery

Testimonials

FAQ

Hero Banner

Landing Page CMS

Future:

SEO Manager

Media Library

Campaign Management

---

# LEARNING DOMAIN

Purpose:

Learning Operations

Modules:

Programs

Enrollment

Classes

Schedules

Assignments

Certificates

Future:

Moodle Bridge

TOEFL Engine

CBT Engine

Learning Analytics

Question Bank

Academic Calendar

---

# USERS DOMAIN

Purpose:

Identity & Access

Modules:

Users

Profiles

Roles

Permissions

Teachers

Students

Parents

Future:

Organizations

Branches

Departments

Groups

---

# COMMERCE DOMAIN

Purpose:

Membership & Transactions

Modules:

Packages

Subscriptions

Payments

Invoices

Transactions

Future:

Marketplace

Voucher Engine

Discount Engine

Midtrans

Xendit

---

# COMMUNICATION DOMAIN

Purpose:

Notifications & Messaging

Modules:

Announcements

Notifications

Email Broadcast

Future:

WhatsApp Gateway

SMS Gateway

Internal Messaging

Community Forum

---

# REPORTS DOMAIN

Purpose:

Analytics & Monitoring

Modules:

User Reports

Learning Reports

Payment Reports

Enrollment Reports

Future:

Executive Dashboard

Business Intelligence

Data Warehouse

Predictive Analytics

---

# SYSTEM DOMAIN

Purpose:

Platform Administration

Modules:

Settings

Audit Logs

Integrations

Backups

System Status

Tech Stack

Future:

Monitoring

Scheduler

Queue Management

API Registry

AI Configuration

---

# FUTURE DOMAIN

Purpose:

Innovation Sandbox

Modules:

AI Assistant

Marketplace

CRM

Mobile App

GIS

External Integrations

Future experimental modules

---

# ROLE MODEL

ROLE_SUPER_ADMIN

Purpose:

Full platform control

Access:

All modules

All actions

---

ROLE_OWNER

Purpose:

Business management

Access:

Dashboard

Platform

Learning

Commerce

Reports

Limited System

No technical administration

---

ROLE_TEACHER

Purpose:

Learning delivery

Access:

Dashboard

Learning

Communication

Certificates

Students

---

ROLE_STUDENT

Purpose:

Learning participation

Access:

Dashboard

My Learning

My Certificates

My Profile

Announcements

---

ROLE_PARENT

Purpose:

Monitoring

Access:

Dashboard

Child Progress

Certificates

Payments

Announcements

---

# PERMISSION ARCHITECTURE

Roles determine visibility.

Permissions determine actions.

Permission types:

VIEW

CREATE

EDIT

DELETE

APPROVE

EXPORT

PUBLISH

ASSIGN

MANAGE

---

# ROLE PERMISSION MODEL

Role

↓

Module Visibility

↓

Feature Visibility

↓

Action Permission

Example:

Programs

VIEW

CREATE

EDIT

DELETE

PUBLISH

Each permission independently configurable.

---

# ADMINISTRATIVE ACCESS CONTROL

System must support:

Grant Access

Revoke Access

Enable Feature

Disable Feature

Without code changes.

Future administration must occur through UI.

---

# SIDEBAR VISIBILITY RULE

Sidebar structure never changes.

Only visibility changes.

Example:

Users Module

Visible:

Admin

Owner

Hidden:

Student

Parent

---

# DASHBOARD ARCHITECTURE

STATUS:
ROLE REGISTRY BASED

Dashboard route remains:

/app/dashboard

Layout remains identical.

Only widget registry changes.

---

# UNIVERSAL DASHBOARD AREAS

Visible to all roles:

Welcome Area

Profile Status

Platform Information

System Information

Announcements

Recent Activity

Quick Actions

---

# ADMIN DASHBOARD REGISTRY

Widgets:

System Health

Total Users

Profile Completion

Audit Logs

Role Statistics

Recent Registrations

Platform Status

---

# OWNER DASHBOARD REGISTRY

Widgets:

Revenue

Membership

Program Statistics

Enrollment Growth

Payment Status

Business Overview

---

# TEACHER DASHBOARD REGISTRY

Widgets:

Assigned Classes

Student Count

Attendance Status

Pending Assessments

Certificate Requests

---

# STUDENT DASHBOARD REGISTRY

Widgets:

My Courses

Learning Progress

Upcoming Classes

Certificates

Assignments

Announcements

---

# PARENT DASHBOARD REGISTRY

Widgets:

Child Progress

Payment Status

Attendance Summary

Certificates

Announcements

---

# DASHBOARD RULE

Do not create:

Admin Dashboard Application

Owner Dashboard Application

Teacher Dashboard Application

Student Dashboard Application

Parent Dashboard Application

Create:

Role Widget Registry

Role Menu Registry

Role Permission Registry

---

# MODULE REGISTRY CONCEPT

Every module must register:

Module Name

Domain

Route

Visible Roles

Required Permissions

Dashboard Widget

Quick Action

Audit Log Event

No orphan modules allowed.

---

# DEVELOPMENT RULE

Before implementing a new module:

Verify domain placement.

Verify sidebar placement.

Verify dashboard widget placement.

Verify permission requirements.

Verify role visibility.

---

# FUTURE DEVELOPMENT PATH

Phase C

Permission Engine

Role Registry

Permission Registry

Role Assignment UI

Permission Assignment UI

---

Phase D

Programs CRUD

Package CRUD

Landing Page CMS

---

Phase E

Enrollment Engine

Payment Engine

Certificate Registry

---

Phase F

Moodle Bridge

TOEFL Engine

CBT Engine

---

Phase G

Communication Engine

Marketplace

AI Assistant

Mobile App

---

CHECKPOINT DEFINITION

A module is considered complete only if:

Route exists

Sidebar visibility defined

Permission defined

Dashboard integration defined

Audit logging defined

Role visibility defined

UI visible to users

Not merely because files were created.

---

SUCCESS CRITERIA

Platform can scale for 5+ years without:

Creating separate portals

Creating separate sidebars

Creating separate dashboard applications

Rewriting navigation architecture

Future development only adds:

Modules

Permissions

Widgets

Roles

while preserving the same portal framework.

END OF FILE
