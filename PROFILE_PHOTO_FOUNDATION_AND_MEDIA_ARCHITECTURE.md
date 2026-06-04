# English Learning Ecosystem Platform

## Profile Photo Foundation & Media Architecture

Status:
ARCHITECTURE FREEZE

Priority:
HIGH

Version:
1.0

Purpose:

Establish a unified architecture for:

* User Profile Photo
* Avatar Rendering
* User Identity Visualization
* Certificate Integration
* Dashboard UX
* Sidebar UX
* Future Moodle Integration

This document becomes the authoritative reference for all profile photo implementations.

Implementation details remain under developer discretion.

---

# BUSINESS OBJECTIVES

Profile photo serves multiple purposes:

1. User Identification
2. Better User Experience
3. Certificate Integration
4. User Directory Visualization
5. LMS Synchronization
6. Parent / Student Recognition
7. Future Mobile App Compatibility

Profile photo is considered part of user identity.

---

# STORAGE POLICY

STATUS:
FROZEN

Profile photos shall NOT be stored as SQLite BLOB.

Forbidden:

SQLite BLOB

Base64 Image Storage

Binary Image Storage in Database

Reason:

Database growth

Backup inefficiency

Performance degradation

---

# STORAGE STRATEGY

Database stores metadata only.

Image files stored in filesystem.

Example:

storage/

profiles/

1/
profile.jpg

2/
profile.jpg

3/
profile.jpg

or

storage/

profiles/

uuid-profile.jpg

Developer may choose final folder strategy.

---

# DATABASE MODEL

Domain:

Profile

Recommended fields:

user_profiles

profile_photo_path

photo_status

photo_uploaded_at

photo_updated_at

---

# PHOTO STATUS

Supported Values:

NONE

PENDING_REVIEW

APPROVED

REJECTED

Default:

NONE

---

# IMAGE FORMAT POLICY

Supported:

JPG

JPEG

PNG

WEBP

Recommended:

WEBP

Maximum Size:

Developer Defined

Recommended:

2 MB

---

# IMAGE PROCESSING POLICY

Upon upload:

Validate Extension

Validate Size

Generate Unique Filename

Store in Profile Storage

Update Metadata

Optional:

Auto Resize

Auto Crop

Thumbnail Generation

---

# DEFAULT AVATAR POLICY

If no photo exists:

Render fallback avatar.

Example:

Hendra Rahmat

↓

HR

Kinanti Aulia

↓

KA

Fallback avatar mandatory.

System must never display broken image placeholders.

---

# USER INTERFACE INTEGRATION

Profile photo becomes part of the platform identity layer.

---

# LOCATION 1

TOPBAR

Visible For:

All Authenticated Users

Display:

Photo

Full Name

Role

Example:

[PHOTO]

Hendra Rahmat

ROLE_SUPER_ADMIN

---

# LOCATION 2

SIDEBAR HEADER

Visible For:

All Authenticated Users

Display:

Photo

Name

Role

Profile Completion

Example:

[PHOTO]

Kinanti Aulia

ROLE_STUDENT

Profile:
100%

---

# LOCATION 3

DASHBOARD WELCOME CARD

Visible For:

All Roles

Display:

Photo

Name

Role

Last Login

Profile Completion

Example:

Welcome Back

[PHOTO]

ROLE_OWNER

---

# LOCATION 4

USER DIRECTORY

Route:

/app/users

Display:

Small Avatar

Name

Role

Status

Example:

[PHOTO] Hendra Rahmat

ROLE_SUPER_ADMIN

---

# LOCATION 5

USER DETAIL PAGE

Route:

/app/users/:id

Display:

Large Avatar

Identity Summary

Role

Profile Completion

Photo Upload Action

Photo Replace Action

---

# LOCATION 6

PROFILE PAGE

Route:

/app/profile

Display:

Large Avatar

Upload Photo

Replace Photo

Delete Photo

Profile Information

---

# LOCATION 7

PROFILE WIZARD

Route:

/app/profile-wizard

Additional Step:

Photo Upload

Suggested Order:

Personal

Academic

Guardian

Address

Photo

Finish

Alternative:

Photo optional after completion.

Developer may decide final UX.

---

# LOCATION 8

ROLE DIRECTORY

Future

Display:

Teacher Photos

Student Photos

Parent Photos

Owner Photos

---

# LOCATION 9

ATTENDANCE MODULE

Future

Display:

Student Avatar

Teacher Avatar

Improve recognition speed.

---

# LOCATION 10

CERTIFICATE REGISTRY

Future

Display:

Participant Photo (Optional)

Source:

Current Profile Photo

Do not duplicate storage.

Single Source Of Truth:

user_profiles.profile_photo_path

---

# LOCATION 11

CERTIFICATE PDF

Future

Optional Mode:

Include User Photo

or

Exclude User Photo

Controlled by template.

---

# LOCATION 12

LEARNING MODULE

Future

Display:

Student Photo

Teacher Photo

Course Participants

Discussion Area

---

# LOCATION 13

ANNOUNCEMENTS

Future

Display:

Author Photo

Teacher Photo

Admin Photo

---

# LOCATION 14

AUDIT LOGS

Future

Display:

Actor Photo

Actor Name

Role

Improves audit readability.

---

# LOCATION 15

MOODLE BRIDGE

Future

Synchronization Candidate:

Portal Photo

↓

Moodle Profile Photo

Single identity across ecosystem.

---

# ADMIN FEATURES

User Detail Page:

Upload Photo

Replace Photo

Delete Photo

Approve Photo

Reject Photo

View Full Image

---

# USER FEATURES

Profile Page:

Upload Photo

Replace Photo

Delete Photo

View Full Image

---

# SECURITY POLICY

Validate MIME Type

Validate Extension

Validate File Size

Rename Uploaded Files

Prevent Direct Script Upload

Prevent Executable Files

Log Upload Activity

---

# AUDIT LOG EVENTS

PHOTO_UPLOAD

PHOTO_UPDATE

PHOTO_DELETE

PHOTO_APPROVED

PHOTO_REJECTED

---

# DASHBOARD REGISTRY INTEGRATION

All dashboards may access:

Current User Photo

Current User Name

Current User Role

Current User Profile Status

through a shared identity widget.

This widget shall be reusable.

---

# COMPONENT RECOMMENDATION

Reusable Component:

UserIdentityCard

Inputs:

Photo

Name

Role

Status

Profile Completion

Used by:

Topbar

Sidebar

Dashboard

User Detail

Profile Page

Future Modules

---

# FUTURE EXPANSION

Potential Additions:

Avatar Crop Tool

Face Alignment

Photo Moderation

Photo History

AI Avatar Generation

QR Identity Card

Digital Membership Card

Student ID Card

Teacher ID Card

Parent ID Card

---

# SUCCESS CRITERIA

A profile photo uploaded once can automatically appear in:

Topbar

Sidebar

Dashboard

User Directory

User Detail

Profile Page

Certificate Registry

Future LMS Modules

without duplicate storage.

Single Source Of Truth:

user_profiles.profile_photo_path

END OF FILE
