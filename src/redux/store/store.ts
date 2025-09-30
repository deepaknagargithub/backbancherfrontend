import { configureStore } from "@reduxjs/toolkit";

//Reducers
import authSlice from "../slice/state/auth/authSlice";

import { authApi } from "../slice/api/auth/authApi";
import { userApi } from "../slice/api/user/userApi";
import { materialApi } from "../slice/api/material/materialApi";
import { machineMaterialApi } from "../slice/api/machineMaterial/machineMaterialApi";
import { machineApi } from "../slice/api/machine/machineApi";
import { dashboardApi } from "../slice/api/dashboard/dashboardApi";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [materialApi.reducerPath]: materialApi.reducer,
    [machineApi.reducerPath]: machineApi.reducer,
    [machineMaterialApi.reducerPath]: machineMaterialApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(userApi.middleware)
      .concat(materialApi.middleware)
      .concat(machineApi.middleware)
      .concat(machineMaterialApi.middleware)
      .concat(dashboardApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
