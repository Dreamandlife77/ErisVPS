import React, { useEffect } from "react";
import "./index.css";
import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "./layouts/mainlayout.jsx";
import DashboardLayout from "./layouts/dashboardlayout.jsx";
import AdminDashboard from "./admin/dashboard.jsx";
import UsersPage from "./admin/users.jsx";
import VpsServices from "./admin/vps-services.jsx";
import Orders from "./admin/orders.jsx";
import Billing from "./admin/billing.jsx";
import Supporttickets from "./admin/supporttickets.jsx";




import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Contact from "./pages/contact.jsx";
import About from "./pages/about.jsx";
import Privacy from "./pages/privacy.jsx";
import Plans from "./pages/plans.jsx";
import Cart from "./cart/cart.jsx";
import Profile from "./pages/profile.jsx";

import Dashboard from "./dashboard/dashboardLogin.jsx";
import Account from "./dashboard/account.jsx";
import Services from "./dashboard/services.jsx";
import Store from "./dashboard/store.jsx";
import Wallet from "./dashboard/wallet.jsx";
import Support from "./dashboard/support.jsx";
import Documentation from "./dashboard/documentation.jsx";
import Discord from "./dashboard/discord.jsx";

import ErrorPage from "./error-page";
import ForbidenPage from "./forbiden-page.jsx";

import EmailVerificationPage from "./pages/EmailVerificationPage.jsx";
import ForgotPasswordPage from "./pages/ForgotPasswordPage.jsx";
import ResetPasswordPage from "./pages/ResetPasswordPage.jsx";

import ClientArea from "./clientArea/clientArea.jsx";
import ServiceDashboard from "./clientArea/serviceDashboard.jsx";
import ServiceInformation from "./clientArea/serviceInformation.jsx";

import { Toaster } from "react-hot-toast";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

import {
  useAuthStore,
  useAdminStore,
  useManageStore,
} from "./store/authStore.js";

import LoadingSpinner from "./components/LoadingSpinner.jsx";


// ---------------- PROTECTED ROUTES ----------------

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!user.isVerified) return <Navigate to="/verify-email" replace />;

  return children;
};


// ---------------- APP ----------------

function App() {
  const { isCheckingAuth, checkAuth } = useAuthStore();
  const { isCheckingAuthEmployee, checkAuthEmployee } = useAdminStore();
  const { manageSubscription } = useManageStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    checkAuthEmployee();
  }, [checkAuthEmployee]);

  useEffect(() => {
    manageSubscription();
  }, [manageSubscription]);

  if (isCheckingAuth || isCheckingAuthEmployee) {
    return <LoadingSpinner />;
  }

  const options = {
    "client-id": "YOUR_PAYPAL_CLIENT_ID",
    currency: "USD",
  };

  return (
    <PayPalScriptProvider options={options}>
      <Routes>

        {/* 🌍 MAIN WEBSITE (WITH NAVBAR) */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 📊 DASHBOARD (NO NAVBAR) */}
        <Route element={<DashboardLayout />}>
          <Route path="/account" element={<Account />} />
          <Route path="/services" element={<Services />} />
          <Route path="/store" element={<Store />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/support" element={<Support />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/discord" element={<Discord />} />
        </Route>

        {/* 🛠 ADMIN PANEL */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />  
        <Route path="/admin/users" element={<UsersPage />} />
        <Route path="/admin/vps-services" element={<VpsServices />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/billing" element={<Billing />} />
        <Route path="/admin/supporttickets" element={<Supporttickets />} />

        {/* 🔐 AUTH / SYSTEM */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forbiden" element={<ForbidenPage />} />

        <Route path="/verify-email" element={<EmailVerificationPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

        {/* 💳 CLIENT AREA */}
        <Route
          path="/clientArea"
          element={
            <ProtectedRoute>
              <ClientArea />
            </ProtectedRoute>
          }
        />

        <Route
          path="/service-dashboard"
          element={
            <ProtectedRoute>
              <ServiceDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/service-information"
          element={
            <ProtectedRoute>
              <ServiceInformation />
            </ProtectedRoute>
          }
        />

        {/* ❌ ERROR */}
        <Route path="*" element={<ErrorPage />} />

      </Routes>

      <Toaster />
    </PayPalScriptProvider>
  );
}

export default App;