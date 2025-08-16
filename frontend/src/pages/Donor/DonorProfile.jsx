import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DonorSidebar from "../../components/Donor/DonorSidebar";
import TopNav from "../../components/Donor/DonorTopNav";
import { HiPencil, HiX } from "react-icons/hi";
import axios from "axios";

export default function UserProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(true); // Sidebar always open by default
  const [editOpen, setEditOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);
  const [stats, setStats] = useState(null);

  // Fetch user profile data
  const fetchUserProfile = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/auth/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      setUserData(response.data.data);
    } catch (error) {
      console.error("Error fetching user profile:", error);
    }
  };

  // Fetch user statistics
  const fetchUserStats = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/auth/stats", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      console.log("User stats response:", response.data);
      setStats(response.data.data);
    } catch (error) {
      console.error("Error fetching user stats:", error);
      console.error("Error response:", error.response?.data);
      // Set default stats if there's an error
      setStats({
        total_donations: 0,
        active_donations: 0,
        past_donations: 0,
        role: 'Unknown'
      });
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchUserProfile(), fetchUserStats()]);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const response = await axios.put(
        "http://localhost:5000/api/v1/auth/updateprofile",
        {
          full_name: userData.full_name,
          email: userData.email,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      
      if (response.status === 200) {
        alert("Profile updated successfully!");
        setEditOpen(false);
        // Refresh the data
        await fetchUserProfile();
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`);
      } else {
        alert("Failed to update profile. Please try again.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex bg-green-50">
        <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-64">
            <div className="text-green-600 text-lg">Loading profile...</div>
          </div>
        </main>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex bg-green-50">
        <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-64">
            <div className="text-red-600 text-lg">Failed to load profile</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-green-50">
      {/* Sidebar */}
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="flex-1 p-6 md:ml-64">
        {/* TopNav */}
     

        {/* Profile Card */}
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-6 md:flex gap-6 mt-6">
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <img 
              src={userData.profile_photo || "https://randomuser.me/api/portraits/women/90.jpg"} 
              alt="Avatar" 
              className="w-32 h-32 rounded-full shadow-lg mb-4" 
            />
            <h2 className="text-2xl font-bold text-green-800">{userData.full_name}</h2>
            <p className="text-gray-600">{userData.email}</p>
            <button onClick={() => setEditOpen(true)}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <HiPencil /> Edit Profile
            </button>
          </div>
          <div className="flex-1 mt-6 md:mt-0">
            <h3 className="text-lg font-semibold text-green-700 mb-2">User Details</h3>
            <ul className="space-y-2 text-gray-700">
              <li><span className="font-medium">Role:</span> {userData.role}</li>
              <li><span className="font-medium">Join Date:</span> {new Date(userData.join_date).toLocaleDateString()}</li>
              <li><span className="font-medium">Last Login:</span> {userData.last_login ? new Date(userData.last_login).toLocaleString() : 'Never'}</li>
              <li><span className="font-medium">Status:</span> {userData.is_verified ? 'Verified' : 'Not Verified'}</li>
              {stats && (
                <>
                  <li><span className="font-medium">Total Donations:</span> {stats.total_donations}</li>
                  <li><span className="font-medium">Active Donations:</span> {stats.active_donations}</li>
                  <li><span className="font-medium">Past Donations:</span> {stats.past_donations}</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      {editOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative">
            <button onClick={() => setEditOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
              <HiX size={24} />
            </button>
            <h3 className="text-xl font-bold text-green-700 mb-4">Edit Profile</h3>
            <div className="flex flex-col gap-3">
              <input 
                name="full_name" 
                value={userData.full_name || ''} 
                onChange={handleChange} 
                className="border border-gray-300 rounded-lg p-2" 
                placeholder="Full Name" 
              />
              <input 
                name="email" 
                value={userData.email || ''} 
                onChange={handleChange} 
                className="border border-gray-300 rounded-lg p-2" 
                placeholder="Email" 
              />
              <button onClick={handleUpdate} className="bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 mt-2">
                Update Profile
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
