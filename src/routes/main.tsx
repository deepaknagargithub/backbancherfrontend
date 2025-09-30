import { lazy } from "react";

//Layouts
export const AuthLayout = lazy(() => import("@/pages/auth/pages/login"));
export const MainLayout = lazy(() => import("@/pages/MainLayout"));

//Auth Pages
export const Login = lazy(() => import("@/pages/auth/pages/login/index"));

//Dashboard Pages
export const Dashboard = lazy(() => import("@/pages/dashboard"));

//Users Pages
export const Users = lazy(() => import("@/pages/user"));

//Machines Pages
export const Machines = lazy(() => import("@/pages/machine"));

//Materials Pages
export const Materials = lazy(() => import("@/pages/material"));

//Fulfillment Pages
export const MachineMaterial = lazy(() => import("@/pages/machineMaterial/"));
