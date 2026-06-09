import * as projectService from '../services/projectService.js';
import asyncHandler from '../middleware/asyncHandler.js';

// Create new project - admin only, sets current user as owner
const createProject = asyncHandler(async (req, res) => {
  const { name, description, members } = req.body;
  const project = await projectService.createProject(name, description, req.user.id, members);
  res.status(201).json({
    success: true,
    data: project,
  });
});

// Get all projects - filtered by user role (admin sees all, members see assigned)
const getProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getProjects(req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

// Get single project by ID with authorization check
const getProjectById = asyncHandler(async (req, res) => {
  const project = await projectService.getProjectById(req.params.id, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: project,
  });
});

// Update project details with authorization check
const updateProject = asyncHandler(async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: project,
  });
});

// Delete project with authorization check
const deleteProject = asyncHandler(async (req, res) => {
  const result = await projectService.deleteProject(req.params.id, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: result,
  });
});

export {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
