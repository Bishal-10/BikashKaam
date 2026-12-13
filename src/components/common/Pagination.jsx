import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="flex items-center justify-center gap-1.5 mt-8"
      aria-label="Pagination"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="min-h-[44px] min-w-[44px] px-3 rounded-[10px] border border-[#DCE3ED] bg-white text-[#102B57] font-semibold text-sm flex items-center justify-center hover:border-[#102B57] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`min-h-[44px] min-w-[44px] px-3 rounded-[10px] font-semibold text-sm transition-colors ${
            page === currentPage
              ? 'bg-[#102B57] text-white'
              : 'bg-white border border-[#DCE3ED] text-[#1E293B] hover:border-[#102B57]'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="min-h-[44px] min-w-[44px] px-3 rounded-[10px] border border-[#DCE3ED] bg-white text-[#102B57] font-semibold text-sm flex items-center justify-center hover:border-[#102B57] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
