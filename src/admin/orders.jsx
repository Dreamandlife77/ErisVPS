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
  X,
} from "lucide-react";

import erisLogo from "../assets/erisLogo.png";

const OrdersPage = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("orders");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const orders = [
    ["#ORD-2568", "jamescole0129", "KVM 2 GB", "$15.00", "Pending", "Credit Card", "24/03/2026 10:28"],
    ["#ORD-2567", "johnsmith92", "KVM 4 GB", "$25.00", "Completed", "PayPal", "24/03/2026 10:18"],
    ["#ORD-2566", "alexbrown", "KVM 1 GB", "$10.00", "Completed", "Credit Card", "24/03/2026 08:53"],
    ["#ORD-2565", "lucaswilliams", "KVM 8 GB", "$45.00", "Cancelled", "PayPal", "24/03/2026 09:35"],
    ["#ORD-2564", "noahjones", "KVM 2 GB", "$15.00", "Pending", "Credit Card", "24/03/2026 09:12"],
    ["#ORD-2563", "ethandavis", "KVM 4 GB", "$25.00", "Completed", "PayPal", "24/03/2026 08:47"],
  ];

  // FILTER LOGIC
  const filteredOrders = orders.filter((o) => {
    const matchSearch =
      o[0].toLowerCase().includes(search.toLowerCase()) ||
      o[1].toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "All" || o[4] === statusFilter;

    return matchSearch && matchStatus;
  });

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
  
        <h1 className="text-xl font-semibold mb-5">Orders</h1>
          {/* FILTER + SEARCH */}
          <div className="flex justify-between mb-4">

            {/* STATUS FILTER */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#111827] border border-gray-800 rounded-lg px-3 py-2 text-sm"
            >
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>

            {/* SEARCH */}
            <div className="flex items-center bg-[#111827] border border-gray-800 rounded-lg px-3">
              <Search size={16} className="text-gray-400"/>
              <input
                type="text"
                placeholder="Search orders..."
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
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Plan</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((o, i) => (
                  <tr key={i} className="border-t border-gray-800 text-center h-14 hover:bg-white/5">

                    <td>{o[0]}</td>
                    <td>{o[1]}</td>
                    <td>{o[2]}</td>
                    <td>{o[3]}</td>

                    {/* STATUS */}
                    <td>
                      <span className={`px-3 py-1 rounded text-xs ${
                        o[4] === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : o[4] === "Pending"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-red-500/20 text-red-400"
                      }`}>
                        {o[4]}
                      </span>
                    </td>

                    <td>{o[5]}</td>
                    <td>{o[6]}</td>

                    {/* ACTIONS */}
                    <td>
                      <div className="flex justify-center gap-3">
                        <Eye size={18} className="text-gray-400 hover:text-white cursor-pointer"/>
                        <X size={18} className="text-red-400 hover:text-red-500 cursor-pointer"/>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

            {/* FOOTER */}
            <div className="flex justify-between items-center px-4 py-3 border-t border-gray-800 text-sm text-gray-400">
              <span>
                Showing {filteredOrders.length} of 428 orders
              </span>

              <div className="flex gap-2">
                <button className="px-3 py-1 bg-indigo-600 rounded">1</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">2</button>
                <button className="px-3 py-1 hover:bg-white/10 rounded">3</button>
                <span className="px-2">...</span>
                <button className="px-3 py-1 hover:bg-white/10 rounded">72</button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default OrdersPage;