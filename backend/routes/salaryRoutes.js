import express from 'express';
import { getSalaryInsights } from '../controllers/salaryController.js';

const router = express.Router();

router.get('/', getSalaryInsights);

export default router;
