# 🏪 Store Rating System - Frontend

A modern React application for the Store Rating System that allows Admins, Store Owners, and Users to manage stores and ratings through a role-based dashboard.

## 🚀 Tech Stack

* React 19
* TypeScript
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* Context API
* Cookie-Based Authentication

---

## 📋 Features

### 👑 System Administrator

* Login securely
* Dashboard statistics

  * Total Users
  * Total Stores
  * Total Ratings
* View all users
* Search users
* Create Users

  * Admin
  * Store Owner
  * Normal User
* View all stores
* Search stores
* Create stores and assign owners
* Logout

---

### 👤 Normal User

* Register account
* Login
* View all stores
* Search stores by name or address
* View average store rating
* Submit rating (1-5)
* Update existing rating
* Logout

---

### 🏪 Store Owner

* Login
* View store dashboard
* View average store rating
* View users who submitted ratings
* Change password
* Logout

---

## 🔐 Authentication

Authentication is implemented using secure HTTP cookies.

### Flow

1. User logs in
2. Backend sets JWT token in HttpOnly cookie
3. Frontend uses `withCredentials: true`
4. Authentication state is restored through `/auth/me`
5. Protected routes restrict access based on role

### Advantages

* No token stored in Local Storage
* More secure against XSS attacks
* Production-ready authentication flow

---

## 📁 Project Structure

```text
src/
│
├── api/
│   └── axios.ts
│
├── context/
│   └── AuthContext.tsx
│
├── layouts/
│   ├── AdminLayout.tsx
│   ├── UserLayout.tsx
│   └── OwnerLayout.tsx
│
├── pages/
│   │
│   ├── auth/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── ChangePassword.tsx
│   │
│   ├── admin/
│   │   ├── AdminDashboard.tsx
│   │   ├── Users.tsx
│   │   ├── Stores.tsx
│   │   ├── AddUser.tsx
│   │   └── AddStore.tsx
│   │
│   ├── user/
│   │   └── UserStores.tsx
│   │
│   └── owner/
│       └── OwnerDashboard.tsx
│
├── routes/
│   └── ProtectedRoute.tsx
│
├── types/
│   └── auth.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone <frontend-repository-url>
cd store-rating-frontend
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Application will run at:

```text
http://localhost:5173
```

---

## 🌍 Environment Variables

Create a `.env` file in project root:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🔧 Axios Configuration

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});
```

---

## 📡 API Integration

### Authentication

```http
POST /auth/login
POST /auth/register
POST /auth/logout
GET  /auth/me
PUT  /auth/change-password
```

### Admin

```http
GET  /admin/dashboard
GET  /admin/users
POST /admin/users
GET  /admin/stores
POST /admin/stores
```

### User

```http
GET  /stores
POST /ratings
PUT  /ratings/:storeId
```

### Owner

```http
GET /owner/dashboard
```

---

## 🔒 Protected Routes

Role-based route protection is implemented.

### Admin Routes

```text
/admin
/admin/users
/admin/stores
/admin/add-user
/admin/add-store
```

### User Routes

```text
/stores
```

### Owner Routes

```text
/owner
/owner/change-password
```

---

## 🎨 UI Features

* Responsive design
* Tailwind CSS styling
* Dashboard layouts
* Search functionality
* Role-based navigation
* Mobile-friendly pages
* Clean and modern interface

---

## 📈 Future Improvements

* Toast notifications
* Dark mode
* Data tables with sorting
* Pagination
* Loading skeletons
* Form validation messages
* Dashboard charts
* Unit testing
* E2E testing

---

## 🧪 Test Accounts

### Admin

```text
Email: admin@gmail.com
Password: Admin@123
```

### Store Owner

```text
Email: owner1@gmail.com
Password: Owner@123
```

### Normal User

```text
Email: user1@gmail.com
Password: User@123
```

---

## 🚀 Available Scripts

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 🎯 Assignment Requirements Covered

### System Administrator

* Create users
* Create stores
* Dashboard statistics
* User management
* Store management
* Search functionality

### Normal User

* Registration
* Login
* Store listing
* Search stores
* Submit ratings
* Update ratings

### Store Owner

* Dashboard
* Average rating
* User rating list
* Change password

### General

* Role-based authentication
* Protected routes
* Responsive UI
* Cookie-based JWT authentication
* TypeScript support

---


## ⭐ Store Rating System

A full-stack internship assignment demonstrating role-based authentication, store management, and rating functionality using modern web technologies.
