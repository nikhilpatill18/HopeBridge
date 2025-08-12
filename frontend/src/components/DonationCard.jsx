import React, { useState, useRef, useEffect } from "react";

export default function DonationCard({ title, quantity, description, status, date, receiver, onUpdate, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-700 shadow-inner shadow-green-300/40";
      case "pickedup":
        return "bg-blue-100 text-blue-700 shadow-inner shadow-blue-300/40";
      case "cancelled":
        return "bg-red-100 text-red-700 shadow-inner shadow-red-300/40";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Close menu on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = status?.toLowerCase() === "active";

  return (
    <div
      className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 flex flex-col gap-3 
                 shadow-md hover:shadow-lg hover:shadow-gray-500/40 
                 transition-shadow duration-300 relative"
    >
      {/* Title, Status and 3-dot menu (only if active) */}
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-green-800 leading-snug">{title}</h3>
        <div className="flex items-center gap-2 relative" ref={menuRef}>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyles(status)}`}>
            {status}
          </span>

          {isActive && (
            <>
              {/* 3-dot button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Options"
                className="text-gray-500 hover:text-gray-700 focus:outline-none ml-2"
              >
                &#x22EE; {/* Unicode vertical ellipsis */}
              </button>

              {/* Dropdown menu */}
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-28 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <button
                    onClick={() => { setMenuOpen(false); onUpdate && onUpdate(); }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-green-50"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); onDelete && onDelete(); }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>
      )}

      {/* Quantity & Receiver */}
      <p className="text-sm text-gray-700"><span className="font-medium">Quantity:</span> {quantity}</p>
      {receiver && <p className="text-sm text-gray-700"><span className="font-medium">Receiver:</span> {receiver}</p>}

      {/* Date */}
      <p className="text-xs text-gray-400 mt-auto">Date: {new Date(date).toLocaleDateString()}</p>
    </div>
  );
}
