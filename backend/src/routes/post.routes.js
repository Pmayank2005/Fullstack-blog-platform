import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createPostSchema, updatePostSchema } from '../validations/post.validation.js';
import asyncHandler from '../lib/asyncHandler.js';

const router = Router();

// Public routes
router.get('/', asyncHandler(postController.getAllPosts));
router.get('/slug/:slug', asyncHandler(postController.getPostBySlug));
router.get('/:id', asyncHandler(postController.getPostById));

// Protected routes
router.get('/user/my', protect, asyncHandler(postController.getMyPosts));
router.post('/', protect, validate(createPostSchema), asyncHandler(postController.createPost));
router.put('/:id', protect, validate(updatePostSchema), asyncHandler(postController.updatePost));
router.delete('/:id', protect, asyncHandler(postController.deletePost));

export default router;
