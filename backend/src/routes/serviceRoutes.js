import express from 'express';
import {
  createService,
  deleteService,
  disableService,
  getActiveServices,
  getAllServices,
  updateService
} from '../controllers/serviceController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

router.get('/', getActiveServices);
router.get('/admin/all', protect, authorize('admin'), getAllServices);
router.post('/', protect, authorize('admin'), createService);
router.put('/:id', protect, authorize('admin'), updateService);
router.patch('/:id/disable', protect, authorize('admin'), disableService);
router.delete('/:id', protect, authorize('admin'), deleteService);

export default router;

