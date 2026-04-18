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
} from "lucide-react";

import erisLogo from "../assets/erisLogo.png";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAllOrders, setShowAllOrders] = useState(false);
  const [showAllNodes, setShowAllNodes] = useState(false);

  // ---------------- DATA ----------------

  const orders = [
    ["#ORD-2568", "james", "KVM 2GB", "$15.00", "Pending", "1 min ago"],
    ["#ORD-2567", "john", "KVM 4GB", "$25.00", "Completed", "10 min ago"],
    ["#ORD-2566", "alex", "KVM 1GB", "$10.00", "Completed", "35 min ago"],
    ["#ORD-2565", "lucas", "KVM 8GB", "$45.00", "Cancelled", "1 hour ago"],
    ["#ORD-2564", "noah", "KVM 2GB", "$15.00", "Pending", "2 hours ago"],
    ["#ORD-2563", "ethan", "KVM 4GB", "$25.00", "Completed", "3 hours ago"],
    ["#ORD-2562", "liam", "KVM 1GB", "$10.00", "Completed", "5 hours ago"],
    ["#ORD-2561", "mason", "KVM 8GB", "$45.00", "Pending", "6 hours ago"],
    ["#ORD-2560", "logan", "KVM 2GB", "$15.00", "Cancelled", "8 hours ago"],
    ["#ORD-2559", "oliver", "KVM 4GB", "$25.00", "Completed", "1 day ago"],
  ];

  const nodes = [
    ["Node 1 (US)", "Online", "512 / 600", 32],
    ["Node 2 (UK)", "Online", "423 / 600", 45],
    ["Node 3 (SG)", "Online", "298 / 600", 28],
    ["Node 4 (CA)", "Offline", "0 / 600", 0],
    ["Node 5 (DE)", "Online", "501 / 600", 37],
    ["Node 6 (FR)", "Online", "350 / 600", 22],
    ["Node 7 (JP)", "Online", "480 / 600", 40],
    ["Node 8 (IN)", "Online", "550 / 600", 50],
    ["Node 9 (BR)", "Offline", "0 / 600", 0],
    ["Node 10 (AU)", "Online", "420 / 600", 33],
  ];

  const visibleOrders = showAllOrders ? orders : orders.slice(0, 5);
  const visibleNodes = showAllNodes ? nodes : nodes.slice(0, 5);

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

          <div className="flex items-center gap-4">
           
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

        </div>

        {/* CONTENT */}
        <div className="p-6">
            <h1 className="text-xl font-semibold mb-5">Dashboard</h1>
          {/* STATS */}
          <div className="grid md:grid-cols-4 gap-5 mb-6">

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <Users size={28} className="mb-3 text-indigo-400"/>
              <p className="text-gray-400 text-sm">Total Users</p>
              <h2 className="text-2xl font-bold">1,248</h2>
              <p className="text-green-400 text-sm">↑ 12.5% from last month</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <Server size={28} className="mb-3 text-indigo-400"/>
              <p className="text-gray-400 text-sm">VPS Services</p>
              <h2 className="text-2xl font-bold">2,156</h2>
              <p className="text-green-400 text-sm">↑ 8.3% from last month</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <ShoppingCart size={28} className="mb-3 text-indigo-400"/>
              <p className="text-gray-400 text-sm">Orders</p>
              <h2 className="text-2xl font-bold">428</h2>
              <p className="text-green-400 text-sm">↑ 4.2% from last month</p>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <DollarSign size={28} className="mb-3 text-indigo-400"/>
              <p className="text-gray-400 text-sm">Revenue</p>
              <h2 className="text-2xl font-bold">$12,540</h2>
              <p className="text-green-400 text-sm">↑ 15.7% from last month</p>
            </div>

          </div>

          {/* TABLES */}
          <div className="grid lg:grid-cols-2 gap-6">

            {/* ORDERS */}
            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between mb-4">
                <h2 className="font-semibold">Recent Orders</h2>
                <button onClick={() => setShowAllOrders(!showAllOrders)} className="text-indigo-400">
                  {showAllOrders ? "Show Less" : "View All"}
                </button>
              </div>

              <table className="w-full text-sm">
                <thead className="text-gray-400">
                  <tr className="h-12">
                    <th>Order ID</th>
                    <th>User</th>
                    <th>Plan</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleOrders.map((o, i) => (
                    <tr key={i} className="border-t border-gray-800 text-center h-14">
                      <td className="py-3">{o[0]}</td>
                      <td>{o[1]}</td>
                      <td>{o[2]}</td>
                      <td>{o[3]}</td>
                      <td>
                        <span className={`px-2 py-1 rounded text-xs ${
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SYSTEM STATUS */}
            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <div className="flex justify-between mb-4">
                <h2 className="font-semibold">System Status</h2>
                <button onClick={() => setShowAllNodes(!showAllNodes)} className="text-indigo-400">
                  {showAllNodes ? "Show Less" : "View All"}
                </button>
              </div>

              <table className="w-full text-sm">
                <thead className="text-gray-400">
                  <tr className="h-12">
                    <th>Node</th>
                    <th>Status</th>
                    <th>VPS</th>
                    <th>Load</th>
                  </tr>
                </thead>

                <tbody>
                  {visibleNodes.map((n, i) => (
                    <tr key={i} className="border-t border-gray-800 text-center h-14">
                      <td className="py-3">{n[0]}</td>
                      <td className={n[1] === "Online" ? "text-green-400" : "text-red-400"}>
                        ● {n[1]}
                      </td>
                      <td>{n[2]}</td>
                      <td>
                        <div className="w-full bg-gray-700 rounded h-2 mb-1">
                          <div
                            className="bg-green-400 h-2 rounded"
                            style={{ width: `${n[3]}%` }}
                          ></div>
                        </div>
                        <span className="text-xs">{n[3]}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;