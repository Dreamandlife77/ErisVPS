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

const WalletConnect = () => {
  const navigate = useNavigate();

  // ✅ Wallet active by default
  const [activeMenu, setActiveMenu] = useState("wallet");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#091637] flex">

      {/* SIDEBAR */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } bg-[#0a0f45] border-r border-gray-800 transition-all duration-300 overflow-hidden`}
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

        {/* TOP BAR */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 text-white">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>
          <div className="text-gray-400">0.00 wPLN</div>
        </div>

        {/* CONTENT */}
        <div className="p-6 space-y-6">

          {/* BALANCE */}
          <div className="bg-gradient-to-r from-[#0a0f45] to-[#1e1b4b] p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm">Current balance</p>
            <h2 className="text-3xl font-bold">
              0.00 <span className="text-lg">PLN</span>
            </h2>
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* TOP UP */}
            <div className="bg-[#0a0f45] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-semibold mb-2">
                Top up your wallet
              </h3>

              <input
                className="w-full bg-[#091637] border border-gray-700 p-3 rounded-md mb-4"
                placeholder="Top-up amount"
              />

              <div className="flex gap-2 mb-4 text-sm text-gray-400">
                <input type="checkbox" />
                <span>I accept terms & privacy policy</span>
              </div>

              <button className="w-full bg-blue-600 py-2 rounded-md">
                Go further
              </button>
            </div>

            {/* PARTNER */}
            <div className="bg-[#091637] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-semibold mb-2">
                Your partner code
              </h3>

              <input
                className="w-full bg-[#091637] border border-gray-700 p-3 rounded-md mb-4"
                placeholder="Partner code"
              />

              <div className="bg-green-900/30 border border-green-700 text-green-400 p-3 rounded-md mb-4 text-sm">
                Get 10% discount + 10% commission
              </div>

              <button className="w-full bg-green-600 py-2 rounded-md">
                Save
              </button>
            </div>

            {/* HISTORY */}
            <div className="bg-[#0a0f45] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-semibold mb-4">
                Payment history
              </h3>

              <div className="text-center text-gray-500 py-10">
                😕 It's a bit empty here...
              </div>
            </div>

            {/* SETTINGS */}
            <div className="bg-[#091637] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-semibold mb-4">
                Payment Widget Settings
              </h3>

              <input
                className="w-full bg-[#091637] border border-gray-700 p-3 rounded-md mb-3"
                placeholder="Widget link"
              />

              <input
                className="w-full bg-[#091637] border border-gray-700 p-3 rounded-md mb-3"
                placeholder="Display name"
              />

              <textarea
                className="w-full bg-[#091637] border border-gray-700 p-3 rounded-md mb-4"
                placeholder="Page description"
              />

              <button className="w-full bg-blue-600 py-2 rounded-md">
                Save changes
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletConnect;