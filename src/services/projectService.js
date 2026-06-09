import Project from '../models/Project.js';
import User from '../models/User.js';

const createProject = async (name, description, owner, members = []) => {
  const project = await Project.create({
    name,
    description,
    owner,
    members,
  });

  await User.findByIdAndUpdate(owner, {
    $push: { assignedProjects: project._id },
  });

  for (const memberId of members) {
    await User.findByIdAndUpdate(memberId, {
      $push: { assignedProjects: project._id },
    });
  }

  return project;
};

const getProjects = async (userId, userRole) => {
  if (userRole === 'admin') {
    return await Project.find().populate('owner', 'name email').populate('members', 'name email');
  }
  
  return await Project.find({
    $or: [
      { owner: userId },
      { members: userId },
    ],
  }).populate('owner', 'name email').populate('members', 'name email');
};

const getProjectById = async (id, userId, userRole) => {
  const project = await Project.findById(id).populate('owner', 'name email').populate('members', 'name email');
  
  if (!project) {
    throw new Error('Project not found');
  }

  if (userRole !== 'admin' && project.owner.toString() !== userId && !project.members.includes(userId)) {
    throw new Error('Not authorized to access this project');
  }

  return project;
};

const updateProject = async (id, updateData, userId, userRole) => {
  const project = await Project.findById(id);
  
  if (!project) {
    throw new Error('Project not found');
  }

  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Not authorized to update this project');
  }

  if (updateData.members) {
    const currentMembers = project.members.map(m => m.toString());
    const newMembers = updateData.members;
    
    const addedMembers = newMembers.filter(m => !currentMembers.includes(m));
    const removedMembers = currentMembers.filter(m => !newMembers.includes(m));

    for (const memberId of addedMembers) {
      await User.findByIdAndUpdate(memberId, {
        $push: { assignedProjects: project._id },
      });
    }

    for (const memberId of removedMembers) {
      await User.findByIdAndUpdate(memberId, {
        $pull: { assignedProjects: project._id },
      });
    }
  }

  const updatedProject = await Project.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).populate('owner', 'name email').populate('members', 'name email');

  return updatedProject;
};

const deleteProject = async (id, userId, userRole) => {
  const project = await Project.findById(id);
  
  if (!project) {
    throw new Error('Project not found');
  }

  if (userRole !== 'admin' && project.owner.toString() !== userId) {
    throw new Error('Not authorized to delete this project');
  }

  await User.findByIdAndUpdate(project.owner, {
    $pull: { assignedProjects: project._id },
  });

  for (const memberId of project.members) {
    await User.findByIdAndUpdate(memberId, {
      $pull: { assignedProjects: project._id },
    });
  }

  await Project.findByIdAndDelete(id);
  return { message: 'Project deleted successfully' };
};

export {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
