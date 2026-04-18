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

const UsersPage = () => {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("support");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTicket, setActiveTicket] = useState(0);
  const [filter, setFilter] = useState("All");
  const [reply, setReply] = useState("");

  const tickets = [
    {
      id: "#TKT-1256",
      user: "jamescole0129",
      title: "VPS not connecting",
      status: "Open",
      messages: [
        { sender: "user", text: "I can't connect to my VPS since morning. Please check.", time: "24/03/2026 10:28" },
        { sender: "admin", text: "We are checking the issue. Please wait.", time: "24/03/2026 10:35" },
        { sender: "admin", text: "The node was down. It is now online. Please check.", time: "24/03/2026 10:45" },
      ],
    },
    {
      id: "#TKT-1255",
      user: "johnsmith92",
      title: "Request IP change",
      status: "In Progress",
      messages: [],
    },
    {
      id: "#TKT-1254",
      user: "alexbrown",
      title: "Refund request",
      status: "Closed",
      messages: [],
    },
    {
      id: "#TKT-1253",
      user: "lucaswilliams",
      title: "Billing problem",
      status: "Open",
      messages: [],
    },
  ];

  const filteredTickets =
    filter === "All"
      ? tickets
      : tickets.filter((t) => t.status === filter);

  const currentTicket = filteredTickets[activeTicket];

  const sendReply = () => {
    if (!reply.trim()) return;

    currentTicket.messages.push({
      sender: "admin",
      text: reply,
      time: new Date().toLocaleString(),
    });

    setReply("");
  };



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

        <h1 className="text-xl font-semibold mb-5">Support Tickets</h1>
          
          <div className="flex h-[calc(100vh-150px)]">

          {/* LEFT PANEL (TICKETS LIST) */}
          <div className="w-1/3 border-r border-gray-800 p-4 overflow-y-auto">

            {/* FILTER */}
            <div className="flex gap-2 mb-4 text-sm">
              {["All", "Open", "In Progress", "Closed"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded ${
                    filter === f ? "bg-indigo-600" : "bg-[#111827]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* TICKETS */}
            {filteredTickets.map((t, i) => (
              <div
                key={i}
                onClick={() => setActiveTicket(i)}
                className={`p-3 mb-3 rounded-lg cursor-pointer ${
                  activeTicket === i ? "bg-indigo-600" : "bg-[#111827]"
                }`}
              >
                <p className="text-sm">{t.id}</p>
                <p className="font-semibold">{t.title}</p>

                <span className={`text-xs px-2 py-1 rounded ${
                  t.status === "Open"
                    ? "bg-green-500/20 text-green-400"
                    : t.status === "In Progress"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-gray-500/20 text-gray-400"
                }`}>
                  {t.status}
                </span>
              </div>
            ))}

          </div>

          {/* RIGHT PANEL (CHAT) */}
          <div className="flex-1 flex flex-col">

            {/* HEADER */}
            {currentTicket && (
              <div className="p-4 border-b border-gray-800">
                <h2 className="font-semibold">{currentTicket.id}</h2>
                <p className="text-gray-400">{currentTicket.title}</p>
              </div>
            )}

            {/* MESSAGES */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">

              {currentTicket?.messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-md p-3 rounded-lg ${
                    m.sender === "admin"
                      ? "bg-indigo-600 ml-auto"
                      : "bg-[#111827]"
                  }`}
                >
                  <p className="text-sm">{m.text}</p>
                  <p className="text-xs text-gray-300 mt-1">{m.time}</p>
                </div>
              ))}

            </div>

            {/* REPLY BOX */}
            <div className="p-4 border-t border-gray-800 flex gap-3">
              <input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Reply..."
                className="flex-1 bg-[#111827] border border-gray-700 rounded-lg px-3 py-2"
              />
              <button
                onClick={sendReply}
                className="bg-indigo-600 px-4 py-2 rounded-lg"
              >
                Send
              </button>
            </div>

          </div>
</div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;