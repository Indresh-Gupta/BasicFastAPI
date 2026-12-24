# from fastapi import FastAPI

# from app.database import Base, engine
# from app.models.student import Student
# from app.routes.student import router as student_router

# Base.metadata.create_all(bind=engine)

# app = FastAPI(title="Student Management API")

# app.include_router(student_router)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models.student import Student
from app.routes.student import router as student_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Student Management API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Content-Type"],
)

app.include_router(student_router)