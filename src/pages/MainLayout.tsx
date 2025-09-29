//Routing
import { Outlet } from "react-router";

//Global Components
import Navbar from "@/components/core/navbar";

export default function MainLayout() {
  return (
    <div className="w-full h-screen flex flex-row">
      <div className="w-[20%]">
        <Navbar />
      </div>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  );
}
