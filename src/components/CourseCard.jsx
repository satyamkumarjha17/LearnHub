function CourseCard({ image, category, title, description, onExplore }) {
  return (
    <article className="course-card">
      <div className="course-image-wrap">
        <img
          className="course-image"
          src={image}
          alt={`${title} technology`}
          loading="lazy"
        />
      </div>

      <span className="course-category">{category}</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <button className="course-explore" onClick={onExplore}>
        Explore Course →
      </button>
    </article>
  )
}

export default CourseCard
