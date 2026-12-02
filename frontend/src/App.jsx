
import './App.css'
import axios from 'axios'
import { useEffect, useState } from 'react'

const API_URL = 'http://localhost:5000/api/students'

const initialForm = {
  studentName: '',
  rollNumber: '',
  email: '',
  department: '',
  semester: '',
  section: '',
  contactNumber: '',
  address: ''
}

function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(initialForm)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Get all students
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL)
      setStudents(response.data.data || [])
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load students. Check backend server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Search student by name or roll number
  const handleSearch = async (e) => {
    e.preventDefault()

    if (!searchTerm.trim()) {
      fetchStudents()
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        `${API_URL}/search?name=${encodeURIComponent(searchTerm.trim())}`
      )

      setStudents(response.data.data || [])
      setMessage('')
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Search failed.')
    } finally {
      setLoading(false)
    }
  }

  // Edit student
  const handleEdit = (student) => {
    setEditingStudent(student)

    setFormData({
      studentName: student.studentName,
      rollNumber: student.rollNumber,
      email: student.email,
      department: student.department,
      semester: String(student.semester),
      section: student.section,
      contactNumber: student.contactNumber,
      address: student.address
    })

    setShowForm(true)
    setMessage('')
  }

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const studentData = {
        ...formData,
        semester: Number(formData.semester)
      }

      let response

      if (editingStudent) {
        response = await axios.put(
          `${API_URL}/${editingStudent._id}`,
          studentData
        )
      } else {
        response = await axios.post(API_URL, studentData)
      }

      setMessage(
        response.data.message ||
        (editingStudent
          ? 'Student updated successfully!'
          : 'Student added successfully!')
      )

      setFormData(initialForm)
      setEditingStudent(null)
      setShowForm(false)
      setSearchTerm('')

      await fetchStudents()

    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Unable to save student.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) return

    try {
      const response = await axios.delete(`${API_URL}/${id}`)

      setMessage(
        response.data.message || 'Student deleted successfully!'
      )

      await fetchStudents()

    } catch (err) {
      setMessage(
        err.response?.data?.message || 'Unable to delete student.'
      )
    }
  }

  // Close form
  const closeForm = () => {
    setShowForm(false)
    setFormData(initialForm)
    setEditingStudent(null)
  }

  // Reset search
  const resetSearch = () => {
    setSearchTerm('')
    setMessage('')
    setLoading(true)
    fetchStudents()
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>StudentMS</h2>

        <nav>
          <p>Dashboard</p>

          <p onClick={resetSearch}>
            All Students
          </p>

          <p onClick={() => {
            setEditingStudent(null)
            setFormData(initialForm)
            setShowForm(true)
            setMessage('')
          }}>
            Add Student
          </p>
        </nav>
      </aside>

      <main className="main-content">

        <h1>Dashboard</h1>
        <p>Welcome to Student Record Management System</p>

        <div className="stats">

          <div className="stat-card">
            <h3>Total Students</h3>
            <h2>{students.length}</h2>
          </div>

          <div className="stat-card">
            <h3>System Status</h3>
            <h2>Active</h2>
          </div>

        </div>

        <div className="student-section">

          <h2>Student Records</h2>
          <p>Manage and view all student information here.</p>

          <button onClick={() => {
            setEditingStudent(null)
            setFormData(initialForm)
            setShowForm(true)
            setMessage('')
          }}>
            Add New Student
          </button>

          {/* Search Section */}
          <form
            onSubmit={handleSearch}
            style={{
              display: 'flex',
              gap: '10px',
              marginTop: '20px',
              marginBottom: '20px',
              flexWrap: 'wrap'
            }}
          >
            <input
              type="text"
              placeholder="Search by student name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '12px',
                width: '300px',
                maxWidth: '100%',
                border: '1px solid #ccc',
                borderRadius: '6px'
              }}
            />

            <button type="submit">
              Search
            </button>

            <button type="button" onClick={resetSearch}>
              Show All
            </button>
          </form>

          {message && (
            <p style={{
              color: message.toLowerCase().includes('successfully')
                ? 'green'
                : 'red'
            }}>
              {message}
            </p>
          )}

          {/* Add / Edit Form */}
          {showForm && (
            <div className="student-form">

              <h3>
                {editingStudent ? 'Edit Student' : 'Add New Student'}
              </h3>

              <form onSubmit={handleSubmit}>

                <div className="form-grid">

                  <input
                    type="text"
                    name="studentName"
                    placeholder="Student Name"
                    value={formData.studentName}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="rollNumber"
                    placeholder="Roll Number"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                  />

                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Semester</option>

                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>
                        Semester {num}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    name="section"
                    placeholder="Section (e.g. A)"
                    value={formData.section}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="tel"
                    name="contactNumber"
                    placeholder="Contact Number"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    required
                  />

                  <textarea
                    name="address"
                    placeholder="Complete Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-buttons">

                  <button type="submit" disabled={saving}>
                    {saving
                      ? 'Saving...'
                      : editingStudent
                        ? 'Update Student'
                        : 'Save Student'}
                  </button>

                  <button type="button" onClick={closeForm}>
                    Close
                  </button>

                </div>

              </form>
            </div>
          )}

          {loading && <p>Loading students...</p>}

          {error && (
            <p style={{ color: 'red' }}>{error}</p>
          )}

          {/* Students Table */}
          {!loading && !error && (
            <div className="table-responsive">

              <table className="table table-striped table-hover">

                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Roll Number</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Section</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {students.length > 0 ? (
                    students.map(student => (
                      <tr key={student._id}>
                        <td>{student.studentName}</td>
                        <td>{student.rollNumber}</td>
                        <td>{student.email}</td>
                        <td>{student.department}</td>
                        <td>{student.semester}</td>
                        <td>{student.section}</td>
                        <td>{student.address}</td>

                        <td>
                          <button
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(student._id)}
                            style={{ marginLeft: '5px' }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8">
                        No students found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>
          )}

        </div>
      </main>
    </div>
  )
}

export default App
