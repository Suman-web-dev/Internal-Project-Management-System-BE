import * as taskService from '../services/taskService.js';
import asyncHandler from '../middleware/asyncHandler.js';

// Create task
const createTask = asyncHandler(async (req, res) => {
  const taskData = {
    ...req.body,
    createdBy: req.user.id,
  };
  
  if (req.params.projectId) {
    taskData.project = req.params.projectId;
  }
  
  const task = await taskService.createTask(taskData, req.io);
  res.status(201).json({
    success: true,
    data: task,
  });
});

// Get tasks for project
const getTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  const tasks = await taskService.getTasks(projectId, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// Get task by ID
const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: task,
  });
});

// Update task
const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body, req.user.id, req.user.role, req.io);
  res.status(200).json({
    success: true,
    data: task,
  });
});

// Delete task
const deleteTask = asyncHandler(async (req, res) => {
  const result = await taskService.deleteTask(req.params.id, req.user.id, req.user.role, req.io);
  res.status(200).json({
    success: true,
    data: result,
  });
});

// Move task
const moveTask = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const { taskId } = req.params;
  const task = await taskService.moveTask(taskId, { status }, req.user.id, req.user.role, req.io);
  res.status(200).json({
    success: true,
    data: task,
  });
});

export {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  moveTask,
};
