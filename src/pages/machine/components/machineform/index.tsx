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

type Machine = {
  id: number;
  name: string;
  materialsRequired: string[];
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
  const [materials, setMaterials] = useState("");
  const [maxCart, setMaxCart] = useState(0);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setMaterials(initialData.materialsRequired.join(", "));
      setMaxCart(initialData.maxMaterialCart);
    } else {
      setName("");
      setMaterials("");
      setMaxCart(0);
    }
  }, [initialData]);

  const handleSubmit = () => {
    const machine: Machine = {
      id: initialData?.id ?? Date.now(), // fallback ID
      name,
      materialsRequired: materials.split(",").map((m) => m.trim()),
      maxMaterialCart: Number(maxCart),
    };

    onSave(machine);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Machine" : "Add Machine"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            placeholder="Machine Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            placeholder="Materials (comma separated)"
            value={materials}
            onChange={(e) => setMaterials(e.target.value)}
          />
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
