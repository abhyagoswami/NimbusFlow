import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import * as Typography from "@/components/ui/typography";
import type { Table } from "@tanstack/react-table";
import React from "react";

interface TablePaginationProps<TData> {
  table: Table<TData>;
}

interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export function TablePagination<TData>({ table }: TablePaginationProps<TData>) {
  // Initialize pagination state from localStorage
  const [pagination, setPagination] = React.useState<PaginationState>(() => {
    const savedPagination = localStorage.getItem("guestTable-pagination");
    if (savedPagination) {
      try {
        return JSON.parse(savedPagination);
      } catch {
        // Fallback to default if parsing fails
        return {
          pageIndex: 0,
          pageSize: 25,
        };
      }
    }
    return {
      pageIndex: 0,
      pageSize: 25,
    };
  });

  // Save pagination to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem("guestTable-pagination", JSON.stringify(pagination));
  }, [pagination]);

  // Sync with table state
  React.useEffect(() => {
    table.setPageSize(pagination.pageSize);
    table.setPageIndex(pagination.pageIndex);
  }, [pagination, table]);

  const handlePageSizeChange = (pageSize: number) => {
    setPagination((prev) => ({ ...prev, pageSize, pageIndex: 0 }));
  };

  const handlePreviousPage = () => {
    const newPageIndex = Math.max(0, pagination.pageIndex - 1);
    setPagination((prev) => ({ ...prev, pageIndex: newPageIndex }));
  };

  const handleNextPage = () => {
    const maxPageIndex = table.getPageCount() - 1;
    const newPageIndex = Math.min(maxPageIndex, pagination.pageIndex + 1);
    setPagination((prev) => ({ ...prev, pageIndex: newPageIndex }));
  };

  return (
    <div className="flex items-center justify-end py-4">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Typography.Muted className="text-sm">
            Rows per page:
          </Typography.Muted>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                {pagination.pageSize}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {[10, 25, 50, 100].map((pageSize) => (
                <DropdownMenuItem
                  key={pageSize}
                  onClick={() => handlePageSizeChange(pageSize)}
                >
                  {pageSize}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Typography.Muted className="text-sm">
          Page {pagination.pageIndex + 1} of {table.getPageCount()}
        </Typography.Muted>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePreviousPage}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
