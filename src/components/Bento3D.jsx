import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Bento3D = () => {
  return (
    <div className="min-h-screen bg-white text-[#252443]">

      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3"
            >
              <img
                src="/assests/logo.png"
                alt="Folio"
                className="w-11 h-11 md:w-14 md:h-14 object-contain"
              />

              <span className="text-2xl md:text-3xl font-bold text-black">
                folio.
              </span>
            </Link>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-12 text-gray-500">

              <Link
                to="/#whoarewe"
                className="hover:text-[#6275FF] transition"
              >
                About
              </Link>

              <Link
                to="/work"
                className="text-[#6275FF] font-semibold"
              >
                Work
              </Link>

              <Link
                to="/#whatwedo"
                className="hover:text-[#6275FF] transition"
              >
                Services
              </Link>

              <Link
                to="/#wearehiring"
                className="hover:text-[#6275FF] transition"
              >
                Jobs
              </Link>

              <Link
                to="/#footer"
                className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
              >
                Contact Us
              </Link>

            </div>

          </div>
        </div>
      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="pt-32 pb-20 bg-white">

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          {/* Back */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#6275FF] transition mb-10"
          >
            <span className="text-2xl">←</span>
            <span>Back to Recent Works</span>
          </Link>


          {/* Heading */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div>

              <p className="text-[#6275FF] uppercase tracking-[4px] text-xs md:text-sm font-semibold">
                01. Overview
              </p>

              <h1 className="mt-6 text-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
                Bento 3D
              </h1>

              <h2 className="mt-4 text-black text-2xl sm:text-3xl md:text-4xl font-semibold">
                Illustration
              </h2>

              <p className="mt-7 text-gray-500 leading-8 max-w-xl">
                Agency is a full-service agency, busy designing and building
                beautiful digital products, brands and experiences.
              </p>

            </div>


            {/* Main Image */}
            <div className="flex justify-center">

              <img
                src="/assests/bento-3d-illustration.png"
                alt="Bento 3D Illustration"
                className="
                  w-full
                  max-w-[520px]
                  h-auto
                  object-contain
                "
              />

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          LARGE IMAGE
      ===================================================== */}
      <section className="bg-[#f8f7fc] py-20 lg:py-28">

        <div className="max-w-6xl mx-auto px-6 md:px-12">

          <div className="flex justify-center">

            <img
              src="/assests/work-2.png"
              alt="Bento overview"
              className="
                w-full
                max-w-5xl
                h-auto
                object-contain
              "
            />

          </div>

        </div>

      </section>


      {/* =====================================================
          OVERVIEW CONTENT
      ===================================================== */}
      <section className="bg-white py-20 lg:py-28">

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <div className="flex justify-center">

              <img
                src="/assests/overview 2.png"
                alt="Bento visual"
                className="
                  w-full
                  max-w-xl
                  h-auto
                  object-contain
                "
              />

            </div>


            {/* Content */}
            <div>

              <p className="text-[#6275FF] uppercase tracking-[4px] text-xs font-semibold">
                02. Features
              </p>

              <h2 className="mt-6 text-black text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                The First Fully
              </h2>

              <h2 className="text-black text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Editable 3D Visual
              </h2>

              <h2 className="text-black text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Design System.
              </h2>

              <p className="mt-8 text-gray-500 leading-8">
                Effortlessly combine different elements to create compelling
                compositions that help you tell a better story for landing
                pages, websites, portfolios, presentations and more.
              </p>


              {/* Feature */}
              <div className="mt-10">

                <h3 className="text-black text-xl md:text-2xl font-bold">
                  🔥 Fully Editable
                </h3>

                <p className="mt-3 text-gray-500 leading-7">
                  Every element can be customized and adapted to your own
                  creative direction.
                </p>

              </div>


              <div className="mt-7">

                <h3 className="text-black text-xl md:text-2xl font-bold">
                  ✨ High Resolution
                </h3>

                <p className="mt-3 text-gray-500 leading-7">
                  Create beautiful high-quality compositions for any digital
                  project.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          BY THE NUMBERS
      ===================================================== */}
      <section
        className="relative py-20 lg:py-28 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assests/overview.png')",
        }}
      >

        <div className="absolute inset-0 bg-black/45"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <p className="text-white/70 uppercase tracking-[4px] text-xs">
            03. Highlights
          </p>

          <h2 className="mt-5 text-white text-4xl md:text-5xl lg:text-6xl font-bold">
            By the Numbers.
          </h2>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-28 mt-20">

            {/* 20 */}
            <div>

              <h3 className="text-white text-7xl md:text-8xl lg:text-[120px] font-bold leading-none">
                20
              </h3>

              <p className="mt-5 text-white text-xl font-semibold">
                Pre-build Scenes 🔥
              </p>

              <div className="w-full h-px bg-white/20 my-8"></div>

              <p className="text-white/70 leading-8 max-w-md">
                Bento is the first fully editable 3D visual design system
                with global auto-updateable style guides built right in Figma.
              </p>

            </div>


            {/* 40+ */}
            <div>

              <h3 className="text-white text-7xl md:text-8xl lg:text-[120px] font-bold leading-none">
                40<span className="text-5xl">+</span>
              </h3>

              <p className="mt-5 text-white text-xl font-semibold">
                Scene Objects
              </p>

              <div className="w-full h-px bg-white/20 my-8"></div>

              <p className="text-white/70 leading-8 max-w-md">
                A large collection of editable objects makes it easy to build
                unique compositions in just a few minutes.
              </p>

            </div>

          </div>


          {/* Timeline */}
          <div className="max-w-5xl mx-auto mt-24">

            <div className="relative">

              <div className="absolute top-2 left-0 w-full h-[2px] bg-white/30"></div>

              <div className="relative flex justify-between">

                <span className="w-4 h-4 rounded-full bg-[#6275FF]"></span>

                <span className="w-4 h-4 rounded-full bg-white"></span>

                <span className="w-4 h-4 rounded-full bg-white"></span>

                <span className="w-4 h-4 rounded-full bg-white"></span>

              </div>

              <div className="flex justify-between mt-7">

                <span className="text-white font-semibold">
                  Overview
                </span>

                <span className="text-white font-semibold">
                  Features
                </span>

                <span className="text-white font-semibold">
                  Highlights
                </span>

                <span className="text-white font-semibold">
                  Compatibility
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          VISUAL IDENTITY
      ===================================================== */}
      <section className="bg-white py-20 lg:py-28">

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left */}
            <div>

              <p className="text-[#6275FF] uppercase tracking-[4px] text-xs">
                04. Visual Identity
              </p>

              <h2 className="mt-8 text-black text-5xl md:text-6xl font-semibold">
                Evolving the
              </h2>

              <h1 className="text-black text-6xl md:text-8xl xl:text-[110px] font-bold leading-none">
                look & feel
              </h1>

              <p className="mt-8 text-gray-500 leading-8 max-w-lg">
                Agency is a full-service agency, busy designing and building
                beautiful digital products, brands and experiences.
              </p>

              <div className="mt-14">

                <h3 className="text-[#6275FF] text-7xl md:text-8xl font-bold">
                  80+
                </h3>

                <p className="mt-4 text-black text-2xl font-medium">
                  UI Elements
                </p>

              </div>

            </div>


            {/* Right */}
            <div className="space-y-7">

              <div className="flex items-center gap-6 border border-gray-200 rounded-2xl p-5 shadow-sm">

                <img
                  src="/assests/communication.png"
                  alt=""
                  className="w-24 h-24 object-contain"
                />

                <h3 className="text-black text-lg md:text-xl font-semibold">
                  Auto-updating Global Styleguide
                </h3>

              </div>


              <div className="flex items-center gap-6 border border-gray-200 rounded-2xl p-5 shadow-sm">

                <img
                  src="/assests/icon.png"
                  alt=""
                  className="w-24 h-24 object-contain"
                />

                <h3 className="text-black text-lg md:text-xl font-semibold">
                  Endless applications and use cases
                </h3>

              </div>


              <div className="flex items-center gap-6 border border-gray-200 rounded-2xl p-5 shadow-sm">

                <img
                  src="/assests/interactive.png"
                  alt=""
                  className="w-24 h-24 object-contain"
                />

                <h3 className="text-black text-lg md:text-xl font-semibold">
                  High quality editable elements
                </h3>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          CALL TO ACTION
      ===================================================== */}
      <section
        className="relative min-h-[650px] lg:min-h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage: "url('/assests/call.png')",
        }}
      >

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-20">

          <div className="max-w-xl">

            <p className="text-white/70 uppercase tracking-[4px] text-xs">
              05. Call to Action
            </p>

            <h2 className="mt-6 text-white text-4xl md:text-5xl lg:text-6xl font-semibold">
              Auto-updatable
            </h2>

            <h1 className="mt-2 text-white text-6xl md:text-7xl lg:text-[90px] font-bold leading-none">
              Styleguide
            </h1>

            <button className="mt-10 bg-white text-[#6275FF] px-8 py-4 rounded font-semibold hover:bg-gray-100 transition">
              Download Now
            </button>

          </div>

        </div>

      </section>


      {/* =====================================================
          RECENT WORKS
      ===================================================== */}
      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">

            <div>

              <p className="text-[#6275FF] uppercase tracking-[4px] text-xs">
                06. You may also like
              </p>

              <h2 className="mt-5 text-black text-4xl md:text-5xl lg:text-6xl font-bold">
                Recent Works
              </h2>

              <p className="mt-6 text-gray-500 leading-8 max-w-xl">
                Agency is a full-service agency, busy designing and building
                beautiful digital products, brands and experiences.
              </p>

            </div>

            <Link
              to="/work"
              className="w-14 h-14 rounded-full bg-[#6275FF] flex items-center justify-center text-white text-2xl hover:scale-105 transition"
            >
              →
            </Link>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-16">

            <Link
              to="/work/bento-3d"
              className="group"
            >

              <div className="bg-white rounded-3xl overflow-hidden shadow-lg">

                <img
                  src="/assests/bento-3d-illustration.png"
                  alt="Bento 3D Illustration"
                  className="w-full h-80 object-contain group-hover:scale-105 transition duration-500"
                />

              </div>

              <h3 className="mt-6 text-black text-2xl font-semibold">
                Bento 3D Illustration
              </h3>

            </Link>


            <Link
              to="/work/bento-vol-3"
              className="group"
            >

              <div className="bg-white rounded-3xl overflow-hidden shadow-lg">

                <img
                  src="/assests/bento-vol-3.png"
                  alt="Bento Vol 3"
                  className="w-full h-80 object-contain group-hover:scale-105 transition duration-500"
                />

              </div>

              <h3 className="mt-6 text-black text-2xl font-semibold">
                Bento Vol. 3
              </h3>

            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="bg-white border-t border-gray-200 py-14">

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

          <div className="flex justify-center items-center gap-3">

            <img
              src="/assests/logo.png"
              alt="Folio"
              className="w-12 h-12 object-contain"
            />

            <h2 className="text-3xl font-bold text-black">
              folio.
            </h2>

          </div>

          <p className="max-w-2xl mx-auto text-center text-gray-500 mt-7 leading-7">
            Agency is a full-service agency, busy designing and building
            beautiful digital products, brands, and experiences.
          </p>

          <div className="flex justify-center gap-8 mt-8 text-gray-600">

            <Link to="/#whoarewe">About</Link>

            <Link to="/work">Work</Link>

            <Link to="/#whatwedo">Services</Link>

            <Link to="/#wearehiring">Jobs</Link>

          </div>

          <div className="border-t border-gray-200 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-gray-500 text-sm">
              2020, UI8 LLC
            </p>

            <div className="flex items-center gap-5 text-xl">

              <FaFacebookF className="hover:text-blue-600 cursor-pointer transition" />

              <FaYoutube className="hover:text-red-600 cursor-pointer transition" />

              <FaInstagram className="hover:text-pink-600 cursor-pointer transition" />

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default Bento3D;