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
  Shield,
  Key,
  X,
  LogOut,
} from "lucide-react";

import Topbar from "./topbar";
const Account = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("account");
  const [activeMenu, setActiveMenu] = useState("account");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [showTOTPModal, setShowTOTPModal] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);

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
        {/* <div className="flex items-center justify-between p-4 border-b border-gray-800 text-white">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu />
          </button>

          <div className="text-gray-400">0.00 wPLN</div>
        </div> */}

        <Topbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          balance="0.00 wPLN"
        />

        <div className="p-6">

          {/* TABS */}
          <div className="flex gap-6 border-b border-gray-800 pb-3 mb-6 text-gray-400">

            <button
              onClick={() => setActiveTab("account")}
              className={`flex items-center gap-2 ${
                activeTab === "account" &&
                "text-blue-500 border-b-2 border-blue-500 pb-2"
              }`}
            >
              <User /> Account
            </button>

            <button
              onClick={() => setActiveTab("security")}
              className={`flex items-center gap-2 ${
                activeTab === "security" &&
                "text-blue-500 border-b-2 border-blue-500 pb-2"
              }`}
            >
              <Shield /> Security
            </button>

            <button
              onClick={() => setActiveTab("api")}
              className={`flex items-center gap-2 ${
                activeTab === "api" &&
                "text-blue-500 border-b-2 border-blue-500 pb-2"
              }`}
            >
              <Key /> API key
            </button>
          </div>

          {/* TAB CONTENT */}
          <div className="bg-[#0a0f45] p-6 rounded-xl border border-gray-800 text-white">

            {/* ACCOUNT TAB */}
            {activeTab === "account" && (
            <>
              {/* Account Info */}
              <div className="bg-[#0a0f45] border border-gray-800 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4">
                  Account Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#091637] p-4 rounded-lg border border-gray-800">
                    <p className="text-gray-400 text-sm">ID</p>
                    <p>4dzKdrGnuagh</p>
                  </div>

                  <div className="bg-[#091637] p-4 rounded-lg border border-gray-800">
                    <p className="text-gray-400 text-sm">E-mail</p>
                    <p>jamescole0129@gmail.com</p>
                  </div>

                  <div className="bg-[#091637] p-4 rounded-lg border border-gray-800">
                    <p className="text-gray-400 text-sm">Registration</p>
                    <p>09/03/2026 18:40</p>
                  </div>

                  <div className="bg-[#091637] p-4 rounded-lg border border-gray-800">
                    <p className="text-gray-400 text-sm">Last login</p>
                    <p>24/03/2026 10:28</p>
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  <button className="px-4 py-2 border border-gray-700 rounded-lg">
                    Change password
                  </button>

                  <button className="px-4 py-2 bg-red-600 rounded-lg">
                    Log out
                  </button>
                </div>
              </div>

              {/* Personal Data */}
              <div className="bg-[#0a0f45] border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4">
                  Personal data
                </h3>

                <div className="bg-green-900/30 border border-green-700 text-green-400 p-3 rounded-lg mb-4">
                  The following data is required by our payment provider.
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    className="bg-[#091637] border border-gray-700 p-3 rounded-lg"
                    placeholder="First name"
                    defaultValue="James"
                  />

                  <input
                    className="bg-[#091637] border border-gray-700 p-3 rounded-lg"
                    placeholder="Last name"
                    defaultValue="Cole"
                  />
                </div>

                <button className="mt-4 px-5 py-2 bg-blue-600 rounded-lg">
                  Save
                </button>
              </div>
            </>
          )}

            {/* SECURITY TAB */}
            {activeTab === "security" && (
              <>
                <h2 className="text-xl mb-3">
                  Two-factor authentication
                </h2>

                <p className="text-gray-400 mb-4">
                  Add extra security to your account.
                </p>

                <p className="text-red-500 mb-4">🔒 Turned off</p>

                <button
                  onClick={() => setShowTOTPModal(true)}
                  className="bg-blue-600 px-4 py-2 rounded-md"
                >
                  Turn on
                </button>
              </>
            )}

            {/* API TAB */}
            {activeTab === "api" && (
              <>
                <h2 className="text-xl mb-3">API key</h2>

                <div className="bg-[#091637] p-3 rounded-md border border-gray-700 mb-4">
                  No API key
                </div>

                <button
                  onClick={() => setShowApiModal(true)}
                  className="bg-red-700 px-4 py-2 rounded-md w-full"
                >
                  Regenerate API key
                </button>
              </>
            )}
          </div>
        </div>
      </div>

       {showTOTPModal && (
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                <div className="bg-[#0a0f45] p-6 rounded-xl w-[400px] text-center relative border border-gray-700">
      
                  <button
                    onClick={() => setShowTOTPModal(false)}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white"
                  >
                    <X />
                  </button>
      
                  <h2 className="text-xl text-white mb-4">TOTP Configuration</h2>
      
          
                  <div className="bg-white p-3 inline-block mb-4">
                    <img
                      src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=example"
                      alt="qr"
                    />
                  </div>
      
                  <p className="text-gray-400 text-sm mb-3">
                    Scan QR or enter code
                  </p>
      
                  <p className="text-white mb-4">
                    bptd 17ch jstu m7iu qjh7 5olk kee2 nw2k
                  </p>
      
                  <input
                    className="w-full p-2 bg-[#091637] border border-gray-700 rounded-md text-white text-center mb-4"
                    placeholder="Enter code"
                  />
      
                  <button
                    onClick={() => setShowTOTPModal(false)}
                    className="bg-gray-700 px-4 py-2 rounded-md hover:bg-gray-600"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
      
            {showApiModal && (
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                <div className="bg-[#0a0f45] p-6 rounded-xl w-[400px] text-white border border-gray-700">
      
                  <h2 className="text-lg font-semibold mb-3">
                    Are you sure?
                  </h2>
      
                  <p className="text-gray-400 mb-6">
                    Regenerating API key cannot be undone.
                  </p>
      
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => setShowApiModal(false)}
                      className="px-4 py-2 bg-gray-700 rounded-md"
                    >
                      Cancel
                    </button>
      
                    <button
                      onClick={() => {
                        setShowApiModal(false);
                        alert("API key regenerated");
                      }}
                      className="px-4 py-2 bg-red-700 rounded-md"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
    </div>
  );
};

export default Account;