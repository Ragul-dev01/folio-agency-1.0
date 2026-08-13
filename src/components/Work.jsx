import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { FiDownload } from "react-icons/fi";

const Work = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* =========================================================
          NAVBAR
      ========================================================= */}

      <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">

        <div className="flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-20 py-4 md:py-5">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/assests/logo.png"
              alt="Folio Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain"
            />

            <h1 className="text-black text-2xl sm:text-3xl md:text-4xl font-bold">
              folio.
            </h1>
          </Link>


          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12 xl:space-x-14">

            <Link
              to="/#whoarewe"
              className="text-gray-500 hover:text-black transition"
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
              className="text-gray-500 hover:text-black transition"
            >
              Services
            </Link>

            <Link
              to="/#wearehiring"
              className="text-gray-500 hover:text-black transition"
            >
              <span className="flex items-center gap-2">
                Jobs

                <span className="w-5 h-5 rounded-full bg-[#6275FF] text-white text-xs flex items-center justify-center">
                  2
                </span>
              </span>
            </Link>

            <Link
              to="/#footer"
              className="bg-black text-white px-5 lg:px-6 py-2.5 rounded hover:bg-gray-800 transition"
            >
              Contact Us
            </Link>

          </div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-7 h-7 text-black"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

        </div>


        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-[500px]" : "max-h-0"
          }`}
          style={{
            backgroundImage: "url('/assests/overview.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          <div className="bg-[#171735]/90 px-6 py-8">

            <div className="flex flex-col space-y-6 text-white text-lg font-medium">

              <Link
                to="/work"
                onClick={() => setMenuOpen(false)}
                className="text-white"
              >
                Work
              </Link>

              <Link
                to="/#whoarewe"
                onClick={() => setMenuOpen(false)}
                className="text-white/50"
              >
                About
              </Link>

              <Link
                to="/#whatwedo"
                onClick={() => setMenuOpen(false)}
                className="text-white/50"
              >
                Services
              </Link>

              <Link
                to="/#wearehiring"
                onClick={() => setMenuOpen(false)}
                className="text-white/50"
              >
                Jobs
              </Link>

            </div>


            {/* Social Icons */}
            <div className="flex gap-4 mt-10">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-600 transition"
              >
                <FaFacebookF className="text-white" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-red-600 transition"
              >
                <FaYoutube className="text-white" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-pink-600 transition"
              >
                <FaInstagram className="text-white" />
              </a>

            </div>

          </div>

        </div>

      </nav>


      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 lg:pb-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-center">

            {/* LEFT */}
            <div>

              {/* Arrow */}
              <button
                className="
                  w-12
                  h-12
                  sm:w-14
                  sm:h-14
                  rounded-full
                  border
                  border-gray-300
                  flex
                  items-center
                  justify-center
                  hover:bg-gray-100
                  transition
                "
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>


              {/* Featured */}
              <div className="mt-8 sm:mt-10 inline-block">

                <span
                  className="
                    px-5
                    py-2.5
                    sm:px-6
                    sm:py-3
                    rounded-full
                    bg-orange-300
                    text-white
                    font-semibold
                    text-xs
                    sm:text-sm
                  "
                >
                  Featured Product
                </span>

              </div>


              {/* Heading */}
              <h1
                className="
                  mt-7
                  sm:mt-8
                  text-black
                  text-5xl
                  sm:text-6xl
                  md:text-7xl
                  lg:text-8xl
                  font-bold
                  leading-none
                "
              >
                Bento.
              </h1>


              <h2
                className="
                  mt-5
                  sm:mt-6
                  text-black
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-semibold
                  leading-tight
                "
              >
                Drag & Drop 3D Visual
              </h2>

              <h2
                className="
                  mt-2
                  text-black
                  text-2xl
                  sm:text-3xl
                  md:text-4xl
                  font-semibold
                  leading-tight
                "
              >
                Design System
              </h2>


              {/* Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mt-10 sm:mt-14">

                {/* Card 1 */}
                <div
                  className="
                    bg-white
                    border
                    border-gray-200
                    rounded-3xl
                    shadow-sm
                    hover:shadow-xl
                    transition-all
                    duration-300
                    p-5
                    sm:p-6
                  "
                >

                  <img
                    src="/assests/emoji.jpg"
                    alt="Global Digital"
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                  />

                  <h3 className="mt-6 sm:mt-8 text-purple-800 text-lg sm:text-xl font-bold">
                    Global Digital
                  </h3>

                  <p className="mt-2 text-purple-900 text-base sm:text-lg">
                    Agency of Record
                  </p>

                </div>


                {/* Card 2 */}
                <div
                  className="
                    bg-white
                    border
                    border-gray-200
                    rounded-3xl
                    shadow-sm
                    hover:shadow-xl
                    transition-all
                    duration-300
                    p-5
                    sm:p-6
                  "
                >

                  <img
                    src="/assests/inc.jpg"
                    alt="Digital Marketing"
                    className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                  />

                  <h3 className="mt-6 sm:mt-8 text-purple-900 text-lg sm:text-xl font-bold">
                    5 Years of Digital
                  </h3>

                  <p className="mt-2 text-purple-900 text-base sm:text-lg">
                    Marketing Excellence
                  </p>

                </div>

              </div>

            </div>


            {/* RIGHT IMAGE */}
            <div className="flex justify-center mt-8 lg:mt-0">

              <img
                src="/assests/work.png"
                alt="Bento Design"
                className="
                  w-full
                  max-w-[300px]
                  sm:max-w-[400px]
                  md:max-w-[500px]
                  lg:max-w-[620px]
                  xl:max-w-[680px]
                  h-auto
                  object-contain
                  select-none
                "
              />

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          OVERVIEW
      ========================================================= */}

      <section className="bg-white py-16 sm:py-20 lg:py-28">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* IMAGE */}
            <div className="flex justify-center">

              <img
                src="/assests/work-2.png"
                alt="Overview"
                className="
                  w-full
                  max-w-[300px]
                  sm:max-w-[420px]
                  md:max-w-[520px]
                  lg:max-w-[600px]
                  xl:max-w-[680px]
                  h-auto
                  object-contain
                "
              />

            </div>


            {/* CONTENT */}
            <div>

              <p className="text-xs sm:text-sm font-semibold tracking-[3px] uppercase text-black mb-5">
                01. Overview
              </p>

              <h2 className="text-black font-bold leading-tight text-4xl sm:text-5xl md:text-6xl">
                The First Fully
              </h2>

              <h2 className="text-black font-bold leading-tight text-4xl sm:text-5xl md:text-6xl mt-2">
                Editable 3D Visual
              </h2>

              <h2 className="text-black font-bold leading-tight text-4xl sm:text-5xl md:text-6xl mt-2">
                Design System.
              </h2>


              <p className="text-gray-500 text-base leading-7 sm:leading-8 mt-7 sm:mt-8">
                Effortlessly different elements to create compelling
                compositions that will surely help you tell a better story
                for your landing pages, websites, portfolios,
                presentations and more in just a matter of minutes.
              </p>


              <div className="mt-7 sm:mt-8 space-y-2">

                <h3 className="font-bold text-xl sm:text-2xl text-black">
                  🔥 The number of applications
                </h3>

                <h3 className="font-bold text-xl sm:text-2xl text-black">
                  and use cases is nearly endless.
                </h3>

              </div>


              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-10">

                <div
                  className="
                    bg-white
                    rounded-3xl
                    shadow-lg
                    border
                    border-gray-200
                    p-4
                    sm:p-6
                  "
                >

                  <img
                    src="/assests/interactive.png"
                    alt="Fully Editable"
                    className="w-full h-28 sm:h-36 object-contain"
                  />

                  <h4 className="mt-4 sm:mt-6 text-base sm:text-xl font-bold text-[#0A2458] text-center">
                    Fully Editable
                  </h4>

                </div>


                <div
                  className="
                    bg-white
                    rounded-3xl
                    shadow-lg
                    border
                    border-gray-200
                    p-4
                    sm:p-6
                  "
                >

                  <img
                    src="/assests/communication.png"
                    alt="High Resolution"
                    className="w-full h-28 sm:h-36 object-contain"
                  />

                  <h4 className="mt-4 sm:mt-6 text-base sm:text-xl font-bold text-[#0A2458] text-center">
                    High Resolution
                  </h4>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          BY THE NUMBERS
      ========================================================= */}

      <section
        className="
          relative
          overflow-hidden
          py-16
          sm:py-20
          lg:py-28
        "
        style={{
          backgroundImage: "url('/assests/overview.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10">

          <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

            {/* Heading */}
            <div className="mb-16 sm:mb-20 lg:mb-24">

              <div className="flex items-center gap-3 sm:gap-4">

                <img
                  src="/assests/logo-2.png"
                  alt=""
                  className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                />

                <p className="uppercase tracking-[3px] sm:tracking-[4px] text-xs text-white/70">
                  02.
                </p>

                <p className="text-white text-xs sm:text-sm">
                  Folio Agency
                </p>

              </div>


              <h2
                className="
                  mt-5
                  text-white
                  font-bold
                  leading-none
                  text-4xl
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                By the Numbers.
              </h2>

            </div>


            {/* Statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-36">

              {/* LEFT */}
              <div>

                <h1
                  className="
                    text-white
                    font-bold
                    leading-none
                    text-7xl
                    sm:text-8xl
                    lg:text-[120px]
                  "
                >
                  20
                </h1>

                <p className="mt-5 text-white font-semibold text-lg sm:text-xl">
                  Pre-build Scenes 🔥
                </p>

                <div className="w-full h-px bg-white/20 my-7 sm:my-8"></div>

                <p className="text-white/70 leading-7 sm:leading-8 text-sm sm:text-base max-w-sm">
                  Bento is the first fully editable, 3D visual design system
                  with global auto-updateable style guides built right in Figma.
                </p>

                <button
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    bg-[#6275FF]
                    text-white
                    px-5
                    sm:px-6
                    py-3
                    rounded-lg
                    font-semibold
                    hover:bg-purple-700
                    transition
                    shadow-lg
                  "
                >
                  <FiDownload className="text-lg" />
                  <span>Download</span>
                </button>

              </div>


              {/* RIGHT */}
              <div>

                <h1
                  className="
                    text-white
                    font-bold
                    leading-none
                    text-7xl
                    sm:text-8xl
                    lg:text-[120px]
                  "
                >
                  40
                  <sup className="text-3xl sm:text-4xl">+</sup>
                </h1>

                <p className="mt-5 text-white font-semibold text-lg sm:text-xl">
                  Scene Objects
                </p>

                <div className="w-full h-px bg-white/20 my-7 sm:my-8"></div>

                <p className="text-white/70 leading-7 sm:leading-8 text-sm sm:text-base max-w-sm">
                  Bento is the first fully editable, 3D visual design system
                  with global auto-updateable style guides built right in Figma.
                </p>

                <button
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    bg-[#6275FF]
                    text-white
                    px-5
                    sm:px-6
                    py-3
                    rounded-lg
                    font-semibold
                    hover:bg-purple-700
                    transition
                    shadow-lg
                  "
                >
                  <FiDownload className="text-lg" />
                  <span>Download</span>
                </button>

              </div>

            </div>

          </div>


          {/* Timeline */}
          <div className="max-w-5xl mx-auto px-5 sm:px-8 mt-20 sm:mt-28">

            <div className="relative overflow-x-auto pb-4">

              <div className="min-w-[600px]">

                <div
                  className="
                    absolute
                    top-2
                    left-5
                    right-5
                    h-[2px]
                    bg-white/30
                  "
                ></div>

                <div className="relative flex justify-between px-5">

                  <div className="w-4 h-4 rounded-full bg-[#6275FF]"></div>

                  <div className="w-4 h-4 rounded-full bg-white"></div>

                  <div className="w-4 h-4 rounded-full bg-white"></div>

                  <div className="w-4 h-4 rounded-full bg-white"></div>

                </div>

                <div className="flex justify-between mt-7 px-5">

                  <h4 className="text-white font-semibold text-sm sm:text-lg">
                    Overview
                  </h4>

                  <h4 className="text-white font-semibold text-sm sm:text-lg">
                    Features
                  </h4>

                  <h4 className="text-white font-semibold text-sm sm:text-lg">
                    Highlights
                  </h4>

                  <h4 className="text-white font-semibold text-sm sm:text-lg">
                    Compatibility
                  </h4>

                </div>

              </div>

            </div>

          </div>


          {/* Image */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 mt-16 sm:mt-20">

            <div className="flex justify-center">

              <img
                src="/assests/overview 2.png"
                alt="Overview"
                className="
                  w-full
                  sm:w-[90%]
                  md:w-[70%]
                  lg:w-[60%]
                  xl:w-[50%]
                  h-auto
                  object-contain
                  rounded-3xl
                  select-none
                "
              />

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          VISUAL IDENTITY
      ========================================================= */}

      <section className="bg-white py-16 sm:py-20 lg:py-28 px-5 sm:px-8 md:px-12 lg:px-20">

        <div
          className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-12
            lg:gap-16
          "
        >

          {/* LEFT */}
          <div>

            <p className="text-[#6275FF] uppercase tracking-[3px] sm:tracking-[4px] text-xs">
              03 Visual Identity
            </p>


            <h2
              className="
                mt-7
                text-black
                text-4xl
                sm:text-5xl
                md:text-6xl
                xl:text-7xl
                font-semibold
              "
            >
              Evolving the
            </h2>


            <h1
              className="
                text-black
                text-6xl
                sm:text-7xl
                md:text-8xl
                xl:text-[120px]
                font-bold
                leading-none
              "
            >
              look & feel
            </h1>


            <p className="mt-7 sm:mt-8 text-[#1F1D47] leading-7 sm:leading-8 max-w-lg">
              Agency is a full-service agency, busy designing and building
              beautiful digital products, brands and experiences.
            </p>


            <div className="mt-12 sm:mt-14">

              <h1
                className="
                  text-[#6275FF]
                  text-6xl
                  sm:text-7xl
                  md:text-8xl
                  font-bold
                "
              >
                80+
              </h1>

              <p className="mt-4 text-black text-xl sm:text-2xl font-medium">
                UI Elements
              </p>

            </div>

          </div>


          {/* RIGHT CARDS */}
          <div className="space-y-5 sm:space-y-8">

            {/* CARD 1 */}
            <div
              className="
                flex
                items-center
                gap-4
                sm:gap-6
                border
                border-gray-200
                rounded-2xl
                p-4
                sm:p-5
                bg-white
                shadow-sm
              "
            >

              <img
                src="/assests/communication.png"
                alt=""
                className="w-20 h-20 sm:w-32 sm:h-28 rounded-xl object-contain shrink-0"
              />

              <h3 className="text-black text-base sm:text-xl font-semibold">
                Auto-updating Global Styleguide
              </h3>

            </div>


            {/* CARD 2 */}
            <div
              className="
                flex
                items-center
                gap-4
                sm:gap-6
                border
                border-gray-200
                rounded-2xl
                p-4
                sm:p-5
                bg-white
                shadow-sm
              "
            >

              <img
                src="/assests/icon.png"
                alt=""
                className="w-20 h-20 sm:w-32 sm:h-28 rounded-xl object-contain shrink-0"
              />

              <h3 className="text-black text-base sm:text-xl font-semibold">
                The number of applications and use cases is nearly endless
              </h3>

            </div>


            {/* CARD 3 */}
            <div
              className="
                flex
                items-center
                gap-4
                sm:gap-6
                border
                border-gray-200
                rounded-2xl
                p-4
                sm:p-5
                bg-white
                shadow-sm
              "
            >

              <img
                src="/assests/interactive.png"
                alt=""
                className="w-20 h-20 sm:w-32 sm:h-28 rounded-xl object-contain shrink-0"
              />

              <h3 className="text-black text-base sm:text-xl font-semibold">
                Fully editable and easy to customize
              </h3>

            </div>


            {/* Contact */}
            <div className="flex justify-center pt-3">

              <Link
                to="/#footer"
                className="
                  inline-block
                  bg-[#6275FF]
                  text-white
                  px-7
                  sm:px-8
                  py-3.5
                  sm:py-4
                  rounded
                  font-medium
                  hover:bg-[#5568f5]
                  transition
                "
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          RECENT WORKS
          THIS IS THE IMPORTANT CLICKABLE SECTION
      ========================================================= */}

      <section className="bg-white py-16 sm:py-20 lg:py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 sm:gap-10">

            <div>

              <p className="text-[#6275FF] uppercase tracking-[3px] sm:tracking-[4px] text-xs font-medium">
                04 You may also like
              </p>

              <h2
                className="
                  mt-4
                  sm:mt-5
                  text-black
                  text-4xl
                  sm:text-5xl
                  lg:text-6xl
                  font-bold
                  leading-tight
                "
              >
                Recent Works
              </h2>

              <p className="mt-5 sm:mt-6 text-gray-500 leading-7 sm:leading-8 max-w-xl text-sm sm:text-base">
                Agency is a full-service agency, busy designing and building
                beautiful digital products, brands and experiences.
              </p>

            </div>


            {/* Arrow */}
            <div className="hidden md:flex justify-end">

              <button
                className="
                  w-14
                  h-14
                  rounded-full
                  bg-[#6275FF]
                  flex
                  items-center
                  justify-center
                  hover:bg-[#5568f5]
                  transition
                "
              >

                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>

              </button>

            </div>

          </div>


          {/* =====================================================
              CLICKABLE CARDS
          ===================================================== */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mt-12 sm:mt-16">


            {/* ===================================================
                BENTO 3D ILLUSTRATION
            =================================================== */}

            <Link
              to="/work/bento-3d"
              className="
                group
                block
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                md:hover:-translate-y-2
                transition-all
                duration-300
                cursor-pointer
              "
            >

              <div className="relative">

                <img
                  src="/assests/bento-3d-illustration.png"
                  alt="Bento 3D Illustration"
                  className="
                    w-full
                    h-[300px]
                    sm:h-80
                    md:h-72
                    object-contain
                    bg-white
                    group-hover:scale-105
                    transition-transform
                    duration-500
                  "
                />


                {/* Arrow */}
                <div
                  className="
                    absolute
                    right-5
                    bottom-5
                    w-12
                    h-12
                    rounded-full
                    border
                    border-black
                    bg-white
                    flex
                    items-center
                    justify-center
                    opacity-100
                    md:opacity-0
                    md:group-hover:opacity-100
                    transition-all
                    duration-300
                  "
                >

                  <svg
                    className="w-5 h-5 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>

                </div>

              </div>


              <div className="p-6 sm:p-8">

                <h3 className="text-black text-xl sm:text-2xl font-semibold">
                  Bento 3D Illustration
                </h3>

                <p className="mt-3 sm:mt-4 text-gray-500 leading-7 text-sm sm:text-base">
                  Agency is a full-service agency, busy designing and building
                  beautiful digital products, brands and experiences.
                </p>

              </div>

            </Link>


            {/* ===================================================
                BENTO VOL 3
            =================================================== */}

            <Link
              to="/work/bento-vol-3"
              className="
                group
                block
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                md:hover:-translate-y-2
                transition-all
                duration-300
                cursor-pointer
              "
            >

              <div className="relative">

                <img
                  src="/assests/bento-vol-3.png"
                  alt="Bento Vol 3"
                  className="
                    w-full
                    h-[300px]
                    sm:h-80
                    md:h-72
                    object-contain
                    bg-white
                    group-hover:scale-105
                    transition-transform
                    duration-500
                  "
                />


                {/* Arrow */}
                <div
                  className="
                    absolute
                    right-5
                    bottom-5
                    w-12
                    h-12
                    rounded-full
                    border
                    border-black
                    bg-white
                    flex
                    items-center
                    justify-center
                    opacity-100
                    md:opacity-0
                    md:group-hover:opacity-100
                    transition-all
                    duration-300
                  "
                >

                  <svg
                    className="w-5 h-5 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>

                </div>

              </div>


              <div className="p-6 sm:p-8">

                <h3 className="text-black text-xl sm:text-2xl font-semibold">
                  Bento Vol 3.
                </h3>

                <p className="mt-3 sm:mt-4 text-gray-500 leading-7 text-sm sm:text-base">
                  Agency is a full-service agency, busy designing and building
                  beautiful digital products, brands and experiences.
                </p>

              </div>

            </Link>

          </div>

        </div>

      </section>


      {/* =========================================================
          SAY HELLO
      ========================================================= */}

      <section
        className="
          relative
          min-h-[700px]
          sm:min-h-screen
          bg-cover
          bg-center
          bg-no-repeat
        "
        style={{
          backgroundImage: "url('/assests/footer.png')",
        }}
      >

        <div
          className="
            relative
            z-10
            flex
            flex-col
            justify-between
            min-h-[700px]
            sm:min-h-screen
            px-5
            sm:px-8
            md:px-12
            lg:px-20
            xl:px-28
            py-10
            sm:py-12
          "
        >

          {/* TOP */}
          <div className="flex flex-col items-center text-center mt-8 sm:mt-14 md:mt-20">

            <img
              src="/assests/logo 3.png"
              alt="Logo"
              className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
            />

            <p className="mt-4 sm:mt-5 text-white uppercase tracking-[3px] text-xs sm:text-sm font-medium">
              👋 Say Hello
            </p>

            <p className="mt-4 sm:mt-5 max-w-xl text-white/90 text-base sm:text-xl md:text-2xl leading-relaxed">
              A design team building a curated marketplace for UI designers.
            </p>

          </div>


          {/* BOTTOM */}
          <div className="mt-auto pt-20 pb-6 sm:pb-10">

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">

              {/* LEFT */}
              <div>

                <h2 className="text-white font-bold leading-none text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                  Let's talk
                </h2>

                <h2 className="text-white font-bold leading-none mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                  about your
                </h2>

                <h2 className="text-white font-bold leading-none mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                  next project
                </h2>

              </div>


              {/* RIGHT */}
              <div className="flex items-center gap-4 sm:gap-6 self-start lg:self-end">

                <div className="text-right">

                  <h3 className="text-white text-lg sm:text-2xl font-semibold">
                    Invest in your designs
                  </h3>

                  <p className="text-white/90 text-base sm:text-xl mt-1">
                    today!
                  </p>

                </div>

                <Link
                  to="/#footer"
                  className="
                    w-12
                    h-12
                    sm:w-16
                    sm:h-16
                    rounded-full
                    bg-white
                    flex
                    items-center
                    justify-center
                    hover:scale-110
                    transition
                  "
                >

                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          FOOTER
      ========================================================= */}

      <footer
        id="footer"
        className="bg-white py-12 sm:py-16 lg:py-20"
      >

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20">

          {/* Logo */}
          <div className="flex justify-center items-center gap-2 sm:gap-3">

            <img
              src="/assests/logo.png"
              alt="Logo"
              className="w-11 h-11 sm:w-14 sm:h-14 object-contain"
            />

            <h2 className="text-2xl sm:text-3xl font-bold text-black">
              folio.
            </h2>

          </div>


          {/* Description */}
          <p className="max-w-2xl mx-auto text-center text-gray-500 text-sm sm:text-lg leading-relaxed mt-6 sm:mt-8">
            Agency is a full-service agency, busy designing and building
            beautiful digital products, brands, and experiences.
          </p>


          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-8 sm:mt-10 text-black font-medium text-sm sm:text-base">

            <Link
              to="/#whoarewe"
              className="hover:text-[#6275FF] transition"
            >
              About
            </Link>

            <Link
              to="/work"
              className="text-[#6275FF]"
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

          </div>


          {/* Divider */}
          <div className="border-t border-gray-300 mt-10 sm:mt-12"></div>


          {/* Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mt-7 sm:mt-8">

            {/* Copyright */}
            <div className="flex items-center gap-3 text-gray-600">

              <div className="w-7 h-7 rounded-full border border-gray-500 flex items-center justify-center text-xs">
                C
              </div>

              <span className="text-sm sm:text-base">
                2020, UI8 LLC
              </span>

            </div>


            {/* Social */}
            <div className="flex items-center gap-4 sm:gap-5">

              <span className="font-medium text-black text-sm sm:text-base">
                Follow Us
              </span>

              <div className="flex items-center gap-4 sm:gap-5 text-xl sm:text-2xl">

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebookF className="cursor-pointer hover:text-blue-600 transition-colors" />
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaYoutube className="cursor-pointer hover:text-red-600 transition-colors" />
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="cursor-pointer hover:text-pink-600 transition-colors" />
                </a>

              </div>

            </div>

          </div>

        </div>

      </footer>

    </div>
  );
};

export default Work;