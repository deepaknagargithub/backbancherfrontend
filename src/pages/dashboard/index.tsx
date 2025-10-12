import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { useGetFactoryDisplayQuery } from "@/redux/slice/api/dashboard/dashboardApi";
import { format } from "date-fns";

type FactoryDisplayItem = {
  machine_material_id: string;
  machine_name: string;
  material_name: string;
  remaining_minutes: number;
  estimated_completion: string;
  machine_status: string;
  timing_status: {
    type: string;
    color: string;
    message: string;
  };
};

const Dashboard = () => {
  const { data, error, isLoading } = useGetFactoryDisplayQuery(undefined, {
    pollingInterval: 30000,
    refetchOnMountOrArgChange: true,
  });

  const columns: ColumnDef<FactoryDisplayItem>[] = [
    {
      header: "Line",
      accessorKey: "machine_name",
      cell: ({ getValue }) => (
        <span className="font-bold text-sm md:text-2xl">
          {getValue<string>()}
        </span>
      ),
    },
    {
      header: "Material(s) Needed",
      accessorKey: "material_name",
      cell: ({ getValue }) => (
        <span className="text-3xl break-words md:text-2xl">
          {getValue<string>()}
        </span>
      ),
    },
    {
      header: "Time Remaining",
      accessorKey: "remaining_minutes",
      cell: ({ row }) => {
        const value = row.original.remaining_minutes;
        if (row.original.machine_status === "Under Maintenance") return "-";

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
      accessorKey: "estimated_completion",
      cell: ({ row }) => {
        const time = row.original.estimated_completion;
        return time ? format(new Date(time), "h:mm a") : "-";
      },
    },
  ];

  const getRowColor = (row: FactoryDisplayItem) => {
    if (row.machine_status === "Under Maintenance")
      return "bg-gray-700 text-white border text-4xl";

    switch (row.timing_status.color) {
      case "#d9534f":
        return "bg-red-600 text-white border text-4xl xl:text-2xl";
      case "#f0ad4e":
        return "bg-amber-500 text-white border text-4xl xl:text-2xl";
      case "#5cb85c":
        return "bg-green-600 text-white border text-4xl xl:text-2xl";
      default:
        return "bg-yellow-400 text-black border text-4xl xl:text-2xl";
    }
  };

  if (isLoading)
    return (
      <div className="p-8 text-center text-3xl text-white">
        Loading dashboard…
      </div>
    );
  if (error)
    return (
      <div className="p-8 text-center text-3xl text-red-500">
        Failed to load data
      </div>
    );

  const rawData = data?.data || [];
  const mappedData: FactoryDisplayItem[] = rawData.map((item: any) => ({
    machine_material_id: item.machine_material_id,
    machine_name: item.machine_name,
    material_name: item.material_name,
    remaining_minutes: item.timing.remaining_minutes,
    estimated_completion: item.timing.estimated_completion,
    machine_status: item.machine_status,
    timing_status: item.timing.status,
  }));

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start  p-12 md:p-6 overflow-x-auto">
      {/* Header */}
      <div className="w-full text-center text-4xl xl:text-2xl font-extrabold text-white py-6 bg-[#122B63] rounded-xl shadow-lg mb-6">
        Factory Dashboard
      </div>

      {/* Table Container */}
      <div className="w-full max-w-[2560px] bg-white  shadow-2xl overflow-hidden border border-gray-200">
        <GlobalTable<FactoryDisplayItem>
          data={mappedData}
          columns={columns}
          enableSearch={false}
          enableSort={false}
          enablePagination={false}
          enableColumnToggle={false}
          enableRowSelection={false}
          enableRowActions={false}
          enableColumnFilters={false}
          rowClassName={getRowColor}
          headerClassName="text-3xl xl:text-2xl"
        />
      </div>

      {/* Footer */}
      <div className="text-black  text-4xl xl:text-2xl mt-6 opacity-80">
        Auto-refresh every 30 seconds
      </div>
    </div>
  );
};

export default Dashboard;
