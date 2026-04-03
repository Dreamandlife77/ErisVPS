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
  X,
  LogOut
} from "lucide-react";

const Support = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeMenu, setActiveMenu] = useState("support");
 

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

        {/* KEEP YOUR TOPBAR */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 text-white">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>

          <div className="text-gray-400">0.00 wPLN</div>
        </div>

        {/* CONTENT */}
        <div className="p-6 text-white">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Submissions</h1>
              <p className="text-gray-400 text-sm">Manage your submissions.</p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 px-4 py-2 rounded-lg"
            >
              Create a ticket
            </button>
          </div>

          <div className="border border-gray-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-[#0a0f45] text-gray-400 text-sm p-4 border-b border-gray-800">
              <div>Subject of the report</div>
              <div>Last update</div>
              <div>Status</div>
            </div>

            <div className="p-6 text-center text-gray-500">
              No reports.
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#0a0f45] p-6 rounded-xl w-[500px] border border-gray-700 relative">

            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X />
            </button>

            <h2 className="text-xl mb-4">New report</h2>

            {/* Topic */}
            <div className="mb-4">
              <label className="text-sm text-gray-400">Topic</label>
              <input
                className="w-full mt-1 bg-[#0b1220] border border-gray-700 p-3 rounded-lg"
                placeholder="Subject of the report"
              />
            </div>

            {/* Category + Priority */}
            <div className="grid grid-cols-2 gap-4 mb-4">

              <div>
                <label className="text-sm text-gray-400">Category</label>
                <select className="w-full mt-1 bg-[#0b1220] border border-gray-700 p-3 rounded-lg">
                  <option>Support</option>
                  <option>Payment</option>
                  <option>Abuse</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400">Priority</label>
                <select className="w-full mt-1 bg-[#0b1220] border border-gray-700 p-3 rounded-lg">
                  <option>Short</option>
                  <option>Middle</option>
                  <option>Long</option>
                  <option>Critical</option>
                </select>
              </div>

            </div>

            {/* Service */}
            <div className="mb-4">
              <label className="text-sm text-gray-400">Service</label>
              <select className="w-full mt-1 bg-[#0b1220] border border-gray-700 p-3 rounded-lg">
                <option>Select a service</option>
                <option>Minecraft</option>
                <option>Discord Bots</option>
                <option>VPS</option>
              </select>
            </div>

            {/* Message */}
            <div className="mb-4">
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                className="w-full mt-1 bg-[#0b1220] border border-gray-700 p-3 rounded-lg h-28"
                placeholder="Describe your problem in detail"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-700 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-blue-600 rounded-lg"
              >
                Create a ticket
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Support;
