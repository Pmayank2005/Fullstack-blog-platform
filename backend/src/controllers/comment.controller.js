import * as commentService from '../services/comment.service.js';

export const getComments = async (req, res) => {
  const comments = await commentService.getCommentsByPost(req.params.postId);

  res.status(200).json({
    success: true,
    data: { comments },
  });
};

export const createComment = async (req, res) => {
  const comment = await commentService.createComment({
    content: req.body.content,
    postId: req.params.postId,
    userId: req.user.id,
  });

  res.status(201).json({
    success: true,
    message: 'Comment added successfully',
    data: { comment },
  });
};

export const deleteComment = async (req, res) => {
  const result = await commentService.deleteComment(req.params.commentId, req.user);

  res.status(200).json({
    success: true,
    message: result.message,
  });
};
