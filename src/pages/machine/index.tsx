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

type Machine = {
  id: number;
  name: string;
  materialsRequired: string[];
  maxMaterialCart: number;
};
const MachineManagement = () => {
  // Fetch machines from API
  const { data: machines = [], isLoading } = useGetMachinesQuery();

  // Mutations
  const [createMachine] = useCreateMachineMutation();
  const [updateMachine] = useUpdateMachineMutation();
  const [deleteMachine] = useDeleteMachineMutation();

  // Local UI state
  const [openForm, setOpenForm] = useState(false);
  const [editingMachine, setEditingMachine] = useState<Machine | null>(null);

  // Save (create or update)
  const handleSave = async (machine: Machine) => {
    try {
      if (machine.id) {
        await updateMachine({ id: machine.id, data: machine }).unwrap();
      } else {
        await createMachine(machine).unwrap();
      }
      setOpenForm(false);
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  // Edit
  const handleEdit = (machine: Machine) => {
    setEditingMachine(machine);
    setOpenForm(true);
  };

  // Delete
  const handleDelete = async (machine: Machine) => {
    try {
      await deleteMachine(machine.id).unwrap();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  if (isLoading) return <p>Loading machines...</p>;

  return (
    <div className="p-6">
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

      <MachineTable
        data={machines?.data ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <MachineFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={handleSave}
        initialData={editingMachine}
      />
    </div>
  );
};
export default MachineManagement;
