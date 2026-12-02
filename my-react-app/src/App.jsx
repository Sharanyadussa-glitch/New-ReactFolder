import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Events from './Pages/Events.jsx';
import Navbar from './Navbar.jsx';
import UseState from `./Pages/UseState.jsx´;



 function App() {
  return (
    <>
     <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/usestate" element={<UseState />} />
      </Routes>
    </BrowserRouter>
    </>
     
  )
}

export default App