# 📚 LMS Dashboard (MERN Stack)

A **Learning Management System (LMS) Dashboard** built using the **MERN Stack** with full authentication and protected routes.  
This application allows users to register, log in, view dashboard statistics, manage courses and lessons, and view their profile.

---

## 🚀 Features

- User Registration & Login
- JWT-based Authentication
- Protected Routes (Dashboard, Courses, Lessons, Profile)
- Logout Functionality
- Dashboard with summary data
- Courses management (title, description, duration)
- Lessons management with completion status
- Profile page showing logged-in user details
- Professional and responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt.js

---


## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/USERNAME/REPO_NAME.git
cd lms-dashboard
cd backend
npm install
npm start

Create a .env file:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

Frontend Setup
cd frontend
npm install
npm start