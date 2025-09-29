//Routing
import { Routes, Route } from "react-router-dom";

//Pages
import { pages } from "./route";

//Types
import { IRoute } from "@/types/routing";

//Error Boundary
import { NotFound } from "@/pages/error";

const renderRoute = (route: IRoute): React.ReactNode => {
  return (
    <Route key={route.key} path={route.path} element={route.element}>
      {route.children?.map(renderRoute)} {/* Render child routes */}
    </Route>
  );
};

export const AppRoutes = () => {
  return (
    <Routes>
      {pages.map(renderRoute)} {/* Render all routes */}
      <Route path="*" element={<NotFound />} /> {/* Fallback route */}
    </Routes>
  );
};
