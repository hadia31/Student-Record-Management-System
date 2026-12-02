# Student Record Management System

A Full-Stack Web Application developed using React.js, Node.js, Express.js, and MongoDB to manage student records efficiently.

## Features

- Interactive Dashboard
- Add New Students
- View All Student Records
- Update Student Information
- Delete Student Records
- Search by Student Name or Roll Number
- Email and Required Field Validation
- Duplicate Roll Number Prevention
- MongoDB Database Integration
- RESTful API

## Technologies

**Frontend:** React.js, Vite, JavaScript, CSS, Axios

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**API Testing:** Postman

## Student Information

- Student Name
- Roll Number
- Email
- Department
- Semester
- Section
- Contact Number
- Address

## Project Structure

```text
Student-Record-Management-System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/hadia31/Student-Record-Management-System.git
cd Student-Record-Management-System
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
node server.js
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Add Student |
| GET | /api/students | Get All Students |
| GET | /api/students/:id | Get Student by ID |
| PUT | /api/students/:id | Update Student |
| DELETE | /api/students/:id | Delete Student |
| GET | /api/students/search?name=Ali | Search Student |

## Testing

Backend APIs were tested using Postman, including GET, POST, PUT, and DELETE operations.

## Author

**Hadia Javed**

GitHub: [@hadia31](https://github.com/hadia31)

## Repository

[Student Record Management System](https://github.com/hadia31/Student-Record-Management-System)

---

Developed as an individual Web Technology Lab project.