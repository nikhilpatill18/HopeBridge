import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Example static data — replace with backend data
const activeDonations = [
  { id: 1, foodType: "Bread", quantity: "5 loaves", status: "Pending Pickup", progress: 40 },
  { id: 2, foodType: "Rice", quantity: "10 kgs", status: "Picked Up", progress: 100 },
];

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

// ----- Sidebar -----
function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/30 z-40 md:hidden" onClick={onClose}></div>}
      
      <aside
        className={`fixed top-0 left-0 h-screen w-64 flex z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0`}
      >
        {/* Accent bar */}
        <div className="w-2 bg-green-400"></div>

        {/* Sidebar body */}
        <div className="flex flex-col justify-between flex-1 bg-white/80 backdrop-blur-md shadow-lg p-6">
          {/* Top: Logo + Nav Links */}
          <div>
            <Link to="/" onClick={onClose} className="mb-10 flex items-center space-x-3">
              {/* <img src="/hopebridge-logo.png" alt="HopeBridge Logo" className="w-10 h-10" /> */}
              <span className="text-xl font-semibold text-green-800">HopeBridge</span>
            </Link>

            <nav className="flex flex-col gap-4 text-lg font-semibold text-gray-800">
            <a href="#dashboard" onClick={onClose} className="hover:text-green-600 transition">Dashboard</a>
            <a href="#" onClick={onClose} className="hover:text-green-600 transition">Add Donation</a>
            <a href="#" onClick={onClose} className="hover:text-green-600 transition">Delete Donation</a>
            <a href="#" onClick={onClose} className="hover:text-green-600 transition">Update Donation</a>
            <a href="#settings" onClick={onClose} className="hover:text-green-600 transition">Settings</a>
            </nav>
          </div>

          {/* Bottom: Settings */}
          <div className="pt-6 border-t border-gray-300">
            <a href="#settings" onClick={onClose} className="flex items-center gap-2 text-lg font-semibold hover:text-green-600">
              ⚙️ <span>Settings</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

// ----- Top Navigation -----
function TopNav({ onMenuToggle }) {
  return (
    <header className="flex justify-between items-center mb-8">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none"
        aria-label="Toggle Sidebar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <h1 className="text-3xl font-bold text-green-800">Welcome, Donor!</h1>
      <div className="hidden md:flex items-center space-x-4">
        <button aria-label="Notifications" className="text-yellow-500 hover:text-yellow-600 text-2xl">🔔</button>
        <img src="https://randomuser.me/api/portraits/women/90.jpg" alt="Profile" className="w-10 h-10 rounded-full shadow" />
      </div>
    </header>
  );
}

// ----- Cards -----
function DashboardCard({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex-none min-w-[180px] flex items-center gap-4 px-6 py-5 rounded-2xl shadow-lg font-semibold transition 
        bg-white/80 backdrop-blur text-gray-800 hover:bg-green-50 
        ${active ? "border-2 border-green-500 ring-2 ring-green-200" : "border border-gray-300"}`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="text-lg">{label}</span>
    </button>
  );
}

// ----- Section Content -----
function ActiveDonationsSection() {
  return (
    <div className="space-y-4">
      {activeDonations.map(({ id, foodType, quantity, status, progress }) => (
        <div key={id} className="bg-white/70 backdrop-blur rounded-xl p-5 shadow-md border border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold text-green-700">{foodType}</h3>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">{status}</span>
          </div>
          <div className="text-gray-700 mb-3">Quantity: {quantity}</div>
          <div className="w-full bg-green-100 rounded-full h-2 overflow-hidden">
            <div className="h-2 bg-green-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function PastDonationsSection({ pastDonations }) {
  return (
    <div className="space-y-3">
      {pastDonations.length === 0
        ? <p className="text-gray-600">No past donations found.</p>
        : pastDonations.map(({ id, date, foodType, quantity, receiver }) => (
          <div key={id} className="bg-white/70 backdrop-blur rounded-xl p-4 shadow-sm border border-gray-200">
            <p className="font-semibold text-gray-800">{new Date(date).toLocaleDateString()}: {quantity} of {foodType}</p>
            <p className="italic text-green-700">to {receiver}</p>
          </div>
        ))
      }
    </div>
  );
}

function CertificatesSection() {
  return (
    <div className="flex flex-wrap gap-5">
      {badges.map(({ id, icon, name }) => (
        <div key={id} className="bg-yellow-100 rounded-lg p-5 shadow w-24 flex flex-col items-center">
          <span className="text-3xl">{icon}</span>
          <p className="mt-2 font-semibold text-yellow-700 text-center text-sm">{name}</p>
        </div>
      ))}
    </div>
  );
}

function SavedLocationsSection() {
  return (
    <ul className="space-y-3">
      {savedLocations.map(({ id, label, address }) => (
        <li key={id} className="bg-white/70 backdrop-blur rounded-md p-4 shadow border border-gray-300">
          <p className="font-semibold text-green-800">{label}</p>
          <p className="text-gray-700">{address}</p>
        </li>
      ))}
    </ul>
  );
}

// ----- Main Page -----
export default function DonorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("past");
  const [pastDonations, setPastDonations] = useState([]);

  useEffect(() => {
    fetch("/api/past-donations")
      .then((res) => res.json())
      .then(setPastDonations)
      .catch(() => setPastDonations([]));
  }, []);

  function renderSelectedSection() {
    switch (selected) {
      case "active": return <ActiveDonationsSection />;
      case "past": return <PastDonationsSection pastDonations={pastDonations} />;
      case "certificates": return <CertificatesSection />;
      case "locations": return <SavedLocationsSection />;
      default: return null;
    }
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50">
      {/* Fixed Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Scrollable Main Content */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto px-4 md:px-10 pt-6 flex flex-col">
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Horizontal Cards */}
        {/* Horizontal Cards (no horizontal scrolling) */}
<div className="flex flex-wrap gap-6 pb-4">
  {dashboardCards.map(({ key, label, icon }) => (
    <DashboardCard
      key={key}
      icon={icon}
      label={label}
      active={selected === key}
      onClick={() => setSelected(key)}
    />
  ))}
</div>


        {/* Detail Panel */}
        <section className="mt-6 rounded-2xl shadow-lg border border-gray-200 bg-white/70 backdrop-blur-md p-6 min-h-[480px]">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            {dashboardCards.find((c) => c.key === selected)?.label}
          </h2>
          {renderSelectedSection()}
        </section>
      </main>
    </div>
  );
}