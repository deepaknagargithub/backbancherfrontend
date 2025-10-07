import { NavLink, useNavigate } from "react-router-dom";
import icon from "@/assets/icons/Screenshot 2025-09-23 155414.png";
import {
  LayoutDashboard,
  Users,
  Settings,
  Package,
  LogOut,
  // ClipboardList,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";

const menuData = [
  {
    title: "User Management",
    url: "/users",
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: "Material Management",
    url: "/materials",
    icon: <Package className="w-5 h-5" />,
  },
  {
    title: "Machine Management",
    url: "/machines",
    icon: <Settings className="w-5 h-5" />,
  },
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },

  // {
  //   title: "Machine Material Management",
  //   url: "/machinematerial",
  //   icon: <ClipboardList className="w-5 h-5" />,
  // },
];

// Additional menu items
const bottomMenu = [
  // {
  //   title: "Change Password",
  //   url: "/change-password",
  //   icon: <Key className="w-5 h-5" />,
  // },
  {
    title: "Logout",
    url: "/",
    icon: <LogOut className="w-5 h-5" />,
  },
];

const Menu = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      localStorage.removeItem("access_token"); // Clear storage
      localStorage.removeItem("role");
      dispatch(setIsAuthenticated(false)); // Update auth state
      toast.success("Logout success"); // Show success toast
      navigate("/");
    } catch (err) {
      toast.error("Logout failed"); // Show error toast
    }
  };
  return (
    <aside className="min-h-screen w-full bg-white border-r shadow-lg flex flex-col justify-between">
      {/* Top section */}
      <div>
        <div className="flex items-center gap-3 px-6 py-5 border-b sticky top-0 bg-white z-10">
          <img src={icon} className="w-12 h-12 rounded-xl shadow" />
          <h1 className="text-xl font-bold text-gray-800 tracking-wide">
            Kanban
          </h1>
        </div>

        <nav className="mt-6 flex-1 space-y-1 px-4">
          {menuData.map((menu) => (
            <NavLink
              key={menu.url}
              to={menu.url}
              end
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`p-2 rounded-lg transition-colors ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-gray-100 text-orange-500"
                    }`}
                  >
                    {menu.icon}
                  </span>
                  <span className="truncate">{menu.title}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom section */}
      <nav className="mt-4 flex flex-col space-y-1 px-4 mb-4">
        {bottomMenu.map((menu) => (
          <NavLink
            key={menu.url}
            to={menu.url}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`
            }
            onClick={(e) => {
              if (menu.title === "Logout") {
                e.preventDefault();
                handleLogout();
              }
            }}
          >
            {({ isActive }) => (
              <>
                <span
                  className={`p-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-orange-500"
                  }`}
                >
                  {menu.icon}
                </span>
                <span className="truncate">{menu.title}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Menu;
