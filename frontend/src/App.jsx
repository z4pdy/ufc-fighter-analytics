import './App.css'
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
      accessorKey: 'name',
      header: 'Fighter',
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
    {
      accessorKey: 'record',
      header: 'Record',
    },
  ]

  const table = useTable({
    features: tableFeatures({}),
    data: fighters,
    columns,
  })

  return (
    <>
      <h1>UFC Fighter Analytics</h1>
      <table>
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
    </>
  )
}

export default App
