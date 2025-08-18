import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar";
import VolunteerTopNav from "../../components/volunteer/VolunteerTopNav";
import { HiPencil, HiX, HiMail, HiCalendar, HiClock, HiCheckCircle, HiUserGroup, HiChartBar, HiGift } from "react-icons/hi";
import axios from "axios";

export default function UserProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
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
    setUpdating(true);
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
        await fetchUserProfile();
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.response?.data?.message) {
        alert(`Error: ${error.response.data.message}`);
      } else {
        alert("Failed to update profile. Please try again.");
      }
    } finally {
      setUpdating(false);
    }
  };

  const getRoleColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'donor':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'receiver':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'volunteer':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRoleIcon = (role) => {
    switch (role?.toLowerCase()) {
      case 'donor':
        return <HiGift className="w-4 h-4" />;
      case 'receiver':
        return <HiUserGroup className="w-4 h-4" />;
      case 'volunteer':
        return <HiChartBar className="w-4 h-4" />;
      default:
        return <HiUserGroup className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <VolunteerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <VolunteerTopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
              <div className="text-green-600 text-lg font-medium">Loading your profile...</div>
              <div className="text-gray-500 text-sm mt-2">This won't take long</div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <VolunteerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <VolunteerTopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiX className="w-8 h-8 text-red-500" />
              </div>
              <div className="text-red-600 text-lg font-medium">Failed to load profile</div>
              <div className="text-gray-500 text-sm mt-2">Please try refreshing the page</div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <VolunteerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 p-6 md:ml-64">
        <VolunteerTopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="max-w-6xl mx-auto mt-6">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
            <p className="text-gray-600">Manage your account settings and view your activity</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="lg:col-span-2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
              >
                {/* Cover Image */}
                <div className="h-32 bg-gradient-to-r from-green-400 via-green-500 to-green-600"></div>
                
                {/* Profile Content */}
                <div className="relative px-8 pb-8">
                  {/* Avatar */}
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 relative z-10">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                      <div className="relative">
                        <img 
                          src={userData.profile_photo || "https://randomuser.me/api/portraits/women/90.jpg"} 
                          alt="Avatar" 
                          className="w-32 h-32 rounded-full shadow-xl border-4 border-white object-cover" 
                        />
                        <div className={`absolute bottom-2 right-2 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${
                          userData.is_verified ? 'bg-green-500' : 'bg-gray-400'
                        }`}>
                          <HiCheckCircle className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      
                      <div className="text-center sm:text-left mb-4 sm:mb-0">
                        <h2 className="text-3xl font-bold text-gray-900">{userData.full_name}</h2>
                        <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                          <HiMail className="w-4 h-4 text-gray-400" />
                          <p className="text-gray-600">{userData.email}</p>
                        </div>
                        <div className={`inline-flex items-center gap-2 px-3 py-1 mt-3 rounded-full text-sm font-medium border ${getRoleColor(userData.role)}`}>
                          {getRoleIcon(userData.role)}
                          {userData.role}
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setEditOpen(true)}
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl flex items-center gap-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
                    >
                      <HiPencil className="w-4 h-4" /> 
                      Edit Profile
                    </button>
                  </div>

                  {/* User Details */}
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                      
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <HiCalendar className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Member Since</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {new Date(userData.join_date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <HiClock className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Last Active</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {userData.last_login ? new Date(userData.last_login).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            }) : 'Never logged in'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          userData.is_verified ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <HiCheckCircle className={`w-5 h-5 ${
                            userData.is_verified ? 'text-green-600' : 'text-red-600'
                          }`} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Verification Status</p>
                          <p className={`text-sm font-semibold ${
                            userData.is_verified ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {userData.is_verified ? 'Verified Account' : 'Unverified Account'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Statistics Card */}
            <div className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-6">Activity Overview</h3>
                
                {stats && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <HiChartBar className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Total Delievery</p>
                          <p className="text-2xl font-bold text-green-600">{stats.total_donations}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <HiClock className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Active Delievery</p>
                          <p className="text-2xl font-bold text-blue-600">{stats.active_donations}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <HiCheckCircle className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-600">Completed</p>
                          <p className="text-2xl font-bold text-purple-600">{stats.past_donations}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      {editOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md relative"
          >
            <button 
              onClick={() => setEditOpen(false)} 
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <HiX size={24} />
            </button>
            
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Edit Profile</h3>
              <p className="text-gray-600">Update your account information</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input 
                  name="full_name" 
                  value={userData.full_name || ''} 
                  onChange={handleChange} 
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                  placeholder="Enter your full name" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input 
                  name="email" 
                  type="email"
                  value={userData.email || ''} 
                  onChange={handleChange} 
                  className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                  placeholder="Enter your email address" 
                />
              </div>
              
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setEditOpen(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-3 font-medium transition-colors duration-200"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUpdate}
                  disabled={updating}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white rounded-xl py-3 font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  {updating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Updating...
                    </>
                  ) : (
                    'Update Profile'
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}