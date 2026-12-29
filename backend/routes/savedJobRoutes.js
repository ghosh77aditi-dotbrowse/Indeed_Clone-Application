import express from 'express';
import { toggleSaveJob, getSavedJobs } from '../controllers/savedJobController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getSavedJobs);
router.post('/:jobId', protect, toggleSaveJob);

export default router;
