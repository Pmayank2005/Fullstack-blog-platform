import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import config from '../config/index.js';
import { ConflictError, UnauthorizedError } from '../lib/appError.js';

const SALT_ROUNDS = 12;

/**
 * Generate a JWT for a user.
 */
function generateToken(userId) {
  return jwt.sign({ userId }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

/**
 * Sanitize user object — strips password before sending to client.
 */
function sanitizeUser(user) {
  const { password, ...sanitized } = user;
  return sanitized;
}

/**
 * Register a new user.
 */
export async function registerUser({ email, username, password }) {
  // Check if email or username already taken
  const existingUser = await prisma.user.findFirst({
    where: {
      OR: [{ email }, { username }],
    },
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw ConflictError('Email already registered');
    }
    throw ConflictError('Username already taken');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      username,
      password: hashedPassword,
    },
  });

  const token = generateToken(user.id);

  return {
    user: sanitizeUser(user),
    token,
  };
}

/**
 * Login an existing user.
 */
export async function loginUser({ email, password }) {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw UnauthorizedError('Invalid email or password');
  }

  // Compare passwords
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw UnauthorizedError('Invalid email or password');
  }

  const token = generateToken(user.id);

  return {
    user: sanitizeUser(user),
    token,
  };
}

/**
 * Get current user profile.
 */
export async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      _count: {
        select: {
          posts: true,
          comments: true,
        },
      },
    },
  });

  return sanitizeUser(user);
}
