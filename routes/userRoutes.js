const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  updateUserStatus,
  getUserStats
} = require('../controllers/userController');

const {
  validateUserRegistration,
  validateUserUpdate,
  validateStatusUpdate
} = require('../middleware/validation');

// @route   POST /api/users
// @desc    Create a new user
// @access  Public
router.post('/', validateUserRegistration, createUser);

// @route   GET /api/users
// @desc    Get all users with optional filtering and pagination
// @access  Public
// Query parameters: status, page, limit, search
router.get('/', getAllUsers);

// @route   GET /api/users/stats
// @desc    Get user statistics
// @access  Public
router.get('/stats', getUserStats);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public
router.get('/:id', getUserById);

// @route   PUT /api/users/:id
// @desc    Update user by ID
// @access  Public
router.put('/:id', validateUserUpdate, updateUser);

// @route   PATCH /api/users/:id/status
// @desc    Update user status by ID
// @access  Public
router.patch('/:id/status', validateStatusUpdate, updateUserStatus);

// @route   DELETE /api/users/:id
// @desc    Delete user by ID
// @access  Public
router.delete('/:id', deleteUser);

module.exports = router;