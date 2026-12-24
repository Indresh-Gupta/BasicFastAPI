from sqlalchemy.orm import Session

from app.models.student import Student
from app.schemas.student import StudentCreate, StudentUpdate


def get_all_students(db: Session):
    return db.query(Student).all()


def get_student(db: Session, student_id: int):
    return db.get(Student, student_id)


def get_student_by_email(db: Session, email: str):
    return db.query(Student).filter(Student.email == email).first()


def create_student(db: Session, data: StudentCreate):
    student = Student(
        name=data.name,
        email=data.email,
        age=data.age,
        course=data.course
    )
    db.add(student)
    db.commit()
    db.refresh(student)
    return student


def update_student(db: Session, student: Student, data: StudentUpdate):
    student.name = data.name
    student.email = data.email
    student.age = data.age
    student.course = data.course
    db.commit()
    db.refresh(student)
    return student


def delete_student(db: Session, student: Student):
    db.delete(student)
    db.commit()