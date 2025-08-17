// TopNav.jsx (shared top navigation component for both Volunteer and Donor)
import React from "react";
import VolunteerNotification from "../../pages/Volunteer/VolunteerNotification";

export default function TopNav({ onMenuToggle, notifications, onMarkRead }) {
  return (
    <header className="flex items-center justify-between px-4 bg-green-50 sticky top-0 left-0 right-0 z-30 shadow-none">
      {/* Left: menu toggle and title */}
      <div className="flex items-center">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none mr-2"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1
          className="text-3xl font-bold text-green-800 tracking-tight mt-4"
          style={{
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "-0.5px",
            textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
          }}
        >
          {/* You can customize this dynamically via props */}
          Welcome Volunteer!
        </h1>
      </div>

      {/* Right: notifications and profile */}
      <div className="hidden md:flex items-center space-x-5 ml-auto">
        <VolunteerNotification notifications={notifications} onMarkRead={onMarkRead} />
        <a href="/volunteer-profile" className="flex items-center">
          <img
            src="https://randomuser.me/api/portraits/women/90.jpg"
            alt="Profile"
            className="w-10 h-10 rounded-full shadow"
          />
        </a>
      </div>
    </header>
  );
}
