import { registerUser, loginUser, getUserById, getAllUsers, deleteUser } from '../services/authService.js';
import asyncHandler from '../middleware/asyncHandler.js';

// Register new user - only admins can create users, sends welcome email if admin
const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  const sendEmail = req.user.role === 'admin';
  const result = await registerUser(name, email, password, role, sendEmail);
  res.status(201).json({
    success: true,
    data: result,
  });
});

// Authenticate user and return JWT token
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await loginUser(email, password);
  res.status(200).json({
    success: true,
    data: result,
  });
});

// Get current authenticated user details
const getMe = asyncHandler(async (req, res) => {
  const user = await getUserById(req.user.id);
  res.status(200).json({
    success: true,
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      assignedProjects: user.assignedProjects,
    },
  });
});

// Get all users - admin only for user management
const getUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsers();
  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// Delete user by ID - admin only
const deleteUserById = asyncHandler(async (req, res) => {
  const result = await deleteUser(req.params.id);
  res.status(200).json({
    success: true,
    data: result,
  });
});

export { register, login, getMe, getUsers, deleteUserById };
