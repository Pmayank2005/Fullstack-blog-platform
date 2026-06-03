import prisma from '../lib/prisma.js';
import { NotFoundError, ForbiddenError } from '../lib/appError.js';

const commentInclude = {
  author: {
    select: {
      id: true,
      username: true,
      avatar: true,
    },
  },
};

/**
 * Get all comments for a post.
 */
export async function getCommentsByPost(postId) {
  // Verify post exists
  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    throw NotFoundError('Post not found');
  }

  const comments = await prisma.comment.findMany({
    where: { postId },
    include: commentInclude,
    orderBy: { createdAt: 'desc' },
  });

  return comments;
}

/**
 * Create a comment on a post.
 */
export async function createComment({ content, postId, userId }) {
  // Verify post exists
  const post = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!post) {
    throw NotFoundError('Post not found');
  }

  const comment = await prisma.comment.create({
    data: {
      content,
      postId,
      authorId: userId,
    },
    include: commentInclude,
  });

  return comment;
}

/**
 * Delete a comment.
 * Only the comment author, the post author, or an admin can delete.
 */
export async function deleteComment(commentId, user) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    include: {
      post: {
        select: { authorId: true },
      },
    },
  });

  if (!comment) {
    throw NotFoundError('Comment not found');
  }

  // Authorization: comment author, post author, or admin
  const isCommentAuthor = comment.authorId === user.id;
  const isPostAuthor = comment.post.authorId === user.id;
  const isAdmin = user.role === 'ADMIN';

  if (!isCommentAuthor && !isPostAuthor && !isAdmin) {
    throw ForbiddenError('Not authorized to delete this comment');
  }

  await prisma.comment.delete({
    where: { id: commentId },
  });

  return { message: 'Comment deleted successfully' };
}
