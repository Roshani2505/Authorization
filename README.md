# Authorization-Based TODO Application

A secure TODO application built using **Node.js**, **Express.js**, **Supabase (PostgreSQL)**, and **JWT-based Authorization**.  
This project implements user authentication, protected routes, and user-specific TODO management following standard backend practices.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- Supabase (PostgreSQL)
- JSON Web Token (JWT)
- bcrypt
- dotenv

---

## 🎯 Objective

To build a secure TODO application that:
- Authenticates users using JWT
- Protects routes using authorization middleware
- Allows users to manage only their own TODOs
- Follows clean project structure and coding standards

---

## ✨ Features

- User Signup and Login
- Password hashing using bcrypt
- JWT-based authentication with 1 hour expiry
- Protected TODO routes
- User-specific TODO CRUD operations
- Authorization checks to prevent cross-user access
- Clean and modular folder structure

---

## 📁 Project Structure
src/
├── config/
│ └── supabase.js
├── middleware/
│ └── auth.middleware.js
├── controllers/
│ ├── auth.controller.js
│ └── todo.controller.js
├── routes/
│ ├── auth.routes.js
│ └── todo.routes.js
├── app.js
└── server.js

.env.example
README.md
package.json



---

## 🗄️ Database Schema (Supabase)

### Users Table

| Column | Type | Description |
|------|------|-------------|
| id | UUID | Primary Key |
| name | TEXT | User name |
| email | TEXT | Unique email |
| password | TEXT | Hashed password |
| created_at | TIMESTAMP | Auto-generated |

---

### Todos Table

| Column | Type | Description |
|------|------|-------------|
| id | UUID | Primary Key |
| title | TEXT | Todo title |
| completed | BOOLEAN | Completion status |
| userId | UUID | Foreign key (users.id) |
| created_at | TIMESTAMP | Auto-generated |

---

## 🔐 Authentication & Authorization Flow

1. User signs up → password is hashed and stored
2. User logs in → JWT token is generated
3. Token is sent in request headers
4. Middleware verifies token and attaches `userId` to request
5. Protected routes allow access only to authenticated users

### Authorization Header Format


---

## 📌 API Endpoints

### 🔑 Authentication Routes

#### Signup
**POST** `/signup`

Request Body:
```json
{
  "name": "John",
  "email": "john@gmail.com",
  "password": "123456"
}
Response:

{
  "message": "User registered successfully"
}

Login

POST /login

Request Body:

{
  "email": "john@gmail.com",
  "password": "123456"
}


Response:

{
  "token": "jwt_token_here"
}

📝 TODO Routes (Protected)

All TODO routes require a valid JWT token in headers

Create Todo

POST /todos

Request Body:

{
  "title": "Learn JWT Authorization"
}

Get Todos

GET /todos

Returns only the todos belonging to the logged-in user.

Update Todo

PUT /todos/:id

Request Body:

{
  "completed": true
}

Delete Todo

DELETE /todos/:id

🔒 Authorization Rules Implemented

JWT required for all TODO routes

userId is extracted from JWT, not request body

Users can access only their own todos

Unauthorized access returns proper HTTP status codes

⚙️ Environment Variables

Create a .env file in the project root.

PORT=3000
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
JWT_SECRET=your_jwt_secret

.env.example
PORT=
SUPABASE_URL=
SUPABASE_KEY=
JWT_SECRET=

Setup & Run Project
npm install
npm run dev


Server will run on:

http://localhost:3000

HTTP Status Codes Used

201 → Resource created

200 → Successful request

400 → Bad request

401 → Unauthorized

403 → Forbidden

500 → Internal server error