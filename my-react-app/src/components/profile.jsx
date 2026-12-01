import picture from "../../pictures/pic2.png"
import "./profile.css"

export default function Profile(props) {
  return (
    <article className="project-card project-card--headphones">
      <img className="project-card__image" src={picture} alt="Head-Phones project screenshot" />
      <div className="project-card__content">
        <h2>{props.Name}</h2>
        <p className="project-card__tools">VS Code</p>
        <p>Head-Phones. Head-Phones was a group project where we built a website about headphones. My role was to build the home page and make sure it fit with the pages my teammates were working on. A challenge was keeping the design consistent while everyone worked on different parts of the site. By sharing updates and asking for feedback, I learned how to collaborate and make design decisions as a team.</p>
        <a href="https://github.com/Sharanyadussa-glitch/typing-game-starter-master">View Head-Phones on GitHub</a>
      </div>
    </article>
  )
}
