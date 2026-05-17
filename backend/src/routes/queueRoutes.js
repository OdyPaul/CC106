import express from 'express';
import {
  callQueue,
  cancelQueue,
  completeQueue,
  createQueue,
  getCurrent,
  getMyQueues,
  getQueues,
  getStats,
  markServing
} from '../controllers/queueController.js';
import { optionalAuth, protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

router.post('/', optionalAuth, createQueue);
router.get('/my', protect, getMyQueues);
router.get('/stats', protect, authorize('admin'), getStats);
router.get('/current', getCurrent);
router.get('/', protect, authorize('admin'), getQueues);
router.patch('/:id/call', protect, authorize('admin'), callQueue);
router.patch('/:id/serving', protect, authorize('admin'), markServing);
router.patch('/:id/complete', protect, authorize('admin'), completeQueue);
router.patch('/:id/cancel', protect, authorize('admin'), cancelQueue);

export default router;

