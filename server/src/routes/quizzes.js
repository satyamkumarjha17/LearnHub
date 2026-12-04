import { Router } from 'express';
import { pool } from '../config/db.js';
import { asyncHandler, HttpError } from '../utils/http.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
router.use(requireAuth);

export function normalizeOptions(value, questionId = 'unknown') {
  let options = value;
  if (typeof options === 'string') {
    try {
      options = JSON.parse(options);
    } catch {
      throw new HttpError(500, `Quiz question ${questionId} has invalid option data.`);
    }
  }
  if (!Array.isArray(options) || options.length < 2 || options.some(option => typeof option !== 'string')) {
    throw new HttpError(500, `Quiz question ${questionId} has invalid option data.`);
  }
  return options;
}

export function parseCourseId(value) {
  if (!/^[1-9]\d*$/.test(String(value))) throw new HttpError(400, 'A valid course ID is required.');
  const courseId = Number(value);
  if (!Number.isSafeInteger(courseId)) throw new HttpError(400, 'A valid course ID is required.');
  return courseId;
}

export async function assertCourseEnrollment(database, userId, courseId) {
  const [enrollments] = await database.execute(
    'SELECT id FROM enrollments WHERE user_id=? AND course_id=?',
    [userId, courseId]
  );
  if (!enrollments[0]) throw new HttpError(403, 'Enroll in this course before taking the quiz.');
}

export function validateSelectedOptions(answers, optionsByQuestion) {
  return answers.every(answer => {
    const selectedOption = answer.selectedOption;
    const options = optionsByQuestion.get(Number(answer.questionId));
    return options && Number.isInteger(selectedOption) && selectedOption >= 0 && selectedOption < options.length;
  });
}

async function assertCourseExists(courseId) {
  const [courses] = await pool.execute('SELECT id FROM courses WHERE id=?', [courseId]);
  if (!courses[0]) throw new HttpError(404, 'Course not found.');
}

router.get('/:courseId', asyncHandler(async (req, res) => {
  const courseId = parseCourseId(req.params.courseId);
  await assertCourseExists(courseId);
  await assertCourseEnrollment(pool, req.user.id, courseId);
  const [rows] = await pool.execute(
    'SELECT q.id,q.question,q.options_json FROM quiz_questions q WHERE q.course_id=? ORDER BY q.question_order',
    [courseId]
  );
  if (!rows.length) throw new HttpError(404, 'Quiz is not available for this course yet.');
  res.json({
    success: true,
    questions: rows.map(question => ({
      id: question.id,
      question: question.question,
      options: normalizeOptions(question.options_json, question.id)
    }))
  });
}));

router.post('/:courseId/submit', asyncHandler(async (req, res) => {
  const courseId = parseCourseId(req.params.courseId);
  await assertCourseExists(courseId);
  await assertCourseEnrollment(pool, req.user.id, courseId);

  const answers = req.body?.answers;
  if (!Array.isArray(answers) || !answers.length) throw new HttpError(400, 'Answers are required.');
  if (answers.some(answer => !answer || typeof answer !== 'object')) {
    throw new HttpError(400, 'Quiz answers contain invalid data.');
  }

  const ids = answers.map(answer => Number(answer.questionId));
  if (ids.some(id => !Number.isSafeInteger(id) || id <= 0) || new Set(ids).size !== ids.length) {
    throw new HttpError(400, 'Quiz answers contain invalid or duplicate question IDs.');
  }

  const placeholders = ids.map(() => '?').join(',');
  const [questions] = await pool.execute(
    `SELECT id,correct_option,options_json FROM quiz_questions WHERE course_id=? AND id IN (${placeholders})`,
    [courseId, ...ids]
  );
  const [allQuestions] = await pool.execute('SELECT id FROM quiz_questions WHERE course_id=?', [courseId]);
  if (questions.length !== answers.length || questions.length !== allQuestions.length) {
    throw new HttpError(400, 'Submit one answer for every valid quiz question.');
  }

  const validOptions = new Map(questions.map(question => [question.id, normalizeOptions(question.options_json, question.id)]));
  if (!validateSelectedOptions(answers, validOptions)) {
    throw new HttpError(400, 'One or more selected answers are invalid.');
  }

  const answerMap = new Map(answers.map(answer => [Number(answer.questionId), answer.selectedOption]));
  const score = questions.reduce((total, question) => total + (answerMap.get(question.id) === question.correct_option ? 1 : 0), 0);
  const percentage = Math.round(score / questions.length * 100);
  const passed = percentage >= 70;
  const [result] = await pool.execute(
    'INSERT INTO quiz_attempts(user_id,course_id,score,total_questions,percentage,passed) VALUES(?,?,?,?,?,?)',
    [req.user.id, courseId, score, questions.length, percentage, passed]
  );
  res.status(201).json({
    success: true,
    result: { id: result.insertId, score, total: questions.length, percentage, passed, attemptedAt: new Date().toISOString() }
  });
}));

router.get('/:courseId/history', asyncHandler(async (req, res) => {
  const courseId = parseCourseId(req.params.courseId);
  await assertCourseExists(courseId);
  await assertCourseEnrollment(pool, req.user.id, courseId);
  const [rows] = await pool.execute(
    'SELECT id,score,total_questions AS total,percentage,passed,attempted_at AS attemptedAt FROM quiz_attempts WHERE user_id=? AND course_id=? ORDER BY attempted_at DESC',
    [req.user.id, courseId]
  );
  res.json({ success: true, attempts: rows, bestPercentage: Math.max(0, ...rows.map(row => Number(row.percentage))) });
}));

export default router;
