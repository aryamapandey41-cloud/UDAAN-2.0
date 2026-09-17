import express from 'express';
import { querySchemes, getHistory } from '../controllers/queryController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateQuery } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, validateQuery, querySchemes);
router.get('/history', authMiddleware, getHistory);

export default router;
