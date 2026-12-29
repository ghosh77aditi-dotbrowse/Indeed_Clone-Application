import express from 'express';
import {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyPostedJobs,
  getFeaturedJobs,
} from '../controllers/jobController.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', optionalAuth, getJobs);
router.get('/featured', getFeaturedJobs);
router.get('/employer/my-jobs', protect, authorize('employer', 'admin'), getMyPostedJobs);
router.get('/:id', optionalAuth, getJobById);
router.post('/', protect, authorize('employer', 'admin'), createJob);
router.put('/:id', protect, authorize('employer', 'admin'), updateJob);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteJob);

export default router;
