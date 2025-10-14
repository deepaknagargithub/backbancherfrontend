import { useState, useEffect } from "react";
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
  onSave: (data: any) => Promise<void> | void; // can return a promise
  initialData?: any; // For edit mode
}

const UserDialog = ({
  open,
  mode,
  onClose,
  onSave,
  initialData,
}: UserDialogProps) => {
  const isCreate = mode === "create";
  const isEdit = mode === "edit";
  const isChangePassword = mode === "changePassword";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Material-Manager");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData && isEdit) {
      setFirstName(initialData.first_name || "");
      setLastName(initialData.last_name || "");
      setEmail(initialData.email || "");
      setRole(initialData.role || "Material-Manager");
    } else if (isCreate) {
      setFirstName("");
      setLastName("");
      setEmail("");
      setRole("Material-Manager");
      setPassword("");
    }
  }, [initialData, isEdit, isCreate]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const data: any = {
      firstName,
      lastName,
      email,
      role,
    };

    if (isCreate || isChangePassword) {
      data.password = password;
    }

    try {
      await onSave(data);
      setFirstName("");
      setLastName("");
      setEmail("");
      setRole("");
      setPassword("");
      onClose();
    } catch (err) {
      console.error("Failed to save user:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[50%]">
        <DialogHeader>
          <DialogTitle>
            {isCreate && "Add User"}
            {isEdit && "Edit User"}
            {isChangePassword && "Change Password"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {(isCreate || isEdit) && (
            <>
              <Input
                name="firstName"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                disabled={loading}
              />
              <Input
                name="lastName"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                disabled={loading}
              />
              <Input
                name="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </>
          )}

          {isCreate && (
            <Input
              name="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          )}

          {isEdit && (
            <Select
              value={role}
              onValueChange={(val) => setRole(val)}
              disabled={loading}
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

          {isChangePassword && (
            <Input
              name="password"
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          )}

          <div className="flex justify-end">
            <Button type="submit" disabled={loading}>
              {loading && (
                <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
              )}
              {isCreate && "Create"}
              {isEdit && "Update"}
              {isChangePassword && "Save Password"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserDialog;
