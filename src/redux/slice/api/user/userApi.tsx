import { createApi } from "@reduxjs/toolkit/query/react";
import { User } from "./types";
import { customBaseQuery } from "@/utils/customBaseQuery";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: customBaseQuery,
  tagTypes: [],
  endpoints: (builder) => ({
    // Get all users
    getUsers: builder.query<User[], void>({
      query: () => "/api/v1/users",
    }),

    // Get user by ID
    getUserById: builder.query<User, number>({
      query: (id) => `/api/v1/users/${id}`,
    }),

    // Create new user
    createUser: builder.mutation<any, any>({
      query: (body) => ({
        url: "/api/v1/users",
        method: "POST",
        body,
      }),
    }),

    // Update user (partial, no password)
    updateUser: builder.mutation<User, any>({
      query: ({ id, data }) => ({
        url: `/api/v1/users/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    // Update user password
    updateUserPassword: builder.mutation<
      User,
      { id: number; password: string }
    >({
      query: ({ id, password }) => ({
        url: `/api/v1/users/${id}`,
        method: "PATCH",
        body: { password },
      }),
    }),

    // Delete user
    deleteUser: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/api/v1/users/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

// Export hooks
export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useUpdateUserPasswordMutation,
  useDeleteUserMutation,
} = userApi;
