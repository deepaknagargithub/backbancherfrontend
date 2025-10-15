import { useState } from "react";
import { Button } from "@/components/ui/button";
import UserTable from "./components/userTable";

// Import RTK Query hooks & types
import {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useUpdateUserPasswordMutation,
} from "@/redux/slice/api/user/userApi";
import { User as ApiUser } from "@/redux/slice/api/user/types";
import toast from "react-hot-toast";
// import AddUserDialog from "./components/userformdialog/addUserDialog";
// import EditUserDialog from "./components/userformdialog/editUserDialog";
// import ChangePasswordDialog from "./components/userformdialog/changePassword";
import UserDialog from "./components/userformdialog";

// Match API User type (password can be optional)
type User = ApiUser;

const UserManagement = () => {
  // Query
  const { data: users = [], isLoading, refetch } = useGetUsersQuery();

  // Mutations
  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();
  const [updatePassword] = useUpdateUserPasswordMutation();

  // States
  const [openAddForm, setOpenAddForm] = useState(false);
  const [openEditForm, setOpenEditForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [openChangePassword, setOpenChangePassword] = useState(false);
  const [selectedUser, setSelectedUser] = useState<{
    id: number;
    firstName: string;
  } | null>(null);

  // Refetch function
  const refreshUsers = async () => {
    try {
      await refetch(); // fetches only user data
    } catch (err) {
      console.error("Error refetching users:", err);
    }
  };

  // Save user (create)
  const handleCreate = async (user: any) => {
    try {
      await createUser({
        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        password: user.password,
        role: "Material-Manager",
      }).unwrap();
      setOpenAddForm(false);
      refreshUsers();
      toast.success("User created");
    } catch (err: any) {
      console.error("Error creating user:", err);
      toast.error(err.data.message || "Failed to create user");
    }
  };

  // Update user
  const handleUpdate = async (user: User) => {
    console.log(user);
    if (!editingUser) return;
    try {
      await updateUser({
        id: editingUser.user_id,
        data: {
          first_name: user.firstName,
          last_name: user.lastName,
          email: user.email,
          role: user.role,
        },
      }).unwrap();
      setOpenEditForm(false);
      setEditingUser(null);
      refreshUsers();
      toast.success("User updated");
    } catch (err: any) {
      console.error("Error updating user:", err);
      toast.error(err.data.message || "Failed to update user");
    }
  };

  // Edit user (open edit form)
  const handleEdit = (user: User) => {
    setEditingUser(user);
    setOpenEditForm(true);
  };

  // Delete user
  const handleDelete = async (user: User) => {
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (confirmed) {
      try {
        await deleteUser(user.user_id).unwrap();
        refreshUsers();
      } catch (err: any) {
        toast.error(err.data.message || "Failed to delete user");
      }
      toast.success("Deleted successfully!");
    } else {
      toast("Cancelled");
    }
  };

  const handleChangePassword = (user: any) => {
    setSelectedUser({ id: user.user_id, firstName: user.firstName });
    setOpenChangePassword(true);
  };

  const saveNewPassword = async (userId: number, newPassword: string) => {
    try {
      await updatePassword({
        id: userId,
        password: newPassword,
      }).unwrap();
      toast.success("Password updated successfully");
      setOpenChangePassword(false);
    } catch (err) {
      console.error("Failed to update password:", err);
      toast.error("Failed to update password");
    }
  };

  if (isLoading) return <p className="p-6">Loading users...</p>;

  return (
    <div className="h-[95%] p-6">
      <div className="flex justify-end mb-4">
        <Button onClick={() => setOpenAddForm(true)}>
          Add Material Handler
        </Button>
      </div>

      <UserTable
        data={users?.data ?? []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onChangePassword={handleChangePassword}
      />

      {/* Add User Dialog */}
      {/* <AddUserDialog
        open={openAddForm}
        onClose={() => setOpenAddForm(false)}
        onSave={handleCreate}
      /> */}

      {/* Edit User Dialog */}
      {/* {editingUser && (
        <EditUserDialog
          open={openEditForm}
          onClose={() => setOpenEditForm(false)}
          onSave={handleUpdate}
          initialData={editingUser}
        />
      )} */}

      {/* Change password User Dialog */}
      {/* 
      <ChangePasswordDialog
        open={openChangePassword}
        onClose={() => setOpenChangePassword(false)}
        onSave={saveNewPassword}
        userId={selectedUser?.id}
        userName={selectedUser?.firstName}
      /> */}

      <UserDialog
        open={openAddForm}
        mode="create"
        onClose={() => setOpenAddForm(false)}
        onSave={handleCreate}
      />

      <UserDialog
        open={openEditForm}
        mode="edit"
        onClose={() => setOpenEditForm(false)}
        onSave={handleUpdate}
        initialData={editingUser}
      />

      <UserDialog
        open={openChangePassword}
        mode="changePassword"
        onClose={() => setOpenChangePassword(false)}
        onSave={({ password }) => saveNewPassword(selectedUser?.id!, password)}
      />
    </div>
  );
};
export default UserManagement;
