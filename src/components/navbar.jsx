import React, { useState, useEffect, useRef } from "react";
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

// ✅ FLAG IMPORTS
import enFlag from "../assets/flags/en.png";
import plFlag from "../assets/flags/pl.png";

const Navbar = () => {
  const navigate = useNavigate();

  const [isAdmin, setIsAdmin] = useState(false);
  const { isAuthenticated, user, checkActiveSubscription } = useAuthStore();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // ✅ LANGUAGE STATE
  const [language, setLanguage] = useState("en");
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef();

  const languages = {
    en: { label: "English", flag: enFlag },
    pl: { label: "Polski", flag: plFlag },
  };

  const toggleNavBar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  useEffect(() => {
    if (isAuthenticated) {
      checkActiveSubscription(user._id);
    }
  }, [isAuthenticated]);

  // ✅ CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 relative">

            {/* 🌍 LANGUAGE DROPDOWN */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-2 py-2 px-3 rounded-md border border-neutral-600 cursor-pointer hover:bg-white/10"
              >
                <img
                  src={languages[language].flag}
                  alt="flag"
                  className="w-5 h-5 rounded-sm"
                />
                <span className="hidden sm:inline">
                  {languages[language].label}
                </span>
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-neutral-900 border border-neutral-700 rounded-md shadow-lg z-50">
                  {Object.entries(languages).map(([key, lang]) => (
                    <div
                      key={key}
                      onClick={() => {
                        setLanguage(key);
                        setLangOpen(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-white/10"
                    >
                      <img
                        src={lang.flag}
                        alt=""
                        className="w-5 h-5 rounded-sm"
                      />
                      <span>{lang.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LOGIN */}
            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md"
            >
              Login
            </button>

            {/* REGISTER */}
            <button
              onClick={() => navigate("/register")}
              className="py-2 px-3 rounded-md border"
            >
              Register
            </button>
          </div>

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