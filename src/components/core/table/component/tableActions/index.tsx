//Types
import { TableActionsProps } from "../../types";

const TableActionsColumn = <T,>({ onEdit, onDelete }: TableActionsProps<T>) => {
  return {
    id: "actions",
    header: "Actions", // Column header
    cell: ({ row }: any) => (
      <div className="flex gap-2">
        {onEdit && (
          <button
            onClick={() => onEdit(row.original)} // Edit action
            className="text-blue-600"
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(row.original)} // Delete action
            className="text-primary"
          >
            Delete
          </button>
        )}
      </div>
    ),
    enableSorting: false, // Disable sorting
    enableHiding: false, // Disable hiding
  };
};

export default TableActionsColumn;
