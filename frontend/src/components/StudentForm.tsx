import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Student, StudentInput } from "../types/student";

interface StudentFormProps {
  editingStudent: Student | null;
  isSaving: boolean;
  onSubmit: (data: StudentInput) => void;
  onCancel: () => void;
}

function StudentForm({ editingStudent, isSaving, onSubmit, onCancel }: StudentFormProps) {
  const [name, setName] = useState(editingStudent?.name ?? "");
  const [email, setEmail] = useState(editingStudent?.email ?? "");
  const [age, setAge] = useState(editingStudent ? String(editingStudent.age) : "");
  const [course, setCourse] = useState(editingStudent?.course ?? "");
  const [error, setError] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      setError("Fields cannot contain only spaces.");
      return;
    }

    setError("");
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      age: Number(age),
      course: course.trim(),
    });
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>

      {error && <p className="message error">{error}</p>}

      <label>
        Name
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </label>

      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>

      <label>
        Age
        <input type="number" min="1" value={age} onChange={(e) => setAge(e.target.value)} required />
      </label>

      <label>
        Course
        <input value={course} onChange={(e) => setCourse(e.target.value)} required />
      </label>

      <div className="form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : editingStudent ? "Update" : "Save"}
        </button>
        <button type="button" onClick={onCancel} disabled={isSaving}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;