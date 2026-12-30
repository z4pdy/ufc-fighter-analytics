import './App.css'
import './RankingTable.css'
import { useState, useEffect } from 'react';
import { loadFighters } from './services/dataLoader';
import { useTable, flexRender, tableFeatures, rowSortingFeature, createSortedRowModel, sortFn_text } from '@tanstack/react-table'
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
      enableSorting: true
    },
    {
      accessorKey: 'record',
      header: 'Record',
      enableSorting: false
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ getValue }) => Math.round(getValue()),
      enableSorting: true
    },
    {
      accessorKey: 'peak_rating',
      header: 'Peak Rating',
      cell: ({ getValue }) => Math.round(getValue()),
      enableSorting: true
    },
  ]

  const table = useTable({
    features: tableFeatures({
      rowSortingFeature,
      sortedRowModel: createSortedRowModel(),
      sortFns: {
        text: sortFn_text,
      },
    }),
    data: fighters,
    columns,
    enableSortingRemoval: false,
    initialState: {
      sorting: [
        {
          id: 'rating',
          desc: true
        }
      ]
    }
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
              <th>#</th>
              {group.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  className={header.column.getCanSort() ? 'sortable' : ''}
                >
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
                {header.column.getCanSort() && (
                  <svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"
                    style={{ display: 'inline-block', marginLeft: 7, verticalAlign: 'middle' }}>
                    <path
                      d="M1 6L5 1L9 6Z"
                      fill={table.state.sorting.find((item) => item.id === header.column.id)?.desc === false ? '#ababb5' : '#55555e'}
                    />
                    <path
                      d="M1 8L5 13L9 8Z"
                      fill={table.state.sorting.find((item) => item.id === header.column.id)?.desc ? '#ababb5' : '#55555e'}
                    />
                  </svg>
                )}
                </th>
              ))}
            </tr>
          ))}
          </thead>
          <tbody>
          {table.getRowModel().rows.map((row, index) => (
            <tr key={row.id}>
              <td>{index + 1}</td>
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
