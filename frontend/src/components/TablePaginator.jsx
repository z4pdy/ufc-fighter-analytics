function TablePaginator({ table }) {

  const pageIndex = table.state.pagination.pageIndex;
  const pageCount = table.getPageCount();
  const pageNumbers = Array.from(new Set([
    0,
    ...(pageIndex <= 2
      ? [1, 2, 3]
      : pageIndex >= pageCount - 3
        ? [pageCount - 4, pageCount - 3, pageCount - 2]
        : [pageIndex - 1, pageIndex, pageIndex + 1]),
    pageCount - 1
  ]))
  .filter((page) => page >= 0 && page < pageCount)
  .sort((a, b) => a - b);

  return (
    <>
      <nav className="ranking-pagination mt-3">
        <span className="pagination-info">
          Showing{' '}
          {pageIndex * table.state.pagination.pageSize + 1}
          –
          {Math.min(
            (pageIndex + 1) * table.state.pagination.pageSize,
            table.getRowCount()
          )}
          {' '}of {table.getRowCount()} fighters
        </span>
        <div className="pagination-controls">
          <button
            type="button"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            ‹
          </button>

          {pageNumbers.map((page, index) => (
            <span className="pagination-page-group" key={page}>
              {index > 0 && page - pageNumbers[index - 1] > 1 && (
                <span className="pagination-ellipsis">…</span>
              )}
              <button
                type="button"
                className={page === pageIndex ? 'active' : ''}
                onClick={() => table.setPageIndex(page)}
              > {page + 1} </button>
            </span>
          ))}

          <button
            type="button"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          > › </button>
        </div>
      </nav>
    </>
  )
}
export default TablePaginator;
