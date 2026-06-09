import Task from '../models/Task.js';
import Project from '../models/Project.js';

const createTask = async (taskData, io) => {
  const project = await Project.findById(taskData.project);

  if (!project) {
    throw new Error('Project not found');
  }

  // Clean up empty arrays for ObjectId fields
  const cleanedTaskData = {
    ...taskData,
    assignedTo: taskData.assignedTo && Array.isArray(taskData.assignedTo) && taskData.assignedTo.length > 0 ? taskData.assignedTo : [],
  };

  const task = await Task.create(cleanedTaskData);
  const populatedTask = await Task.findById(task._id)
    .populate('project', 'name')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  io.to(`project:${taskData.project}`).emit('taskCreated', populatedTask);

  return populatedTask;
};

const getTasks = async (projectId, userId, userRole) => {
  const project = await Project.findById(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  if (userRole !== 'admin' && project.owner.toString() !== userId && !project.members.includes(userId)) {
    throw new Error('Not authorized to access this project');
  }

  const tasks = await Task.find({ project: projectId })
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });

  return tasks;
};

const getTaskById = async (id, userId, userRole) => {
  const task = await Task.findById(id)
    .populate('project', 'name owner members')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');
  
  if (!task) {
    throw new Error('Task not found');
  }

  if (userRole !== 'admin' && 
      task.project.owner.toString() !== userId && 
      !task.project.members.includes(userId)) {
    throw new Error('Not authorized to access this task');
  }

  return task;
};

const updateTask = async (id, updateData, userId, userRole, io) => {
  const task = await Task.findById(id).populate('project');

  if (!task) {
    throw new Error('Task not found');
  }

  if (userRole !== 'admin' &&
      task.project.owner.toString() !== userId &&
      !task.project.members.includes(userId)) {
    throw new Error('Not authorized to update this task');
  }

  // Clean up empty arrays for ObjectId fields
  const cleanedUpdateData = {
    ...updateData,
    assignedTo: updateData.assignedTo && Array.isArray(updateData.assignedTo) && updateData.assignedTo.length > 0 ? updateData.assignedTo : [],
  };

  const updatedTask = await Task.findByIdAndUpdate(id, cleanedUpdateData, {
    new: true,
    runValidators: true,
  })
    .populate('project', 'name')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  io.to(`project:${task.project._id}`).emit('taskUpdated', updatedTask);

  return updatedTask;
};

const deleteTask = async (id, userId, userRole, io) => {
  const task = await Task.findById(id).populate('project');
  
  if (!task) {
    throw new Error('Task not found');
  }

  if (userRole !== 'admin' && 
      task.project.owner.toString() !== userId && 
      !task.project.members.includes(userId)) {
    throw new Error('Not authorized to delete this task');
  }

  await Task.findByIdAndDelete(id);

  io.to(`project:${task.project._id}`).emit('taskDeleted', { id });

  return { message: 'Task deleted successfully' };
};

const moveTask = async (id, updateData, userId, userRole, io) => {
  const task = await Task.findById(id).populate('project');
  
  if (!task) {
    throw new Error('Task not found');
  }

  if (userRole !== 'admin' && 
      task.project.owner.toString() !== userId && 
      !task.project.members.includes(userId)) {
    throw new Error('Not authorized to move this task');
  }

  const movedTask = await Task.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  })
    .populate('project', 'name')
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  io.to(`project:${task.project._id}`).emit('taskMoved', movedTask);

  return movedTask;
};

export {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  moveTask,
};
