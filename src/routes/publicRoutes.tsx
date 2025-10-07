import { ReactNode, useEffect, useState } from "react";

//Routing
import { Navigate } from "react-router-dom";

//Global Components
// import PageLoader from "@/components/core/loader/pageLoader";

//Redux
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

//Types
interface PublicRoutesProps {
  children: ReactNode;
}

export const PublicRoutes = ({ children }: PublicRoutesProps) => {
  const [isLoading, setIsLoading] = useState(true); // Local loading state
  const dispatch = useDispatch();
  console.log(isLoading);

  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated // Get auth state
  );

  const role = localStorage.getItem("role");
  const access_token = localStorage.getItem("access_token");

  useEffect(() => {
    if (access_token && role === "Admin") {
      dispatch(setIsAuthenticated(true)); // Set auth true
    } else {
      dispatch(setIsAuthenticated(false)); // Set auth false
    }
    setIsLoading(false); // Mark loading complete
  }, [access_token, dispatch]);

  // if (isLoading) return <PageLoader size={0} color={""} />; // Show loader

  if (isAuthenticated && role === "Admin") {
    return <Navigate to={"/users"} replace />; // Redirect admin
  }

  return <>{children}</>; // Render public content
};
