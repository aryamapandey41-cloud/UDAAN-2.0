import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import queryRoutes from './routes/queryRoutes.js';
import eligibilityRoutes from './routes/eligibilityRoutes.js';
import schemeRoutes from './routes/schemeRoutes.js';
import marksheetRoutes from './routes/marksheetRoutes.js';
import { getHistory } from './controllers/queryController.js';
import { authMiddleware } from './middleware/authMiddleware.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();

// Security HTTP headers
app.use(helmet());

// CORS configuration for credentialed requests (HTTP-only cookies)
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === clientUrl || origin.startsWith('http://localhost')) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body and Cookie Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Root healthcheck
app.get('/', (req, res) => {
  res.json({
    service: 'UDAAN 2.0 Node/Express Backend',
    status: 'online',
    version: '2.0.0',
  });
});

// Primary API Routes
app.use('/api/auth', authRoutes);
app.use('/api/query', queryRoutes);
app.use('/api/eligibility-check', eligibilityRoutes);
app.use('/api/marksheet-check', marksheetRoutes);
app.use('/api/schemes', schemeRoutes);
app.get('/api/history', authMiddleware, getHistory);

// Compatibility aliases for legacy endpoint paths without /api prefix
app.use('/auth', authRoutes);
app.use('/signup', authRoutes);
app.use('/login', authRoutes);
app.use('/logout', authRoutes);
app.use('/me', authRoutes);
app.use('/query', queryRoutes);
app.use('/eligibility-check', eligibilityRoutes);
app.use('/marksheet-check', marksheetRoutes);
app.get('/history', authMiddleware, getHistory);
app.use('/schemes', schemeRoutes);

// Centralized error handling
app.use(notFound);
app.use(errorHandler);

export default app;
