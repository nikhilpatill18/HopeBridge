import React from "react";
import { Link } from "react-router-dom";
import { HiHome, HiClipboardList, HiUser, HiLogout } from "react-icons/hi";

export default function VolunteerSidebar({ isOpen, onClose }) {
  const iconClass = "text-green-600 text-xl";

  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          flex flex-col bg-white/90 backdrop-blur-md shadow-lg
        `}
        aria-label="Sidebar Navigation"
      >
        <div className="w-2 bg-green-400" />

        <div className="flex flex-col h-full justify-between p-6 overflow-y-auto">
          <div>
            <Link
              to="/"
              onClick={onClose}
              className="mb-10 flex items-center space-x-3"
            >
              <span className="text-xl font-semibold text-green-800">HopeBridge</span>
            </Link>

            <nav className="flex flex-col gap-5 text-lg font-semibold text-gray-800">
              <Link
                to="/volunteer-dashboard"
                onClick={onClose}
                className="hover:text-green-600 flex items-center gap-3"
              >
                <HiHome className={iconClass} />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/volunteer-active-deliveries"
                onClick={onClose}
                className="hover:text-green-600 flex items-center gap-3"
              >
                <HiClipboardList className={iconClass} />
                <span>Active Deliveries</span>
              </Link>
              <Link
                to="/volunteer-profile"
                onClick={onClose}
                className="hover:text-green-600 flex items-center gap-3"
              >
                <HiUser className={iconClass} />
                <span>Profile</span>
              </Link>
            </nav>
          </div>

          {/* Logout button */}
          <div className="pt-4 border-t border-gray-300">
            <button
              onClick={onClose}
              className="flex items-center gap-3 text-lg font-semibold text-green-600 hover:text-green-700 cursor-pointer w-full"
              type="button"
            >
              <HiLogout className={iconClass} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
