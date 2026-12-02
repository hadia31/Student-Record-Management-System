const express = require("express");
const router = express.Router();
const {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudent,
} = require("../controllers/studentController");

router.post("/", addStudent);
router.get("/", getStudents);

// Search route /:id se PEHLE hona zaroori hai
router.get("/search", searchStudent);

router.get("/:id", getStudentById);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;