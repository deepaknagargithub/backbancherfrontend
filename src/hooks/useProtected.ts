import { useEffect, useState } from "react";

//Routing
import { useLocation } from "react-router-dom";

//Redux
import { useDispatch } from "react-redux";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";

export const useProtected = () => {
  const [isLoading, setIsLoading] = useState(true); // Loading state
  const [role, setRole] = useState<string | null>(null); // User role state
  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");

      if (!token || token === "undefined" || token === "null") {
        dispatch(setIsAuthenticated(false)); // No token found
        setRole(null);
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/parts/protected`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await res.json();

        if (res.status === 200 && data.role === "Admin") {
          dispatch(setIsAuthenticated(true)); // Auth successful
          setRole(data.role);
          localStorage.setItem("role", data.role);
        } else {
          dispatch(setIsAuthenticated(false)); // Invalid or non-admin
          localStorage.removeItem("access_token");
          localStorage.removeItem("role");
          setRole(null);
        }
      } catch (err) {
        dispatch(setIsAuthenticated(false)); // Request failed
        localStorage.removeItem("access_token");
        localStorage.removeItem("role");
        setRole(null);
      } finally {
        setIsLoading(false); // End loading
      }
    };

    const timeout = setTimeout(() => {
      checkAuth(); // Delay auth check
    }, 150);

    return () => clearTimeout(timeout); // Cleanup timeout
  }, [dispatch, location]);

  return { isLoading, role }; // Return auth state
};
