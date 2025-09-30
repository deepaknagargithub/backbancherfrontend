import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { useGetFactoryDisplayQuery } from "@/redux/slice/api/dashboard/dashboardApi";

type FactoryDisplayItem = {
  machineId: number;
  machineName: string;
  materialName: string;
  remain: number;
};

const Dashboard = () => {
  // 🔥 Fetch data from API
  const { data, error, isLoading } = useGetFactoryDisplayQuery();

  // Table columns
  const columns: ColumnDef<FactoryDisplayItem>[] = [
    {
      header: "Line",
      accessorKey: "machine_name",
    },
    {
      header: "Material Needed",
      accessorKey: "material_name",
    },
    {
      header: "Time Remaining",
      accessorKey: "remaining_time",
    },
  ];

  // Custom row coloring based on remain
  const getRowColor = (row: FactoryDisplayItem) => {
    if (row.remain < 60) return "bg-red-600 text-white border";
    if (row.remain <= 120) return "bg-orange-500 text-white border";
    return "bg-green-600 text-white border";
  };

  if (isLoading) return <div className="p-4">Loading dashboard…</div>;
  if (error) return <div className="p-4 text-red-500">Failed to load data</div>;

  return (
    <div className="p-4">
      {/* Title Bar */}
      <h2 className="text-center text-lg font-bold bg-black text-white py-2 mb-2">
        TOP 10 REFILL REQUESTS
      </h2>

      {/* Global Table */}
      <GlobalTable<FactoryDisplayItem>
        data={[...(data?.data || [])]
          .sort((a, b) => a.remain - b.remain)
          .slice(0, 10)}
        columns={columns}
        enableSearch={false}
        enableSort={false}
        enablePagination={false}
        enableColumnToggle={false}
        enableRowSelection={false}
        enableRowActions={false}
        enableColumnFilters={false}
        rowClassName={getRowColor}
      />
    </div>
  );
};

export default Dashboard;
