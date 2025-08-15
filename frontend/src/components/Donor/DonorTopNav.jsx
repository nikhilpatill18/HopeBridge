// components/TopNav.jsx
import React from "react";

export default function TopNav({ onMenuToggle }) {
  return (
    <header className="flex justify-between items-center mb-8">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none"
      >
        ☰
      </button>
      <h1
        className="text-3xl md:text-4xl font-bold text-green-800 tracking-tight"
        style={{
          fontFamily: "'Poppins', sans-serif",
          letterSpacing: "-0.5px",
          textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
        }}
      >
        Welcome, Donor!
      </h1>
      <div className="hidden md:flex items-center space-x-4">
        <button
          aria-label="Notifications"
          className="text-yellow-500 hover:text-yellow-600 text-2xl"
        >
          🔔
        </button>
        <img
          src="https://randomuser.me/api/portraits/women/90.jpg"
          alt="Profile"
          className="w-10 h-10 rounded-full shadow"
        />
      </div>
    </header>
  );
}
