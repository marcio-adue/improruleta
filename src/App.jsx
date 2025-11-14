import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Form from './pages/Form';
import Roulettes from './pages/Roulettes';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/roulettes" element={<Roulettes />} />
      </Routes>
    </Router>
  );
}

export default App;

