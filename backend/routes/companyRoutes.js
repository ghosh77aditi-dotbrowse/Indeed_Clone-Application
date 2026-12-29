import express from 'express';
import { getCompanies, getCompanyById, addCompanyReview } from '../controllers/companyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/:id/reviews', protect, addCompanyReview);

export default router;
