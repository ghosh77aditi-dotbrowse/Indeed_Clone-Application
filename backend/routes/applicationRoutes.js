import express from 'express';
import {
  applyJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  getStats,
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, applyJob);
router.get('/my-applications', protect, getMyApplications);
router.get('/stats', protect, getStats);
router.get('/job/:jobId', protect, authorize('employer', 'admin'), getJobApplicants);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);

export default router;
