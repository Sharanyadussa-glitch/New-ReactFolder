import picture from "../../pictures/pic3.png"
import "./figma.css"

export default function Figma(props) {
  return (
    <article className="project-card project-card--figma">
      <img className="project-card__image" src={picture} alt="Figma-to-HTML project screenshot" />
      <div className="project-card__content">
        <h2>{props.Name}</h2>
        <p className="project-card__tools">VS Code, Figma, HTML</p>
        <p>Figma to HTML and CSS. For another class assignment, I used a Figma design as a reference to build a web page with HTML and CSS. I wrote the HTML to structure the page and used CSS to match the design. The main challenge was getting details like spacing, alignment, and font sizes to look right in the browser. I learned how to turn a design into a working web page and use Figma to check the details as I built it.</p>
        <a href="https://github.com/Sharanyadussa-glitch/Assignement-7">View FigmaProject on GitHub</a>
      </div>
    </article>
  )
}
