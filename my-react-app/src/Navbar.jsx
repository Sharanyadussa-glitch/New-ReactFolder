import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/usestate">UseState</Link></li>
        <li><Link to="/onchange">OnChange</Link></li>
        <li><Link to="/updaterfunction">UpdaterFunction</Link></li>
        <li><Link to="/objects">Objects</Link></li>
        <li><Link to="/arraya">Arraya</Link></li>
        <li><Link to="/popup">Popup</Link></li>
        <li><Link to="/useeffect">UseEffect</Link></li>
        <li><Link to="/api">API</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar;
