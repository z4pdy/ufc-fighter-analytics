import './App.css'
import './RankingTable.css'
import { useState, useEffect } from 'react';
import { loadFighters } from './services/dataLoader';
import { useTable, flexRender, tableFeatures } from '@tanstack/react-table'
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

  const columns = [
    {
      id: 'rank',
      header: '#',
      cell: ({ row }) => row.index + 1,
    },
    {
      accessorKey: 'name',
      header: 'Fighter',
    },
    {
      accessorKey: 'record',
      header: 'Record',
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ getValue }) => Math.round(getValue()),
    },
    {
      accessorKey: 'peak_rating',
      header: 'Peak Rating',
      cell: ({ getValue }) => Math.round(getValue()),
    },
  ]

  const table = useTable({
    features: tableFeatures({}),
    data: fighters,
    columns,
  })

  return (
    <div className="main-container">
      <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 header">
        <div className="header-brand" >UFC Fighter Analytics</div>
        <nav className="d-flex flex-wrap gap-4 header-nav">
          <a href="#" className="active">Ranking</a>
          <a href="#">Fighters</a>
        </nav>
      </header>
      <main>
        <div className="d-flex flex-wrap justify-content-between align-items-center">
          <h1 className="ranking-title">Ranking</h1>
          <input
            type="search"
            className="search-input"
            placeholder="Search fighter"
            aria-label="Search fighter"
          />
        </div>
        <table className="ranking-table mt-4">
          <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id}>
            {group.headers.map((header) => (
              <th key={header.id}>
              {flexRender(
                header.column.columnDef.header,
                header.getContext()
              )}
              </th>
            ))}
            </tr>
          ))}
          </thead>
          <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
            {row.getAllCells().map((cell) => (
              <td key={cell.id}>
              {flexRender(
                cell.column.columnDef.cell,
                cell.getContext()
              )}
              </td>
            ))}
            </tr>
          ))}
          </tbody>
        </table>
      </main>
    </div>
  )
}

export default App
