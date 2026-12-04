import PopUpWindows from "../components/PopUpWindows.jsx"

export default function Popup({
  name,
  variant,
  screenshot,
  screenshotAlt,
  githubUrl,
  githubLabel,
  technologies,
  functionality,
  learned,
  role,
  challenges,
  onClose,
}) {
  return (
    <PopUpWindows name={name} variant={variant} onClose={onClose}>
      <img className="project-popup__image" src={screenshot} alt={screenshotAlt} />
      <p className="project-popup__tools">
        <strong>Tools and technologies</strong> {technologies.join(", ")}
      </p>
      <dl className="project-popup__details">
        <dt>What it does</dt>
        <dd>{functionality}</dd>
        {role && (
          <>
            <dt>My role</dt>
            <dd>{role}</dd>
          </>
        )}
        <dt>Challenges</dt>
        <dd>{challenges}</dd>
        <dt>What I learned</dt>
        <dd>{learned}</dd>
      </dl>
      <a className="project-popup__repo" href={githubUrl}>{githubLabel}</a>
    </PopUpWindows>
  )
}
