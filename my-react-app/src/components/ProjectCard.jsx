export default function ProjectCard({
  name,
  variant,
  screenshot,
  screenshotAlt,
  technologies,
  summary,
  onOpen,
}) {
  return (
    <article className={`project-card project-card--${variant}`}>
      <img className="project-card__image" src={screenshot} alt={screenshotAlt} />
      <div className="project-card__content">
        <h2>{name}</h2>
        <p className="project-card__tools">{technologies.join(", ")}</p>
        <p>{summary}</p>
        <button
          className="project-card__open"
          type="button"
          aria-haspopup="dialog"
          aria-label={`View details for ${name}`}
          onClick={onOpen}
        >
          View details
        </button>
      </div>
    </article>
  )
}
