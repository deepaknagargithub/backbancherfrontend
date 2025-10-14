import GlobalTable from "@/components/core/table";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";

type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
};

const UserTable = ({ data, onEdit, onDelete, onChangePassword }: any) => {
  const columns: ColumnDef<User>[] = [
    { accessorKey: "first_name", header: "First Name" },
    { accessorKey: "last_name", header: "Last Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "role", header: "Role" },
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
            <Button
              size="sm"
              variant="outline"
              onClick={() => onChangePassword(user)}
            >
              Change Password
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <GlobalTable<User>
      data={data}
      columns={columns}
      enableSearch
      enableSort
      enableColumnToggle
      enablePagination
      headerClassName={""}
    />
  );
};

export default UserTable;
