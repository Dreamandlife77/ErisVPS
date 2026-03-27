import React from "react";
import Footer from "../components/footer";
import img1 from "../assets/security.jpg";
import img2 from "../assets/speed.jpg";
import img3 from "../assets/scalibility.jpg";
import img4 from "../assets/cloud.jpg";

const About = () => {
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
      <div className="relative z-10 container mx-auto px-6 py-20 space-y-28">

        {/* TITLE */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
          About Us
        </h1>

        {/* SECTION 1 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
                ErisVPS
              </span>
            </h2>
            <p className="text-lg text-neutral-400">
             At ErisVPS, we provide high-performance hosting and virtual machines designed to meet the needs of both individuals and businesses. Our platform is built with a strong focus on speed, reliability, and simplicity, ensuring that users can deploy and manage their servers effortlessly. We leverage modern infrastructure to deliver consistent performance and minimal downtime. Whether you're launching a small project or running a large-scale application, we ensure your hosting experience is smooth and efficient.
            </p>
          </div>

          <img
            src={img1}
            alt=""
            className="w-full max-w-md mx-auto rounded-xl border border-white/10 shadow-lg"
          />
        </div>

        {/* SECTION 2 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src={img2}
            alt=""
            className="w-full max-w-md mx-auto rounded-xl border border-white/10 shadow-lg"
          />

          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">Our Vision</h2>
            <p className="text-lg text-neutral-400">
              Our vision is to simplify hosting and make powerful infrastructure accessible to everyone, regardless of technical expertise. We believe that advanced cloud solutions should not be complicated or overwhelming. By focusing on a user-friendly experience, we remove barriers and empower users to take full control of their environments. Our goal is to create a platform where innovation and accessibility go hand in hand.
            </p>
          </div>
        </div>

        {/* SECTION 3 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">Our Journey</h2>
            <p className="text-lg text-neutral-400">
              ErisVPS began as a solo project driven by a passion for building better hosting solutions. From the very beginning, the focus has been on combining innovation with performance to create a modern and reliable platform. Every feature has been carefully designed and implemented with attention to detail and user needs. This journey reflects a commitment to continuous improvement and delivering real value to users.
            </p>
          </div>

          <img
            src={img3}
            alt=""
            className="w-full max-w-md mx-auto rounded-xl border border-white/10 shadow-lg"
          />
        </div>

        {/* SECTION 4 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <img
            src={img4}
            alt=""
            className="w-full max-w-md mx-auto rounded-xl border border-white/10 shadow-lg"
          />

          <div>
            <h2 className="text-3xl lg:text-4xl mb-6">Join Us</h2>
            <p className="text-lg text-neutral-400">
              Whether you're working on a personal project or scaling a business, ErisVPS is built to support your growth. Our platform enables you to build faster, scale easier, and manage your infrastructure with confidence. We continuously improve our services to keep up with evolving technology and user expectations. Join us and experience a smarter, more efficient way to handle hosting.
            </p>

            <p className="mt-6 text-neutral-500">
              Let’s build the future of hosting 🚀
            </p>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="mt-24">
          <h2 className="text-3xl lg:text-4xl text-center mb-12">
            Why choose us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl text-center">
              <div className="mx-auto mb-4 h-12 w-12 flex items-center justify-center bg-neutral-900 text-orange-500 rounded-full">
                <i className="fa-duotone fa-user"></i>
              </div>
              <h5 className="text-xl mb-3">User-Centric Design</h5>
              <p className="text-neutral-400">
                Simple and intuitive interface for everyone.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl text-center">
              <div className="mx-auto mb-4 h-12 w-12 flex items-center justify-center bg-neutral-900 text-orange-500 rounded-full">
                <i className="fa-duotone fa-gauge-circle-bolt"></i>
              </div>
              <h5 className="text-xl mb-3">Speed & Reliability</h5>
              <p className="text-neutral-400">
                High uptime and fast performance servers.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-xl text-center">
              <div className="mx-auto mb-4 h-12 w-12 flex items-center justify-center bg-neutral-900 text-orange-500 rounded-full">
                <i className="fa-duotone fa-people-arrows"></i>
              </div>
              <h5 className="text-xl mb-3">Affordable Pricing</h5>
              <p className="text-neutral-400">
                Premium services at accessible pricing.
              </p>
            </div>

          </div>
        </div>

      </div>
    <Footer />
    </div>
  );
};

export default About;