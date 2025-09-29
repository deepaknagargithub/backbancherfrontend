import { createApi } from "@reduxjs/toolkit/query/react";
import { customBaseQuery } from "@/utils/customBaseQuery";
import { MachineMaterial } from "./types";

export const machineMaterialApi = createApi({
  reducerPath: "machineMaterialApi",
  baseQuery: customBaseQuery,
  tagTypes: ["MachineMaterial"],
  endpoints: (builder) => ({
    // GET all machine-material mappings
    getMachineMaterials: builder.query<any, void>({
      query: () => "/api/v1/machine_materials",
      providesTags: ["MachineMaterial"],
    }),

    // GET single by ID
    getMachineMaterialById: builder.query<MachineMaterial, number>({
      query: (id) => `/api/v1/machine_materials/${id}`,
      providesTags: (_res, _err, id) => [{ type: "MachineMaterial", id }],
    }),

    // POST create
    createMachineMaterial: builder.mutation<
      MachineMaterial,
      Partial<MachineMaterial>
    >({
      query: (body) => ({
        url: "/api/v1/machine_materials",
        method: "POST",
        body,
      }),
      invalidatesTags: ["MachineMaterial"],
    }),

    // PUT update
    updateMachineMaterial: builder.mutation<
      MachineMaterial,
      { id: number; data: Partial<MachineMaterial> }
    >({
      query: ({ id, data }) => ({
        url: `/api/v1/machine_materials/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_res, _err, { id }) => [
        { type: "MachineMaterial", id },
        "MachineMaterial",
      ],
    }),

    // DELETE
    deleteMachineMaterial: builder.mutation<{ success: boolean }, number>({
      query: (id) => ({
        url: `/api/v1/machine_materials/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_res, _err, id) => [
        { type: "MachineMaterial", id },
        "MachineMaterial",
      ],
    }),
  }),
});

// Export hooks
export const {
  useGetMachineMaterialsQuery,
  useGetMachineMaterialByIdQuery,
  useCreateMachineMaterialMutation,
  useUpdateMachineMaterialMutation,
  useDeleteMachineMaterialMutation,
} = machineMaterialApi;
