import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import MuseumRoom from './Components/MuseumRoom/MuseumRoom';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/museum" element={<MuseumRoom />} />
    </Routes>
  );
}

export default App;
