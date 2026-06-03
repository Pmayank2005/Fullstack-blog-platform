import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';

import config from './config/index.js';
import routes from './routes/index.js';
import errorHandler from './middleware/error.middleware.js';
import { NotFoundError } from './lib/appError.js';

const app = express();

// ──────────────────────────────────────────────
// 1. Security Headers
// ──────────────────────────────────────────────
app.use(helmet());

// ──────────────────────────────────────────────
// 2. CORS Configuration
// ──────────────────────────────────────────────
app.use(
  cors({
    origin: config.corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ──────────────────────────────────────────────
// 3. Rate Limiting
// ──────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window per IP
  message: {
    success: false,
    message: 'Too many requests, please try again later',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply to /api routes
app.use('/api', limiter);

// Stricter rate limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20, // Only 20 auth attempts per 15 min
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later',
  },
});
app.use('/api/auth', authLimiter);

// ──────────────────────────────────────────────
// 4. Body Parsing
// ──────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ──────────────────────────────────────────────
// 5. Request Logging
// ──────────────────────────────────────────────
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// ──────────────────────────────────────────────
// 6. Health Check
// ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Blog Platform API is running',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

// ──────────────────────────────────────────────
// 7. API Routes
// ──────────────────────────────────────────────
app.use('/api', routes);

// ──────────────────────────────────────────────
// 8. 404 Handler
// ──────────────────────────────────────────────
app.use((req, res, next) => {
  next(NotFoundError(`Route ${req.originalUrl} not found`));
});

// ──────────────────────────────────────────────
// 9. Centralized Error Handler (MUST be last)
// ──────────────────────────────────────────────
app.use(errorHandler);

export default app;
