import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) return null;

  const { currentPage, totalPages, hasNextPage, hasPrevPage } = pagination;

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <nav className="flex items-center justify-center gap-2 mt-12 animate-fade-in" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrevPage}
        className="p-2.5 rounded-xl glass-card text-text-secondary-theme hover:text-primary hover:border-primary/50 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-ring border border-border-theme"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pageNumbers[0] > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="w-10 h-10 rounded-xl text-sm font-medium transition-all glass-card text-text-secondary-theme hover:text-primary hover:border-primary/50 cursor-pointer focus-ring border border-border-theme"
          >
            1
          </button>
          {pageNumbers[0] > 2 && (
            <span className="text-text-secondary-theme/60 px-1">…</span>
          )}
        </>
      )}

      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 rounded-xl text-sm font-medium transition-all cursor-pointer focus-ring ${
            page === currentPage
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 border border-primary'
              : 'glass-card text-text-secondary-theme hover:text-primary hover:border-primary/50 border border-border-theme'
          }`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}

      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <>
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <span className="text-text-secondary-theme/60 px-1">…</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="w-10 h-10 rounded-xl text-sm font-medium transition-all glass-card text-text-secondary-theme hover:text-primary hover:border-primary/50 cursor-pointer focus-ring border border-border-theme"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNextPage}
        className="p-2.5 rounded-xl glass-card text-text-secondary-theme hover:text-primary hover:border-primary/50 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-ring border border-border-theme"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
