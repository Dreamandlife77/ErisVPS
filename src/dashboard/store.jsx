import { useState } from "react";
import { useNavigate } from "react-router-dom";
import erisLogo from "../assets/erisLogo.png";
import { storeData } from "../data/storeData";

import {
  LayoutDashboard,
  User,
  House,
  Wallet,
  LifeBuoy,
  Menu,
  Cpu,
  MemoryStick,
  HardDrive,
  Shield,
  Server,
  Boxes,
  LogOut
} from "lucide-react";

const categoryOptions = [
  { label: "Minecraft", value: "minecraft" },
  { label: "Boty Discord", value: "discord" },
  { label: "VPS-RAM", value: "vpsram" },
  { label: "VPS-GAME", value: "vpsgame" },
];

const getIcon = (text) => {
  if (text.includes("CPU")) return <Cpu size={16} />;
  if (text.includes("RAM")) return <MemoryStick size={16} />;
  if (text.includes("SSD")) return <HardDrive size={16} />;
  if (text.includes("Protection")) return <Shield size={16} />;
  return <Server size={16} />;
};

const Store = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("store"); // ✅ active menu
  const [category, setCategory] = useState("minecraft");

  return (
    <div className="min-h-screen bg-[#0b0f19] flex">

      {/* SIDEBAR */}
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
      
                  {/* ACCOUNT */}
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
      
                  {/* SERVICES */}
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
      
                  {/* STORE */}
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
      
                  {/* WALLET */}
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
      
                  {/* SUPPORT */}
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
      
                  {/* LOGOUT */}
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
        <div className="flex justify-between items-center p-4 border-b border-gray-800 text-white">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>
          <div className="text-gray-400">0.00 wPLN</div>
        </div>

        {/* STORE CONTENT ONLY */}
        <div className="p-6 text-white">

          {/* SELECT */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full mb-6 bg-[#0d1321] border border-gray-800 p-3 rounded-lg"
          >
            {categoryOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          {/* CARDS */}
          <div className="grid md:grid-cols-3 gap-6">
            {storeData[category].map((plan, i) => (
              <div key={i} className="bg-[#0d1321] p-6 rounded-xl border border-gray-800">

                <div className="flex items-center gap-2 mb-3">
                  <Boxes className="text-blue-500" />
                  <h2 className="text-lg">{plan.name}</h2>
                </div>

                {plan.desc && (
                  <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
                )}

                <div className="space-y-2 text-sm text-gray-300">
                  {plan.specs.map((s, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      {getIcon(s)}
                      {s}
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <p className="text-xl font-bold">{plan.price} PLN</p>
                  <p className="text-gray-400 text-xs">in 30 days</p>
                </div>

                <button className="mt-4 w-full bg-blue-600 py-2 rounded-lg">
                  Order a server
                </button>

              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Store;