import React from "react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="rounded-lg shadow bg-[#231647]">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">

        <div className="sm:flex sm:items-center sm:justify-between">

          {/* LOGO */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center mb-4 sm:mb-0 space-x-3"
          >
            <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">
              ErisVPS
            </span>
          </button>

          {/* LINKS */}
          <ul className="flex flex-wrap items-center mb-6 text-sm font-semibold text-white sm:mb-0">
            
            <li>
              <button
                onClick={() => navigate("/about")}
                className="hover:underline me-4 md:me-6"
              >
                About
              </button>
            </li>

            <li>
              <button
                onClick={() => navigate("/privacy")}
                className="hover:underline me-4 md:me-6"
              >
                Privacy Policy
              </button>
            </li>

            <li>
              <button
                onClick={() => navigate("/contact")}
                className="hover:underline"
              >
                Contact
              </button>
            </li>

          </ul>
        </div>

        <hr className="my-6 border-[#F8EDFF] sm:mx-auto lg:my-8" />

        {/* COPYRIGHT */}
        <span className="font-semibold text-white block text-sm sm:text-center">
          <button
            onClick={() => navigate("/")}
            className="hover:underline"
          >
            © 2026 ErisVPS™. All Rights Reserved.
          </button>
        </span>

      </div>
    </footer>
  );
};

export default Footer;