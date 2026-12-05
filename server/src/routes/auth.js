
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

import { pool } from '../config/db.js';
import { asyncHandler, HttpError } from '../utils/http.js';
import { issueToken, requireAuth } from '../middleware/auth.js';

const router = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(190),
  phone: z.string().regex(/^\d{10}$/),
  password: z.string().min(8).max(72),
  course: z.string().trim().min(2).max(120)
});

// Register
router.post(
  '/register',
  asyncHandler(async (req, res) => {
    const data = registerSchema.parse(req.body);

    const [exists] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [data.email.toLowerCase()]
    );

    if (exists.length) {
      throw new HttpError(409, 'An account with this email already exists.');
    }

    const hash = await bcrypt.hash(data.password, 12);

    const [result] = await pool.execute(
      'INSERT INTO users(name, email, phone, password_hash) VALUES(?, ?, ?, ?)',
      [data.name, data.email.toLowerCase(), data.phone, hash]
    );

    const [courses] = await pool.execute(
      'SELECT id, title FROM courses WHERE title = ?',
      [data.course]
    );

    if (courses[0]) {
      await pool.execute(
        'INSERT IGNORE INTO enrollments(user_id, course_id) VALUES(?, ?)',
        [result.insertId, courses[0].id]
      );
    }

    const courseTitles = courses.map(course => course.title);

    const user = {
      id: result.insertId,
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      course: courseTitles[0] || null,
      courses: courseTitles,
      registeredAt: new Date().toISOString()
    };

    issueToken(user, res);

    res.status(201).json({
      success: true,
      user
    });
  })
);

// Login
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const data = z.object({
      email: z.string().email(),
      password: z.string().min(1)
    }).parse(req.body);

    const [rows] = await pool.execute(
      'SELECT id, name, email, phone, password_hash, created_at FROM users WHERE email = ?',
      [data.email.toLowerCase()]
    );

    const row = rows[0];

    if (!row || !(await bcrypt.compare(data.password, row.password_hash))) {
      throw new HttpError(401, 'Email or password is incorrect.');
    }

    const [enrollments] = await pool.execute(
      `SELECT c.id, c.title
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ?
       ORDER BY e.enrolled_at, e.id`,
      [row.id]
    );

    const courseTitles = enrollments.map(enrollment => enrollment.title);

    const user = {
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone,
      course: courseTitles[0] || null,
      courses: courseTitles,
      registeredAt: row.created_at
    };

    issueToken(user, res);

    res.json({
      success: true,
      user
    });
  })
);

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('learnhub_token', {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    path: '/'
  });

  res.json({
    success: true,
    message: 'Logged out.'
  });
});

// Get current authenticated user
router.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [rows] = await pool.execute(
      'SELECT id, name, email, phone, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (!rows[0]) {
      throw new HttpError(401, 'Account not found.');
    }

    const [enrollments] = await pool.execute(
      `SELECT c.id, c.title
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ?
       ORDER BY e.enrolled_at`,
      [req.user.id]
    );

    res.json({
      success: true,
      user: {
        ...rows[0],
        registeredAt: rows[0].created_at,
        course: enrollments[0]?.title || null,
        courses: enrollments.map(course => course.title)
      }
    });
  })
);

export default router;
