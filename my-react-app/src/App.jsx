import Profile from "./components/profile.jsx"
import Typeproject from "./components/typeproject.jsx"
import Figma from "./components/figma.jsx"
import "./App.css"

export default function App() {
  return (
    <main className="portfolio">
      <h1>Projects</h1>
      <div className="portfolio__grid">
        <Profile Name="Head-Phones" />
        <Typeproject Name="Typing Project" />
        <Figma Name="Figma Project" />
      </div>
    </main>
  )
}
