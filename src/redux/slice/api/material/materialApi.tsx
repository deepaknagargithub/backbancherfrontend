import { createApi } from "@reduxjs/toolkit/query/react";
import { customBaseQuery } from "@/utils/customBaseQuery";
import { CreateMaterialResponse, Material } from "./types";

export const materialApi = createApi({
  reducerPath: "materialApi",
  baseQuery: customBaseQuery,
  tagTypes: ["Material"],
  endpoints: (builder) => ({
    getMaterials: builder.query<any, void>({
      query: () => "api/v1/materials",
      providesTags: ["Material"],
    }),
    getMaterialById: builder.query<Material, number>({
      query: (id) => `api/v1/materials/${id}`,
      providesTags: (_res, _err, id) => [{ type: "Material", id }],
    }),
    createMaterial: builder.mutation<CreateMaterialResponse, any>({
      query: (body) => ({
        url: "api/v1/materials",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Material"],
    }),
    updateMaterial: builder.mutation<Material, any>({
      query: ({ material_id, material }) => ({
        url: `api/v1/materials/${material_id}`,
        method: "PUT",
        body: material,
      }),
      invalidatesTags: ["Material"],
    }),
    deleteMaterial: builder.mutation<{ success: boolean }, number>({
      query: (id) => ({
        url: `api/v1/materials/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Material"],
    }),
  }),
});

// Export hooks
export const {
  useGetMaterialsQuery,
  useGetMaterialByIdQuery,
  useCreateMaterialMutation,
  useUpdateMaterialMutation,
  useDeleteMaterialMutation,
} = materialApi;
