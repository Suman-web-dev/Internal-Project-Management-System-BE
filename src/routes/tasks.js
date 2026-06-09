import express from 'express';
const router = express.Router();
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { validateSchema, taskSchema, updateTaskSchema } from '../middleware/validation.js';

// Get tasks by project ID - RESTful nested route
router.get('/projects/:projectId/tasks', protect, getTasks);

// Create task under project - RESTful nested route
router.post('/projects/:projectId/tasks', protect, validateSchema(taskSchema), createTask);

// Create task (standalone)
router.post('/', protect, validateSchema(taskSchema), createTask);

// Alternative route for getting tasks by project (legacy support)
router.get('/project/:projectId', protect, getTasks);

// Get single task
router.get('/:id', protect, getTaskById);

// Update task
router.put('/:id', protect, validateSchema(updateTaskSchema), updateTask);

// Delete task
router.delete('/:id', protect, deleteTask);

export default router;
