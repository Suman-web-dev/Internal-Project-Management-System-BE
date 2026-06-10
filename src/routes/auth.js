import express from 'express';
const router = express.Router();
import { register, login, getMe, getUsers, deleteUserById } from '../controllers/authController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateSchema, registerSchema, loginSchema } from '../middleware/validation.js';

router.post('/register', protect, authorize('admin'), validateSchema(registerSchema), register);
router.post('/login', validateSchema(loginSchema), login);
router.get('/me', protect, getMe);
router.get('/users', protect, authorize('admin','member'), getUsers);
router.delete('/users/:id', protect, authorize('admin'), deleteUserById);

export default router;
