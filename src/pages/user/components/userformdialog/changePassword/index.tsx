// ChangePasswordDialog.tsx
import { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

interface ChangePasswordDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (userId: number, newPassword: string) => Promise<void>;
  userId?: number;
  userName?: string;
}

// Zod schema for password
const passwordSchema = z.object({
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function ChangePasswordDialog({
  open,
  onClose,
  onSave,
  userId,
  userName,
}: ChangePasswordDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "" },
  });

  useEffect(() => {
    reset({ password: "" }); // reset form whenever dialog opens
  }, [open, reset]);

  const onSubmit = async (data: PasswordFormValues) => {
    console.log("chalgya")
    if (!userId) return;
    await onSave(userId, data.password);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Change Password {userName ? `for ${userName}` : ""}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div>
            <Input
              type="password"
              placeholder="New Password"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
