export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    
    // Capture the stack trace, excluding the constructor
    Error.captureStackTrace(this, this.constructor);
  }
}

// Convenience factory methods
export const BadRequestError = (msg = 'Bad request') => new AppError(msg, 400);
export const UnauthorizedError = (msg = 'Unauthorized') => new AppError(msg, 401);
export const ForbiddenError = (msg = 'Forbidden') => new AppError(msg, 403);
export const NotFoundError = (msg = 'Resource not found') => new AppError(msg, 404);
export const ConflictError = (msg = 'Resource already exists') => new AppError(msg, 409);
