// DonorSidebar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { HiHome, HiPlusCircle, HiUser, HiLogout, HiInbox } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

export default function DonorSidebar({ isOpen, onClose }) {
  const navigate=useNavigate()
  const iconClass = "text-green-600 text-xl";

  const handleLogout=()=>{
    localStorage.removeItem('accessToken');
    navigate('/auth')


  }

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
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
                <Link
                  to="/donor-dashboard"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiHome className={iconClass} />
                  <span>Dashboard</span>
                </Link>
                <Link
                  to="/add-donation"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiPlusCircle className={iconClass} />
                  <span>Add Donation</span>
                </Link>
                <Link
<<<<<<< HEAD
                  to="/donor-profile"
=======
                  to="/requests"
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiInbox className={iconClass} />
                  <span>Requests</span>
                </Link>
                <Link
                  to="/profile"
>>>>>>> 9d951467c32e931e3f67fcf5032d202f9fdfe2d7
                  onClick={onClose}
                  className="hover:text-green-600 flex items-center gap-3"
                >
                  <HiUser className={iconClass} />
                  <span>Profile</span>
                </Link>
              </nav>
            </div>

            <div className="p-4 border-t border-gray-300">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 text-lg font-semibold text-green-600 hover:text-green-700 cursor-pointer"
              >
                <HiLogout className={iconClass} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}