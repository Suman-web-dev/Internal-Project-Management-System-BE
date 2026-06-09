import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import emailService from './emailService.js';

// Generate JWT token for authentication
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Register new user with optional welcome email
const registerUser = async (name, email, password, role = 'member', sendEmail = false) => {
  try {
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    const token = generateToken(user._id);

    if (sendEmail) {
      await emailService.sendWelcomeEmail(name, email, password);
    }

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };
  } catch (error) {
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      throw new Error(`A user with this ${field} already exists`);
    }
    throw error;
  }
};

// Authenticate user and return JWT token
const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken(user._id);

  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
};

// Get user by ID for authorization checks
const getUserById = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

// Get all users for admin user management (excludes passwords)
const getAllUsers = async () => {
  const users = await User.find().select('-password');
  return users.map(user => ({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  }));
};

// Delete user by ID - admin only
const deleteUser = async (id) => {
  const user = await User.findById(id);
  if (!user) {
    throw new Error('User not found');
  }
  await User.findByIdAndDelete(id);
  return { message: 'User deleted successfully' };
};

export {
  registerUser,
  loginUser,
  getUserById,
  getAllUsers,
  deleteUser,
};
