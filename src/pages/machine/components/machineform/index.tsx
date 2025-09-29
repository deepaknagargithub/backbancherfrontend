import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock materials fetched from API
const availableMaterials = [
  { id: 1, name: "Steel" },
  { id: 2, name: "Plastic" },
  { id: 3, name: "Aluminium" },
];

type MaterialRequirement = {
  materialId: number;
  materialName: string;
  quantity: number;
};

type Machine = {
  id: number;
  name: string;
  materialsRequired: MaterialRequirement[];
  maxMaterialCart: number;
};

interface MachineFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (machine: Machine) => void;
  initialData?: Machine | null;
}

export default function MachineFormDialog({
  open,
  onClose,
  onSave,
  initialData,
}: MachineFormDialogProps) {
  const [name, setName] = useState("");
  const [materials, setMaterials] = useState<MaterialRequirement[]>([]);
  const [maxCart, setMaxCart] = useState(0);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setMaterials(initialData.materialsRequired);
      setMaxCart(initialData.maxMaterialCart);
    } else {
      setName("");
      setMaterials([]);
      setMaxCart(0);
    }
  }, [initialData]);

  const addMaterial = () => {
    setMaterials([...materials, { materialId: 0, materialName: "", quantity: 1 }]);
  };

  const updateMaterial = (index: number, field: "materialId" | "quantity", value: any) => {
    const updated = [...materials];
    if (field === "materialId") {
      const selected = availableMaterials.find((m) => m.id === Number(value));
      updated[index].materialId = selected?.id ?? 0;
      updated[index].materialName = selected?.name ?? "";
    } else {
      updated[index].quantity = Number(value);
    }
    setMaterials(updated);
  };

  const handleSubmit = () => {
    const machine: Machine = {
      id: initialData?.id ?? Date.now(),
      name,
      materialsRequired: materials.filter((m) => m.materialId !== 0),
      maxMaterialCart: Number(maxCart),
    };

    onSave(machine);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Machine" : "Add Machine"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Machine Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Materials Section */}
          <div className="space-y-2">
            <p className="font-medium">Materials Required</p>
            {materials.map((mat, index) => (
              <div key={index} className="flex gap-2">
                <Select
                  value={mat.materialId ? String(mat.materialId) : ""}
                  onValueChange={(val) => updateMaterial(index, "materialId", val)}
                >
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Select Material" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableMaterials.map((m) => (
                      <SelectItem key={m.id} value={String(m.id)}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Qty"
                  value={mat.quantity}
                  onChange={(e) => updateMaterial(index, "quantity", e.target.value)}
                  className="w-24"
                />
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addMaterial}>
              + Add Material
            </Button>
          </div>

          <Input
            type="number"
            placeholder="Max Material Cart"
            value={maxCart}
            onChange={(e) => setMaxCart(Number(e.target.value))}
          />
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {initialData ? "Update" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
