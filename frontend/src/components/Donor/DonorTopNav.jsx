// components/TopNav.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function TopNav({ onMenuToggle }) {
  const [userName, setUserName] = useState("Donor");
  const [userPhoto, setUserPhoto] = useState("https://randomuser.me/api/portraits/women/90.jpg");
  const navigate = useNavigate();

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/v1/auth/profile", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        
        if (response.data.data) {
          const userData = response.data.data;
          setUserName(userData.full_name || "Donor");
          setUserPhoto(userData.profile_photo || "https://randomuser.me/api/portraits/women/90.jpg");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        // Keep default values if API call fails
      }
    };

    fetchUserData();
  }, []);

  const handleProfileClick = () => {
    navigate("/profile");
  };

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
        Welcome, {userName}!
      </h1>
      <div className="hidden md:flex items-center space-x-4">
        <button
          aria-label="Notifications"
          className="text-yellow-500 hover:text-yellow-600 text-2xl"
        >
          🔔
        </button>
        <button
          onClick={handleProfileClick}
          className="hover:opacity-80 transition-opacity focus:outline-none"
          aria-label="Go to profile"
        >
          <img
            src={userPhoto}
            alt="Profile"
            className="w-10 h-10 rounded-full shadow cursor-pointer"
          />
        </button>
      </div>
    </header>
  );
}
