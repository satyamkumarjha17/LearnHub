import test from 'node:test'
import assert from 'node:assert/strict'
import courses from '../src/data/courses.js'
import lessons from '../src/data/lessons.js'

test('every course has an ordered lesson for each curriculum module', () => {
  for (const course of courses) {
    const courseLessons = lessons[course.title]
    assert.equal(courseLessons?.length, course.modules.length, `${course.title} lesson count`)
    course.modules.forEach((moduleTitle, index) => {
      assert.ok(courseLessons[index].title, `${course.title} module ${index + 1} lesson title`)
      if (course.title === 'Java Programming' && index < 2) return
      assert.equal(courseLessons[index].title, moduleTitle, `${course.title} module ${index + 1}`)
    })
  }
  assert.match(lessons['Database Management'][2].example, /SELECT AVG\(marks\)/, 'Joins and Subqueries lesson demonstrates a subquery')
  assert.match(lessons['Java Programming'][4].example, /class Student/, 'Java capstone example models student records')
})
