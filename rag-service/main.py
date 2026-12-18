import os
from typing import Optional, List
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from rag_engine import run_query, run_eligibility_check, run_marksheet_check

load_dotenv()

app = FastAPI(
    title="Udaan Python RAG Microservice",
    description="Dedicated microservice for scheme document retrieval and grounded AI answer generation"
)


class QueryRequest(BaseModel):
    question: str = Field(..., min_length=1)
    language: Optional[str] = "English"


class EligibilityRequest(BaseModel):
    income: str
    girl_age: str
    education_level: str
    language: Optional[str] = "English"


class MarksheetRequest(BaseModel):
    class_level: str = Field(..., description="'10th' or '12th'")
    percentage: float = Field(..., ge=0, le=100, description="Aggregate percentage obtained")
    board: Optional[str] = "CBSE"
    stream: Optional[str] = None          # Science / Commerce / Arts — relevant for Class 12
    income: Optional[str] = None          # Family annual income bracket
    state: Optional[str] = None           # State for state-specific scholarships
    language: Optional[str] = "English"


class RAGResponse(BaseModel):
    answer: str
    sources: List[str]


@app.get("/")
def root():
    return {
        "service": "Udaan Python RAG Microservice",
        "status": "healthy",
        "model": "BAAI/bge-small-en-v1.5 + Groq Llama 3.1 8B Instant"
    }


@app.post("/query", response_model=RAGResponse)
def query_endpoint(payload: QueryRequest):
    try:
        result = run_query(question=payload.question, language=payload.language)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/eligibility-check", response_model=RAGResponse)
def eligibility_endpoint(payload: EligibilityRequest):
    try:
        result = run_eligibility_check(
            income=payload.income,
            girl_age=payload.girl_age,
            education_level=payload.education_level,
            language=payload.language
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/marksheet-check", response_model=RAGResponse)
def marksheet_endpoint(payload: MarksheetRequest):
    try:
        result = run_marksheet_check(
            class_level=payload.class_level,
            percentage=payload.percentage,
            board=payload.board,
            stream=payload.stream,
            income=payload.income,
            state=payload.state,
            language=payload.language,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8001))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
