import {BrowserRouter, Navigate, Routes, Route} from 'react-router-dom';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Events from './Pages/Events.jsx';
import Navbar from './Navbar.jsx';
import UseState from './Pages/UseState.jsx';
import OnChange from './Pages/Onchange.jsx';
import Updater from './Pages/UpdaterFunction.jsx';
import Objects from './Pages/Objects.jsx';
import Arraya from './Pages/Arraya.jsx';
import Popup from './Pages/Popup.jsx';
import UseEffect from './Pages/UseEffect.jsx';
import API from './Pages/API.jsx';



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
        <Route path="/onchange" element={<OnChange />} />
        <Route path="/Updaterfunction" element={<Updater />} />
        <Route path="/Objects" element={<Objects />} />
        <Route path="/Arraya" element={<Arraya />} />
        <Route path="/popup" element={<Navigate to="/about" replace />} />
        <Route path="/useeffect" element={<UseEffect />} />
        <Route path="/api" element={<API />} />
      </Routes>
    </BrowserRouter>
    </>
     
  )
}

export default App
