import jwt from 'jsonwebtoken';
import config from '../config/index.js';
import prisma from '../lib/prisma.js';
import { UnauthorizedError } from '../lib/appError.js';
import asyncHandler from '../lib/asyncHandler.js';

/**
 * Protect routes — requires a valid JWT.
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Extract token from Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    throw UnauthorizedError('Not authorized — no token provided');
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, config.jwtSecret);

    // Fetch user from DB (ensures user still exists and isn't deleted)
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        avatar: true,
        bio: true,
      },
    });

    if (!user) {
      throw UnauthorizedError('User no longer exists');
    }

    // Attach user to request
    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw UnauthorizedError('Invalid token');
    }
    if (error.name === 'TokenExpiredError') {
      throw UnauthorizedError('Token expired');
    }
    throw error;
  }
});

/**
 * Optional auth — attaches user if token is present, but
 * doesn't block the request if no token is provided.
 * Useful for endpoints like "get all posts" where we want
 * to know IF the user is authenticated but don't require it.
 */
export const optionalAuth = asyncHandler(async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
      },
    });
    req.user = user || null;
  } catch {
    // Token invalid — proceed without user
    req.user = null;
  }

  next();
});

/**
 * Role-based authorization.
 * Usage: authorize('ADMIN')
 * Usage: authorize('ADMIN', 'MODERATOR')
 */
export const authorize = (...roles) => {
  return asyncHandler((req, res, next) => {
    if (!req.user) {
      throw UnauthorizedError('Not authorized');
    }
    if (!roles.includes(req.user.role)) {
      throw UnauthorizedError('Insufficient permissions for this action');
    }
    next();
  });
};
