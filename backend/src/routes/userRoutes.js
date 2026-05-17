import express from 'express';
import { createUser, deleteUser, getUserHistory, getUsers, updateUser } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

router.use(protect, authorize('admin'));
router.get('/', getUsers);
router.post('/', createUser);
router.get('/:id/history', getUserHistory);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;

