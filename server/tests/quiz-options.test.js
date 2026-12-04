import test from 'node:test';
import assert from 'node:assert/strict';
import { assertCourseEnrollment, normalizeOptions, parseCourseId, validateSelectedOptions } from '../src/routes/quizzes.js';

test('accepts MySQL JSON values already decoded as arrays', () => {
  assert.deepEqual(normalizeOptions(['Option A', 'Option B'], 1), ['Option A', 'Option B']);
});

test('parses JSON text returned by a database driver', () => {
  assert.deepEqual(normalizeOptions('["Option A","Option B"]', 2), ['Option A', 'Option B']);
});

test('rejects malformed option JSON with a useful error', () => {
  assert.throws(
    () => normalizeOptions('HyperText Markup Language', 3),
    /Quiz question 3 has invalid option data/
  );
});

test('rejects arrays containing non-string options', () => {
  assert.throws(
    () => normalizeOptions(['Option A', 2], 4),
    /Quiz question 4 has invalid option data/
  );
});

import quizData from '../../src/data/quizData.js';

test('all seeded quiz questions have valid options and answer indexes', () => {
  for (const [course, questions] of Object.entries(quizData)) {
    assert.ok(Array.isArray(questions) && questions.length > 0, `${course} should have questions`);
    for (const [index, question] of questions.entries()) {
      assert.ok(Array.isArray(question.options) && question.options.length >= 2, `${course} question ${index + 1} options`);
      assert.ok(question.options.every(option => typeof option === 'string'), `${course} question ${index + 1} option types`);
      assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `${course} question ${index + 1} answer index`);
    }
  }
});

test('parses only positive safe integer course IDs', () => {
  assert.equal(parseCourseId('2'), 2);
  for (const invalid of ['0', '-1', '1.5', '1abc', '9007199254740992']) {
    assert.throws(() => parseCourseId(invalid), error => error.status === 400);
  }
});

test('requires enrollment before returning quiz data', async () => {
  const queries = [];
  const database = { execute: async (sql, params) => { queries.push({ sql, params }); return [[], []]; } };
  await assert.rejects(assertCourseEnrollment(database, 17, 2), error => error.status === 403);
  assert.deepEqual(queries[0].params, [17, 2]);
  assert.match(queries[0].sql, /user_id=\? AND course_id=\?/);
});

test('accepts only answer indexes within each question option range', () => {
  const answerOptions = new Map([[10, ['A', 'B']], [11, ['A', 'B', 'C']]]);
  assert.equal(validateSelectedOptions([{ questionId: 10, selectedOption: 1 }, { questionId: 11, selectedOption: 2 }], answerOptions), true);
  assert.equal(validateSelectedOptions([{ questionId: 10, selectedOption: 2 }], answerOptions), false);
  assert.equal(validateSelectedOptions([{ questionId: 99, selectedOption: 0 }], answerOptions), false);
});
