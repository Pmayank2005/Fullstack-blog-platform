import prisma from '../lib/prisma.js';
import config from '../config/index.js';
import { generateSlug } from '../lib/slug.js';
import { NotFoundError, ForbiddenError } from '../lib/appError.js';

/**
 * Default select for post queries — includes author info.
 */
const postInclude = {
  author: {
    select: {
      id: true,
      username: true,
      avatar: true,
    },
  },
  _count: {
    select: {
      comments: true,
    },
  },
};

/**
 * Get all posts with pagination, sorting, and search.
 */
export async function getAllPosts({ page, limit, sortBy, order, search }) {
  const { defaultPage, defaultLimit, maxLimit } = config.pagination;

  // Parse and sanitize pagination params
  const currentPage = Math.max(1, parseInt(page, 10) || defaultPage);
  const perPage = Math.min(
    maxLimit,
    Math.max(1, parseInt(limit, 10) || defaultLimit)
  );
  const skip = (currentPage - 1) * perPage;

  // Sorting
  const allowedSortFields = ['createdAt', 'title', 'updatedAt'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = order === 'asc' ? 'asc' : 'desc';

  // Search filter
  const where = {
    published: true,
    ...(search && {
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ],
    }),
  };

  // Execute count + find in parallel for efficiency
  const [total, posts] = await Promise.all([
    prisma.post.count({ where }),
    prisma.post.findMany({
      where,
      include: postInclude,
      orderBy: { [sortField]: sortOrder },
      skip,
      take: perPage,
    }),
  ]);

  return {
    posts,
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
 * Get a single post by slug (public) or ID.
 */
export async function getPostBySlug(slug) {
  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      ...postInclude,
      comments: {
        include: {
          author: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!post) {
    throw NotFoundError('Post not found');
  }

  return post;
}

/**
 * Get a single post by ID.
 */
export async function getPostById(id) {
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      ...postInclude,
      comments: {
        include: {
          author: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!post) {
    throw NotFoundError('Post not found');
  }

  return post;
}

/**
 * Create a new post.
 */
export async function createPost({ title, content, excerpt, published }, userId) {
  const slug = generateSlug(title);

  const post = await prisma.post.create({
    data: {
      title,
      content,
      slug,
      excerpt: excerpt || content.substring(0, 200),
      published,
      authorId: userId,
    },
    include: postInclude,
  });

  return post;
}

/**
 * Update an existing post.
 * Only the author or an admin can update.
 */
export async function updatePost(postId, data, user) {
  const existing = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!existing) {
    throw NotFoundError('Post not found');
  }

  // Authorization: only author or admin
  if (existing.authorId !== user.id && user.role !== 'ADMIN') {
    throw ForbiddenError('You can only edit your own posts');
  }

  // If title changed, regenerate slug
  const updateData = { ...data };
  if (data.title && data.title !== existing.title) {
    updateData.slug = generateSlug(data.title);
  }

  const updated = await prisma.post.update({
    where: { id: postId },
    data: updateData,
    include: postInclude,
  });

  return updated;
}

/**
 * Delete a post.
 * Only the author or an admin can delete.
 */
export async function deletePost(postId, user) {
  const existing = await prisma.post.findUnique({
    where: { id: postId },
  });

  if (!existing) {
    throw NotFoundError('Post not found');
  }

  if (existing.authorId !== user.id && user.role !== 'ADMIN') {
    throw ForbiddenError('You can only delete your own posts');
  }

  await prisma.post.delete({
    where: { id: postId },
  });

  return { message: 'Post deleted successfully' };
}

/**
 * Get posts by a specific user.
 */
export async function getPostsByUser(userId, { page, limit }) {
  const { defaultPage, defaultLimit, maxLimit } = config.pagination;

  const currentPage = Math.max(1, parseInt(page, 10) || defaultPage);
  const perPage = Math.min(
    maxLimit,
    Math.max(1, parseInt(limit, 10) || defaultLimit)
  );
  const skip = (currentPage - 1) * perPage;

  const [total, posts] = await Promise.all([
    prisma.post.count({ where: { authorId: userId } }),
    prisma.post.findMany({
      where: { authorId: userId },
      include: postInclude,
      orderBy: { createdAt: 'desc' },
      skip,
      take: perPage,
    }),
  ]);

  return {
    posts,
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
