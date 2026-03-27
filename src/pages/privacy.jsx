import React from "react";

const Privacy = () => {
  return (
    <div className="min-h-screen relative overflow-hidden text-white px-6 py-20">

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 animate-gradient bg-[length:200%_200%] bg-gradient-to-br from-black via-indigo-950 to-purple-950"></div>

      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600 opacity-20 blur-3xl rounded-full animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600 opacity-20 blur-3xl rounded-full animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-indigo-500 opacity-10 blur-3xl rounded-full animate-blob animation-delay-4000 transform -translate-x-1/2 -translate-y-1/2"></div>

      <div className="absolute inset-0 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:30px_30px] opacity-10"></div>

      {/* CONTENT */}
      <div className="relative max-w-5xl mx-auto">

        {/* TITLE */}
        <h1 className="text-5xl md:text-6xl text-center mb-16">
          Privacy{" "}
          <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
            Policy
          </span>
        </h1>

        <div className="text-left space-y-10">

          {/* INTRO */}
          <div>
            <h2 className="text-3xl mb-4">Introduction</h2>
            <p className="text-neutral-300">
              Welcome to ErisVPS! Your privacy is important to us. This Privacy
              Policy explains how we collect, use, disclose, and protect your
              information when you use our services.
            </p>
          </div>

          {/* INFO */}
          <div>
            <h2 className="text-3xl mb-4">Information We Collect</h2>

            <h3 className="text-xl mt-4">Personal Information</h3>
            <ul className="list-disc ml-6 text-neutral-300 mt-2">
              <li>Name</li>
              <li>Email Address</li>
              <li>Payment Information</li>
              <li>Contact Details</li>
            </ul>

            <h3 className="text-xl mt-6">Usage Information</h3>
            <ul className="list-disc ml-6 text-neutral-300 mt-2">
              <li>IP Address</li>
              <li>Browser Type</li>
              <li>Pages Visited</li>
              <li>Time spent on each page</li>
            </ul>
          </div>

          {/* USAGE */}
          <div>
            <h2 className="text-3xl mb-4">How We Use Your Information</h2>
            <ul className="list-disc ml-6 text-neutral-300">
              <li>Provide and maintain our services</li>
              <li>Process payments</li>
              <li>Improve user experience</li>
              <li>Send updates and promotions</li>
              <li>Comply with legal obligations</li>
            </ul>
          </div>

          {/* SHARING */}
          <div>
            <h2 className="text-3xl mb-4">Sharing Your Information</h2>
            <ul className="list-disc ml-6 text-neutral-300">
              <li>Service providers</li>
              <li>Legal authorities if required</li>
            </ul>
          </div>

          {/* SECURITY */}
          <div>
            <h2 className="text-3xl mb-4">Security</h2>
            <p className="text-neutral-300">
              We use security measures to protect your data, but cannot guarantee
              100% safety.
            </p>
          </div>

          {/* RIGHTS */}
          <div>
            <h2 className="text-3xl mb-4">Your Rights</h2>
            <p className="text-neutral-300">
              You can access, update, or delete your personal data anytime.
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="text-3xl mb-4">Contact</h2>
            <ul className="list-disc ml-6 text-neutral-300">
              <li>Email: cloudshpere@cloudshpere.com</li>
              <li>Address: Example Street, Porto</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Privacy;