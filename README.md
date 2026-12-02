# Student Record Management System

A web-based Student Record Management System developed using **React.js, Node.js, Express.js, and MongoDB**. This application helps manage student records through a simple and user-friendly dashboard.

## Features

- Dashboard with total student records
- Add new student records
- View all students
- Update existing student information
- Delete student records
- Search students by name or roll number
- Form validation
- Duplicate roll number prevention
- RESTful API integration
- MongoDB database connectivity

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB
- Mongoose

**API Testing**
- Postman

## Student Information

The system stores the following information:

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
student-record-system/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-record-system
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL shown in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/students | Add student |
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |
| GET | /api/students/search?name=Ali | Search student |

## Database

MongoDB is used to store student records. Mongoose provides schema validation and database operations.

## Testing

All major API operations were tested using Postman, including:

- GET
- POST
- PUT
- DELETE

## Project Purpose

This project was developed as part of the Web Technology Lab assignment to demonstrate frontend development, backend API creation, database integration, validation, and complete CRUD operations.

## Author

**Hadia Javed**

## License

This project was created for educational purposes.