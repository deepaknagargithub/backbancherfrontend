// MaterialTable.tsx
import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { Button } from "@/components/ui/button";

type Material = {
  id: number;
  name: string;
  timePerCart: number;
};

interface MaterialTableProps {
  data: Material[];
  onEdit: (material: Material) => void;
  onDelete: (material: Material) => void;
}

export default function MaterialTable({
  data,
  onEdit,
  onDelete,
}: MaterialTableProps) {
  console.log(data);

  const columns: ColumnDef<Material>[] = [
    {
      accessorKey: "name",
      header: "Material Name",
    },
    {
      accessorKey: "time_per_cart",
      header: "Time per Cart (minutes)",
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const m = row.original;
        return (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onEdit(m)}>
              Edit
            </Button>
            <Button size="sm" variant="outline" onClick={() => onDelete(m)}>
              Delete
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <GlobalTable<Material>
      data={data}
      columns={columns}
      enableSearch
      enableSort
      enableColumnToggle
      enablePagination
      headerClassName={""}
    />
  );
}
