# UDAAN 2.0 — AI-Powered Government Scheme & Scholarship Assistant for Girls/Women

**UDAAN 2.0** is an AI-powered public service platform designed to empower women and girl students across India by providing instant, grounded assistance on government welfare schemes, scholarships, financial grants, and eligibility criteria.

The application uses a modern **MERN Stack** (MongoDB, Express.js, React + Vite, Node.js) combined with an isolated **Python RAG Microservice** (FastAPI, ChromaDB, SentenceTransformers, and Groq Llama/Qwen LLM).

---

## 🏗️ System Architecture

```
                       React + Vite (Frontend)
                                 │
                                 │ REST API / JSON (with HTTP-Only Cookies)
                                 ▼
                     Node.js + Express.js Backend
                            (Port 5000)
                                 │
                 ┌───────────────┴───────────────┐
                 │                               │
                 ▼                               ▼
       MongoDB Atlas / Local           Python RAG Microservice
    (Users, Schemes, History,                 (Port 8001)
        Blacklisted Tokens)                      │
                                                 ▼
                                     ChromaDB (Vector Database)
                                                 │
                                                 ▼
                                       SentenceTransformers
                                      (BAAI/bge-small-en-v1.5)
                                                 │
                                                 ▼
                                            Groq / Llama
```

---

## ✨ Features

- **Document Grounded Q&A**: RAG (Retrieval-Augmented Generation) pipeline over official Indian government scheme PDF documents.
- **Strict Anti-Hallucination Rules**: Every factual claim includes source citations (`[Source 1]`, `[Source 2]`). Unsupported claims are rejected.
- **Multilingual Support**: Real-time query translation and response synthesis in English and Hindi.
- **Smart Eligibility Matcher**: Evaluates family income, girl's age, state, and education level against vector-indexed scheme criteria.
- **Production-Style Authentication**: JWT stored in HTTP-only cookies, with server-side token blacklisting on logout using MongoDB TTL indexes.
- **Directory & Category Filter**: Browse and filter schemes by target audience, benefits, and category.
- **Query History Tracking**: User queries and eligibility checks persist securely in MongoDB.

---

## 📁 Repository Structure

```
UDAAN-2.0/
├── backend/                        # Node.js + Express Application Backend
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # MongoDB Mongoose connection
│   │   ├── controllers/
│   │   │   ├── authController.js    # Signup, Login, Logout, Me
│   │   │   ├── eligibilityController.js
│   │   │   ├── queryController.js   # RAG Q&A & history endpoints
│   │   │   └── schemeController.js  # Scheme directory endpoints
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js   # Cookie/JWT verification & blacklist check
│   │   │   ├── errorMiddleware.js  # Centralized error handler
│   │   │   └── validationMiddleware.js
│   │   ├── models/
│   │   │   ├── BlacklistToken.js   # Token blacklist with TTL index
│   │   │   ├── EligibilityResult.js
│   │   │   ├── QueryHistory.js
│   │   │   ├── Scheme.js
│   │   │   └── User.js             # Bcrypt password hashing
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── eligibilityRoutes.js
│   │   │   ├── queryRoutes.js
│   │   │   └── schemeRoutes.js
│   │   ├── services/
│   │   │   └── ragService.js       # HTTP client for Python RAG microservice
│   │   ├── utils/
│   │   │   └── tokenUtils.js       # JWT & Cookie helpers
│   │   ├── seed.js                 # Scheme database seeding script
│   │   ├── app.js                  # Express app setup, CORS & routes
│   │   └── server.js               # Entry point
│   ├── .env.example
│   └── package.json
│
├── rag-service/                    # Isolated Python RAG Microservice
│   ├── main.py                     # FastAPI server (Port 8001)
│   ├── rag_engine.py               # ChromaDB retrieval, SentenceTransformers, Groq
│   ├── requirements.txt
│   ├── .env.example
│   └── chroma_db/                  # Vector database store
│
├── frontend/                       # React + Vite Frontend
│   ├── src/
│   │   ├── components/             # Navbar, Hero, SchemeCards, AuthModal, etc.
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # User authentication state provider
│   │   ├── pages/
│   │   │   └── AskUdaan.jsx        # RAG Assistant chat interface
│   │   └── services/
│   │       └── api.js              # Fetch client configured for Node Express API
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🔑 Environment Variables

### `backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/udaan2
JWT_SECRET=udaan_super_secret_jwt_key_2026_prod
JWT_EXPIRES_IN=1d
RAG_SERVICE_URL=http://localhost:8001
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### `rag-service/.env`
```env
GROQ_API_KEY=your_groq_api_key
PORT=8001
CHROMA_PATH=./chroma_db
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Running the Application

### 1. Python RAG Microservice (Port 8001)
```bash
cd rag-service
pip install -r requirements.txt
python main.py
```

### 2. Node.js Backend & MongoDB Seeding (Port 5000)
```bash
cd backend
npm install
npm run seed      # Populates initial scheme directory
npm run dev       # Starts Express backend
```

### 3. React Frontend (Port 5173)
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📡 API Endpoints Summary

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/signup` | Public | Register new user account |
| **POST** | `/api/auth/login` | Public | Authenticate user & set HTTP-only cookie |
| **POST** | `/api/auth/logout` | Protected | Blacklist JWT & clear session cookie |
| **GET** | `/api/auth/me` | Protected | Get active user profile |
| **GET** | `/api/schemes` | Public | List all government schemes |
| **GET** | `/api/schemes/:schemeId` | Public | Get single scheme details |
| **POST** | `/api/query` | Protected | Execute grounded RAG Q&A query |
| **GET** | `/api/history` | Protected | Retrieve user's past query history |
| **POST** | `/api/eligibility-check` | Protected | Run eligibility analysis against scheme docs |

---

## 💡 System Design & Interview Highlights

1. **Why Keep Python for RAG?**
   Python has native ecosystem support for SentenceTransformers (`BAAI/bge-small-en-v1.5`), ChromaDB vector store embeddings, and NLP tokenization. Node.js acts as the application backend, communicating with Python via HTTP REST.

2. **Why HTTP-Only Cookies over LocalStorage?**
   HTTP-only cookies prevent XSS (Cross-Site Scripting) attacks from stealing JWT access tokens.

3. **How Does Logout Blacklisting Work?**
   When a user logs out, their JWT signature is saved in the `BlacklistToken` MongoDB collection with a TTL (Time-To-Live) index that automatically purges the token when it naturally expires.

4. **How are Hallucinations Prevented?**
   The RAG engine injects 9 strict grounding rules into the LLM system prompt, requiring citations `[Source 1]` for every claim and explicitly forbidding assumptions beyond retrieved context.
