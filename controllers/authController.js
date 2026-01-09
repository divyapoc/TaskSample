// controllers/authController.js
import * as authService from '../services/authService.js';

/**
 * Handle user registration.
 * Returns { status:"success", message, data:{ user } } on success.
 * Returns { status:"fail", ... } for validation errors.
 * Returns { status:"error", ... } for server/business errors.
 */
export const register = async (req, res) => {
  // Validate request body
 
  try {
    const { name, email, password } = req.body;
    const user = await authService.register({ name, email, password });
    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: { user },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
};

/**
 * Handle user login.
 * Returns { status:"success", message, data:{ token } } on success.
 * Similar error handling as registration.
 */
export const login = async (req, res) => {

  try {
    const { email, password } = req.body;
    const token = await authService.login({ email, password });
    res.json({
      status: 'success',
      message: 'User logged in successfully',
      data: { token },
    });
  } catch (error) {
    // Invalid credentials or other error
    res.status(401).json({
      status: 'error',
      message: error.message,
    });
  }
};
