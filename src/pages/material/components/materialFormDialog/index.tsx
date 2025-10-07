import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Material = {
  time_per_cart: number;
  name: string;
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
  const [timePerCart, setTimePerCart] = useState(0);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setTimePerCart(initialData.time_per_cart);
    } else {
      setName("");
      setTimePerCart(0);
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!name) return alert("Please enter material name");
    const material = {
      name,
      time_per_cart: Number(timePerCart),
    };
    onSave(material);
    setName("");
    setTimePerCart(0);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[50%]">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Material" : "Add Material"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Material Name */}
          <div className="space-y-1">
            <Label>Material Name</Label>
            <Input
              placeholder="Enter material name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Time per Cart */}
          <div className="space-y-1">
            <Label>Time per Cart (minutes)</Label>
            <Input
              type="number"
              placeholder="Enter time per cart"
              value={timePerCart}
              onChange={(e) => setTimePerCart(Number(e.target.value))}
            />
          </div>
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
