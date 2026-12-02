const mongoose = require("mongoose");
const Student = require("../models/Student");

// ---------- Validation ----------
const validateStudent = (data) => {
  const errors = [];

  // Empty form prevention
  if (!data || Object.keys(data).length === 0) {
    return ["Form cannot be empty"];
  }

  const requiredFields = {
    studentName: "Student name",
    rollNumber: "Roll number",
    email: "Email",
    department: "Department",
    semester: "Semester",
    section: "Section",
    contactNumber: "Contact number",
    address: "Address",
  };

  // Required field validation
  for (const [field, label] of Object.entries(requiredFields)) {
    const value = data[field];
    if (value === undefined || value === null || String(value).trim() === "") {
      errors.push(`${label} is required`);
    }
  }

  // Email format validation
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.push("Email format is invalid");
  }

  // Semester validation
  if (data.semester && (isNaN(data.semester) || data.semester < 1 || data.semester > 8)) {
    errors.push("Semester must be a number between 1 and 8");
  }

  return errors;
};

// Handles duplicate key, mongoose validation and bad id errors
const handleError = (res, error) => {
  if (error.code === 11000) {
    return res
      .status(409)
      .json({ success: false, message: "Roll number already exists" });
  }
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid student ID" });
  }
  return res
    .status(500)
    .json({ success: false, message: "Server error", error: error.message });
};

// ---------- Add student ----------
const addStudent = async (req, res) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }

    const existing = await Student.findOne({ rollNumber: req.body.rollNumber.trim() });
    if (existing) {
      return res
        .status(409)
        .json({ success: false, message: "Roll number already exists" });
    }

    const student = await Student.create(req.body);
    res
      .status(201)
      .json({ success: true, message: "Student added successfully", data: student });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------- Get all students ----------
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------- Get student by ID ----------
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------- Update student ----------
const updateStudent = async (req, res) => {
  try {
    const errors = validateStudent(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(", ") });
    }

    // Duplicate roll number check (ignore the same student)
    const duplicate = await Student.findOne({
      rollNumber: req.body.rollNumber.trim(),
      _id: { $ne: req.params.id },
    });
    if (duplicate) {
      return res
        .status(409)
        .json({ success: false, message: "Roll number already exists" });
    }

    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Student updated successfully", data: student });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------- Delete student ----------
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    handleError(res, error);
  }
};

// ---------- Search student (by name or roll number) ----------
const searchStudent = async (req, res) => {
  try {
    const keyword = (req.query.name || req.query.roll || "").trim();
    if (!keyword) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a name or roll number to search" });
    }

    const safe = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(safe, "i");

    const students = await Student.find({
      $or: [{ studentName: regex }, { rollNumber: regex }],
    });

    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudent,
  validateStudent,
};