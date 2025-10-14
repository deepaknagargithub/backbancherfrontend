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
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

type Material = { id: number; material_name: string };
type Machine = { id: number; machine_name: string };

type MaterialEntry = {
  material_id?: number;
  max_per_cart?: number;
};

type MachineMaterialForm = {
  id?: number;
  machine_id?: number;
  machine_name?: string;
  material_id?: number;
  max_per_cart?: number;
};

type FormPayload = {
  machine_id?: number;
  materials: MaterialEntry[];
};

const MachineFormDialog = ({
  open,
  onClose,
  onSave,
  initialData,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: FormPayload | MachineMaterialForm | any) => void;
  initialData?: MachineMaterialForm;
}) => {
  // Dummy data
  const dummyMachines: Machine[] = [
    { id: 1, machine_name: "Machine A" },
    { id: 2, machine_name: "Machine B" },
  ];
  const dummyMaterials: Material[] = [
    { id: 1, material_name: "Steel" },
    { id: 2, material_name: "Aluminium" },
    { id: 3, material_name: "Copper" },
  ];

  const isEditMode = !!initialData;

  // State
  const [machineId, setMachineId] = useState<number | undefined>();
  const [machineName, setMachineName] = useState("");
  const [materialId, setMaterialId] = useState<number | undefined>();
  const [maxPerCart, setMaxPerCart] = useState<number | undefined>();
  const [materials, setMaterials] = useState<MaterialEntry[]>([
    { material_id: undefined, max_per_cart: undefined },
  ]);

  // Initialize state for edit mode
  useEffect(() => {
    if (isEditMode && initialData) {
      setMachineId(initialData.machine_id);
      setMachineName(initialData.machine_name || "");
      setMaterialId(initialData.material_id);
      setMaxPerCart(initialData.max_per_cart);
    } else {
      // Create mode: reset
      setMachineId(undefined);
      setMaterials([{ material_id: undefined, max_per_cart: undefined }]);
    }
  }, [initialData, isEditMode]);

  // Handlers for create mode
  const handleAddMaterial = () => {
    setMaterials((prev) => [
      ...prev,
      { material_id: undefined, max_per_cart: undefined },
    ]);
  };

  const handleRemoveMaterial = (index: number) => {
    setMaterials((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMaterialChange = (
    index: number,
    field: "material_id" | "max_per_cart",
    value: number
  ) => {
    setMaterials((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const handleSubmit = () => {
    if (isEditMode) {
      // Single mapping update
      onSave({
        id: initialData?.id,
        machine_id: machineId,
        machine_name: machineName,
        material_id: materialId,
        max_per_cart: maxPerCart,
      });
    } else {
      // Create multiple materials
      if (!machineId) {
        alert("Please select a machine");
        return;
      }
      const validMaterials = materials.filter(
        (m) => m.material_id && m.max_per_cart
      );
      if (validMaterials.length === 0) {
        alert("Add at least one material with max per cart");
        return;
      }
      onSave({ machine_id: machineId, materials: validMaterials });
    }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? "Edit Machine Material" : "Add Machine Material"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {isEditMode ? (
            // ✅ Edit mode: single stacked row
            <>
              <Input
                placeholder="Machine Name"
                value={machineName}
                onChange={(e) => setMachineName(e.target.value)}
              />
              <Select
                value={materialId?.toString()}
                onValueChange={(val) => setMaterialId(Number(val))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Material" />
                </SelectTrigger>
                <SelectContent>
                  {dummyMaterials.map((mat) => (
                    <SelectItem key={mat.id} value={mat.id.toString()}>
                      {mat.material_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                placeholder="Max Material per Cart"
                value={maxPerCart ?? ""}
                onChange={(e) => setMaxPerCart(Number(e.target.value))}
              />
            </>
          ) : (
            // ✅ Create mode: dynamic multiple materials
            <>
              <Select
                value={machineId?.toString()}
                onValueChange={(val) => setMachineId(Number(val))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Machine" />
                </SelectTrigger>
                <SelectContent>
                  {dummyMachines.map((m) => (
                    <SelectItem key={m.id} value={m.id.toString()}>
                      {m.machine_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {materials.map((entry, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <Select
                    value={entry.material_id?.toString()}
                    onValueChange={(val) =>
                      handleMaterialChange(index, "material_id", Number(val))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Material" />
                    </SelectTrigger>
                    <SelectContent>
                      {dummyMaterials.map((mat) => (
                        <SelectItem key={mat.id} value={mat.id.toString()}>
                          {mat.material_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    type="number"
                    placeholder="Max per Cart"
                    className="w-32"
                    value={entry.max_per_cart ?? ""}
                    onChange={(e) =>
                      handleMaterialChange(
                        index,
                        "max_per_cart",
                        Number(e.target.value)
                      )
                    }
                  />

                  <Button
                    variant="outline"
                    onClick={() => handleRemoveMaterial(index)}
                  >
                    Remove
                  </Button>
                </div>
              ))}

              <Button variant="ghost" onClick={handleAddMaterial}>
                + Add Material
              </Button>
            </>
          )}
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {isEditMode ? "Update" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MachineFormDialog;
