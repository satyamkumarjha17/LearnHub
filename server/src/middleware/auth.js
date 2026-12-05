
import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/http.js';

export function requireAuth(req, res, next) {
  try {
    const token =
      req.cookies?.learnhub_token ||
      (req.headers.authorization?.startsWith('Bearer ')
        ? req.headers.authorization.slice(7)
        : null);

    if (!token) {
      throw new Error('Missing token');
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: payload.sub,
      email: payload.email
    };

    next();
  } catch {
    next(new HttpError(401, 'Please log in to continue.'));
  }
}

export function issueToken(user, res) {
  const token = jwt.sign(
    { email: user.email },
    process.env.JWT_SECRET,
    {
      subject: String(user.id),
      expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    }
  );

  res.cookie('learnhub_token', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 24 * 60 * 60 * 1000,
    path: '/'
  });
}
