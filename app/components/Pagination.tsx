import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import type { Pagination as PaginationData } from "../types/support";

const buttonClass =
  "flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-sm hover:bg-accent disabled:opacity-40 sm:size-9";

export default function Pagination({
  pagination,
  onPageChange,
  onPageSizeChange,
  disabled,
}: {
  pagination: PaginationData;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  disabled?: boolean;
}) {
  const {
    page,
    pageSize,
    totalItems,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = pagination;
  const firstItem = totalItems
    ? Math.min((page - 1) * pageSize + 1, totalItems)
    : 0;
  const lastItem = Math.min(page * pageSize, totalItems);
  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, index) => firstPage + index,
  );

  return (
    <footer className="flex flex-col items-center gap-4 border-t border-border pt-4 lg:flex-row lg:justify-between">
      <p className="text-sm">
        Showing {firstItem} – {lastItem} of {totalItems.toLocaleString("en-US")}{" "}
        requests
      </p>
      <nav className="flex max-w-full items-center gap-1 sm:gap-2">
        <button
          type="button"
          title="First page"
          disabled={disabled || !hasPreviousPage}
          onClick={() => onPageChange(1)}
          className={`${buttonClass} hidden sm:flex`}
        >
          <ChevronsLeft className="size-4" />
          <span className="sr-only">First page</span>
        </button>
        <button
          type="button"
          title="Previous page"
          disabled={disabled || !hasPreviousPage}
          onClick={() => onPageChange(page - 1)}
          className={buttonClass}
        >
          <ChevronLeft className="size-4" />
          <span className="sr-only">Previous page</span>
        </button>
        {pages.map((number) => (
          <button
            key={number}
            type="button"
            disabled={disabled}
            aria-current={page === number ? "page" : undefined}
            onClick={() => onPageChange(number)}
            className={`${buttonClass} ${page === number ? "border-transparent bg-primary-gradient text-white hover:brightness-105" : ""}`}
          >
            {number}
          </button>
        ))}
        <button
          type="button"
          title="Next page"
          disabled={disabled || !hasNextPage}
          onClick={() => onPageChange(page + 1)}
          className={buttonClass}
        >
          <ChevronRight className="size-4" />
          <span className="sr-only">Next page</span>
        </button>
        <button
          type="button"
          title="Last page"
          disabled={disabled || !hasNextPage}
          onClick={() => onPageChange(totalPages)}
          className={`${buttonClass} hidden sm:flex`}
        >
          <ChevronsRight className="size-4" />
          <span className="sr-only">Last page</span>
        </button>
      </nav>
      <label className="flex items-center gap-2 text-sm">
        Rows per page:
        <select
          value={pageSize}
          disabled={disabled}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="rounded-lg border border-border bg-white px-3 py-2"
        >
          {[10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </label>
    </footer>
  );
}
