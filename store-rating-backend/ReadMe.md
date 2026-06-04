# 🏪 Store Rating System - Backend API

A full-stack ready **backend system** that allows users to rate stores (1–5), with **role-based access control** for **Admin**, **Store Owners**, and **Normal Users**.

Built with modern tools for scalability, security, and maintainability.

---

## 🚀 Tech Stack

| Category         | Technology              |
|------------------|-------------------------|
| Backend          | Node.js + Express.js    |
| Language         | TypeScript              |
| Database         | MySQL                   |
| ORM              | Prisma                  |
| Authentication   | JWT                     |
| Password Security| bcrypt                  |
| Validation       | express-validator       |

---

## 🎯 Features

### 👑 Admin
- Create users (Admin, Owner, User)
- Create stores
- View dashboard statistics
- View all users & stores with filtering & sorting
- View detailed user information

### 👤 Normal User
- Register & login
- View all stores
- Search stores by name or address
- Submit rating (1–5) per store
- Update existing rating
- View own rating for each store
- Change password

### 🏪 Store Owner
- View dashboard
- See average rating of their store
- View all users who rated their store

---

## 📁 Project Structure

```
store-rating-backend/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── config/
│   │   └── prisma.ts
│   │
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── admin.controller.ts
│   │   ├── store.controller.ts
│   │   ├── rating.controller.ts
│   │   └── owner.controller.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── role.middleware.ts
│   │   └── validation.middleware.ts
│   │
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── admin.routes.ts
│   │   ├── store.routes.ts
│   │   ├── rating.routes.ts
│   │   └── owner.routes.ts
│   ├── scripts/
│   │   ├── bootstrap.ts
│   │   └── seed.ts
│   │
│   ├── utils/
│   │   ├── hash.ts
│   │   └── jwt.ts
│   │
│   ├── types/
│   │   └── express.d.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env
├── package.json
└── README.md

```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd store-rating-backend
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="mysql://root:password@localhost:3306/store_rating"
JWT_SECRET="your_secret_key"
PORT=5000
```

### 4️⃣ Setup Database

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5️⃣ Run Server (Development)

```bash
npm run dev
```

### 6️⃣ Run Server with dummy data (Development)

```bash
npm run dev:dummydata
```


## 🔄 Auto-Setup on Startup

When the server starts, it automatically:

- ✅ Connects to the database  
- ✅ Runs the bootstrap script  
- ✅ Seeds default data (Admin, Owners, Users, Stores, Ratings)  

---

## 🔑 Default Login Credentials

| Role   | Email           | Password     |
|--------|-----------------|--------------|
| Admin  | admin@gmail.com | Admin@123    |
| Owner  | owner1@gmail.com| Owner@123    |
| Owner  | owner2@gmail.com| Owner@123    |
| User   | user1@gmail.com | User@123     |
| User   | user2@gmail.com | User@123     |

---

## 📡 API Endpoints

### 🔐 Authentication

| Method | Endpoint                  | Description         |
|--------|---------------------------|---------------------|
| POST   | `/api/auth/register`      | Register new user   |
| POST   | `/api/auth/login`         | Login user          |
| PUT    | `/api/auth/change-password`| Change password     |

### 👑 Admin

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| GET    | `/api/admin/dashboard` | Dashboard stats          |
| POST   | `/api/admin/users`     | Create user              |
| GET    | `/api/admin/users`     | List all users           |
| GET    | `/api/admin/users/:id` | Get user details         |
| POST   | `/api/admin/stores`    | Create store             |
| GET    | `/api/admin/stores`    | List all stores          |

### 🏪 Stores

| Method | Endpoint          | Description                     |
|--------|-------------------|---------------------------------|
| GET    | `/api/stores`     | List stores (with search)       |

**Query Parameters:**
- `?name=` — Filter by store name  
- `?address=` — Filter by store address  

### ⭐ Ratings

| Method | Endpoint              | Description                |
|--------|-----------------------|----------------------------|
| POST   | `/api/ratings`        | Submit rating (1–5)        |
| PUT    | `/api/ratings/:storeId` | Update rating for store  |

### 🏪 Store Owner

| Method | Endpoint            | Description                    |
|--------|---------------------|--------------------------------|
| GET    | `/api/owner/dashboard` | Owner dashboard             |
| GET    | `/api/owner/ratings`   | View users who rated store  |

---

## 🔐 Authentication

All protected endpoints require:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 🧪 Sample Rating Flow

1. Admin creates a store  
2. User logs in  
3. User views all stores  
4. User submits a rating (1–5)  
5. User updates rating if needed  
6. Owner views dashboard analytics  

---

## 📊 Database Schema (Overview)

- **Users** — Roles: `ADMIN`, `USER`, `OWNER`  
- **Stores** — Linked to an `OWNER`  
- **Ratings** — One-to-one mapping: `USER → STORE`  

---

## ✨ Key Highlights

- ✅ Role-based access control (RBAC)  
- ✅ Secure JWT authentication  
- ✅ One rating per user per store  
- ✅ Auto-seeding for instant setup  
- ✅ Clean, modular architecture  
- ✅ Production-ready structure  
