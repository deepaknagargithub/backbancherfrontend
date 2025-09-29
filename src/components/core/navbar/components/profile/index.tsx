//Alert
import toast from "react-hot-toast";

//Icons
import {
  Bell,
  // ShoppingCart
} from "lucide-react";

//UI Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

//Redux
import { useLogoutMutation } from "@/redux/slice/api/auth/authApi";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { useDispatch } from "react-redux";

const Profile = () => {
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      const response = await logout().unwrap(); // Call logout API
      localStorage.clear(); // Clear storage
      dispatch(setIsAuthenticated(false)); // Update auth state

      if (response?.message) {
        toast.success(response.message); // Show success toast
      }
    } catch (err) {
      toast.error("Logout failed"); // Show error toast
    }
  };

  return (
    <>
      {/* <ShoppingCart className="w-5" />  */}
      <Tooltip>
        <TooltipTrigger>
          <Bell className="w-5" />
        </TooltipTrigger>
        <TooltipContent>
          <p>Notifications</p>
        </TooltipContent>
      </Tooltip>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <img
            alt="Profile"
            className="w-8 h-8 rounded-full cursor-pointer" // Profile picture
          />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="relative top-2 left-10">
          <DropdownMenuItem className="cursor-pointer">
            Profile {/* Profile menu */}
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
            Logout {/* Logout menu */}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default Profile;
