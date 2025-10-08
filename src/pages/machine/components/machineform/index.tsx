import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Loader2 } from "lucide-react";
import { useGetMaterialsQuery } from "@/redux/slice/api/material/materialApi";

type MaterialCart = {
  material_id: string | number;
  max_cart: number | "";
};

const COLORS = [
  "#FF0000",
  "#00FF00",
  "#0000FF",
  "#FFFF00",
  "#FF00FF",
  "#00FFFF",
  "#FFA500",
  "#800080",
  "#008000",
  "#000000",
];

const MachineFormDialog = ({
  open,
  onClose,
  onSaveMachine,
  onEditMachine,
  initialData,
}: any) => {
  const [machineName, setMachineName] = useState("");
  const [machineColor, setMachineColor] = useState<string>(COLORS[0]);
  const [materials, setMaterials] = useState<MaterialCart[]>([]);
  const [loading, setLoading] = useState(false); // 👈 loader state

  const { data: materialsData } = useGetMaterialsQuery();

  useEffect(() => {
    if (initialData) {
      setMachineName(initialData.machine_name);
      setMachineColor(initialData.color || COLORS[0]);
      setMaterials(
        initialData.materials?.map((m: any) => ({
          material_id: String(m.material_id),
          max_cart: m.max_cart || "",
        })) || []
      );
    } else {
      setMachineName("");
      setMachineColor(COLORS[0]);
      setMaterials([]);
    }
  }, [initialData]);

  const handleAddMaterialRow = () => {
    setMaterials((prev) => [...prev, { material_id: "", max_cart: "" }]);
  };

  const handleMaterialChange = (
    index: number,
    field: keyof MaterialCart,
    value: any
  ) => {
    setMaterials((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveMaterial = (index: number) => {
    setMaterials((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveMachine = async () => {
    if (!machineName) return alert("Enter machine name");

    const filtered = materials.filter((m) => m.material_id && m.max_cart);
    if (filtered.length === 0)
      return alert("Please add at least one valid material");

    setLoading(true);
    try {
      await onSaveMachine({
        machine_name: machineName,
        color: machineColor,
        machine_materials: filtered,
      });
      setMachineName("");
      setMachineColor(COLORS[0]);
      setMaterials([]);
      onClose();
    } catch (error) {
      console.error("Failed to save machine:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditMachine = async () => {
    setLoading(true);
    try {
      await onEditMachine({
        machine_name: machineName,
        color: machineColor,
        machine_materials: materials,
      });
      onClose();
    } catch (error) {
      console.error("Failed to edit machine:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[50%]">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Machine" : "Create Machine"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Machine Name */}
          <div className="space-y-2">
            <Label>Machine Name</Label>
            <Input
              placeholder="Enter machine name"
              value={machineName}
              onChange={(e) => setMachineName(e.target.value)}
              disabled={loading}
            />
          </div>

          {/* Machine Color */}
          <div className="space-y-2">
            <Label>Machine Color</Label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((color) => (
                <div
                  key={color}
                  onClick={() => !loading && setMachineColor(color)}
                  style={{
                    backgroundColor: color,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    border:
                      machineColor === color
                        ? "3px solid black"
                        : "1px solid #ccc",
                    cursor: loading ? "not-allowed" : "pointer",
                    opacity: loading ? 0.6 : 1,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Add Materials */}
          <div className="space-y-3">
            <Label>Materials</Label>

            {materials.length === 0 ? (
              <p className="text-sm text-gray-500">No materials added yet</p>
            ) : (
              materials.map((mat, index) => (
                <div
                  key={index}
                  className="flex gap-3 items-center border rounded p-2"
                >
                  {/* Material Select */}
                  <Select
                    disabled={loading}
                    value={mat.material_id ? String(mat.material_id) : ""}
                    onValueChange={(val) => {
                      const selectedMaterial = materialsData?.data?.find(
                        (m: any) => String(m.material_id) === val
                      );
                      handleMaterialChange(
                        index,
                        "material_id",
                        selectedMaterial?.material_id || ""
                      );
                    }}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select material" />
                    </SelectTrigger>
                    <SelectContent>
                      {materialsData?.data?.map((m: any) => (
                        <SelectItem
                          key={m.material_id}
                          value={String(m.material_id)}
                        >
                          {m.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Max Cart Input */}
                  <Input
                    type="number"
                    placeholder="Max carts"
                    className="w-[130px]"
                    value={mat.max_cart}
                    onChange={(e) =>
                      handleMaterialChange(index, "max_cart", e.target.value)
                    }
                    disabled={loading}
                  />

                  {/* Remove Button */}
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleRemoveMaterial(index)}
                    disabled={loading}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              ))
            )}

            {/* Add Button */}
            <Button
              variant="outline"
              onClick={handleAddMaterialRow}
              disabled={loading}
            >
              <Plus className="h-4 w-4 mr-2" /> Add Material
            </Button>
          </div>

          {/* Save / Update */}
          <div className="flex justify-end">
            {initialData ? (
              <Button onClick={handleEditMachine} disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Update
              </Button>
            ) : (
              <Button onClick={handleSaveMachine} disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MachineFormDialog;
