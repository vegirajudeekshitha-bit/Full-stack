
import Navbar from './Components/Navbar';
import './App.css';
import Hello from './Components/Hello';
import Hi from './Components/Hi';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/Hello" element={<Hello/>}/>
        <Route path="/Hi" element={<Hi/>}/>
      </Routes>
    </Router>
  );
}

export default App;
