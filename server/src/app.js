import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/auth.js';
import courseRoutes from './routes/courses.js';
import learningRoutes from './routes/learning.js';
import quizRoutes from './routes/quizzes.js';
import certificateRoutes from './routes/certificates.js';

import { notFound, errorHandler } from './middleware/errors.js';

const app = express();

// Railway runs behind a reverse proxy.
app.set('trust proxy', 1);

// Security middleware.
app.use(helmet());

// CORS configuration for the production frontend.
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

// Request parsing.
app.use(express.json({ limit: '32kb' }));
app.use(cookieParser());

// Authentication rate limiting.
app.use(
  '/api/v1/auth',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false
  }),
  authRoutes
);

// API routes.
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/learning', learningRoutes);
app.use('/api/v1/quizzes', quizRoutes);
app.use('/api/v1/certificates', certificateRoutes);

// Health check.
app.get('/api/v1/health', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    service: 'LearnHub API'
  });
});

// Error handling.
app.use(notFound);
app.use(errorHandler);

export default app;
