// import { ColumnDef } from "@tanstack/react-table";
// import GlobalTable from "@/components/core/table";
// import { useGetFactoryDisplayQuery } from "@/redux/slice/api/dashboard/dashboardApi";
// import { format } from "date-fns";

// type FactoryDisplayItem = {
//   machine_material_id: string;
//   machine_name: string;
//   material_name: string;
//   remaining_minutes: number;
//   estimated_completion: string;
//   job_change: boolean;
//   machine_status: string;
//   timing_status: {
//     type: string;
//     color: string;
//     message: string;
//   };
// };

// const Dashboard = () => {
//   const { data, error, isLoading } = useGetFactoryDisplayQuery(undefined, {
//     pollingInterval: 30000,
//     refetchOnMountOrArgChange: true,
//   });

//   const columns: ColumnDef<FactoryDisplayItem>[] = [
//     {
//       header: "Line",
//       accessorKey: "machine_name",
//       cell: ({ getValue }) => (
//         <span className="font-bold ">{getValue<string>()}</span>
//       ),
//     },
//     {
//       header: "Material(s) Needed",
//       accessorKey: "material_name",
//       cell: ({ row }) => {
//         const { job_change, material_name } = row.original;

//         return (
//           <span className="break-words ">
//             {job_change ? "job changed" : material_name}
//           </span>
//         );
//       },
//     },
//     {
//       header: "Time Remaining",
//       accessorKey: "remaining_minutes",
//       cell: ({ row }) => {
//         const value = row.original.remaining_minutes;

//         if (row.original.job_change === true) return "-";
//         if (row.original.machine_status === "Under Maintenance") return "-";

//         if (value >= 60) {
//           const hrs = Math.floor(value / 60);
//           const mins = value % 60;
//           return `${hrs > 0 ? `${hrs} hr ` : ""}${
//             mins > 0 ? `${mins} min` : ""
//           }`;
//         }
//         return `${value} min`;
//       },
//     },
//     {
//       header: "Time of Request",
//       accessorKey: "estimated_completion",
//       cell: ({ row }) => {
//         const time = row.original.estimated_completion;
//         return time ? format(new Date(time), "h:mm a") : "-";
//       },
//     },
//   ];

//   const getRowColor = (row: FactoryDisplayItem) => {
//     if (row.machine_status === "Under Maintenance")
//       return "bg-gray-700 text-white border text-4xl 2xl:text-2xl";

//     switch (row.timing_status.color) {
//       case "#d9534f":
//         return "bg-red-600 text-white border text-4xl 2xl:text-2xl";
//       case "#f0ad4e":
//         return "bg-amber-500 text-white border text-4xl 2xl:text-2xl";
//       case "#5cb85c":
//         return "bg-green-600 text-white border text-4xl 2xl:text-2xl";
//       default:
//         return "bg-yellow-400 text-black border text-4xl 2xl:text-2xl";
//     }
//   };

//   if (isLoading)
//     return (
//       <div className="p-8 text-center text-3xl text-white">
//         Loading dashboard…
//       </div>
//     );
//   if (error)
//     return (
//       <div className="p-8 text-center text-3xl text-red-500">
//         Failed to load data
//       </div>
//     );

//   const rawData = data?.data || [];
//   const mappedData: FactoryDisplayItem[] = rawData.map((item: any) => ({
//     machine_material_id: item.machine_material_id,
//     machine_name: item.machine_name,
//     material_name: item.material_name || " ",
//     job_change: item.job_change,
//     remaining_minutes: item.timing.remaining_minutes,
//     estimated_completion: item.timing.estimated_completion,
//     machine_status: item.machine_status,
//     timing_status: item.timing.status,
//   }));

//   return (
//     <div className="min-h-screen w-full flex flex-col items-center justify-start pt-6 md:p-6 overflow-x-auto">
//       {/* Table Container */}
//       <div className="w-full  bg-white  shadow-2xl overflow-hidden border border-gray-200">
//         <GlobalTable<FactoryDisplayItem>
//           data={mappedData}
//           columns={columns}
//           enableSearch={false}
//           enableSort={false}
//           enablePagination={false}
//           enableColumnToggle={false}
//           enableRowSelection={false}
//           enableRowActions={false}
//           enableColumnFilters={false}
//           rowClassName={getRowColor}
//           headerClassName="text-4xl 2xl:text-2xl"
//         />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { useGetFactoryDisplayQuery } from "@/redux/slice/api/dashboard/dashboardApi";
import { format } from "date-fns";

type FactoryDisplayItem = {
  refill_recorded_at: any;
  machine_material_id: string;
  machine_name: string;
  material_name: string;
  remaining_minutes: number;
  estimated_completion: string;
  remaining_job_change_time: any;
  job_change_time: any;
  job_change: boolean;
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
        <span className="font-bold">{getValue<string>()}</span>
      ),
    },
    {
      header: "Material(s) Needed",
      accessorKey: "material_name",
      cell: ({ row }) => {
        const { job_change, material_name, machine_status } = row.original;
        if (machine_status === "Under Maintenance") {
          return "Under Maintenance";
        }
        return (
          <span className="break-words">
            {job_change ? "Job Changed" : material_name}
          </span>
        );
      },
    },
    {
      header: "Time Remaining",
      accessorKey: "remaining_minutes",
      cell: ({ row }) => {
        const {
          job_change,
          machine_status,
          remaining_minutes,
          remaining_job_change_time,
        } = row.original;

        if (job_change) {
          const val = remaining_job_change_time;
          if (val >= 60) {
            const hrs = Math.floor(val / 60);
            const mins = val % 60;
            return `${hrs > 0 ? `${hrs} hr ` : ""}${
              mins > 0 ? `${mins} min` : ""
            }`;
          }
          return `${val} min`;
        }

        if (machine_status === "Under Maintenance") return "-";

        const value = remaining_minutes;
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
      accessorKey: "refill_recorded_at",
      cell: ({ row }) => {
        const { job_change, job_change_time } = row.original;
        console.log(row.original)
        if (job_change) {
          const t = job_change_time;
          return t ? format(new Date(t), "h:mm a") : "-";
        }
        const time = row.original.refill_recorded_at;
        return time ? format(new Date(time), "h:mm a") : "-";
      },
    },
  ];

  const getRowColor = (row: FactoryDisplayItem) => {
    if (row.machine_status === "Under Maintenance")
      return "bg-gray-700 text-white border text-4xl 2xl:text-2xl";

    switch (row.timing_status.color) {
      case "#d9534f":
        return "bg-red-600 text-white border text-4xl 2xl:text-2xl";
      case "#f0ad4e":
        return "bg-amber-500 text-white border text-4xl 2xl:text-2xl";
      case "#5cb85c":
        return "bg-green-600 text-white border text-4xl 2xl:text-2xl";
      default:
        return "bg-yellow-400 text-white border text-4xl 2xl:text-2xl";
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
    machine_name: item.machine_name || " ",
    material_name: item.material_name || " ",
    job_change: item.job_change,
    job_change_time: item.job_change_time,
    remaining_job_change_time: item.remaining_job_change_time,
    remaining_minutes: item.timing.remaining_minutes || " ",
    estimated_completion: item.timing.estimated_completion,
    refill_recorded_at: item.timing.refill_recorded_at || 0,
    machine_status: item.machine_status,
    timing_status: item.timing.status,
  }));

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start pt-6 md:p-6 overflow-x-auto">
      {/* Table Container */}
      <div className="w-full bg-white shadow-2xl overflow-hidden border border-gray-200">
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
          headerClassName="text-4xl 2xl:text-2xl"
        />
      </div>
    </div>
  );
};

export default Dashboard;
