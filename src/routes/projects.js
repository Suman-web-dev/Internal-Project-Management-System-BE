import express from 'express';
const router = express.Router();
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { getTasks, createTask, moveTask } from '../controllers/taskController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validateSchema, projectSchema, taskSchema } from '../middleware/validation.js';

router
  .route('/')
  .get(protect, getProjects)
  .post(protect, authorize('admin'), validateSchema(projectSchema), createProject);

// Nested task routes under projects - must come before /:id to avoid route conflicts
router.get('/:projectId/tasks', protect, getTasks);
router.post('/:projectId/tasks', protect, validateSchema(taskSchema), createTask);
router.patch('/:projectId/tasks/:taskId/move', protect, moveTask);

router
  .route('/:id')
  .get(protect, getProjectById)
  .put(protect, validateSchema(projectSchema), updateProject)
  .delete(protect, authorize('admin'), deleteProject);

export default router;
