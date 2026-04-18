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
  CreditCard,
  Wallet,
  Repeat,
} from "lucide-react";

import erisLogo from "../assets/erisLogo.png";

const BillingPage = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("billing");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const transactions = [
    ["#TRX-1256", "jamescole0129", "Add Funds", "$25.00", "Credit Card", "Completed", "24/03/2026 10:28"],
    ["#TRX-1255", "johnsmith92", "Order Payment", "-$25.00", "PayPal", "Completed", "24/03/2026 10:18"],
    ["#TRX-1254", "alexbrown", "Add Funds", "$10.00", "Credit Card", "Completed", "24/03/2026 08:53"],
    ["#TRX-1253", "lucaswilliams", "Order Payment", "-$45.00", "PayPal", "Completed", "24/03/2026 09:35"],
    ["#TRX-1252", "noahjones", "Add Funds", "$15.00", "Credit Card", "Completed", "24/03/2026 09:12"],
    ["#TRX-1251", "ethandavis", "Order Payment", "-$30.00", "PayPal", "Completed", "24/03/2026 08:00"],
    ["#TRX-1250", "mason", "Add Funds", "$50.00", "Credit Card", "Completed", "23/03/2026"],
    ["#TRX-1249", "liam", "Order Payment", "-$20.00", "PayPal", "Completed", "23/03/2026"],
    ["#TRX-1248", "logan", "Add Funds", "$100.00", "Credit Card", "Completed", "22/03/2026"],
    ["#TRX-1247", "oliver", "Order Payment", "-$15.00", "PayPal", "Completed", "22/03/2026"],
  ];

  // 🔥 CONTROL ROWS
  const visibleTransactions = showAll
    ? transactions.slice(0, 10)
    : transactions.slice(0, 5);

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
  <h1 className="text-xl font-semibold mb-5">Billing</h1>
          {/* STATS */}
          <div className="grid md:grid-cols-4 gap-5 mb-6">

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <Wallet size={28} className="text-indigo-400 mb-2"/>
              <p className="text-gray-400 text-sm">Total Balance</p>
              <h2 className="text-xl font-bold">$12,540.00</h2>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <DollarSign size={28} className="text-yellow-400 mb-2"/>
              <p className="text-gray-400 text-sm">Pending Balance</p>
              <h2 className="text-xl font-bold">$1,254.00</h2>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <Repeat size={28} className="text-blue-400 mb-2"/>
              <p className="text-gray-400 text-sm">Total Transactions</p>
              <h2 className="text-xl font-bold">2,356</h2>
            </div>

            <div className="bg-[#111827] p-6 rounded-xl border border-gray-800">
              <CreditCard size={28} className="text-green-400 mb-2"/>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <h2 className="text-xl font-bold">$45,780.00</h2>
            </div>

          </div>

          {/* TRANSACTIONS */}
          <div className="bg-[#111827] rounded-xl border border-gray-800 overflow-hidden">

            <div className="flex justify-between items-center px-4 py-4">
              <h2 className="font-semibold">Recent Transactions</h2>

              <button
                onClick={() => setShowAll(!showAll)}
                className="text-indigo-400 text-sm"
              >
                {showAll ? "Show Less" : "View All"}
              </button>
            </div>

            <table className="w-full text-sm">
              <thead className="text-gray-400 bg-[#0f172a]">
                <tr className="h-12 text-center">
                  <th>ID</th>
                  <th>User</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {visibleTransactions.map((t, i) => (
                  <tr key={i} className="border-t border-gray-800 text-center h-14 hover:bg-white/5">
                    <td>{t[0]}</td>
                    <td>{t[1]}</td>
                    <td>{t[2]}</td>
                    <td>{t[3]}</td>
                    <td>{t[4]}</td>
                    <td>
                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-xs">
                        {t[5]}
                      </span>
                    </td>
                    <td>{t[6]}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* FOOTER */}
            <div className="px-4 py-3 border-t border-gray-800 text-sm text-gray-400">
              Showing {visibleTransactions.length} of {transactions.length} transactions
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default BillingPage;