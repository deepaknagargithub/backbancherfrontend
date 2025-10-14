// MachineTable.tsx
import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { Button } from "@/components/ui/button";

type Machine = {
  id: number;
  name: string;
  materialsRequired: string[];
  maxMaterialCart: number;
};

interface MachineTableProps {
  data: Machine[];
  onEdit: (machine: any) => void;
  onDelete: (machine: any) => void;
}

const MachineTable = ({ data, onEdit, onDelete }: MachineTableProps) => {
  const columns: ColumnDef<Machine>[] = [
    {
      accessorKey: "machine_name",
      header: "Machine Name",
      cell: (info) => info.getValue(),
    },
    // {
    //   accessorKey: "materials",
    //   header: "Materials Required",
    //   cell: (info) => (info.getValue() as string[]).join(", "),
    // },
    // {
    //   accessorKey: "maxMaterialCart",
    //   header: "Max Material Cart",
    //   cell: (info) => info.getValue(),
    // },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => onEdit(user)}>
              Edit
            </Button>
            <Button size="sm" variant="outline" onClick={() => onDelete(user)}>
              Delete
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <GlobalTable<Machine>
      data={data}
      columns={columns}
      enableSearch
      enableSort
      enableColumnToggle
      enablePagination
      headerClassName={""}
      // onEdit={onEdit}
      // onDelete={onDelete}
    />
  );
};

export default MachineTable;
