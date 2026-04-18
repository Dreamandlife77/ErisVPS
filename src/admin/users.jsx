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
  Eye,
  Edit,
  Trash2,
} from "lucide-react";

import erisLogo from "../assets/erisLogo.png";

const UsersPage = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("users");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");

  const users = [
    [1, "James Cole", "jamescole0129@gmail.com", 2, "$25.50", "Active", "24/03/2026"],
    [2, "John Smith", "johnsmith92@gmail.com", 1, "$10.00", "Active", "23/03/2026"],
    [3, "Alec Brown", "alecbrown@gmail.com", 1, "$0.00", "Active", "22/03/2026"],
    [4, "Lucas Williams", "lucaswilliams@gmail.com", 0, "$5.00", "Suspended", "21/03/2026"],
    [5, "Noah Jones", "noahjones@gmail.com", 1, "$15.75", "Active", "20/03/2026"],
    [6, "Ethan Doris", "ethandoris@gmail.com", 0, "$0.00", "Active", "18/03/2026"],
    [7, "Mason Taylor", "masontaylor@gmail.com", 2, "$30.00", "Active", "18/03/2026"],
  ];

  const filteredUsers = users.filter((u) =>
    u[1].toLowerCase().includes(search.toLowerCase()) ||
    u[2].toLowerCase().includes(search.toLowerCase())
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

        <h1 className="text-xl font-semibold mb-5">Users</h1>
          {/* SEARCH RIGHT */}
          <div className="flex justify-end mb-4">
            <div className="flex items-center bg-[#111827] border border-gray-800 rounded-lg px-3">
              <Search size={16} className="text-gray-400"/>
              <input
                type="text"
                placeholder="Search users..."
                className="bg-transparent outline-none px-2 py-2 text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* TABLE WRAPPER (WITH SIDE GAP) */}
          <div className="bg-[#111827] rounded-xl border border-gray-800 overflow-hidden">

            <table className="w-full text-sm">

              {/* HEADER */}
              <thead className="text-gray-400 bg-[#0f172a]">
                <tr className="h-12 text-center">
                  <th className="py-3">ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>VPS</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>

              {/* BODY */}
              <tbody>

                {filteredUsers.map((u, i) => (
                  <tr
                    key={i}
                    className="border-t border-gray-800 text-center h-14 hover:bg-white/5 transition"
                  >
                    <td>{u[0]}</td>
                    <td className="py-3">{u[1]}</td>
                    <td>{u[2]}</td>
                    <td>{u[3]}</td>
                    <td>{u[4]}</td>

                    {/* STATUS */}
                    <td>
                      <span
                        className={`px-3 py-1 rounded text-xs ${
                          u[5] === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {u[5]}
                      </span>
                    </td>

                    <td>{u[6]}</td>

                    {/* ACTIONS */}
                    <td>
                      <div className="flex justify-center gap-3">
                        <Eye size={18} className="text-gray-400 hover:text-white cursor-pointer"/>
                        <Edit size={18} className="text-blue-400 hover:text-blue-500 cursor-pointer"/>
                        <Trash2 size={18} className="text-red-400 hover:text-red-500 cursor-pointer"/>
                      </div>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

            {/* FOOTER */}
            <div className="flex justify-between items-center px-4 py-3 border-t border-gray-800 text-sm text-gray-400">

              <span>
                Showing 1 to {filteredUsers.length} of 1,248 users
              </span>

              <div className="flex gap-2">
                <button className="px-3 py-1 bg-indigo-600 rounded">1</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">2</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">3</button>
                <span className="px-2">...</span>
                <button className="px-3 py-1 hover:bg-white/10 rounded">178</button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default UsersPage;