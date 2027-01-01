import './App.css'
import './RankingTable.css'
import { useState, useEffect } from 'react';
import { loadFighters } from './services/dataLoader';
import { BrowserRouter, Route, Routes, Navigate, NavLink } from 'react-router-dom'
import RankingPage from './pages/RankingPage';
import FightersPage from './pages/FightersPage';
import FighterProfilePage from './pages/FighterProfilePage';

function App() {
  const [fighters, setFighters] = useState([])

  useEffect(() => {
    async function fetchFighers() {
      try {
        const fighters = await loadFighters()
        setFighters(fighters);
      }
      catch (err) {
        console.log(err)
      }
    }
    fetchFighers();
  }, []);

  return (
    <BrowserRouter>
      <div className="main-container">
        <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 header">
          <div className="header-brand" >UFC Fighter Analytics</div>
          <nav className="d-flex flex-wrap gap-4 header-nav">
            <NavLink className={({ isActive }) => isActive ? 'active' : ''} to="/ranking">Ranking</NavLink>
            <NavLink className={({ isActive }) => isActive ? 'active' : ''} to="/fighters">Fighters</NavLink>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/ranking" replace />} />
            <Route path="/ranking" element={<RankingPage fighters={fighters} />} />
            <Route path="/fighters" element={<FightersPage />} />
            <Route path="/fighter/:name" element={<FighterProfilePage fighters={fighters} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
