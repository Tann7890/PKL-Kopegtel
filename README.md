# Kopeg Company Profile

A complete web application for Kopeg Company Profile, featuring a React frontend and an Express.js backend.

## 📂 Project Structure

- **frontend/**: React-based user interface.
- **backend/**: Express.js API server with MySQL database.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- MySQL Server

### 1️⃣ Database Setup

1. Create a MySQL database named `kopeg_company_profile`.
2. Configure your database credentials in `backend/.env` (see `backend/.env.example`).
   - If you haven't run migrations yet:
     ```bash
     cd backend
     npx sequelize-cli db:migrate
     npx sequelize-cli db:seed:all # Optional: for seeding initial data
     ```

### 2️⃣ Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3030`.

### 3️⃣ Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:2025`.

## 🛡️ Security Features

This project includes several security enhancements:
- **Helmet**: Adds secure HTTP headers.
- **Rate Limiting**: Protects against brute-force and DoS attacks.
- **HPP**: Prevents HTTP Parameter Pollution.
- **Secure Cookies**: Uses HTTP-only, secure cookies for authentication.
- **CORS Config**: Restricted generic access to trusted origins.

## ⚠️ Important Note for Team

**.gitignore has been removed** as requested, so `node_modules` and `.env` files might be visible if you share this folder directly.
- **DO NOT** commit `.env` files to public repositories if you decide to use Git later.
- It is recommended to re-add `.gitignore` if you plan to use Git for version control in the future.

## 👥 Contributors

- [MUHAMMAD AFTAH AMASENA]
