CampusConnect is a College Student Portal that provides students and faculty with centralized access to academic and instituional information.
Students, faculties and administration personnel can use this platform to view, share or modify the information.
Because sometimes the whatsapp groups can't reach the expectations of each individual, more importantly for the admins.

With a centralized platform like this user can interact and share the information to all without the chaos.

# Primary User
  * Student
  * Faculty
  * Administrator

# Responsibilities
* Student
  * View profile
  * Register
  * Search students
  * View departments
  * View faculty
  * Access dashboard
  * Update permitted profile information

* Faculty
  * View profile
  * View department information
  * Manage permitted faculty information
  * Access dashboard

* Administrator
  * Manage students
  * Manage faculty
  * Manage users
  * View system information
  * Perform administrative operations

# Public Frontend 
|Page | Purpose |
|-----|---------|
| Home | Introduce CampusConnect |
| About | Explain the institution/portal |
| Departments | Display academic departments |
| Faculty | Display faculty information |
| Registration | Allow student registration |
| Contact | Provide institutional contact information |

# Features

* Students
``` 
├── Registration
├── Login
├── Dashboard
├── Profile
├── Search
└── Logout
```
* Faculty
``` 
├── Faculty listing
├── Faculty profile
├── Department association
└── Authentication
```
* Department
``` 
├── Department listing
├── Department filtering
├── Department information
└── Faculty association
```

# Authentication
* Node.js
  * User -> Login -> Password verification -> JWT -> Protected API

* Java
  * User -> Login servlet -> Credential verification -> HTTP session -> Protected JSP/Servlet

# Dashboard
``` 
├── Totoal Students
├── Total Faculty
├── Total Departments
└── User Profile Summary
```

# Data Entities
* User 
* Student
* Faculty
* Department

MongoDB required collections : 
  * users
  * students
  * faculty

# Entity Relationships
``` 
User
├── Student
│
└── Faculty
```
``` 
Department
├── Student
│
└── Faculty
```

# Functional requirements

* Public Access
  * FR-001 — User can access the home page.
  * FR-002 — User can view about information.
  * FR-003 — User can view departments.
  * FR-004 — User can view faculty.
  * FR-005 — User can access student registration.
  * FR-006 — User can access contact information.
* Student
  * FR-007 — Student can register.
  * FR-008 — Student can log in.
  * FR-009 — Student can access a protected dashboard.
  * FR-010 — Student can view their profile.
  * FR-011 — Student can log out.
* Faculty
  * FR-012 — Faculty can authenticate.
  * FR-013 — Faculty can access permitted resources.
  * FR-014 — Faculty can view faculty information.
* Administration
  * FR-015 — Administrator can authenticate.
  * FR-016 — Administrator can manage students.
  * FR-017 — Administrator can manage faculty.
  * FR-018 — Administrator can manage users.

# Non-Functional requirements
* Performance
  * NFR-001 — Pages should load efficiently.

  * NFR-002 — API responses should avoid unnecessary database queries.
* Security
  * NFR-003 — Passwords must never be stored in plaintext.

  * NFR-004 — Protected resources require authentication.

  * NFR-005 — Authorization must be enforced server-side.
* Maintainability
  * NFR-006 — Backend follows MVC architecture.

  * NFR-007 — Frontend separates HTML, CSS, and JavaScript.

  * NFR-008 — Environment-specific configuration is externalized.
* Compatibility
  * NFR-009 — Frontend must support modern browsers.

  * NFR-010 — Frontend must be responsive on mobile and desktop.
* Reliability
  * NFR-011 — API errors must return consistent responses.

  * NFR-012 — Database failures must be handled gracefully.

# Out-of-Scope Features

- Online fee payment
- Attendance management
- Examination management
- Hostel management
- Library management
- Payroll
- Real-time chat
- Video conferencing
- Mobile native application
- AI chatbot

These features may be futute improvements
