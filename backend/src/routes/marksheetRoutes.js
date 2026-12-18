import express from 'express';
import { checkMarksheet } from '../controllers/marksheetController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/marksheet-check
router.post('/', authMiddleware, checkMarksheet);

export default router;
