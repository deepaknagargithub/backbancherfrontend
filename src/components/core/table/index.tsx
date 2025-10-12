import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  ColumnDef,
  flexRender,
  SortingState,
  RowSelectionState,
  VisibilityState,
  ColumnFiltersState,
  HeaderContext,
  CellContext,
} from "@tanstack/react-table";

// Components
import TableSearch from "./component/tableSearch";
import TableColumnToggle from "./component/tableColumnToggle";
import TableEmpty from "./component/tableEmpty";
import TableActionsColumn from "./component/tableActions";

// UI
import { Checkbox } from "@/components/ui/checkbox";

// Types
import { GlobalTableProps } from "./types";
import TablePagination from "./component/tablePagination";

// Meta for disabling dash fallback
interface CustomColumnMeta {
  disableDashFallback?: boolean;
}

const GlobalTable = <T,>({
  data,
  columns,
  enableSearch,
  enableSort,
  enablePagination,
  enableColumnToggle,
  enableRowSelection,
  enableRowActions,
  enableColumnFilters,
  loading,
  error,
  onEdit,
  onDelete,
  onRowClick,
  selectedRowId,
  rowClassName,
  headerClassName,
}: GlobalTableProps<T>) => {
  // States
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [internalSelectedRowId, setInternalSelectedRowId] = useState<
    string | null
  >(null);

  // Scroll detection
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasHorizontalScroll, setHasHorizontalScroll] = useState(false);
  console.log(hasHorizontalScroll);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      setHasHorizontalScroll(el.scrollWidth > el.clientWidth);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getRowId = useCallback((rowData: T): string => {
    const row = rowData as any;
    return row.id || row.part_no || row.callout || JSON.stringify(row);
  }, []);

  const handleRowClick = useCallback(
    (rowData: T) => {
      const rowId = getRowId(rowData);
      if (selectedRowId === undefined) {
        setInternalSelectedRowId(rowId);
      }
      onRowClick?.(rowData);
    },
    [onRowClick, selectedRowId, getRowId]
  );

  const currentSelectedRowId = selectedRowId ?? internalSelectedRowId;

  // Add row selection checkboxes
  const modifiedColumns = useMemo(() => {
    return columns.map((column, index) => {
      if (index === 0 && enableRowSelection) {
        return {
          ...column,
          header: (context: HeaderContext<T, any>) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.table.getIsAllPageRowsSelected()}
                onCheckedChange={(checked) =>
                  context.table.toggleAllPageRowsSelected(!!checked)
                }
                className="size-4 cursor-pointer"
              />
              {flexRender(column.header, context)}
            </div>
          ),
          cell: (context: CellContext<T, any>) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.row.getIsSelected()}
                onCheckedChange={(checked) =>
                  context.row.toggleSelected(!!checked)
                }
                className="size-4 cursor-pointer"
              />
              {flexRender(column.cell, context)}
            </div>
          ),
        } as ColumnDef<T, any>;
      }
      return column;
    });
  }, [columns, enableRowSelection]);

  // Add actions column if needed
  const finalColumns: ColumnDef<T, any>[] = useMemo(() => {
    return [
      ...modifiedColumns,
      ...(enableRowActions ? [TableActionsColumn({ onEdit, onDelete })] : []),
    ];
  }, [modifiedColumns, enableRowActions, onEdit, onDelete]);

  // Table instance
  const table = useReactTable<T>({
    data,
    columns: finalColumns,
    state: {
      globalFilter,
      sorting,
      rowSelection,
      columnVisibility,
      columnFilters,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: enableSearch ? getFilteredRowModel() : undefined,
    getSortedRowModel: enableSort ? getSortedRowModel() : undefined,
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
    enableRowSelection: enableRowSelection || false,
  });

  return (
    <div className="w-full h-full space-y-4 flex flex-col">
      {enableSearch && (
        <TableSearch value={globalFilter} onChange={setGlobalFilter} />
      )}
      {enableColumnToggle && <TableColumnToggle table={table} />}

      <div ref={scrollRef} className="overflow-auto">
        <table className="table-auto w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-accent">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={
                      enableSort
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    className={`whitespace-nowrap border-b px-4 py-3 text-left text-white ${headerClassName} ${
                      enableSort ? "cursor-pointer" : ""
                    }`}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {enableSort && header.column.getIsSorted() && (
                      <span>
                        {header.column.getIsSorted() === "asc" ? " 🔼" : " 🔽"}
                      </span>
                    )}
                    {enableColumnFilters && header.column.getCanFilter() && (
                      <input
                        type="text"
                        onChange={(e) =>
                          header.column.setFilterValue(e.target.value)
                        }
                        value={(header.column.getFilterValue() ?? "") as string}
                        placeholder={`Filter ${header.column.id}`}
                        className="mt-1 block w-full rounded border px-2 py-1 text-sm"
                      />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => {
              const rowId = getRowId(row.original);
              const isSelected = currentSelectedRowId === rowId;
              const isRowSelectionSelected = row.getIsSelected();

              const getRowClassName = () => {
                if (rowClassName) return rowClassName(row.original);
                let classes = "border-b transition-colors duration-150";
                if (onRowClick) classes += " cursor-pointer";
                if (isRowSelectionSelected) {
                  classes += " bg-blue-50 hover:bg-blue-100";
                } else if (isSelected) {
                  classes += " bg-gray-100";
                } else if (onRowClick) {
                  classes += " hover:bg-gray-50";
                }
                return classes;
              };

              return (
                <tr
                  key={row.id}
                  className={getRowClassName()}
                  onClick={() => handleRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="whitespace-nowrap px-4 py-3">
                      {(() => {
                        const rawValue = cell.getValue();
                        const columnMeta = cell.column.columnDef.meta as
                          | CustomColumnMeta
                          | undefined;
                        const disableFallback =
                          columnMeta?.disableDashFallback === true ||
                          cell.column.id?.includes("action") ||
                          cell.column.id === "actions";
                        if (
                          !disableFallback &&
                          (rawValue === null ||
                            rawValue === undefined ||
                            rawValue === "")
                        ) {
                          return "-";
                        }
                        return flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        );
                      })()}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>

        {data.length === 0 && !loading && !error && <TableEmpty />}
      </div>

      {enablePagination && data.length > 0 && <TablePagination table={table} />}
    </div>
  );
};

export default GlobalTable;
