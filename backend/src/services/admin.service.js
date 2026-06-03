import prisma from '../lib/prisma.js';
import config from '../config/index.js';
import { NotFoundError, ForbiddenError } from '../lib/appError.js';

/**
 * Get platform statistics.
 */
export async function getStats() {
  const [totalUsers, totalPosts, totalComments] = await Promise.all([
    prisma.user.count(),
    prisma.post.count(),
    prisma.comment.count(),
  ]);

  return {
    totalUsers,
    totalPosts,
    totalComments,
    stats: {
      users: totalUsers,
      posts: totalPosts,
      comments: totalComments,
    },
  };
}

/**
 * Get all users with pagination.
 */
export async function getAllUsers({ page, limit }) {
  const { defaultPage, defaultLimit, maxLimit } = config.pagination;

  const currentPage = Math.max(1, parseInt(page, 10) || defaultPage);
  const perPage = Math.min(
    maxLimit,
    Math.max(1, parseInt(limit, 10) || defaultLimit)
  );
  const skip = (currentPage - 1) * perPage;

  const [total, users] = await Promise.all([
    prisma.user.count(),
    prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            posts: true,
            comments: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: perPage,
    }),
  ]);

  return {
    users,
    pagination: {
      currentPage,
      perPage,
      total,
      totalPages: Math.ceil(total / perPage),
      hasNextPage: currentPage < Math.ceil(total / perPage),
      hasPrevPage: currentPage > 1,
    },
  };
}

/**
 * Delete a user and cascade delete their posts and comments.
 * Prevents admin from deleting themselves.
 */
export async function deleteUser(userId, currentAdminId) {
  // Prevent deleting self
  if (userId === currentAdminId) {
    throw ForbiddenError('Cannot delete your own admin account');
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw NotFoundError('User not found');
  }

  // Cascade delete handled by Prisma schema onDelete: Cascade
  await prisma.user.delete({
    where: { id: userId },
  });

  return {
    message: `User ${user.username} and all their content have been deleted`,
  };
}
