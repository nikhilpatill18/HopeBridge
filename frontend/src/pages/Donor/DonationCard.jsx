import React, { useState, useRef, useEffect } from "react";

export default function DonationCard({ 
  title, 
  quantity, 
  description, 
  status, 
  date, 
  receiver, 
  onUpdate, 
  onDelete, 
  showUpdate = true 
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case "active": 
        return "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200";
      case "pickedup": 
        return "bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border border-blue-200";
      case "cancelled": 
        return "bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200";
      default: 
        return "bg-gradient-to-r from-gray-100 to-slate-100 text-gray-700 border border-gray-200";
    }
  };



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
  const shouldShowMenu = isActive || !showUpdate;

  return (
    <div className="group bg-gradient-to-br from-white via-white to-slate-50/30 rounded-2xl p-6 flex flex-col gap-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200/60 hover:border-slate-300/80 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-green-500/10 to-blue-500/10 pointer-events-none"></div>
      
      {/* Header Section */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex-1 pr-4">
          <h3 className="text-xl font-bold text-slate-800 leading-tight mb-1 group-hover:text-green-700 transition-colors duration-200">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase ${getStatusStyles(status)} backdrop-blur-sm`}>
              {status}
            </span>
          </div>
        </div>
        
        {shouldShowMenu && (
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              aria-label="Options" 
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500/30 transition-all duration-200 group-hover:bg-slate-50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
            
            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-36 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
                {showUpdate && (
                  <button 
                    onClick={() => { setMenuOpen(false); onUpdate && onUpdate(); }} 
                    className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-green-50 hover:text-green-700 transition-colors duration-150 font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                )}
                <button 
                  onClick={() => { setMenuOpen(false); onDelete && onDelete(); }} 
                  className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-150 font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Description */}
      {description && (
        <div className="relative z-10">
          <p className="text-sm text-slate-600 leading-relaxed bg-slate-50/50 rounded-lg p-3 border border-slate-200/50">
            {description}
          </p>
        </div>
      )}

      {/* Details Section */}
      <div className="flex flex-col gap-3 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <span className="text-sm">📦</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Quantity</span>
            <p className="text-sm font-semibold text-slate-800">{quantity}</p>
          </div>
        </div>

        {receiver && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-sm">👤</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Receiver</span>
              <p className="text-sm font-semibold text-slate-800">{receiver}</p>
            </div>
          </div>
        )}
      </div>

      {/* Date Footer */}
      <div className="mt-auto pt-4 border-t border-slate-200/50 relative z-10">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="font-medium">
            {new Date(date).toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            })}
          </span>
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"></div>
    </div>
  );
}