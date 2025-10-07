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

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Material-Manager");
  const [password, setPassword] = useState("");

  // Update state when initialData changes (for edit mode)
  console.log(initialData)
  useEffect(() => {
    if (initialData && isEdit) {
      setFirstName(initialData.first_name || "");
      setLastName(initialData.last_name || "");
      setEmail(initialData.email || "");
      setRole(initialData.role || "Material-Manager");
    }
  }, [initialData, isEdit]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: any = {
      firstName,
      lastName,
      email,
      role,
    };
    if (isCreate || isChangePassword) {
      data.password = password;
    }
    onSave(data);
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
          {/* Common fields for create & edit */}
          {(isCreate || isEdit) && (
            <>
              <Input
                name="firstName"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <Input
                name="lastName"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <Input
                name="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </>
          )}

          {/* Create only → password */}
          {isCreate && (
            <Input
              name="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          )}

          {/* Edit only → role */}
          {isEdit && (
            <Select value={role} onValueChange={(val) => setRole(val)}>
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
            <Input
              name="password"
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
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
