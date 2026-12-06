import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Nav from './components/Nav.jsx';
import Explore from './pages/Explore.jsx';
import Shape from './pages/Shape.jsx';
import Mixer from './pages/Mixer.jsx';
import Relay from './pages/Relay.jsx';

export default function App() {
  // The fusion picked on the globe is shared with the following steps.
  const [fusion, setFusion] = useState({ countries: ['cn', 'gb'], sounds: ['s1', 's4'] });
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Explore fusion={fusion} setFusion={setFusion} />} />
        <Route path="/make" element={<Shape fusion={fusion} />} />
        <Route path="/mix" element={<Mixer />} />
        <Route path="/relay" element={<Relay />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
