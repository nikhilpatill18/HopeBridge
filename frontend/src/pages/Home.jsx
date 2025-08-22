import React from "react";

import FooterSection from "../components/FooterSection";
import Navbar from "../components/Navbar";
import HomeSections from "../components/HomeSections";
function Home() {
  return (
    <div className="font-sans text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Home */}
      <HomeSections />

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
export default Home;