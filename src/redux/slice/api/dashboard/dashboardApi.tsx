// src/redux/slice/api/machine/machineApi.ts
import { customBaseQuery } from "@/utils/customBaseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery: customBaseQuery,
  tagTypes: ["FactoryDisplay"],

  endpoints: (builder) => ({
    // GET /api/v1/factory/display
    getFactoryDisplay: builder.query<any, void>({
      query: () => `api/v1/factory/display`,
      providesTags: [{ type: "FactoryDisplay", id: "LIST" }],
    }),
  }),
});

export const { useGetFactoryDisplayQuery } = dashboardApi;
