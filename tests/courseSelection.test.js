import test from 'node:test'
import assert from 'node:assert/strict'
import { persistSelectedCourse, resolveSelectedCourse, selectedCourseStorageKey } from '../src/utils/courseSelection.js'

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial))
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  }
}

test('uses the remembered course when it is still enrolled', () => {
  const storage = createStorage({ [selectedCourseStorageKey(12)]: 'Java Programming' })
  assert.equal(resolveSelectedCourse(12, ['Web Development', 'Java Programming'], 'Web Development', storage), 'Java Programming')
})

test('falls back safely when the remembered course is no longer enrolled', () => {
  const storage = createStorage({ [selectedCourseStorageKey(12)]: 'Java Programming' })
  assert.equal(resolveSelectedCourse(12, ['Web Development'], 'Web Development', storage), 'Web Development')
})

test('does not share selected courses across users', () => {
  const storage = createStorage()
  persistSelectedCourse(12, 'Java Programming', storage)
  assert.equal(resolveSelectedCourse(13, ['Web Development', 'Java Programming'], 'Web Development', storage), 'Web Development')
})

test('returns an empty selection for a learner with no enrollments', () => {
  assert.equal(resolveSelectedCourse(12, [], null, createStorage()), null)
})
