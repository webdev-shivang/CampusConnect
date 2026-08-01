# SYSTEM ARCHITECTURE
```
┌───────────────────────────────────────────────┐
│                  PRESENTATION                 │
│                                               │
│             Frontend Web Application          │
│              HTML + CSS + JavaScript          │
│                                               │
│  Pages │ Forms │ UI │ Validation │ API Calls  │
└───────────────────────┬───────────────────────┘
                        │
                        │ HTTP / REST API
                        │ JSON
                        │ 
                        ▼
┌───────────────────────────────────────────────┐
│                  APPLICATION                  │
│                                               │
│             Node.js + Express.js              │
│                                               │
│   Routes → Controllers → Services → Models    │
│                                               │
│  Authentication │ Authorization │ CRUD        │
│  Validation │ Error Handling │ Business Logic │
└───────────────────────┬───────────────────────┘
                        │
                        │ MongoDB Driver / Mongoose
                        │ 
                        ▼
┌───────────────────────────────────────────────┐
│                     DATA                      │
│                                               │
│                    MongoDB                    │
│                                               │
│       User │ Student │ Faculty │ Department   │
│                                               │
│           Persistent Application Data         │
└───────────────────────────────────────────────┘
```

# BACKEND ARCHITECTURE
```
  HTTP Request
      │
      ▼
    Route
      │
      ▼
  Middleware
      │
      ├── Authentication
      ├── Authorization
      └── Validation
      │
      ▼
  Controller
      │
      ▼
    Service / Business Logic
      │
      ▼
    Model
      │
      ▼
    MongoDB
      │
      ▼
    Model
      │
      ▼
    Service
      │
      ▼
  Controller
      │
      ▼
JSON Response
```

# Authentication Architecture

CampusConnect uses JWT-based authentication.

### Login Flow

```text
User
 │
 │ Email + Password
 ▼
Frontend
 │
 │ POST /api/auth/login
 ▼
Backend
 │
 ├── Find User
 │
 ├── Verify Password
 │
 ├── Generate JWT
 │
 └── Return Authentication Response
 │
 ▼
Frontend
 │
 └── Store Authentication State
```

### Protected Resources Flow

```text
Frontend
 │
 │ Request + JWT
 ▼
Authentication Middleware
 │
 ├── Token Present?
 │       │
 │       ├── No ─────► 401 Unauthorized
 │       │
 │       └── Yes
 │
 ├── Verify Token
 │       │
 │       ├── Invalid ─► 401 Unauthorized
 │       │
 │       └── Valid
 │
 ▼
Authorization Middleware
 │
 ├── Role Allowed?
 │       │
 │       ├── No ─────► 403 Forbidden
 │       │
 │       └── Yes
 ▼
Controller
```

### Authentication vs Authorization

| Concept | Purpose |
| :--- | :--- |
| **Authentication** | Determines who the user is |
| **Authorization** | Determines what the user is allowed to do |

*   **Authentication:** *"Is this person a valid CampusConnect user?"*
*   **Authorization:** *"Is this authenticated user allowed to access faculty management?"*

---

# CRUD Architecture

The system follows REST-style CRUD operations.

| Operation | HTTP Method | Example |
| :--- | :--- | :--- |
| **Create** | `POST` | `POST /api/students` |
| **Read** | `GET` | `GET /api/students/:id` |
| **Update** | `PUT`/`PATCH` | `PUT /api/students/:id` |
| **Delete** | `DELETE` | `DELETE /api/students/:id` |

### General Flow

```text
Frontend ──► REST API ──► Route ──► Controller ──► Service ──► Model ──► MongoDB
```

The response travels back in reverse:

```text
MongoDB ──► Model ──► Service ──► Controller ──► JSON Response ──► Frontend
```

---

# Error Handling Architecture

Errors should be handled centrally.

```text
Request ──► Route ──► Controller
                        │
                        ├── Success ──► Response
                        │
                        └── Error ──► Error Middleware ──► Standard Error Response
```

### Recommended Response Structure

```json
{
  "success": false,
  "message": "Resource not found"
}
```

### Validation Errors Structure

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": []
}
```

### HTTP Status Codes

The backend should distinguish between:
*   `400 Bad Request`
*   `401 Unauthorized`
*   `403 Forbidden`
*   `404 Not Found`
*   `409 Conflict`
*   `500 Internal Server Error`

The frontend should convert these responses into user-readable messages.

# End-to-End Registration Flow

The registration process follows this sequence:

```text
Student
   │
   ▼
Registration Page
   │
   ▼
Enter Details
   │
   ▼
Frontend Validation
   │
   ▼
POST /api/auth/register
   │
   ▼
Backend
   │
   ├── Validate Input
   │
   ├── Check Existing User
   │
   ├── Hash Password
   │
   ├── Create User
   │
   └── Create Student Profile
   │
   ▼
MongoDB
   │
   ▼
Success Response
   │
   ▼
Frontend
   │
   ▼
Registration Complete
```

---

# End-to-End Login Flow

```text
Student
   │
   ▼
Login Page
   │
   ▼
Email + Password
   │
   ▼
POST /api/auth/login
   │
   ▼
Backend
   │
   ├── Find User
   ├── Verify Password
   └── Generate JWT
   │
   ▼
JWT Response
   │
   ▼
Frontend
   │
   ▼
Authenticated State
   │
   ▼
Dashboard
```

---

# Protected Resource Flow

*Example: Student requests their profile.*

```text
Student
   │
   ▼
Student Dashboard
   │
   │ GET /api/students/profile
   │ + JWT
   ▼
Express Server
   │
   ▼
JWT Authentication Middleware
   │
   ▼
Authorization Middleware
   │
   ▼
Student Controller
   │
   ▼
Student Service
   │
   ▼
Student Model
   │
   ▼
MongoDB
   │
   ▼
Student Data
   │
   ▼
JSON Response
   │
   ▼
Student Dashboard
```

---

# Deployment Architecture

The production architecture is structured as follows:

```text
                    INTERNET
                       │
                       ▼
             ┌─────────────────┐
             │    Frontend     │
             │ Static Hosting  │
             └────────┬────────┘
                      │
                      │ HTTPS / REST API
                      ▼
             ┌─────────────────┐
             │     Backend     │
             │ Node + Express  │
             └────────┬────────┘
                      │
                      │ Secure DB Connection
                      ▼
             ┌─────────────────┐
             │     MongoDB     │
             │ Managed Cloud DB│
             └─────────────────┘
```

### Production Components

*   **Frontend:** Static hosting platform
*   **Backend:** Node.js hosting platform
*   **Database:** MongoDB cloud deployment
*   **Communication:** HTTPS
*   **Authentication:** JWT
*   **Configuration:** Environment variables

> [!WARNING]
> Sensitive values must never be committed to Git.

**Examples of Environment Variables:**
*   `MONGODB_URI`
*   `JWT_SECRET`
*   `PORT`
*   `CLIENT_URL`
*   `NODE_ENV`

---

# Complete Data Flow

This is the canonical end-to-end data flow that should be used as the basis for subsequent implementation.

```text
                         USER
                           │
                           ▼
                     FRONTEND UI
                           │
                           │ HTTP Request
                           ▼
                    EXPRESS ROUTER
                           │
                           ▼
                      MIDDLEWARE
                     /           \
                    /             \
           Authentication       Validation
                    \             /
                     \           /
                      ▼         ▼
                       CONTROLLER
                           │
                           ▼
                     SERVICE LAYER
                           │
                           ▼
                      DATA MODEL
                           │
                           ▼
                        MONGODB
                           │
                           ▼
                      DATA RESULT
                           │
                           ▼
                     SERVICE LAYER
                           │
                           ▼
                      CONTROLLER
                           │
                           ▼
                     JSON RESPONSE
                           │
                           ▼
                     FRONTEND UI
                           │
                           ▼
                         USER
```

---

# 15. Architecture Decisions

The following decisions should be recorded in `SYSTEM_ARCHITECTURE.md`:

| Decision | Selected Approach |
| :--- | :--- |
| **Architecture** | Three-tier architecture |
| **Frontend** | Web frontend |
| **Backend** | Node.js + Express.js |
| **API Style** | REST |
| **Database** | MongoDB |
| **Authentication** | JWT |
| **Backend Organization** | MVC-oriented layered architecture |
| **Data Access** | Mongoose |
| **API Format** | JSON |
| **Communication** | HTTP/HTTPS |
| **Deployment** | Separate frontend, backend, and database |
| **Configuration** | Environment variables |
| **Version Control** | Git + GitHub |
