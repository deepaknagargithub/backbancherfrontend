//Redux

import { fetchBaseQuery, type BaseQueryFn } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_BASE_URL}`,
  credentials: "include",
  // prepareHeaders: (headers, { endpoint }) => {
  prepareHeaders: (headers) => {
    const access_token = localStorage.getItem("access_token");
    if (access_token) {
      headers.set("Authorization", `Bearer ${access_token}`);
    }

    // if (!headers.get("Content-Type")) {
    //   if (endpoint !== "postGenerateUbom") {
    //     headers.set("Content-Type", "application/json");
    //   }
    // }
    return headers;
  },
});

export const customBaseQuery: BaseQueryFn<any, unknown, unknown> = async (
  args,
  api,
  extraOptions
) => {
  let result = await baseQuery(args, api, extraOptions); // Initial API call

  // if (result?.error?.status === 401) {
  //   // Handle unauthorized error
  //   const access_token = localStorage.getItem("access_token");

  //   try {
  //     // refresh token call
  //     const refreshRes = await fetch(
  //       `${import.meta.env.VITE_API_BASE_URL}/parts/refresh-token`,
  //       {
  //         method: "POST",
  //         credentials: "include",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${access_token}`,
  //         },
  //       }
  //     );

  //     const data = await refreshRes.json(); // Parse refresh response

  //     if (refreshRes.status === 200 && data.role === "Admin") {
  //       localStorage.setItem("role", data.role); // Save role
  //       localStorage.setItem("access_token", data.access_token); // Save new token
  //       api.dispatch(setIsAuthenticated(true)); // Mark user as authenticated

  //       // Retry the original request with the new token
  //       result = await baseQuery(args, api, extraOptions);
  //     } else {
  //       toast.error("Session expired. Please login again."); // Show error toast
  //       api.dispatch(setIsAuthenticated(false)); // Mark user unauthenticated
  //     }
  //   } catch {
  //     toast.error("Session expired. Please login again."); // Show error toast
  //     api.dispatch(setIsAuthenticated(false)); // Mark user unauthenticated
  //     localStorage.clear(); // Clear local storage
  //   }
  // }

  return result; // Return final result
};
