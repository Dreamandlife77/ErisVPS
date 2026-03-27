import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import Workflow from "../components/Workflow";
import Pricing from "../components/Pricing";
import Footer from "../components/footer";

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">

      {/* 🌌 Space Gradient Background */}
      <div className="absolute inset-0 animate-gradient bg-[length:200%_200%] bg-gradient-to-br from-black via-indigo-950 to-purple-950"></div>

      {/* 🌌 Glow Blob 1 (Purple Nebula) */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full animate-blob"></div>

      {/* 🌌 Glow Blob 2 (Blue Nebula) */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600 opacity-20 blur-3xl rounded-full animate-blob animation-delay-2000"></div>

      {/* 🌌 Glow Blob 3 (Center Light) */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-indigo-500 opacity-10 blur-3xl rounded-full animate-blob animation-delay-4000 transform -translate-x-1/2 -translate-y-1/2"></div>

      {/* ✨ Stars (tiny dots effect) */}
      <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:30px_30px] opacity-10"></div>

      {/* CONTENT */}
      <div className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <Workflow />
        <Pricing />
      </div>

    </div>
  );
};

export default Home;