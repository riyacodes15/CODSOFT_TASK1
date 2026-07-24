# Student Record Management API

## 📌 Project Overview

The Student Record Management API is a RESTful backend application built using Node.js, Express.js, and MongoDB. It allows users to manage students, courses, and enrollments through CRUD operations.

---

## 🚀 Features

- Student CRUD Operations
- Course CRUD Operations
- Enrollment Management
- MongoDB Atlas Integration
- RESTful API
- Error Handling

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

---

## 📂 Project Structure

```
student-record-api
│── config
│── controllers
│── middleware
│── models
│── routes
│── .env
│── .gitignore
│── app.js
│── server.js
│── package.json
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/riyacodes15/CODSOFT_TASK1.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the server

```bash
npm run dev
```

---

## 📌 API Endpoints

### Students

| Method | Endpoint |
|---------|----------|
| POST | /api/students |
| GET | /api/students |
| GET | /api/students/:id |
| PUT | /api/students/:id |
| DELETE | /api/students/:id |

### Courses

| Method | Endpoint |
|---------|----------|
| POST | /api/courses |
| GET | /api/courses |
| GET | /api/courses/:id |
| PUT | /api/courses/:id |
| DELETE | /api/courses/:id |

### Enrollments

| Method | Endpoint |
|---------|----------|
| POST | /api/enrollments |
| GET | /api/enrollments |
| GET | /api/enrollments/:id |
| DELETE | /api/enrollments/:id |

---

## 👩‍💻 Author

**Riya Singh**

Backend Development Internship – CodSoft