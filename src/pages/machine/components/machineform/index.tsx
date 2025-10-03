// MachineFormDialog.tsx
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
import { Trash2 } from "lucide-react";
import { useGetMaterialsQuery } from "@/redux/slice/api/material/materialApi";

type MaterialCart = {
  material: string;
  max_carts: number;
};

// type Material = {
//   id: string | number;
//   material_name: string;
// };

type Machine = {
  id?: string | number;
  machine_name: string;
  color?: string;
  materials?: MaterialCart[];
};

type Props = {
  open: boolean;
  onClose: () => void;
  onSaveMachine: (machine: {
    machine_name: string;
    color: string;
  }) => Promise<{ id: string | number }>;
  onSaveMaterials: (
    machineId: string | number,
    materials: MaterialCart[]
  ) => void;
  initialData?: Machine | null;
};

// Dummy colors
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

export default function MachineFormDialog({
  open,
  onClose,
  onSaveMachine,
  onSaveMaterials,
  initialData,
}: Props) {
  const [machineId, setMachineId] = useState<string | number | null>(null);
  const [machineName, setMachineName] = useState("");
  const [machineColor, setMachineColor] = useState<string>(COLORS[0]);
  const [materials, setMaterials] = useState<MaterialCart[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [selectedCart, setSelectedCart] = useState<number | null>(null);

  // Fetch materials from API
  const { data: materialsData, isLoading: isMaterialsLoading } =
    useGetMaterialsQuery();

  // Initialize for edit or new
  useEffect(() => {
    if (initialData) {
      setMachineName(initialData.machine_name);
      setMachineColor(initialData.color || COLORS[0]);
      setMaterials(initialData.materials || []);
      setMachineId(initialData.id || null);
    } else {
      setMachineName("");
      setMachineColor(COLORS[0]);
      setMaterials([]);
      setMachineId(null);
    }
  }, [initialData]);

  // ---- Step 1: Save machine ----
  const handleSaveMachine = async () => {
    if (!machineName || !machineColor) return;
    try {
      const res = await onSaveMachine({
        machine_name: machineName,
        color: machineColor,
      });
      if (res?.id) setMachineId(res.id); // Show materials section
    } catch (err) {
      console.error("Failed to save machine", err);
    }
  };

  // ---- Add material ----
  const handleAddMaterial = () => {
    if (!selectedMaterial || !selectedCart) return;
    if (materials.some((m) => m.material === selectedMaterial)) return;

    setMaterials((prev) => [
      ...prev,
      { material: selectedMaterial, max_carts: selectedCart },
    ]);

    setSelectedMaterial(null);
    setSelectedCart(null);
  };

  // ---- Remove material ----
  const handleRemoveMaterial = (material: string) => {
    setMaterials((prev) => prev.filter((m) => m.material !== material));
  };

  // ---- Step 2: Save materials ----
  const handleSaveMaterials = () => {
    if (!machineId) return;
    onSaveMaterials(machineId, materials);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {machineId ? "Add Materials" : "Create Machine"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Step 1: Machine Name & Color */}
          <div className="space-y-2">
            <Label>Machine Name</Label>
            <Input
              placeholder="Enter machine name"
              value={machineName}
              onChange={(e) => setMachineName(e.target.value)}
              disabled={!!machineId} // disable after machine created
            />
          </div>

          <div className="space-y-2">
            <Label>Machine Color</Label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((color) => (
                <div
                  key={color}
                  onClick={() => setMachineColor(color)}
                  style={{
                    backgroundColor: color,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    border:
                      machineColor === color
                        ? "2px solid black"
                        : "1px solid #ccc",
                    cursor: "pointer",
                  }}
                />
              ))}
            </div>
          </div>

          {!machineId && (
            <Button onClick={handleSaveMachine}>Save Machine</Button>
          )}

          {/* Step 2: Materials (only after machine is created) */}
          {machineId && (
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Add Materials with Max Cart</Label>
                <div className="flex gap-2">
                  {/* Material select */}
                  <Select
                    value={selectedMaterial || ""}
                    onValueChange={(val) => setSelectedMaterial(val)}
                    disabled={isMaterialsLoading}
                  >
                    <SelectTrigger className="w-[150px]">
                      <SelectValue
                        placeholder={
                          isMaterialsLoading ? "Loading..." : "Material"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {materialsData?.data.map((mat: any) => (
                        <SelectItem key={mat.material_id} value={mat.name}>
                          {mat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Max cart select */}
                  <Select
                    value={selectedCart ? String(selectedCart) : ""}
                    onValueChange={(val) => setSelectedCart(Number(val))}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Max Carts" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">Small (2 Carts)</SelectItem>
                      <SelectItem value="6">Big (6 Carts)</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={handleAddMaterial}>Add</Button>
                </div>
              </div>

              {/* List of materials */}
              <div className="space-y-2">
                <Label>Selected Materials</Label>
                {materials.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No materials added yet
                  </p>
                ) : (
                  <div className="space-y-2">
                    {materials.map((mat) => (
                      <div
                        key={mat.material}
                        className="flex justify-between items-center border p-2 rounded"
                      >
                        <span>
                          {mat.material} - {mat.max_carts} carts
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleRemoveMaterial(mat.material)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <Button onClick={handleSaveMaterials}>Save Materials</Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
