import { FaEdit, FaTrash } from "react-icons/fa";
import type { Student } from "../types/student";

interface StudentCardProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function StudentCard({ student, onEdit, onDelete }: StudentCardProps) {
  return (
    <article className="student-card">
      <h3>{student.name}</h3>
      <p>{student.email}</p>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>

      <div className="card-actions">
        <button type="button" onClick={() => onEdit(student)}>
          <FaEdit aria-hidden="true" /> Edit
        </button>
        <button type="button" className="delete-button" onClick={() => onDelete(student)}>
          <FaTrash aria-hidden="true" /> Delete
        </button>
      </div>
    </article>
  );
}

export default StudentCard;