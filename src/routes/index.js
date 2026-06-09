import express from 'express';
const router = express.Router();

import authRoutes from './auth.js';
import projectRoutes from './projects.js';
import taskRoutes from './tasks.js';

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);

export default router;
