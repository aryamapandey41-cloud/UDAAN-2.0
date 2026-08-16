# 🕊️ Udaan 2.0 — AI-Powered Guide for Government Schemes

**Udaan 2.0** is an enterprise-grade Retrieval-Augmented Generation (RAG) platform designed to empower women and girl students across India by providing verified, cited, and jargon-free guidance on government welfare schemes, scholarships, and financial support.

Originally built as a single-file Streamlit demo, **Udaan 2.0** has been re-architected into a scalable, production-ready full-stack application with a **FastAPI REST API**, **Neon PostgreSQL database**, **JWT authentication**, and a **Vite + React single-page application (SPA)**.

---

## 🏗️ Architecture Overview

```
                          ┌───────────────────────────┐
                          │   Vite + React Frontend   │
                          │ (Auth, Chat UI, Form UI)  │
                          └─────────────┬─────────────┘
                                        │ HTTP / REST (JWT Bearer)
                                        ▼
                          ┌───────────────────────────┐
                          │    FastAPI Backend API    │
                          │   (backend/main.py)       │
                          └──────┬──────────────┬─────┘
                                 │              │
                    SQLAlchemy   │              │ Vector Embeddings & LLM
                                 ▼              ▼
            ┌──────────────────────┐          ┌──────────────────────┐
            │ Neon PostgreSQL DB   │          │  ChromaDB + Groq LLM │
            │ (Users, History,     │          │  (bge-small-en-v1.5, │
            │  Eligibility)        │          │   Llama 3.1 8b)      │
            └──────────────────────┘          └──────────────────────┘
```

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Vanilla CSS Design System |
| **Backend API** | FastAPI, Uvicorn, Python Pydantic |
| **Database & ORM** | PostgreSQL (Neon Postgres), SQLAlchemy |
| **Auth & Security** | JWT (JSON Web Tokens via `python-jose`), Password Hashing (`passlib` + `bcrypt`) |
| **Vector Store** | ChromaDB (`chroma_db`) |
| **Embeddings** | HuggingFace / SentenceTransformers (`BAAI/bge-small-en-v1.5`) |
| **LLM Inference** | Groq Cloud API (`llama-3.1-8b-instant`) |

---

## 📁 Repository Structure

```
UDAAN-2.0/
├── backend/                  # FastAPI Application Package
│   ├── __init__.py
│   ├── main.py               # API endpoints (/signup, /login, /query, /eligibility-check, /history)
│   ├── database.py           # SQLAlchemy database connection & session factory
│   ├── models.py             # SQLAlchemy ORM models (User, QueryHistory, EligibilityResult)
│   ├── schemas.py            # Pydantic data validation schemas
│   ├── auth.py               # Password hashing, JWT token creation & authentication dependency
│   └── rag_engine.py         # RAG pipeline logic (ChromaDB retrieval + Groq LLM generation)
├── chroma_db/                # Pre-built ChromaDB vector store index
├── scheme_docs/              # Raw government scheme source documents
├── frontend/                 # Vite + React Frontend Application
│   ├── src/
│   │   ├── components/       # React components (Navbar, Auth, Chat, EligibilityChecker, History)
│   │   ├── App.jsx           # Root container & navigation router
│   │   ├── App.css           # Modern theme styling & layout rules
│   │   └── index.css         # Base tokens & typographic rules
│   └── package.json
├── app.py                    # Legacy Streamlit app (kept for quick local demonstration)
├── .env                      # Environment variables (API keys & DB credentials)
├── requirements.txt          # Python dependencies manifest
└── README.md                 # System documentation
```

---

## ⚡ Quick Start Guide

### 1. Environment Configuration

Ensure you have a `.env` file in the project root with the following keys:

```env
GROQ_API_KEY=gsk_your_groq_api_key_here
SECRET_KEY=your_random_jwt_secret_key_here
DATABASE_URL=postgresql://user:password@ep-xyz.neon.tech/neondb?sslmode=require
```

> [!IMPORTANT]
> `DATABASE_URL` must point to your valid Neon PostgreSQL connection string.

---

### 2. Backend Setup (FastAPI & Uvicorn)

1. Activate your Python virtual environment (or create one):
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Launch the FastAPI server from the project root:
   ```bash
   uvicorn backend.main:app --reload
   ```

4. The backend will start on **`http://localhost:8000`**. You can inspect the interactive OpenAPI documentation at **`http://localhost:8000/docs`**.

---

### 3. Frontend Setup (React + Vite)

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Launch the Vite development server:
   ```bash
   npm run dev
   ```

4. Open **`http://localhost:5173`** in your browser.

---

## 🎯 Key Features & Endpoints

| Endpoint | Method | Auth Required | Description |
|---|---|---|---|
| `/signup` | `POST` | ❌ No | Registers a new user account with hashed password storage |
| `/login` | `POST` | ❌ No | Authenticates user and returns JWT `access_token` |
| `/query` | `POST` | ✅ Yes | Runs RAG pipeline to answer scheme questions with citations |
| `/eligibility-check` | `POST` | ✅ Yes | Evaluates family details against vector store chunks |
| `/history` | `GET` | ✅ Yes | Returns user's past query history from PostgreSQL |

---

## 💡 Job Interview Talking Points

When presenting **Udaan 2.0** to interviewers, highlight the following architectural decisions:

1. **Why RAG (Retrieval-Augmented Generation)?**
   - General-purpose LLMs hallucinate scheme details and lack up-to-date eligibility rules.
   - Udaan grounds every answer explicitly in verified government source documents (`[Source 1]`, `[Source 2]`) and includes application instructions.

2. **Why Decouple Streamlit into FastAPI + React?**
   - Streamlit re-executes the entire script on every user interaction, making multi-user session state and custom auth difficult.
   - FastAPI provides structured Pydantic input validation, asynchronous speed, OpenAPI documentation, and headless REST endpoints consumable by web or mobile clients.

3. **Security Best Practices**:
   - Passwords are never stored in plain text; they are hashed with `bcrypt` salted context.
   - Protected API routes require a valid JWT token validated via FastAPI's `Depends(auth.get_current_user)`.

4. **Vector Store Optimization**:
   - Pre-computed embeddings (`BAAI/bge-small-en-v1.5`) are persisted in `chroma_db`, reducing search latency to sub-second cosine distance lookups.
