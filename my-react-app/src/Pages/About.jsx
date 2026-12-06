import { useState } from "react"
import Popup from "./Popup.jsx"
import ProjectCard from "../components/ProjectCard.jsx"
import headphonesScreenshot from "../../pictures/pic2.png"
import typingScreenshot from "../../pictures/pic1.png"
import figmaScreenshot from "../../pictures/pic3.png"
import "../components/profile.css"

const projects = [
  {
    name: "Head-Phones",
    variant: "headphones",
    screenshot: headphonesScreenshot,
    screenshotAlt: "Head-Phones project screenshot",
    githubUrl: "https://github.com/Sharanyadussa-glitch/HeadPhones-Project",
    githubLabel: "View Head-Phones on GitHub",
    technologies: ["VS Code", "HTML", "CSS"],
    summary: "Head-Phones.",
    functionality: "Head-Phones was a group project where we built a website about headphones.",
    role: "My role was to build the home page and make sure it fit with the pages my teammates were working on.",
    challenges: "A challenge was keeping the design consistent while everyone worked on different parts of the site.",
    learned: "By sharing updates and asking for feedback, I learned how to collaborate and make design decisions as a team.",
  },
  {
    name: "Typing Project",
    variant: "typing",
    screenshot: typingScreenshot,
    screenshotAlt: "Typing game project screenshot",
    githubUrl: "https://github.com/Sharanyadussa-glitch/typing-game-starter-master",
    githubLabel: "View TypeWriting on GitHub",
    technologies: ["VS Code", "JavaScript"],
    summary: "JavaScript Typing Game.",
    functionality: "For a class assignment, I set up a typing game where players type the text shown on the screen.",
    challenges: "My main challenge was figuring out how to compare what the player typed with the text they were supposed to match.",
    learned: "I learned how to use JavaScript to respond to keyboard input and update the page as the player types.",
  },
  {
    name: "Figma Project",
    variant: "figma",
    screenshot: figmaScreenshot,
    screenshotAlt: "Figma-to-HTML project screenshot",
    githubUrl: "https://github.com/Sharanyadussa-glitch/Assignement-7",
    githubLabel: "View FigmaProject on GitHub",
    technologies: ["VS Code", "Figma", "HTML", "CSS"],
    summary: "Figma to HTML and CSS.",
    functionality: "For another class assignment, I used a Figma design as a reference to build a web page with HTML and CSS. I wrote the HTML to structure the page and used CSS to match the design.",
    challenges: "The main challenge was getting details like spacing, alignment, and font sizes to look right in the browser.",
    learned: "I learned how to turn a design into a working web page and use Figma to check the details as I built it.",
  },
]

export default function About() {
  const [search, setSearch] = useState("")
  const [selectedProject, setSelectedProject] = useState(null)
  const query = search.trim().toLowerCase()
  const filteredProjects = projects.filter(({ name, technologies }) =>
    [name, ...technologies].some((value) => value.toLowerCase().includes(query))
  )

  return (
    <main className="portfolio">
      <h1>Projects</h1>
      <div className="portfolio__search" role="search">
        <label htmlFor="project-search">Search projects</label>
        <input
          id="project-search"
          type="search"
          placeholder="Try Typing, JavaScript, or CSS"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <p className="portfolio__search-status" role="status">
        {filteredProjects.length === 0 && "No projects match your search."}
      </p>
      <div className="portfolio__grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.variant}
            {...project}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>
      {selectedProject && (
        <Popup {...selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </main>
  )
}

