// src/redux/slice/api/machine/machineApi.ts
import { customBaseQuery } from "@/utils/customBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export interface Machine {
  id: number;
  name: string;
  materialsRequired: string[];
  maxMaterialCart: number;
  // add more fields if backend returns them
}

export const machineApi = createApi({
  reducerPath: "machineApi",
  baseQuery: customBaseQuery,
  tagTypes: ["Machine"],

  endpoints: (builder) => ({
    // GET list of machines
    getMachines: builder.query<any, void>({
      query: () => "/api/v1/machines",
      providesTags: ["Machine"],
    }),

    // GET all machines (including soft-deleted or hidden ones)
    getAllMachines: builder.query<Machine[], void>({
      query: () => "/api/v1/machines/all",
      providesTags: ["Machine"],
    }),

    // GET machine by ID
    getMachineById: builder.query<Machine, number>({
      query: (id) => `/api/v1/machines/${id}`,
      providesTags: (_res, _err, id) => [{ type: "Machine", id }],
    }),

    // POST create
    createMachine: builder.mutation<Machine, Partial<Machine>>({
      query: (body) => ({
        url: "/machines",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Machine"],
    }),

    // PUT update
    updateMachine: builder.mutation<
      Machine,
      { id: number; data: Partial<Machine> }
    >({
      query: ({ id, data }) => ({
        url: `/api/v1/machines/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_res, _err, { id }) => [
        { type: "Machine", id },
        "Machine",
      ],
    }),

    // DELETE (soft delete)
    deleteMachine: builder.mutation<{ success: boolean }, number>({
      query: (id) => ({
        url: `/api/v1/machines/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_res, _err, id) => [{ type: "Machine", id }, "Machine"],
    }),
  }),
});

export const {
  useGetMachinesQuery,
  useGetAllMachinesQuery,
  useGetMachineByIdQuery,
  useCreateMachineMutation,
  useUpdateMachineMutation,
  useDeleteMachineMutation,
} = machineApi;
