const TableColumnToggle = ({ table }: { table: any }) => {
  return (
    <div className="flex gap-4 flex-wrap mb-4">
      {table.getAllLeafColumns().map((column: any) => (
        <label key={column.id} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={column.getIsVisible()} // Column visibility state
            onChange={column.getToggleVisibilityHandler()} // Toggle visibility
          />
          {column.columnDef.header as string} {/* Column name */}
        </label>
      ))}
    </div>
  );
};

export default TableColumnToggle;
