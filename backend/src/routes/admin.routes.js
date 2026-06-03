import { Router } from 'express';
import * as adminController from '../controllers/admin.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';
import asyncHandler from '../lib/asyncHandler.js';

const router = Router();

// All admin routes require authentication + ADMIN role
router.use(protect, authorize('ADMIN'));

// Admin statistics
router.get('/stats', asyncHandler(adminController.getStats));

// User management
router.get('/users', asyncHandler(adminController.getAllUsers));
router.delete('/users/:userId', asyncHandler(adminController.deleteUser));

export default router;
