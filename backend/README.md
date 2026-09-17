# UDAAN 2.0 Node.js + Express Backend

This is the main application backend for **UDAAN 2.0**, built with Node.js, Express, MongoDB (Mongoose), and JWT authentication. It orchestrates user authentication, scheme discovery, query history tracking, eligibility records, and delegates scheme document AI queries to the Python RAG microservice.

## Architecture

- **Database**: MongoDB (User, Scheme, QueryHistory, EligibilityResult, BlacklistToken)
- **Auth**: JWT via HTTP-only Cookies with server-side token blacklisting
- **RAG Integration**: HTTP REST requests to Python RAG Microservice at `http://localhost:8001`

## Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env` and adjust variables if needed:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/udaan2
   JWT_SECRET=udaan_super_secret_jwt_key_2026_prod
   RAG_SERVICE_URL=http://localhost:8001
   CLIENT_URL=http://localhost:5173
   ```

3. **Seed Database**:
   ```bash
   npm run seed
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
