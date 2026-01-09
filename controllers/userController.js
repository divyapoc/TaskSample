// controllers/userController.js
import * as userService from '../services/userService.js';

/**
 * Get user by ID.
 */
export const getUser = async (req, res) => {
 
  try {
    const user = await userService.getUserById(req.params.id);
    res.json({
      status: 'success',
      message: 'User fetched successfully',
      data: { user },
    });
  } catch (error) {
    res.status(404).json({
      status: 'error',
      message: error.message,
    });
  }
};

/**
 * Update user by ID.
 */
export const updateUser = async (req, res) => {
  // Validate input

  try {
    const updates = { ...req.body };
    // Hash password if it is being updated
    if (updates.password) {
      const bcrypt = await import('bcrypt');
      const salt = await bcrypt.default.genSalt(10);
      updates.password = await bcrypt.default.hash(updates.password, salt);
    }
    const updatedUser = await userService.updateUser(req.params.id, updates);
    res.json({
      status: 'success',
      message: 'User updated successfully',
      data: { user: updatedUser },
    });
  } catch (error) {
    res.status(404).json({
      status: 'error',
      message: error.message,
    });
  }
};

/**
 * Delete user by ID.
 */
export const deleteUser = async (req, res) => {

  try {
    await userService.deleteUser(req.params.id);
    res.json({
      status: 'success',
      message: 'User deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(404).json({
      status: 'error',
      message: error.message,
    });
  }
};
