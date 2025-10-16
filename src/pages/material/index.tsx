import { Button } from "@/components/ui/button";
import MaterialFormDialog from "./components/materialFormDialog";
import MaterialTable from "./components/materialTable";
import {
  useGetMaterialsQuery,
  useCreateMaterialMutation,
  useUpdateMaterialMutation,
  useDeleteMaterialMutation,
} from "@/redux/slice/api/material/materialApi";
import { useState } from "react";
import toast from "react-hot-toast";

const MaterialMaster = () => {
  const { data: materials, isLoading } = useGetMaterialsQuery<any>();
  const [createMaterial] = useCreateMaterialMutation();
  const [updateMaterial] = useUpdateMaterialMutation();
  const [deleteMaterial] = useDeleteMaterialMutation();

  const [openForm, setOpenForm] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<any | null>(null);

  // 🔹 Separate handlers
  const handleCreate = async (material: any) => {
    // Check for duplicates

    const normalize = (name: string) =>
      name.trim().replace(/\s+/g, " ").toLowerCase();

    const newName = normalize(material.name);

    const exists = materials?.data?.some(
      (m: any) => m.name?.toLowerCase() === newName
    );

    if (exists) {
      toast.error("Material already exists");
      return;
    }

    try {
      await createMaterial({
        ...material,
        name: material.name.trim(),
      }).unwrap();
      setOpenForm(false);
      toast.success("Material Created Successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create material");
    }
  };

  const handleUpdate = async (material: any) => {
    try {
      await updateMaterial({
        material_id: editingMaterial.material_id,
        material,
      });
      setOpenForm(false);
      toast.success("Successfully updated");
    } catch (error: any) {
      toast.error(error.data.message || "Failed to update");
    }
  };

  const handleEdit = (material: any) => {
    setEditingMaterial(material);
    setOpenForm(true);
  };

  const handleDelete = async (material: any) => {
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (confirmed) {
      try {
        await deleteMaterial(material.material_id);
      } catch (error: any) {
        toast.error(error.data.message || "Failed to delete");
      }
      toast.success("Deleted successfully!");
    } else {
      toast("Cancelled");
    }
  };

  if (isLoading) return <p className="p-6">Loading materials...</p>;

  return (
    <div className=" h-[95%] p-6">
      <div className="flex justify-end mb-4">
        <Button
          onClick={() => {
            setEditingMaterial(null); // means "Add"
            setOpenForm(true);
          }}
        >
          Add Material
        </Button>
      </div>

      <MaterialTable
        data={materials?.data ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <MaterialFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        // 🔹 Pass correct handler depending on mode
        onSave={editingMaterial ? handleUpdate : handleCreate}
        initialData={editingMaterial}
      />
    </div>
  );
};
export default MaterialMaster;
