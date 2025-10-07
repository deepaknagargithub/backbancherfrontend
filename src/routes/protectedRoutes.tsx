import { ReactNode } from "react";

//Routing
import { Navigate } from "react-router-dom";

// //Global Components
// import PageLoader from "@/components/core/loader/pageLoader";

//Hooks
// import { useProtected } from "@/hooks/useProtected";

//Redux
// import { useSelector } from "react-redux";
// import { RootState } from "@/redux/store/store";

interface ProtectedRoutesProps {
  children: ReactNode;
}

export const ProtectedRoutes = ({ children }: ProtectedRoutesProps) => {
  // const { isLoading, role } = useProtected(); // Custom auth hook
  // const isAuthenticated = useSelector(
  //   (state: RootState) => state.auth.isAuthenticated // Get auth state
  // );
  const role = localStorage.getItem("role");
  const access_token = localStorage.getItem("access_token");

  // const location = useLocation(); // Current route info

  // if (isLoading) {
  //   return <PageLoader size={0} color={""} />; // Show loader while checking
  // }

  // if (!isAuthenticated || role !== "Admin") {
  //   // return <Navigate to="/" state={{ from: location }} replace />; // Redirect unauthorized
  //   return <Navigate to="/" replace />; // Redirect unauthorized
  // }

  if (!access_token || role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>; // Render protected content
};
