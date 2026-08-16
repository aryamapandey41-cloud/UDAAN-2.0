from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List

from .database import Base, engine, get_db
from . import models, schemas, auth, rag_engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Udaan API", description="Government scheme RAG assistant, now as a REST API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Udaan API is running"}


@app.post("/signup", response_model=schemas.UserOut)
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.username == user.username).first()
    if existing:
        raise HTTPException(status_code=400, detail="Username already registered")

    new_user = models.User(
        username=user.username,
        hashed_password=auth.hash_password(user.password)
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    access_token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/query", response_model=schemas.QueryResponse)
def query_schemes(
    request: schemas.QueryRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    result = rag_engine.run_query(request.question, request.language)

    history_entry = models.QueryHistory(
        user_id=current_user.id,
        question=request.question,
        answer=result["answer"],
        language=request.language
    )
    db.add(history_entry)
    db.commit()

    return result


@app.post("/eligibility-check", response_model=schemas.EligibilityResponse)
def eligibility_check(
    request: schemas.EligibilityRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    result = rag_engine.run_eligibility_check(
        request.income, request.girl_age, request.education_level, request.language
    )

    entry = models.EligibilityResult(
        user_id=current_user.id,
        income=request.income,
        girl_age=request.girl_age,
        education_level=request.education_level,
        result=result["answer"]
    )
    db.add(entry)
    db.commit()

    return result


@app.get("/history", response_model=List[schemas.QueryHistoryOut])
def get_history(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    return db.query(models.QueryHistory).filter(
        models.QueryHistory.user_id == current_user.id
    ).order_by(models.QueryHistory.created_at.desc()).all()


@app.get("/schemes", response_model=List[schemas.SchemeOut])
def get_schemes(db: Session = Depends(get_db)):
    schemes = db.query(models.Scheme).all()
    if not schemes:
        initial_schemes = [
            models.Scheme(
                scheme_id="ssy",
                name="Sukanya Samriddhi Yojana",
                category="Financial Savings & Education",
                target_audience="Girl Child below 10 years",
                benefit="High interest rate (8.2%+ p.a.) with tax deduction under Sec 80C.",
                description="A small deposit savings scheme for the girl child launched as part of the 'Beti Bachao Beti Padhao' campaign.",
                tag="Highest Interest Rate",
                icon="💰"
            ),
            models.Scheme(
                scheme_id="bsy",
                name="Balika Samriddhi Yojana",
                category="Cash Benefit & Scholarship",
                target_audience="BPL Newborn Girls & Students",
                benefit="Rs. 500 post-birth grant + annual scholarships from Class I to X.",
                description="A welfare scheme providing post-birth financial grants and annual scholarships to young girls from low-income families.",
                tag="BPL Support",
                icon="🎓"
            ),
            models.Scheme(
                scheme_id="cbse-udaan",
                name="CBSE Udaan Scheme",
                category="Higher Education & Engineering",
                target_audience="Girls in Class XI & XII (Science)",
                benefit="Free online study material, virtual classes & mentoring for JEE prep.",
                description="Designed to address the low enrollment ratio of girl students in prestigious engineering institutions across India.",
                tag="Engineering Prep",
                icon="🚀"
            ),
            models.Scheme(
                scheme_id="ksy",
                name="Kishori Shakti Yojana",
                category="Health & Skill Empowerment",
                target_audience="Adolescent Girls (11-18 years)",
                benefit="Nutritional support, vocational training & health awareness.",
                description="A holistic empowerment program under ICDS aimed at improving nutritional and health status while building life skills.",
                tag="Health & Skills",
                icon="👩"
            )
        ]
        db.add_all(initial_schemes)
        db.commit()
        schemes = db.query(models.Scheme).all()
    return schemes