import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

type Mode = "create" | "edit" | "changePassword";

interface UserDialogProps {
  open: boolean;
  mode: Mode;
  onClose: () => void;
  onSave: (data: any) => void;
  initialData?: any; // For edit mode
}

export default function UserDialog({
  open,
  mode,
  onClose,
  onSave,
  initialData,
}: UserDialogProps) {
  const isCreate = mode === "create";
  const isEdit = mode === "edit";
  const isChangePassword = mode === "changePassword";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    onSave(data);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isCreate && "Add User"}
            {isEdit && "Edit User"}
            {isChangePassword && "Change Password"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Common fields for create & edit */}
          {(isCreate || isEdit) && (
            <>
              <Input
                name="firstName"
                placeholder="First Name"
                defaultValue={initialData?.firstName ?? ""}
              />
              <Input
                name="lastName"
                placeholder="Last Name"
                defaultValue={initialData?.lastName ?? ""}
              />
              <Input
                name="email"
                type="email"
                placeholder="Email"
                defaultValue={initialData?.email ?? ""}
              />
            </>
          )}

          {/* Create only → password */}
          {isCreate && (
            <Input name="password" type="password" placeholder="Password" />
          )}

          {/* Edit only → role */}
          {isEdit && (
            <Select
              name="role"
              defaultValue={initialData?.role ?? "Material-Manager"}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Material-Manager">
                  Material Manager
                </SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          )}

          {/* Change password only */}
          {isChangePassword && (
            <Input name="password" type="password" placeholder="New Password" />
          )}

          <div className="flex justify-end">
            <Button type="submit">
              {isCreate && "Create"}
              {isEdit && "Update"}
              {isChangePassword && "Save Password"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
