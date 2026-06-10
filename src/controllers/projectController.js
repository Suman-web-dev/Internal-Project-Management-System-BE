import * as projectService from '../services/projectService.js';
import asyncHandler from '../middleware/asyncHandler.js';

// Create project
const createProject = asyncHandler(async (req, res) => {
  const { name, description, members } = req.body;
  const project = await projectService.createProject(name, description, req.user.id, members);
  res.status(201).json({
    success: true,
    data: project,
  });
});

// Get all projects
const getProjects = asyncHandler(async (req, res) => {
  const projects = await projectService.getProjects(req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

// Get project by ID
const getProjectById = asyncHandler(async (req, res) => {
  const project = await projectService.getProjectById(req.params.id, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: project,
  });
});

// Update project
const updateProject = asyncHandler(async (req, res) => {
  const project = await projectService.updateProject(req.params.id, req.body, req.user.id, req.user.role);
  res.status(200).json({
    success: true,
    data: project,
  });
});

// Delete project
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
