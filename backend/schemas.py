from pydantic import BaseModel
from datetime import datetime
from typing import List


class UserCreate(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class QueryRequest(BaseModel):
    question: str
    language: str = "English"


class QueryResponse(BaseModel):
    answer: str
    sources: List[str]


class EligibilityRequest(BaseModel):
    income: str
    girl_age: str
    education_level: str
    language: str = "English"


class EligibilityResponse(BaseModel):
    answer: str
    sources: List[str]


class QueryHistoryOut(BaseModel):
    id: int
    question: str
    answer: str
    language: str
    created_at: datetime

    class Config:
        from_attributes = True


class SchemeOut(BaseModel):
    id: int
    scheme_id: str
    name: str
    category: str
    target_audience: str
    benefit: str
    description: str
    tag: str
    icon: str

    class Config:
        from_attributes = True