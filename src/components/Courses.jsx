import { useState } from 'react'
import CourseCard from './CourseCard'
import CourseDetails from './CourseDetails'
import courses from '../data/courses'

function Courses({ currentUser, onEnroll, onRequireLogin }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || course.category === category

    return matchesSearch && matchesCategory
  })

  function handleEnroll(course) {
    if (!currentUser) {
      onRequireLogin()
      return
    }

    if (currentUser.courses?.includes(course.title) || currentUser.course === course.title) {
      return
    }

    onEnroll(course)
    setSelectedCourse(null)
  }

  return (
    <>
      <section className="courses-section" id="courses">
        <div className="container">

          <div className="section-heading">
            <span className="eyebrow">OUR PROGRAMS</span>

            <h2>Explore Popular Courses</h2>

            <p>
              Choose a learning path that matches your interests
              and career goals.
            </p>
          </div>

          <div className="course-filters">

            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="course-search"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="course-category-filter"
            >
              <option value="All">All Categories</option>
              <option value="Development">Development</option>
              <option value="Programming">Programming</option>
              <option value="Technology">Technology</option>
            </select>

          </div>

          <div className="course-grid">

            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  {...course}
                  onExplore={() => setSelectedCourse(course)}
                />
              ))
            ) : (
              <div className="no-courses">
                <h3>No courses found</h3>
                <p>Try another search or category.</p>
              </div>
            )}

          </div>

        </div>
      </section>

      {selectedCourse && (
        <CourseDetails
          course={selectedCourse}
          currentUser={currentUser}
          onClose={() => setSelectedCourse(null)}
          onEnroll={handleEnroll}
        />
      )}
    </>
  )
}

export default Courses
