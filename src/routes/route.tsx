//Pages Imports
import {
  AuthLayout,
  MainLayout,
  Login,
  Dashboard,
  Users,
  Machines,
  Materials,
  MachineMaterial,
} from "./main";

//Types
import { IRoute } from "@/types/routing";

//Protected Wrapper
import { ProtectedRoutes } from "./protectedRoutes";
import { PublicRoutes } from "./publicRoutes";

//Error Boundary
import { NotFound } from "@/pages/error";

export const pages: IRoute[] = [
  {
    key: "auth",
    path: "/",
    name: "Auth",
    menu: false,
    element: (
      <PublicRoutes>
        <AuthLayout />
      </PublicRoutes>
    ),
    children: [
      {
        key: "login",
        path: "/",
        name: "Login",
        menu: false,
        element: <Login />,
      },
      {
        key: "display",
        path: "display",
        name: "display",
        menu: false,
        element: <Dashboard />,
      },
    ],
  },

  {
    key: "main",
    path: "/",
    name: "Main",
    menu: false,
    element: (
      <ProtectedRoutes>
        <MainLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        key: "dashboard",
        path: "dashboard",
        name: "dashboard",
        menu: false,
        element: <Dashboard />,
      },
      {
        key: "user",
        path: "users",
        name: "user",
        menu: false,
        element: <Users />,
      },
      {
        key: "machines",
        path: "machines",
        name: "machines",
        menu: true,
        element: <Machines />,
      },
      {
        key: "materials",
        path: "materials",
        name: "materials",
        menu: true,
        element: <Materials />,
      },
      {
        key: "machinematerial",
        path: "machinematerial",
        name: "MachineMaterial",
        menu: true,
        element: <MachineMaterial />,
      },

      {
        key: "notfound",
        path: "*",
        name: "Not Found",
        menu: false,
        element: <NotFound />,
      },
    ],
  },
];
