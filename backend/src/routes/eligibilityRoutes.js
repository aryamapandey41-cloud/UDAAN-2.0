import express from 'express';
import { checkEligibility } from '../controllers/eligibilityController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validateEligibility } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, validateEligibility, checkEligibility);

export default router;
