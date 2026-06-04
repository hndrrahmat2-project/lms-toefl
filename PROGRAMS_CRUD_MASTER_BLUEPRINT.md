# English Learning Ecosystem Platform

## Programs CRUD Master Blueprint

Status:
APPROVED FOR IMPLEMENTATION

Priority:
PHASE D

Version:
1.0

Purpose:

Create a centralized Program Management module.

Programs represent educational products offered by the institution.

Programs are NOT Moodle courses.

Programs are NOT lesson content.

Programs are NOT quizzes.

Programs act as:

* Academic Catalog
* Landing Page Source
* Enrollment Source
* Package Source
* LMS Mapping Source

---

# BUSINESS PRINCIPLE

Program answers:

"What educational product do we offer?"

Examples:

Kids English

Junior English

Senior English

Conversation Class

Business English

TOEFL Preparation

---

# RELATIONSHIP MODEL

Program

↓

Enrollment

↓

Package

↓

Moodle Course (Future)

Program is the master entity.

---

# ROUTES

/app/programs

Program Directory

/app/programs/create

Create Program

/app/programs/:id

View Program

/app/programs/:id/edit

Edit Program

---

# SIDEBAR LOCATION

Learning

└── Programs

Visible Roles:

ROLE_SUPER_ADMIN

ROLE_OWNER

ROLE_TEACHER

Hidden:

ROLE_STUDENT

ROLE_PARENT

---

# PROGRAM TABLE

Core Fields:

id

program_code

title

slug

category

description_short

description_full

duration

duration_unit

thumbnail

banner

price_reference

status

created_at

updated_at

deleted_at

---

# PROGRAM STATUS

DRAFT

PUBLISHED

ARCHIVED

---

# PROGRAM CATEGORIES

KIDS

JUNIOR

SENIOR

GENERAL

BUSINESS

TOEFL

CONVERSATION

CUSTOM

---

# DIRECTORY TABLE

Columns:

Thumbnail

Program Code

Title

Category

Duration

Reference Price

Status

Created At

Actions

---

# SEARCH

Search by:

Program Name

Program Code

Category

Status

---

# FILTERS

Category

Status

Duration

---

# DASHBOARD WIDGET

Programs Total

Published Programs

Draft Programs

Archived Programs

Most Recent Programs

---

# LANDING PAGE INTEGRATION

Programs section shall automatically pull:

Published Programs

Only.

No hardcoded program cards allowed.

---

# PROGRAM DETAIL PAGE

Display:

Banner

Thumbnail

Program Name

Program Code

Category

Duration

Reference Price

Short Description

Full Description

Status

Created By

Last Updated

---

# FUTURE LINKS

Program

↓

Package

Future

Program

↓

Enrollment

Future

Program

↓

Moodle Course

Future

Program

↓

Certificate Template

Future

---

# SAMPLE DATASET

PROGRAM 001

Program Code:

PRG-KIDS-001

Title:

Kids English

Category:

KIDS

Duration:

6 Months

Reference Price:

1500000

Status:

PUBLISHED

Short Description:

English foundation for children aged 6-10 years.

Full Description:

Designed to introduce basic English vocabulary, simple conversations, songs, games, and storytelling activities. Focuses on confidence building and fun learning experiences.

---

PROGRAM 002

Program Code:

PRG-JUNIOR-001

Title:

Junior English

Category:

JUNIOR

Duration:

6 Months

Reference Price:

1800000

Status:

PUBLISHED

Short Description:

English development program for junior learners.

Full Description:

Focuses on grammar foundations, reading comprehension, speaking confidence, listening activities, and practical communication skills.

---

PROGRAM 003

Program Code:

PRG-SENIOR-001

Title:

Senior English

Category:

SENIOR

Duration:

6 Months

Reference Price:

2000000

Status:

PUBLISHED

Short Description:

Advanced English development for teenagers.

Full Description:

Develops academic reading, presentation skills, advanced grammar, writing ability, and communication confidence.

---

PROGRAM 004

Program Code:

PRG-CONV-001

Title:

Conversation Class

Category:

CONVERSATION

Duration:

3 Months

Reference Price:

1200000

Status:

PUBLISHED

Short Description:

Practical speaking and communication program.

Full Description:

Concentrates on speaking fluency, pronunciation improvement, real-world conversations, role-play, and confidence building.

---

PROGRAM 005

Program Code:

PRG-BUS-001

Title:

Business English

Category:

BUSINESS

Duration:

4 Months

Reference Price:

2500000

Status:

PUBLISHED

Short Description:

Professional English for workplace communication.

Full Description:

Covers business correspondence, meetings, presentations, negotiations, interviews, and workplace communication.

---

PROGRAM 006

Program Code:

PRG-TOEFL-001

Title:

TOEFL Preparation

Category:

TOEFL

Duration:

3 Months

Reference Price:

3000000

Status:

PUBLISHED

Short Description:

Preparation program for TOEFL tests.

Full Description:

Covers Listening, Structure, Reading, test-taking strategies, simulation tests, and score improvement techniques.

---

PROGRAM 007

Program Code:

PRG-GEN-001

Title:

General English Beginner

Category:

GENERAL

Duration:

4 Months

Reference Price:

1400000

Status:

PUBLISHED

Short Description:

English for everyday communication.

Full Description:

Builds practical communication skills through vocabulary, grammar, listening, speaking, reading, and writing exercises.

---

PROGRAM 008

Program Code:

PRG-GEN-002

Title:

General English Intermediate

Category:

GENERAL

Duration:

4 Months

Reference Price:

1700000

Status:

PUBLISHED

Short Description:

Intermediate English communication skills.

Full Description:

Improves fluency, comprehension, discussion skills, and confidence in various daily situations.

---

PROGRAM 009

Program Code:

PRG-GEN-003

Title:

General English Advanced

Category:

GENERAL

Duration:

4 Months

Reference Price:

2200000

Status:

PUBLISHED

Short Description:

Advanced English proficiency development.

Full Description:

Develops critical thinking, advanced communication, academic discussion, and presentation skills.

---

PROGRAM 010

Program Code:

PRG-TEST-001

Title:

Demo Program

Category:

CUSTOM

Duration:

1 Month

Reference Price:

0

Status:

DRAFT

Short Description:

Internal testing program.

Full Description:

Used for development, testing, demonstration, and QA activities.

---

# IMPLEMENTATION RULES

Do NOT implement:

Lessons

Modules

Assignments

Question Banks

Quizzes

CBT

TOEFL Questions

Course Content

These belong to:

Moodle

TOEFL Engine

CBT Engine

Future Academic Systems

---

# SUCCESS CRITERIA

Admin can:

Create Program

Edit Program

Archive Program

Publish Program

Search Program

Filter Program

View Program

Landing Page automatically displays published programs.

Program data becomes the master source for future enrollment, package management, and Moodle mapping.

END OF FILE
