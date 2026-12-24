# Student Management API

A CRUD API built with FastAPI, SQLite and SQLAlchemy.

## Setup (Windows PowerShell)

    python -m venv venv
    .\venv\Scripts\Activate.ps1
    pip install -r requirements.txt

Create a `.env` file containing:

    DATABASE_URL=sqlite:///./students.db

## Run

    uvicorn app.main:app --reload

Open http://127.0.0.1:8000/docs