# 🚀 RKBlog – Modern Social Blogging Platform

<p align="center">
  <img src="./src/assets/banner.png" alt="RKBlog Banner" width="100%" />
</p>

<p align="center">
  <strong>Share your unique voice with the world.</strong><br/>
  A production-ready full-stack social blogging platform built using the MERN stack with secure authentication, real-time notifications, and a modern UI/UX system.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge&logo=mongodb" />
  <img src="https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge&logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel" />
</p>

---

> A production-ready full-stack social blogging platform built using the MERN stack with real-time notifications, secure authentication, and a modern UI/UX system.

---

## 🌍 Live Application

🔗 **Frontend (Vercel):** [https://rkblog-frontend.vercel.app](https://rk-blog-frontend.vercel.app/)  
🔌 **Backend (Render API):** https://rkblog-backend.onrender.com  

---

## 📌 Overview

**RKBlog** is a scalable social blogging platform where users can:

- ✍️ Publish stories
- ❤️ Like and bookmark posts
- 💬 Comment with nested replies
- 👥 Follow other users
- 🔔 Receive real-time notifications
- 📊 Manage a personalized dashboard
- 🌗 Toggle between Dark & Light modes

The application focuses on **security, scalability, clean architecture, and modern UI/UX design**.

---

# ✨ Core Features

---

## 🔐 Authentication & Security

- JWT-based authentication
- HttpOnly cookies (XSS protection)
- Secure production cookie configuration (`SameSite=None`, `Secure`)
- Persistent login sessions
- Protected routes
- Secure logout handling
- Rate limiting middleware
- Helmet security headers

---

## 📝 Blogging System

- Create, edit, and delete posts
- Cover image upload (Cloudinary integration)
- Category-based publishing
- Public home feed
- Optimistic UI updates for likes
- Bookmark functionality
- Story detail page with full content

---

## 💬 Nested Comment System

- Recursive comment rendering
- Reply to specific comments
- Structured threaded discussions

---

## 👥 Social Interaction

- Follow / Unfollow users
- Public profile pages
- Followers & Following count
- Like counter
- Comment counter

---

## 🔔 Real-Time Notifications

- Socket.io integration
- Instant notification delivery
- Notification badge in navbar
- Notification history page

---

## 📊 Dashboard

- Personal user dashboard
- My Stories management
- Edit & Delete controls
- User statistics:
  - Total Posts
  - Followers
  - Following

---

## 🎨 UI / UX

- Fully responsive design
- Dark / Light theme toggle
- Modern hero landing section
- Professional footer with:
  - Quick Links
  - Privacy Policy
  - Terms of Service
  - Cookie Policy
- Skeleton loaders for better perceived performance
- Clean and modular component architecture

---

# 🛠 Tech Stack

## Frontend

- React (Vite)
- React Router DOM v6
- Tailwind CSS
- Axios (with interceptors)
- Socket.io-client
- React Hot Toast
- Lucide React Icons
- Context API (Auth + Socket)

---

## Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Cookie-parser
- Cloudinary (Image Storage)
- Rate Limiting Middleware
- Helmet Security
- RESTful API (MVC architecture)

---

# 🏗 Architecture Highlights

- Context-based global state management
- Dedicated SocketContext for real-time communication
- Recursive Comment Component
- Axios global interceptor for auth handling
- Optimistic UI updates
- RESTful modular route structure
- Production-ready CORS configuration

---

# 📸 Application Preview

### 🏠 Landing Page
Modern hero section with Dark/Light toggle.

### 📚 Story Feed
Author details, cover image, likes, comments, bookmarks.

### 👤 Dashboard
User profile panel, story management, and stats.

### ✍️ Write Panel
Story title, content editor, cover image upload, and publishing workflow.

### 🔔 Notifications
Real-time updates and history view.

---

# ⚙️ Local Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/rkblog-frontend.git
cd rkblog-frontend
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Environment Variables

Create `.env` file in root directory:

```
VITE_API_URL=http://localhost:5000/api
```

For production testing:

```
For production demo, use the deployed backend URL.
```

## 4️⃣ Run Development Server

```bash
npm run dev
```

Open:
```
http://localhost:5173
```

---

# 🚀 Deployment

## Frontend (Vercel)

- Connect GitHub repository
- Add environment variable:
  ```
  VITE_API_URL=https://your-backend-url/api
  ```

## Backend (Render)

- Configure environment variables
- Enable CORS with frontend origin
- Configure secure cookies

---

# 🎯 What This Project Demonstrates

- Full-stack MERN development
- Secure authentication architecture
- Real-time event-driven system design
- Scalable project structure
- Production-ready UI patterns
- Clean separation of concerns (MVC)

---

# 👨‍💻 Author

**Raja Kumar**  
Final-Year B.Tech Computer Science Engineer  

GitHub: https://github.com/sahni-raja  
LinkedIn: https://linkedin.com/in/raja-sahani 

---

# ⭐ Why RKBlog Stands Out

Unlike basic CRUD blog applications, RKBlog includes:

- Real-time notifications
- Nested comments
- Follow system
- Secure cookie-based authentication
- Dashboard analytics
- Dark/Light theme toggle
- Legal & policy pages
- Production-ready deployment

This makes it closer to a real-world SaaS platform rather than a simple academic project.

---

Made with ❤️ using the MERN Stack
