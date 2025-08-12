import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DonationGrid from "./DonationGrid";
import { motion } from "framer-motion"; // ✅ Install: npm install framer-motion
import {HiHome,HiPlusCircle,HiInformationCircle,HiPhone,HiCog,HiLogout,} from "react-icons/hi";

const badges = [
  { id: 1, name: "Impact Star", icon: "🌟" },
  { id: 2, name: "Kindness Champ", icon: "🏅" },
];

const savedLocations = [
  { id: 1, label: "Home", address: "123 Green St" },
  { id: 2, label: "Hostel", address: "456 Hope Ave" },
];

const dashboardCards = [
  { key: "active", label: "Active Donations", icon: "🚚" },
  { key: "past", label: "Past Donations", icon: "📜" },
  { key: "certificates", label: "Certificates", icon: "🏅" },
  { key: "locations", label: "Saved Locations", icon: "📍" },
];

// Sidebar
function Sidebar({ isOpen, onClose }) {
  const iconClass = "text-green-600 text-xl"; // uniform green color and size

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0`}
      >
        <div className="w-2 bg-green-400"></div>
        <div className="flex flex-col h-full bg-white/90 backdrop-blur-md shadow-lg">
          <div className="flex-1 p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <Link
                to="/"
                onClick={onClose}
                className="mb-10 flex items-center space-x-3"
              >
                <span className="text-xl font-semibold text-green-800">
                  HopeBridge
                </span>
              </Link>
              <nav className="flex flex-col gap-5 text-lg font-semibold text-gray-800">
                <a
                  href="/"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiHome className={iconClass} />
                  <span>Home</span>
                </a>
                <a
                  href="/add-donation"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiPlusCircle className={iconClass} />
                  <span>Add Donation</span>
                </a>
                <a
                  href="/about"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiInformationCircle className={iconClass} />
                  <span>About</span>
                </a>
                <a
                  href="/contact"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiPhone className={iconClass} />
                  <span>Contact Us</span>
                </a>
                <a
                  href="#settings"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiCog className={iconClass} />
                  <span>Settings</span>
                </a>
              </nav>
            </div>

            {/* Logout at bottom */}
            <div className="p-4 border-t border-gray-300">
              <a
                href="#logout"
                onClick={onClose}
                className="flex items-center gap-3 text-lg font-semibold text-green-600 hover:text-green-700 cursor-pointer"
              >
                <HiLogout className={iconClass} />
                <span>Logout</span>
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

// Top Navigation
function TopNav({ onMenuToggle }) {
  return (
    <header className="flex justify-between items-center mb-8">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none"
      >
        ☰
      </button>
      {/* <h1 className="text-xl md:text-3xl font-bold text-green-800">Welcome, Donor!</h1> */}
      {/* <h1
        className="text-3xl md:text-4xl font-bold text-green-800 tracking-tight"
        style={{
          fontFamily: "'Poppins', sans-serif",
          letterSpacing: "-0.5px"
        }}
      >
        Welcome, Donor!
      </h1> */}
      <h1
        className="text-3xl md:text-4xl font-bold text-green-800 tracking-tight"
        style={{
          fontFamily: "'Poppins', sans-serif",
          letterSpacing: "-0.5px",
          textShadow: "1px 1px 2px rgba(0, 0, 0, 0.1)"
        }}
      >
        Welcome, Donor!
      </h1>



      <div className="hidden md:flex items-center space-x-4">
        <button aria-label="Notifications" className="text-yellow-500 hover:text-yellow-600 text-2xl">🔔</button>
        <img src="https://randomuser.me/api/portraits/women/90.jpg" alt="Profile" className="w-10 h-10 rounded-full shadow" />
      </div>
    </header>
  );
}

// Cards with hover animation
function DashboardCard({ icon, label, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl shadow font-semibold transition 
        bg-white/80 backdrop-blur text-gray-800 hover:shadow-lg hover:bg-green-50 flex-1 min-w-[150px]
        ${active ? "border-2 border-green-500 ring-2 ring-green-200" : "border border-gray-300"}`}
    >
      <span className="text-xl md:text-2xl">{icon}</span>
      <span className="text-sm md:text-lg">{label}</span>
    </motion.button>
  );
}

// Sections
function ActiveDonationsSection() {
  const donations = [
    { id: 1, foodType: "Bread", quantity: "5 loaves", description: "Freshly baked bread for community breakfast program.", status_id: "active", created_at: "2025-08-10" },
    { id: 2, foodType: "Rice", quantity: "10 kgs", description: "High-quality rice to be distributed to local shelters.", status_id: "active", created_at: "2025-08-08" },
    { id: 3, foodType: "Milk", quantity: "2 litres", description: "Fresh milk for orphanage children’s daily nutrition.", status_id: "active", created_at: "2025-08-11" }
  ];
  return <DonationGrid donations={donations} />;
}

function PastDonationsSection() {
  const donations = [
    { id: 101, foodType: "Rice", quantity: "15 kg", description: "Provided to Shree Old Age Home for weekly meals.", status_id: "pickedup", created_at: "2025-07-18T10:30:00Z", receiverName: "Shree Old Age Home" },
    { id: 102, foodType: "Bread", quantity: "20 loaves", description: "Distributed to Helping Hands Orphanage for breakfast.", status_id: "pickedup", created_at: "2025-07-05T15:45:00Z", receiverName: "Helping Hands Orphanage" },
    { id: 103, foodType: "Vegetable Curry", quantity: "10 portions", description: "Delivered to Community Kitchen for evening meal service.", status_id: "pickedup", created_at: "2025-06-25T08:15:00Z", receiverName: "Community Kitchen" },
    { id: 104, foodType: "Milk", quantity: "12 liters", description: "Donation cancelled due to transport issues.", status_id: "cancelled", created_at: "2025-06-20T12:00:00Z", receiverName: "Shree Old Age Home" }
  ];
  return <DonationGrid donations={donations} />;
}


function CertificatesSection() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-4">
      {badges.map(({ id, icon, name }) => (
        <div key={id} className="bg-yellow-100 rounded-lg p-4 shadow w-20 flex flex-col items-center hover:shadow-lg transition">
          <span className="text-2xl">{icon}</span>
          <p className="mt-1 font-semibold text-yellow-700 text-center text-xs">{name}</p>
        </div>
      ))}
    </motion.div>
  );
}

function SavedLocationsSection() {
  return (
    <ul className="space-y-3">
      {savedLocations.map(({ id, label, address }) => (
        <li key={id} className="bg-white/70 backdrop-blur rounded-md p-3 shadow border border-gray-300 hover:shadow-lg transition">
          <p className="font-semibold text-green-800">{label}</p>
          <p className="text-gray-700 text-sm">{address}</p>
        </li>
      ))}
    </ul>
  );
}

// Main
export default function DonorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("past");

  function renderSelectedSection() {
    switch (selected) {
      case "active": return <ActiveDonationsSection />;
      case "past": return <PastDonationsSection />;
      case "certificates": return <CertificatesSection />;
      case "locations": return <SavedLocationsSection />;
      default: return null;
    }
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50 animate-gradient">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="md:ml-64 flex-1 h-screen overflow-y-auto px-3 sm:px-6 pt-6 flex flex-col">
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-wrap gap-4 pb-4 sm:gap-6">
            {dashboardCards.map(({ key, label, icon }) => (
              <DashboardCard key={key} icon={icon} label={label} active={selected === key} onClick={() => setSelected(key)} />
            ))}
          </div>
        </motion.div>
        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="mt-6 rounded-2xl shadow-lg border border-gray-200 bg-white/70 backdrop-blur-md p-4 sm:p-6 h-auto">
          <h2 className="text-lg sm:text-2xl font-bold text-green-700 mb-4 sm:mb-6">
            {dashboardCards.find((c) => c.key === selected)?.label}
          </h2>
          {renderSelectedSection()}
        </motion.section>
      </main>
    </div>
  );
}
