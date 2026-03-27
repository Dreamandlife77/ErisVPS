import { useState } from "react";
import { useNavigate } from "react-router-dom";
import erisLogo from "../assets/erisLogo.png";
import {
  LayoutDashboard,
  User,
  House,
  Wallet,
  LifeBuoy,
  Menu,
  LogOut,
} from "lucide-react";

const Services = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("services");

  return (
    <div className="min-h-screen bg-[#0b0f19] flex">
      
      {/* SIDEBAR (UNCHANGED) */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } bg-[#0d1321] border-r border-gray-800 transition-all duration-300 overflow-hidden`}
      >
        <div className="p-5">

          {/* LOGO */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2 text-xl">
              <img src={erisLogo} className="h-8" />
              <span>ErisVPS</span>
            </a>
          </div>

          {/* MENU */}
          <ul className="space-y-4 mt-10">

            <li
              onClick={() => {
                setActiveMenu("account");
                navigate("/account");
              }}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg ${
                activeMenu === "account"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <User /> Account
            </li>

            <li
              onClick={() => {
                setActiveMenu("services");
                navigate("/services");
              }}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg ${
                activeMenu === "services"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LayoutDashboard /> Services
            </li>

            <li
              onClick={() => {
                setActiveMenu("store");
                navigate("/store");
              }}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg ${
                activeMenu === "store"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <House /> Store
            </li>

            <li
              onClick={() => {
                setActiveMenu("wallet");
                navigate("/wallet");
              }}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg ${
                activeMenu === "wallet"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Wallet /> Wallet
            </li>

            <li
              onClick={() => {
                setActiveMenu("support");
                navigate("/support");
              }}
              className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg ${
                activeMenu === "support"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LifeBuoy /> Support
            </li>

            <li
              onClick={() => navigate("/")}
              className="flex items-center gap-2 cursor-pointer px-3 py-2 text-gray-400 hover:text-red-500"
            >
              <LogOut /> Logout
            </li>
          </ul>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1">

        {/* TOPBAR (UNCHANGED) */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 text-white">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>

          <div className="text-gray-400">0.00 wPLN</div>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col items-center justify-center h-[80vh] text-center text-white">

          {/* IMAGE / ILLUSTRATION */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-800 mb-6">
            <div className="grid grid-cols-3 gap-3">
              <div className="w-12 h-12 border border-dashed border-gray-600 rounded-md"></div>
              <div className="w-12 h-12 border border-dashed border-gray-600 rounded-md"></div>
              <div className="w-12 h-12 border border-dashed border-gray-600 rounded-md"></div>
              <div className="w-12 h-12 border border-dashed border-gray-600 rounded-md"></div>
              <div className="w-12 h-12 border border-dashed border-gray-600 rounded-md"></div>
              <div className="w-12 h-12 bg-blue-600 rounded-md"></div>
            </div>
          </div>

          {/* TITLE */}
          <h1 className="text-2xl font-semibold mb-2">
            No active services
          </h1>

          {/* DESCRIPTION */}
          <p className="text-gray-400 max-w-md mb-6">
            You don't have any running services yet. Start your hosting journey by
            ordering a server and deploying your first project in seconds.
          </p>

          {/* BUTTON */}
          <button
            onClick={() => navigate("/store")}
            className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-medium"
          >
            Order something
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;