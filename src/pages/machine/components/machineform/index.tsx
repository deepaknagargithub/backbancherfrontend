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
  machine_name: string;
};

export default function MachineFormDialog({
  open,
  onClose,
  onSave,
  initialData,
}: any) {
  const [machine_name, setmachineName] = useState("");

  useEffect(() => {
    if (initialData) {
      setmachineName(initialData.machine_name);
    } else {
      setmachineName("");
    }
  }, [initialData]);

  const handleSubmit = () => {
    const machine: Machine = {
      // only include id for update
      machine_name,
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
            value={machine_name}
            onChange={(e) => setmachineName(e.target.value)}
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
