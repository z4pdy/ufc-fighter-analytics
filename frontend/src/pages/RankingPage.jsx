import {
  useTable,
  flexRender,
  tableFeatures,
  rowSortingFeature,
  createSortedRowModel,
  sortFn_text,
  rowPaginationFeature,
  createPaginatedRowModel
} from '@tanstack/react-table'
import TablePaginator from '../components/TablePaginator';
import { useSearchParams, Link } from 'react-router-dom';
import { useEffect } from 'react';

function RankingPage({ fighters }) {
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

  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = Number(searchParams.get('page'));
  const pagination = {
    pageIndex: Number.isInteger(pageParam) && pageParam > 0 ? pageParam - 1 : 0,
    pageSize: 50
  };

  const table = useTable({
    features: tableFeatures({
      rowSortingFeature,
      rowPaginationFeature,
      sortedRowModel: createSortedRowModel(),
      paginatedRowModel: createPaginatedRowModel(),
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
      ],
    },
    state: {
      pagination
    },
    onPaginationChange: (updater) => {
      const nextPagination = typeof updater === 'function' ? updater(pagination) : updater;

      const params = new URLSearchParams(searchParams);

      params.set('page', String(nextPagination.pageIndex + 1));

      setSearchParams(params);
    },
    autoResetPageIndex: false,
  })

  const pageIndex = table.state.pagination.pageIndex;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [pageIndex]);

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center">
        <h1 className="ranking-title">Ranking</h1>
        <input
          type="search"
          className="search-input"
          placeholder="Search fighter"
        />
      </div>
      <TablePaginator table={table} />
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
                <svg width="10" height="14" viewBox="0 0 10 14"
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
        {table.getRowModel().rows.map((row, index) => {
          const rank = pageIndex * table.state.pagination.pageSize + index + 1;
          return (
            <tr key={row.id}>
              <td className={
                rank === 1 ? 'rank-gold' :
                rank === 2 ? 'rank-silver' :
                rank === 3 ? 'rank-bronze' : ''
              }> {rank} </td>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>
                {cell.column.id === 'name' ? (
                  <Link to={`/fighter/${encodeURIComponent(row.original.name)}`} className="fighter-link">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Link>
                ) : (
                  flexRender(cell.column.columnDef.cell, cell.getContext())
                )}
                </td>
              ))}
            </tr>
          )
        })}
        </tbody>
      </table>
      <TablePaginator table={table} />
    </>
  )
}
export default RankingPage;
