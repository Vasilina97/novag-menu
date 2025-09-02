import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Home from './components/Home';
import Drift from './components/Drift';
import TimeAttack from './components/TimeAttack';
import Forza from './components/Forza';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Menu />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/drift" element={<Drift />} />
            <Route path="/timeattack" element={<TimeAttack />} />
            <Route path="/forza" element={<Forza />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;