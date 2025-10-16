// MachineManagement.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import MachineFormDialog from "./components/machineform";
import MachineTable from "./components/machinetable";

// RTK Query API hooks
import {
  useGetMachinesQuery,
  useCreateMachineMutation,
  useUpdateMachineMutation,
  useDeleteMachineMutation,
} from "@/redux/slice/api/machine/machineApi";
import toast from "react-hot-toast";

type MaterialCart = {
  material: string;
  max_carts: number;
};

type Machine = {
  machine_id: string | number;
  machine_name: string;
  color: string;
  materials?: MaterialCart[];
};

const MachineManagement = () => {
  // Fetch machines
  const { data: machinesData = [], isLoading, refetch } = useGetMachinesQuery();

  // RTK Query mutations
  const [createMachine] = useCreateMachineMutation();
  const [updateMachine] = useUpdateMachineMutation();
  const [deleteMachine] = useDeleteMachineMutation();

  // Local state
  const [openForm, setOpenForm] = useState(false);
  const [editingMachine, setEditingMachine] = useState<Machine | null>(null);

  // ---- Step 1: Save machine ----
  const handleSaveMachine = async (machine: {
    machine_name: string;
    color: string;
  }) => {
    const normalize = (name: string) =>
      name.trim().replace(/\s+/g, " ").toLowerCase();

    const newName = normalize(machine.machine_name);
    const exists = machinesData.data.some(
      (m: any) => m.machine_name.toLowerCase() === newName
    );
    if (exists) {
      toast.error("Machine already exists");
      return;
    }
    try {
      const res: any = await createMachine({
        ...machine,
        machine_name: machine.machine_name.trim(),
      }).unwrap();
      // res.machine_id from backend
      toast.success("Created successfully!");
      return { id: res.data?.machine_id };
    } catch (err: any) {
      toast.error(err.data.message || "Failed to create machine");
      return { id: null };
    }
  };

  // ---- Step 2: Save materials ----
  const handleEditMachine = async (machine: any) => {
    try {
      await updateMachine({
        id: editingMachine?.machine_id,
        data: machine,
      }).unwrap();
      setOpenForm(false); // close dialog after saving
      toast.success("Updated Successfully!");
      refetch();
    } catch (err: any) {
      console.error(err.data.message || "Failed to update machine");
    }
  };

  // Edit existing machine
  const handleEdit = (machine: Machine) => {
    setEditingMachine(machine);
    setOpenForm(true);
  };

  // Delete machine
  const handleDelete = async (machine: Machine) => {
    if (!machine.machine_id) return;
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (confirmed) {
      try {
        await deleteMachine(machine.machine_id).unwrap();
      } catch (err: any) {
        console.error("Failed to delete machine", err);
        toast.error(err.data.message || "Failed to delete machine");
      }
      // perform delete logic here
      toast.success("Deleted successfully!");
    } else {
      toast("Cancelled");
    }
  };

  if (isLoading) return <p>Loading machines...</p>;

  return (
    <div className=" h-[95%] p-6">
      {/* Header */}
      <div className="flex justify-end mb-4">
        <Button
          onClick={() => {
            setEditingMachine(null);
            setOpenForm(true);
          }}
        >
          Add Machine
        </Button>
      </div>

      {/* Machine Table */}
      <MachineTable
        data={machinesData?.data ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Machine Form Dialog */}
      <MachineFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        initialData={editingMachine}
        onSaveMachine={handleSaveMachine}
        onEditMachine={handleEditMachine}
      />
    </div>
  );
};

export default MachineManagement;
