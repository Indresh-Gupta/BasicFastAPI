import StudentCard from "./StudentCard";
import type { Student } from "../types/student";

interface StudentListProps {
  students: Student[];
  emptyMessage: string;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function StudentList({ students, emptyMessage, onEdit, onDelete }: StudentListProps) {
  if (students.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default StudentList;