import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { useGetFactoryDisplayQuery } from "@/redux/slice/api/dashboard/dashboardApi";
import { format } from "date-fns";

type FactoryDisplayItem = {
  [x: string]: any;
  machineId: number;
  machineName: string;
  materialName: string;
  remain: number; // minutes remaining
  requestedAt?: string;
  status?: string; // optional for maintenance
};

const Dashboard = () => {
  // Auto refresh every 30s
  const { data, error, isLoading } = useGetFactoryDisplayQuery(undefined, {
    pollingInterval: 30000,
    refetchOnMountOrArgChange: true,
  });

  // ✅ Columns
  const columns: ColumnDef<FactoryDisplayItem>[] = [
    {
      header: "Line",
      accessorKey: "machine_name",
      cell: ({ getValue }) => (
        <span className="font-semibold">{getValue<string>()}</span>
      ),
    },
    {
      header: "Material(s) Needed",
      accessorKey: "material_name",
    },
    {
      header: "Time Remaining",
      accessorKey: "remaining_time",
      cell: ({ row }) => {
        const value = row.original.remaining_time;
        if (row.original.status === "maintenance") return "-";
        if (value >= 60) {
          const hrs = Math.floor(value / 60);
          const mins = value % 60;
          return `${hrs > 0 ? `${hrs} hr ` : ""}${
            mins > 0 ? `${mins} min` : ""
          }`;
        }
        return `${value} min`;
      },
    },
    {
      header: "Time of Request",
      accessorKey: "requestedAt",
      cell: ({ row }) => {
        const time = row.original.requestedAt;
        return row.original.status === "maintenance"
          ? "-"
          : time
          ? format(new Date(time), "h:mm a")
          : "-";
      },
    },
  ];

  // 🎨 Row color
  const getRowColor = (row: FactoryDisplayItem) => {
    if (row.status === "maintenance") return "bg-gray-400 text-white";
    if (row.remain < 60) return "bg-red-500 text-white";
    if (row.remain <= 120) return "bg-orange-400 text-white";
    return "bg-green-500 text-white";
  };

  if (isLoading) return <div className="p-4">Loading dashboard…</div>;
  if (error) return <div className="p-4 text-red-500">Failed to load data</div>;

  // Sort by urgency, add maintenance
  const sortedData = [...(data?.data || [])]
    .sort((a, b) => a.remain - b.remain)
    .slice(0, 8);
  const finalData: FactoryDisplayItem[] = [
    ...sortedData,
    {
      machineId: 9991,
      machineName: "K-12 Line A",
      materialName: "Under Maintenance",
      remain: 0,
      requestedAt: "",
      status: "maintenance",
    },
    {
      machineId: 9992,
      machineName: "K-14 Line C",
      materialName: "Under Maintenance",
      remain: 0,
      requestedAt: "",
      status: "maintenance",
    },
  ];

  return (
    <div className="p-4 min-h-screen rounded-xl">
      {/* Header Bar */}
      <div className="text-center text-xl font-bold text-white bg-[#0A1F44] py-3 mb-3">
        Dashboard
      </div>

      {/* Table Container */}
      <div className="bg-white  overflow-hidden shadow-md">
        <GlobalTable<FactoryDisplayItem>
          data={finalData}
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
    </div>
  );
};

export default Dashboard;
