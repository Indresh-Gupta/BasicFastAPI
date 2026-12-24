from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.crud import student as crud
from app.database import get_db
from app.schemas.student import StudentCreate, StudentResponse, StudentUpdate

router = APIRouter(prefix="/students", tags=["Students"])


@router.post("", response_model=StudentResponse, status_code=status.HTTP_201_CREATED)
def create_student(data: StudentCreate, db: Session = Depends(get_db)):
    if crud.get_student_by_email(db, data.email):
        raise HTTPException(status_code=409, detail="Email already exists")
    return crud.create_student(db, data)


@router.get("", response_model=list[StudentResponse])
def get_all_students(db: Session = Depends(get_db)):
    return crud.get_all_students(db)


@router.get("/{student_id}", response_model=StudentResponse)
def get_student(student_id: int, db: Session = Depends(get_db)):
    student = crud.get_student(db, student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student


@router.put("/{student_id}", response_model=StudentResponse)
def update_student(student_id: int, data: StudentUpdate, db: Session = Depends(get_db)):
    student = crud.get_student(db, student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")

    existing = crud.get_student_by_email(db, data.email)
    if existing and existing.id != student_id:
        raise HTTPException(status_code=409, detail="Email already exists")

    return crud.update_student(db, student, data)


@router.delete("/{student_id}")
def delete_student(student_id: int, db: Session = Depends(get_db)):
    student = crud.get_student(db, student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    crud.delete_student(db, student)
    return {"message": "Student deleted successfully"}