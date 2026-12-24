import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";

import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  createStudent,
  deleteStudent,
  getErrorMessage,
  getStudents,
  updateStudent,
} from "./services/studentService";
import type { Student, StudentInput } from "./types/student";
import "./App.css";

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getStudents()
      .then(setStudents)
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false));
  }, []);

  async function refreshStudents() {
    try {
      setStudents(await getStudents());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function clearMessages() {
    setSuccess("");
    setError("");
  }

  function closeForm() {
    setShowForm(false);
    setEditingStudent(null);
  }

  function handleAdd() {
    clearMessages();
    setEditingStudent(null);
    setShowForm(true);
  }

  function handleEdit(student: Student) {
    clearMessages();
    setEditingStudent(student);
    setShowForm(true);
  }

  async function handleSubmit(data: StudentInput) {
    clearMessages();
    setIsSaving(true);
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, data);
        setSuccess("Student updated successfully.");
      } else {
        await createStudent(data);
        setSuccess("Student added successfully.");
      }
      closeForm();
      await refreshStudents();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(student: Student) {
    if (!window.confirm(`Delete ${student.name}?`)) {
      return;
    }
    clearMessages();
    try {
      const result = await deleteStudent(student.id);
      setSuccess(result.message);
      if (editingStudent?.id === student.id) {
        closeForm();
      }
      await refreshStudents();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  const text = search.trim().toLowerCase();
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(text) ||
      student.email.toLowerCase().includes(text)
  );

  return (
    <>
      <Navbar title="Student Management System" />

      <main className="container">
        <div className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Total students: {students.length}</p>
          </div>
          <button type="button" onClick={handleAdd} disabled={isSaving}>
            <FaPlus aria-hidden="true" /> Add Student
          </button>
        </div>

        {success && <p className="message success">{success}</p>}
        {error && <p className="message error">{error}</p>}

        {showForm && (
          <StudentForm
            key={editingStudent?.id ?? "new"}
            editingStudent={editingStudent}
            isSaving={isSaving}
            onSubmit={handleSubmit}
            onCancel={closeForm}
          />
        )}

        <input
          className="search-input"
          aria-label="Search students"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {isLoading ? (
          <p>Loading students...</p>
        ) : (
          <StudentList
            students={filteredStudents}
            emptyMessage={text ? "No matching students." : "No students to show."}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </>
  );
}

export default App;