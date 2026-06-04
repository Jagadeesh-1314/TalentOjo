# 🏪 Store Rating System

A full-stack web application that allows users to submit ratings for stores while providing role-based access for System Administrators, Store Owners, and Normal Users.

Built as a Full Stack Internship Coding Challenge using modern web technologies and best practices.

---

# 🚀 Live Features

## 👑 System Administrator

* Secure Login
* Dashboard Statistics

  * Total Users
  * Total Stores
  * Total Ratings
* Create Admin Users
* Create Store Owners
* Create Normal Users
* Create Stores
* Assign Stores to Owners
* View All Users
* View All Stores
* Search Users
* Search Stores
* Logout

---

## 👤 Normal User

* User Registration
* Secure Login
* View All Stores
* Search Stores by Name
* Search Stores by Address
* View Overall Store Rating
* Submit Rating (1–5)
* Update Existing Rating
* Logout

---

## 🏪 Store Owner

* Secure Login
* View Assigned Store Dashboard
* View Average Store Rating
* View Users Who Submitted Ratings
* Change Password
* Logout

---

# 🛠️ Tech Stack

## Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios
* React Router DOM
* Context API

## Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* JWT Authentication
* bcrypt
* Express Validator

## Database

* MySQL

---

# 🔐 Authentication

The application uses JWT-based authentication with secure HTTP-only cookies.

### Authentication Flow

1. User logs in
2. Backend generates JWT token
3. JWT stored in HTTP-only cookie
4. Frontend uses `withCredentials: true`
5. Protected routes verify authentication and role permissions

### Benefits

* Secure authentication
* No token stored in Local Storage
* Role-based authorization
* Production-ready architecture

---

# 📁 Project Structure

```text
store-rating-system/
│
├── backend/
│   │
│   ├── prisma/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── package.json
│   └── README.md
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

# ⚙️ Setup Instructions

## Prerequisites

* Node.js 18+
* MySQL 8+
* npm

---

# Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
DATABASE_URL="mysql://root:password@localhost:3306/store_rating"

JWT_SECRET="your_jwt_secret"

PORT=5000
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run migrations:

```bash
npx prisma migrate dev --name init
```

Start backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

---

# Frontend Setup

Navigate to frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

# 🌱 Automatic Database Seeding

When the backend starts:

* Database connection is verified
* Bootstrap script executes
* Seed data is created automatically
* Duplicate data is prevented using Prisma upsert

### Seeded Accounts

#### Admin

```text
Email: admin@gmail.com
Password: Admin@123
```

#### Store Owner

```text
Email: owner1@gmail.com
Password: Owner@123
```

#### Normal User

```text
Email: user1@gmail.com
Password: User@123
```

---

# 📡 API Overview

## Authentication

```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/me
PUT  /api/auth/change-password
```

---

## Admin APIs

```http
GET  /api/admin/dashboard
GET  /api/admin/users
POST /api/admin/users
GET  /api/admin/stores
POST /api/admin/stores
```

---

## Store APIs

```http
GET /api/stores
```

---

## Rating APIs

```http
POST /api/ratings
PUT  /api/ratings/:storeId
```

---

## Owner APIs

```http
GET /api/owner/dashboard
```

---

# 🔒 Role-Based Access

| Role  | Access                  |
| ----- | ----------------------- |
| Admin | Full System Access      |
| User  | Store Listing & Ratings |
| Owner | Store Analytics         |

---

# 📋 Assignment Requirements Covered

## System Administrator

* Add Users
* Add Stores
* Dashboard Statistics
* View Users
* View Stores
* Search Functionality

## Normal User

* Registration
* Login
* View Stores
* Search Stores
* Submit Ratings
* Update Ratings

## Store Owner

* Dashboard
* Average Rating
* View Submitted Ratings
* Change Password

## General

* Authentication
* Authorization
* Role-Based Access Control
* Secure Password Storage
* Responsive UI
* Cookie-Based JWT Authentication

---

# 🌟 Highlights

* Full Stack TypeScript Application
* Prisma ORM
* MySQL Database
* Secure JWT Authentication
* HTTP-only Cookies
* Responsive UI with Tailwind CSS
* Role-Based Access Control
* Automatic Database Seeding
* Clean Project Architecture
* Production-Ready Code Structure

---

# 🔮 Future Enhancements

* Swagger API Documentation
* Pagination
* Sorting on All Tables
* Dashboard Charts
* Dark Mode
* Docker Support
* CI/CD Pipeline
* Unit Testing
* E2E Testing
* Redis Caching

---

# ⭐ Project Summary

The Store Rating System demonstrates a complete full-stack implementation with role-based authentication, secure cookie-based JWT authorization, store management, user ratings, and dashboard analytics. The project follows modern development practices and is designed to be scalable, maintainable, and production-ready.
