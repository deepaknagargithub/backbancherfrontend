import { useState, useCallback } from "react";

interface UsePaginationProps {
  initialPage?: number;
  initialLimit?: number;
  onPageChange?: (page: number, limit: number) => void;
}

export const usePagination = ({
  initialPage = 1,
  initialLimit = 10,
  onPageChange,
}: UsePaginationProps = {}) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const handlePageChange = useCallback(
    (page: number) => {
      setCurrentPage(page);
      onPageChange?.(page, limit);
    },
    [limit, onPageChange]
  );

  const handleLimitChange = useCallback(
    (newLimit: number) => {
      setLimit(newLimit);
      setCurrentPage(1); // Reset to first page when limit changes
      onPageChange?.(1, newLimit);
    },
    [onPageChange]
  );

  const resetPagination = useCallback(() => {
    setCurrentPage(initialPage);
    setLimit(initialLimit);
  }, [initialPage, initialLimit]);

  return {
    currentPage,
    limit,
    handlePageChange,
    handleLimitChange,
    resetPagination,
  };
};
