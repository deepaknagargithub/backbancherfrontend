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
import { Loader2 } from "lucide-react"; // 👈 icon for loader

type Material = {
  time_per_cart: string;
  name: string;
};

interface MaterialFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (material: Material) => Promise<void> | void; // 👈 support async save
  initialData?: Material | null;
}

const MaterialFormDialog = ({
  open,
  onClose,
  onSave,
  initialData,
}: MaterialFormDialogProps) => {
  const [name, setName] = useState("");
  const [timePerCart, setTimePerCart] = useState<string>("0");
  const [loading, setLoading] = useState(false); // 👈 loader state

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setTimePerCart(initialData.time_per_cart);
    } else {
      setName("");
      setTimePerCart("0");
    }
  }, [initialData]);

  const handleSubmit = async () => {
    if (!name) return alert("Please enter material name");
    setLoading(true);
    try {
      const material = {
        name,
        time_per_cart: timePerCart,
      };
      await onSave(material); // 👈 wait for save (async)
      setName("");
      setTimePerCart("0");
      onClose();
    } catch (error) {
      console.error("Error saving material:", error);
    } finally {
      setLoading(false); // 👈 stop loader
    }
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
              disabled={loading} // 👈 disable while loading
            />
          </div>

          {/* Time per Cart */}
          <div className="space-y-1">
            <Label>Time per Cart (minutes)</Label>
            <Input
              type="number"
              placeholder="Enter time per cart"
              value={timePerCart}
              onChange={(e) => setTimePerCart(e.target.value)}
              disabled={loading} // 👈 disable while loading
            />
          </div>
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <Button onClick={handleSubmit} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update" : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
export default MaterialFormDialog;
