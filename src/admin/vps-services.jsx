import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Server,
  ShoppingCart,
  DollarSign,
  LifeBuoy,
  LogOut,
  Menu,
  Search,
  Power,
  RotateCw,
  RefreshCw,
} from "lucide-react";

import erisLogo from "../assets/erisLogo.png";

const VpsServices = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("vps");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");

  const vpsList = [
    ["#VPS-1256", "jamescole0129", "server1", "192.168.1.10", "KVM 2 GB", "Running", "Node 1 (US)"],
    ["#VPS-1255", "johnsmith92", "server2", "192.168.1.11", "KVM 4 GB", "Stopped", "Node 2 (UK)"],
    ["#VPS-1254", "alexbrown", "server3", "192.168.1.12", "KVM 1 GB", "Running", "Node 3 (SG)"],
    ["#VPS-1253", "lucaswilliams", "server4", "192.168.1.13", "KVM 8 GB", "Running", "Node 1 (US)"],
    ["#VPS-1252", "noahjones", "server5", "192.168.1.14", "KVM 2 GB", "Suspended", "Node 4 (CA)"],
    ["#VPS-1251", "ethandoris", "server6", "192.168.1.15", "KVM 4 GB", "Running", "Node 5 (DE)"],
  ];

  const filteredVps = vpsList.filter((v) =>
    v[1].toLowerCase().includes(search.toLowerCase()) ||
    v[2].toLowerCase().includes(search.toLowerCase()) ||
    v[3].includes(search)
  );

  return (
    <div className="min-h-screen flex bg-[#0b1220] text-white">

      {/* SIDEBAR */}
      <div className={`${sidebarOpen ? "w-64" : "w-0"} bg-[#0a0f45] border-r border-gray-800 transition-all overflow-hidden`}>
        <div className="p-5">
          <div className="flex items-center gap-2">
            <img src={erisLogo} className="h-8" />
            <span className="text-lg font-semibold">ErisVPS</span>
          </div>

          <ul className="mt-10 space-y-3">

            {/* DASHBOARD */}
            <li
              onClick={() => {
                setActiveMenu("dashboard");
                navigate("/admin/dashboard");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "dashboard"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <LayoutDashboard size={20}/> Dashboard
            </li>

            {/* USERS */}
            <li
              onClick={() => {
                setActiveMenu("users");
                navigate("/admin/users");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "users"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <Users size={20}/> Users
            </li>

            {/* VPS */}
            <li
              onClick={() => {
                setActiveMenu("vps");
                navigate("/admin/vps-services");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "vps"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <Server size={20}/> VPS Services
            </li>

            {/* ORDERS */}
            <li
              onClick={() => {
                setActiveMenu("orders");
                navigate("/admin/orders");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "orders"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <ShoppingCart size={20}/> Orders
            </li>

            {/* BILLING */}
            <li
              onClick={() => {
                setActiveMenu("billing");
                navigate("/admin/billing");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "billing"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <DollarSign size={20}/> Billing
            </li>

            {/* SUPPORT */}
            <li
              onClick={() => {
                setActiveMenu("support");
                navigate("/admin/supporttickets");
              }}
              className={`px-3 py-3 rounded-lg flex gap-3 items-center cursor-pointer ${
                activeMenu === "support"
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <LifeBuoy size={20}/> Support Tickets
            </li>

            {/* LOGOUT */}
            <li
              onClick={() => navigate("/")}
              className="px-3 py-3 flex gap-3 items-center text-gray-400 hover:text-red-500 cursor-pointer"
            >
              <LogOut size={20}/> Logout
            </li>

          </ul>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1">

        {/* TOPBAR */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-800">

          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu />
            </button>

           
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 w-9 h-9 rounded-full flex items-center justify-center">
              A
            </div>
            <div>
              <p>Admin</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>

        </div>

        {/* CONTENT */}
        <div className="p-6">
             <h1 className="text-xl font-semibold mb-5">VPS Services</h1>

          {/* ACTION BAR */}
          <div className="flex justify-end mb-4">
            <div className="flex items-center bg-[#111827] border border-gray-800 rounded-lg px-3">
              <Search size={16} className="text-gray-400"/>
              <input
                type="text"
                placeholder="Search VPS..."
                className="bg-transparent outline-none px-2 py-2 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          {/* TABLE */}
          <div className="bg-[#111827] rounded-xl border border-gray-800 overflow-hidden">

            <table className="w-full text-sm">

              <thead className="text-gray-400 bg-[#0f172a]">
                <tr className="h-12 text-center">
                  <th>ID</th>
                  <th>User</th>
                  <th>Hostname</th>
                  <th>IP Address</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Node</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredVps.map((v, i) => (
                  <tr key={i} className="border-t border-gray-800 text-center h-14 hover:bg-white/5">

                    <td>{v[0]}</td>
                    <td>{v[1]}</td>
                    <td>{v[2]}</td>
                    <td>{v[3]}</td>
                    <td>{v[4]}</td>

                    {/* STATUS */}
                    <td>
                      <span className={`px-3 py-1 rounded text-xs ${
                        v[5] === "Running"
                          ? "bg-green-500/20 text-green-400"
                          : v[5] === "Stopped"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {v[5]}
                      </span>
                    </td>

                    <td>{v[6]}</td>

                    {/* ACTIONS */}
                    <td>
                      <div className="flex justify-center gap-3">

                        <Power className="text-green-400 cursor-pointer hover:scale-110" size={18}/>
                        <RotateCw className="text-yellow-400 cursor-pointer hover:scale-110" size={18}/>
                        <RefreshCw className="text-blue-400 cursor-pointer hover:scale-110" size={18}/>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            {/* FOOTER */}
            <div className="flex justify-between items-center px-4 py-3 border-t border-gray-800 text-sm text-gray-400">
              <span>Showing 1 to {filteredVps.length} of 2,156 VPS</span>

              <div className="flex gap-2">
                <button className="px-3 py-1 bg-indigo-600 rounded">1</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">2</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">3</button>
                <span className="px-2">...</span>
                <button className="px-3 py-1 hover:bg-white/10 rounded">360</button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default VpsServices;