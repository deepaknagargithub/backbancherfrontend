// MachineManagement.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import MachineFormDialog from "./components/machineform";
import MachineTable from "./components/machinetable";

// ✅ Import new API hooks
import {
  useGetMachineMaterialsQuery,
  useCreateMachineMaterialMutation,
  useUpdateMachineMaterialMutation,
  useDeleteMachineMaterialMutation,
} from "@/redux/slice/api/machineMaterial/machineMaterialApi";

type MachineMaterial = {
  id?: number;
  machine_id?: number;
  machine_name: string;
  material_id?: number;
  max_per_cart?: number;
};

const MachineMaterialManagement = () => {
  // ✅ Fetch machine-material mappings
  const { data: machineMaterials = [], isLoading } =
    useGetMachineMaterialsQuery();

  // ✅ Mutations
  const [createMachineMaterial] = useCreateMachineMaterialMutation();
  const [updateMachineMaterial] = useUpdateMachineMaterialMutation();
  const [deleteMachineMaterial] = useDeleteMachineMaterialMutation();

  // ✅ Local state
  const [openForm, setOpenForm] = useState(false);
  const [editingData, setEditingData] = useState<MachineMaterial | null>(null);

  // ✅ CREATE
  const handleCreate = async (data: MachineMaterial) => {
    console.log(data);
    try {
      await createMachineMaterial({
        machine_id: data.machine_id,
        machine_name: data.machine_name,
        material_id: data.material_id,
        max_per_cart: data.max_per_cart,
      }).unwrap();
      setOpenForm(false);
    } catch (err) {
      console.error("Create failed:", err);
    }
  };

  // ✅ UPDATE
  const handleUpdate = async (data: MachineMaterial) => {
    try {
      if (!editingData?.id) return;
      await updateMachineMaterial({
        id: editingData.id,
        data: {
          machine_id: data.machine_id,
          machine_name: data.machine_name,
          material_id: data.material_id,
          max_per_cart: data.max_per_cart,
        },
      }).unwrap();
      setOpenForm(false);
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // ✅ EDIT
  const handleEdit = (row: MachineMaterial) => {
    setEditingData(row);
    setOpenForm(true);
  };

  // ✅ DELETE
  const handleDelete = async (row: MachineMaterial) => {
    try {
      if (row.id) {
        await deleteMachineMaterial(row.id).unwrap();
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  if (isLoading) return <p>Loading machine-materials...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-end mb-4">
        <Button
          onClick={() => {
            setEditingData(null); // fresh create
            setOpenForm(true);
          }}
        >
          Add Machine Material
        </Button>
      </div>

      {/* ✅ Table showing mappings */}
      <MachineTable
        data={machineMaterials?.data ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* ✅ Dialog for create/edit */}
      <MachineFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSave={editingData ? handleUpdate : handleCreate}
        initialData={editingData || undefined}
      />
    </div>
  );
};

export default MachineMaterialManagement;
