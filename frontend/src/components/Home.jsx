import React from "react";
import FooterSection from "./FooterSection";
import Navbar from "./Navbar";
import HomeSections from "./HomeSections";
function Home() {
  return (
    <div className="font-sans text-gray-900">
      {/* Navbar */}
      <Navbar />

      {/* Home */}
      <HomeSections />

      <FooterSection />
    </div>
  );
}
export default Home;