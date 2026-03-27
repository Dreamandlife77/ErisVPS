// src/layouts/DashboardLayout.jsx
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      <Outlet />
    </div>
  );
};

export default DashboardLayout;