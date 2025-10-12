// TanStack Table
import { ColumnDef, Table as TanStackTable } from "@tanstack/react-table";

export interface GlobalTableProps<T> {
  data: T[];
  columns: ColumnDef<T, any>[];
  enableSearch?: boolean;
  enableSort?: boolean;
  enablePagination?: boolean;
  enableStickyFirstColumn?: boolean;
  enableColumnToggle?: boolean;
  enableExport?: boolean;
  enableRowSelection?: boolean;
  enableRowActions?: boolean;
  enableColumnFilters?: boolean;
  loading?: boolean;
  error?: boolean;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onRowClick?: (row: T) => void;
  selectedRowId?: string | null;
  rowClassName?: (row: T) => string;
  headerClassName: string;
}

export interface TableActionsProps<T> {
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export interface TablePaginationProps<T> {
  table: TanStackTable<T>;
}

export interface TableSearchProps {
  value: string;
  onChange: (val: string) => void;
}
