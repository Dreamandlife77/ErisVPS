import { Menu } from "lucide-react";
import { useState, useRef, useEffect } from "react";

import enFlag from "../assets/flags/en.png";
import plFlag from "../assets/flags/pl.png";

const Topbar = ({ sidebarOpen, setSidebarOpen }) => {
  const [language, setLanguage] = useState("en");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const languages = {
    en: { label: "English", flag: enFlag },
    pl: { label: "Polski", flag: plFlag },
  };

  // close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-800 text-white">
      
      {/* LEFT */}
      <button onClick={() => setSidebarOpen(!sidebarOpen)}>
        <Menu />
      </button>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        
        {/* BALANCE */}
        <div className="text-gray-400">0.00 wPLN</div>

        {/* CUSTOM LANGUAGE DROPDOWN */}
        <div className="relative" ref={dropdownRef}>
          
          {/* SELECT BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 bg-[#0b1220] border border-gray-700 px-3 py-1 rounded-md cursor-pointer hover:bg-white/5"
          >
            <img
              src={languages[language].flag}
              alt=""
              className="w-5 h-5 rounded-sm"
            />
            <span>{languages[language].label}</span>
          </button>

          {/* DROPDOWN LIST */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-[#0b1220] border border-gray-700 rounded-md shadow-lg z-50">
              
              {Object.entries(languages).map(([key, lang]) => (
                <div
                  key={key}
                  onClick={() => {
                    setLanguage(key);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-white/5"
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
      </div>
    </div>
  );
};

export default Topbar;