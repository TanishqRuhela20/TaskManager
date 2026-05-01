# Team Task Manager

A full‑stack web application for managing team projects and tasks.  
Built with **React (Vite)** on the frontend and **Node.js + Express + MySQL (Railway)** on the backend.

---

## 📂 Project Structure

```
team-task-manager/
│
├── backend/          # Express.js + MySQL server
│   ├── server.js     # Main backend entry point
│   ├── package.json
│   └── .env          # Environment variables (not committed)
│
├── frontend/         # Vite React app
│   ├── vite-project/
│   │   ├── src/
│   │   │   ├── App.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── SignupForm.jsx
│   │   │   ├── api.js
│   │   │   └── assets/
│   │   ├── package.json
│   │   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Backend Setup

1. Navigate to backend:
   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file with your Railway MySQL credentials:
   ```env
   MYSQLHOST=your-host
   MYSQLPORT=your-port
   MYSQLUSER=your-username
   MYSQLPASSWORD=your-password
   MYSQLDATABASE=your-database
   PORT=5000
   JWT_SECRET=your-secret-key
   ```

3. Start backend:
   ```bash
   npm run dev
   ```
   You should see:
   ```
   Server running on port 5000
   MySQL connected on Railway
   ```

---

## ⚙️ Frontend Setup

1. Navigate to frontend:
   ```bash
   cd frontend/vite-project
   npm install
   ```

2. Start frontend:
   ```bash
   npm run dev
   ```
   Vite will serve the app at:
   ```
   http://localhost:5173
   ```

---

## 🔑 Authentication Flow

- **Signup** → Creates a new user in MySQL with a hashed password.
- **Login** → Verifies credentials, returns a JWT token.
- **Token Storage** → JWT is stored in `localStorage` for authenticated requests.

---

## 🗄️ Database Schema

Run this SQL in Railway MySQL:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) UNIQUE,
  password VARCHAR(255)
);
```

---

## 🚀 Usage

1. Open `http://localhost:5173` in your browser.
2. Use the **Signup form** to create a new account.
3. Use the **Login form** to authenticate.
4. JWT token is logged in console and stored in `localStorage`.

---

## Scripts

- `npm run dev` → Start development server (backend or frontend).
- `npm run build` → Build frontend for production.
- `npm start` → Run backend in production mode.

---

## Tech Stack

- **Frontend**: React, Vite
- **Backend**: Node.js, Express
- **Database**: MySQL (Railway)
- **Auth**: bcrypt for password hashing, JWT for authentication
