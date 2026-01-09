// routes/users.js
import express from 'express';
import { param, body } from 'express-validator';
import { getUser, updateUser, deleteUser } from '../controllers/userController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validateRequest } from '../middlewares/validateRequest.js';
const router = express.Router();

// // All user routes are protected
// router.use(protect);

// GET /api/users/:id
router.get(
  '/:id',
  [protect,
    param('id').isMongoId().withMessage('Invalid user ID'),validateRequest],
  
  getUser
);

// PUT /api/users/:id
router.put(
  '/:id',
  [
    protect,
    param('id').isMongoId().withMessage('Invalid user ID'),
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('email').optional().isEmail().withMessage('Please provide a valid email'),
    body('password')
      .optional()
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
      validateRequest
  ],
  updateUser
);

// DELETE /api/users/:id
router.delete(
  '/:id',
  [protect, param('id').isMongoId().withMessage('Invalid user ID'), validateRequest],
  
  deleteUser
);

export default router;
