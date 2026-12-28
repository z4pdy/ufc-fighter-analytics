import './App.css'
import { useState, useEffect } from 'react';
import { loadFighters } from './services/dataLoader';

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
    <>
      <h1>UFC Fighter Analytics</h1>
      {fighters.slice(0, 50).map((fighter, key) => (
        <p key={key}>{fighter.name}</p>
      ))}
    </>
  )
}

export default App
