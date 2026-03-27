import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { navItems } from "../constants/constants";
import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { useAuthStore } from "../store/authStore";
import erisLogo from "../assets/erisLogo.png";

const Navbar = () => {
  const navigate = useNavigate(); // ✅ ADD

  const [isAdmin, setIsAdmin] = useState(false);
  const { isAuthenticated, user, checkActiveSubscription, haveSubscription } =
    useAuthStore();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavBar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  useEffect(() => {
    if (isAuthenticated) {
      checkActiveSubscription(user._id);
    }
  }, [isAuthenticated]);

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg bg-[#231647] border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <div className="flex items-center flex-shrink-0">
            <button
              onClick={() => navigate("/")}
              className="flex items-center space-x-2 text-xl tracking-tight"
            >
              <img
                src={erisLogo}
                alt="logo"
                className="h-8 w-auto object-contain"
              />
              <span>ErisVPS</span>
            </button>
          </div>

          {/* NAV ITEMS */}
          <ul className="hidden lg:flex ml-15 space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => navigate(item.href)}
                  className="hover:text-orange-400"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* AUTH SECTION */}
          {isAuthenticated ? (
            <div className="flex space-x-6">
              <Popover>
                <PopoverButton className="py-2 px-3 border rounded-md text-sm font-semibold text-white">
                  {user.name} ⌄
                </PopoverButton>

                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 translate-y-1"
                  enterTo="opacity-100 translate-y-5"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-5"
                  leaveTo="opacity-0 translate-y-1"
                >
                  <PopoverPanel className="divide-y divide-white rounded-xl bg-neutral-900 text-sm">
                    <div className="p-5">

                      <button
                        onClick={() => navigate("/profile")}
                        className="block w-full text-left rounded-lg py-2 px-3 hover:bg-white/5"
                      >
                        <p className="font-semibold text-white">Profile</p>
                        <p className="text-white/50 text-xs">
                          See your profile and settings.
                        </p>
                      </button>

                      <button
                        onClick={() => navigate("/cart")}
                        className="block w-full text-left rounded-lg py-2 px-3 hover:bg-white/5"
                      >
                        <p className="font-semibold text-white">Cart</p>
                        <p className="text-white/50 text-xs">
                          See your shopping cart.
                        </p>
                      </button>

                      {haveSubscription && (
                        <button
                          onClick={() => navigate("/clientArea")}
                          className="block w-full text-left rounded-lg py-2 px-3 hover:bg-white/5"
                        >
                          <p className="font-semibold text-white">
                            Client Dashboard
                          </p>
                          <p className="text-white/50 text-xs">
                            Manage your subscription.
                          </p>
                        </button>
                      )}
                    </div>
                  </PopoverPanel>
                </Transition>
              </Popover>
            </div>
          ) : (
            <div>
              <button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 mx-3 rounded-md"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/register")}
                className="py-2 px-3 rounded-md border"
              >
                Register
              </button>
            </div>
          )}

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavBar}>
              {mobileDrawerOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col items-center lg:hidden">
            <ul>
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <button onClick={() => navigate(item.href)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;