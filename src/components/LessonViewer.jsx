function LessonViewer({ lesson, courseName, onClose, onComplete, isCompleted }) {
  if (!lesson) return null

  return (
    <div className="lesson-overlay">
      <div className="lesson-container">

        <button
          className="details-close"
          onClick={onClose}
          aria-label="Close lesson"
        >
          ×
        </button>

        <span className="eyebrow">{courseName || "LESSON"}</span>

        <h1>{lesson.title}</h1>

        <div className="lesson-objective">
          <strong>Learning Objective</strong>
          <p>{lesson.objective}</p>
        </div>

        <div className="lesson-content">
          {lesson.topics.map((topic, index) => (
            <section key={index}>
              <h2>{topic.heading}</h2>
              <p>{topic.content}</p>
            </section>
          ))}
        </div>

        <section className="lesson-example">
          <h2>Code Example</h2>

          <pre>
            <code>{lesson.example}</code>
          </pre>
        </section>

        <section className="lesson-task">
          <h2>Practice Task</h2>
          <p>{lesson.task}</p>
        </section>

        <div className="lesson-actions">
          <button
            className="btn btn-outline"
            onClick={onClose}
          >
            Close Lesson
          </button>

          <button
            className="btn btn-primary"
            onClick={onComplete}
            disabled={isCompleted}
          >
            {isCompleted ? 'Completed ✓' : 'Mark as Completed'}
          </button>
        </div>

      </div>
    </div>
  )
}

export default LessonViewer
