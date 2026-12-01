import picture from "../../pictures/pic1.png"
import "./typeproject.css"

export default function Typeproject(props) {
  return (
    <article className="project-card project-card--typing">
      <img className="project-card__image" src={picture} alt="Typing game project screenshot" />
      <div className="project-card__content">
        <h2>{props.Name}</h2>
        <p className="project-card__tools">VS Code</p>
        <p>JavaScript Typing Game. For a class assignment, I set up a typing game where players type the text shown on the screen. I learned how to use JavaScript to respond to keyboard input and update the page as the player types. My main challenge was figuring out how to compare what the player typed with the text they were supposed to match.</p>
        <a href="https://github.com/Sharanyadussa-glitch/typing-game-starter-master">View TypeWriting on GitHub</a>
      </div>
    </article>
  )
}
