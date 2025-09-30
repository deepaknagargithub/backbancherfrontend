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
  id?: number; // optional for create
  name: string;
};

const MachineManagement = () => {
  // Fetch machines
  const { data: machines = [], isLoading } = useGetMachinesQuery();

  // Mutations
  const [createMachine] = useCreateMachineMutation();
  const [updateMachine] = useUpdateMachineMutation();
  const [deleteMachine] = useDeleteMachineMutation();

  // Local state
  const [openForm, setOpenForm] = useState(false);
  const [editingMachine, setEditingMachine] = useState<any>(null);

  // CREATE
  const handleCreate = async (machine: any) => {
    try {
      await createMachine({ machine_name: machine.machine_name }).unwrap();
      setOpenForm(false);
    } catch (err) {
      console.error("Create failed:", err);
    }
  };

  // UPDATE
  const handleUpdate = async (machine: any) => {
    console.log(editingMachine);
    try {
      await updateMachine({
        id: editingMachine?.machine_id,
        data: { machine_name: machine.machine_name },
      }).unwrap();
      setOpenForm(false);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // EDIT
  const handleEdit = (machine: Machine) => {
    setEditingMachine(machine);
    setOpenForm(true);
  };

  // DELETE
  const handleDelete = async (machine: any) => {
    try {
      if (machine.machine_id) {
        await deleteMachine(machine.machine_id).unwrap();
      }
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
        onSave={editingMachine ? handleUpdate : handleCreate}
        initialData={editingMachine}
      />
    </div>
  );
};

export default MachineManagement;
