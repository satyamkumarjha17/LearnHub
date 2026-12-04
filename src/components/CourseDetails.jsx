function CourseDetails({
  course,
  currentUser,
  onClose,
  onEnroll
}) {
  if (!course) return null

  const alreadyEnrolled = currentUser?.courses?.includes(course.title) || currentUser?.course === course.title

  return (
    <div className="details-overlay">
      <div className="details-container">

        <button
          className="details-close"
          onClick={onClose}
        >
          ×
        </button>

        <span className="eyebrow">
          {course.category}
        </span>

        <div className={`course-icon ${course.color}`}>
          {course.icon}
        </div>

        <h1>{course.title}</h1>

        <p className="details-description">
          {course.description}
        </p>

        <div className="details-section">
          <h2>Course Overview</h2>

          <p>
            This course introduces you to {course.title}
            through structured topics and practical exercises.
            It is designed to help learners build a strong
            foundation and develop useful skills.
          </p>
        </div>

        <div className="details-section">
          <h2>What You Will Learn</h2>

          <ul>
            {course.outcomes.map((outcome, index) => (
              <li key={index}>✓ {outcome}</li>
            ))}
          </ul>
        </div>

        <div className="details-section">
          <h2>Course Curriculum</h2>

          <div className="curriculum-list">
            {course.modules.map((topic, index) => (
              <div className="curriculum-item" key={index}>
                <span>Module {index + 1}</span>
                <strong>{topic}</strong>
              </div>
            ))}
          </div>
        </div>

        <button
          className="btn btn-primary details-enroll"
          onClick={() => onEnroll(course)}
          disabled={alreadyEnrolled}
        >
          {alreadyEnrolled
            ? 'Already Enrolled ✓'
            : currentUser
              ? 'Enroll Now →'
              : 'Log in to Enroll →'}
        </button>

      </div>
    </div>
  )
}

export default CourseDetails
