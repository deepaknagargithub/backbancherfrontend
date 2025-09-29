// MaterialFormDialog.tsx
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Material = {
  name: string;
  timePerCart: number;
};

interface MaterialFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (material: Material) => void;
  initialData?: Material | null;
}

export default function MaterialFormDialog({
  open,
  onClose,
  onSave,
  initialData,
}: MaterialFormDialogProps) {
  const [name, setName] = useState("");
  const [timepercart, setTimePerCart] = useState(0);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setTimePerCart(initialData.timePerCart);
    } else {
      setName("");
      setTimePerCart(0);
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!name) return;
    const material: any = {
      name,
      time_per_cart: Number(timepercart),
    };
    onSave(material);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Material" : "Add Material"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            placeholder="Material Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Time per Cart (minutes)"
            onChange={(e) => setTimePerCart(Number(e.target.value))}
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
