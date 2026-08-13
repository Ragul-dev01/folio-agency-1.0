import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Stand from "./components/Stand";
import WhoAreWe from "./components/WhoAreWe";
import WhatWeDo from "./components/WhatWeDo";
import Partnership from "./components/Partnership";
import WeAreHiring from "./components/WeAreHiring";
import CallToAction from "./components/CallToAction";
import SayHello from "./components/SayHello";
import Footer from "./components/Footer";

import Work from "./components/Work";

/* =========================================================
   WORK DETAIL PAGES
========================================================= */

import Bento3D from "./components/Bento3D";
import BentoVol3 from "./components/BentoVol3";


/* =========================================================
   SCROLL TO HASH / PAGE TOP
========================================================= */

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    // If URL contains a hash such as:
    // /#whoarewe
    // /#whatwedo
    // /#wearehiring
    // scroll to that section.
    if (location.hash) {
      const id = location.hash.replace("#", "");

      setTimeout(() => {
        const element = document.getElementById(id);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

      return;
    }

    // Whenever we navigate to another page,
    // start from the top.
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname, location.hash]);

  return null;
}


/* =========================================================
   HOME PAGE
========================================================= */

function HomePage() {
  return (
    <>
      <Stand />

      <WhoAreWe />

      <WhatWeDo />

      <Partnership />

      <CallToAction />

      <WeAreHiring />

      <SayHello />

      <Footer />
    </>
  );
}


/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <BrowserRouter>

      {/* Handles section scrolling and page-top scrolling */}
      <ScrollToHash />

      <Routes>

        {/* =================================================
            HOME PAGE
        ================================================= */}

        <Route
          path="/"
          element={<HomePage />}
        />


        {/* =================================================
            WORK MAIN PAGE
        ================================================= */}

        <Route
          path="/work"
          element={<Work />}
        />


        {/* =================================================
            BENTO 3D DETAIL PAGE
        ================================================= */}

        <Route
          path="/work/bento-3d"
          element={<Bento3D />}
        />


        {/* =================================================
            BENTO VOL 3 DETAIL PAGE
        ================================================= */}

        <Route
          path="/work/bento-vol-3"
          element={<BentoVol3 />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;