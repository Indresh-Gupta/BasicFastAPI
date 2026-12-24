from pydantic import BaseModel, ConfigDict, Field


class StudentCreate(BaseModel):
    name: str = Field(min_length=1)
    email: str = Field(min_length=1)
    age: int = Field(gt=0)
    course: str = Field(min_length=1)


class StudentUpdate(StudentCreate):
    pass


class StudentResponse(StudentCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)