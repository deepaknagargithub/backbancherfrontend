import { useEffect, useState } from "react";
import { addMinutes } from "date-fns";
import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table"; // adjust path

type RefillRequest = {
  id: number;
  lineName: string;
  materialsNeeded: string[];
  timeRemaining: number; // in minutes
  requestTime: Date;
};

// Dummy data generator
const generateDummyRequests = (): RefillRequest[] => {
  const lines = ["K-10 Line A", "K-10 Line B", "K-12 Line C", "K-14 Line D"];
  const materials = ["Steel", "Plastic", "Aluminum", "Copper"];
  return Array.from({ length: 10 }).map((_, i) => {
    const time = Math.floor(Math.random() * 240); // 0–240 minutes
    return {
      id: i + 1,
      lineName: lines[Math.floor(Math.random() * lines.length)],
      materialsNeeded: [
        materials[Math.floor(Math.random() * materials.length)],
      ],
      timeRemaining: time,
      requestTime: addMinutes(new Date(), -Math.floor(Math.random() * 60)),
    };
  });
};

const Dashboard = () => {
  const [requests, setRequests] = useState<RefillRequest[]>(
    generateDummyRequests()
  );

  // Auto-refresh every 30s
  useEffect(() => {
    const interval = setInterval(() => {
      setRequests(generateDummyRequests());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Table columns
  const columns: ColumnDef<RefillRequest>[] = [
    {
      header: "Line",
      accessorKey: "lineName",
    },
    {
      header: "Material(s) Needed",
      accessorFn: (row) => row.materialsNeeded.join(", "),
    },
    {
      header: "Time Remaining",
      accessorFn: (row) =>
        row.timeRemaining < 60
          ? `${row.timeRemaining} min`
          : `${Math.floor(row.timeRemaining / 60)} hr ${
              row.timeRemaining % 60
            } min`,
    },
    {
      header: "Time of Request",
      accessorFn: (row) =>
        row.requestTime.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
    },
  ];

  // Custom row coloring
  const getRowColor = (row: RefillRequest) => {
    if (row.timeRemaining < 60) return "bg-red-600 text-white border";
    if (row.timeRemaining <= 120) return "bg-orange-500 text-white border";
    return "bg-green-600 text-white border";
  };

  return (
    <div className="p-4">
      {/* Title Bar */}
      <h2 className="text-center text-lg font-bold bg-black text-white py-2 mb-2">
        TOP 10 REFILL REQUESTS
      </h2>

      {/* Global Table */}
      <GlobalTable<RefillRequest>
        data={[...requests].sort((a, b) => a.timeRemaining - b.timeRemaining)} // keep top urgent first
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
