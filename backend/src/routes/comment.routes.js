import { Router } from 'express';
import * as commentController from '../controllers/comment.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { createCommentSchema } from '../validations/comment.validation.js';
import asyncHandler from '../lib/asyncHandler.js';

const router = Router();

// Public
router.get('/:postId/comments', asyncHandler(commentController.getComments));

// Protected
router.post(
  '/:postId/comments',
  protect,
  validate(createCommentSchema),
  asyncHandler(commentController.createComment)
);

router.delete(
  '/:postId/comments/:commentId',
  protect,
  asyncHandler(commentController.deleteComment)
);

export default router;
