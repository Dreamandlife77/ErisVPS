import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import img1 from "../assets/speed.jpg";
import img2 from "../assets/security.jpg";
import img3 from "../assets/scalibility.jpg";
import img4 from "../assets/cloud.jpg";

const HeroSection = () => {
  const navigate = useNavigate();

  // 🔥 Carousel logic
  const images = [img1, img2, img3, img4];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="container mx-auto px-4 mt-10 lg:mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* LEFT SIDE */}
        <div className="lg:col-span-9 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <h1 className="text-4xl sm:text-6xl lg:text-5xl tracking-wide">
            High Quality Server Hosting
            <span className="block mt-10 bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text lg:text-8xl">
              ErisVPS
            </span>
          </h1>

          <p className="mt-10 text-lg text-neutral-500 max-w-xl">
            Turn your ideas into reality with our high-performance virtual
            machines, offering scalability and reliability for all your projects.
          </p>

          <div className="flex justify-center lg:justify-start my-8">
            {/* ✅ UPDATED BUTTON */}
            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-4 mx-3 rounded-md text-white hover:opacity-90 transition"
            >
              Join Us Now
            </button>

            <a onClick={() => navigate("/privacy")} className="py-3 px-4 mx-3 rounded-md border">
              Privacy Policy
            </a>
          </div>

          {/* OPTIONAL CAROUSEL DISPLAY (if you want to show it) */}
          {/* 
          <div className="mt-6 w-full max-w-xl">
            <img
              src={images[currentIndex]}
              alt="carousel"
              className="rounded-xl w-full h-64 object-cover transition-all duration-500"
            />
          </div>
          */}

        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-3 flex justify-center">
          <div className="bg-white/70 text-black rounded-md shadow-md p-5 w-full max-w-xs">   
            
            {/* Header */}
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-green-500 text-3xl">★</span>
              <h3 className="font-semibold text-lg">Trustpilot</h3>
            </div>

            {/* Stars */}
            <div className="flex mb-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-green-500 w-9 h-7 flex items-center justify-center mr-1"
                >
                  <span className="text-white text-xs">★</span>
                </div>
              ))}

              {/* Half Star */}
              <div className="relative w-9 h-7 flex items-center justify-center">
                <div className="absolute left-0 top-0 w-1/2 h-full bg-green-500"></div>
                <div className="absolute right-0 top-0 w-1/2 h-full bg-gray-300"></div>
                <span className="relative text-white text-xs">★</span>
              </div>
            </div>

            <p className="text-sm text-gray-700">
              Rated <span className="font-semibold">4.7</span> out of 5
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroSection;