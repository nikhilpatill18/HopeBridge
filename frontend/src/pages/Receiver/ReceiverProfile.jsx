import React, { useState } from "react";
import { motion } from "framer-motion";
import ReceiverSidebar from "../../components/Receiver/ReceiverSidebar";
import TopNav from "../../components/Receiver/ReceiverTopNav";
import { HiPencil, HiX } from "react-icons/hi";

export default function UserProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(true); // Sidebar always open by default
  const [editOpen, setEditOpen] = useState(false);

  // Static user data
  const staticUser = {
    name: "Heli Suthar",
    email: "heli@example.com",
    phone: "+91 98765 43210",
    address: "123 Green St, City, Country",
    donationCount: 12,
    avatar: "https://randomuser.me/api/portraits/women/90.jpg",
  };
  const [formData, setFormData] = useState({ ...staticUser });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleUpdate = () => { 
    console.log("Updated user data:", formData); 
    setEditOpen(false); 
  };

  return (
    <div className="min-h-screen flex bg-green-50">
      {/* Sidebar */}
      <ReceiverSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="flex-1 p-6 md:ml-64">
        {/* TopNav */}
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Profile Card */}
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-6 md:flex gap-6 mt-6">
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <img src={formData.avatar} alt="Avatar" className="w-32 h-32 rounded-full shadow-lg mb-4" />
            <h2 className="text-2xl font-bold text-green-800">{formData.name}</h2>
            <p className="text-gray-600">{formData.email}</p>
            <button onClick={() => setEditOpen(true)}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <HiPencil /> Edit Profile
            </button>
          </div>
          <div className="flex-1 mt-6 md:mt-0">
            <h3 className="text-lg font-semibold text-green-700 mb-2">User Details</h3>
            <ul className="space-y-2 text-gray-700">
              <li><span className="font-medium">Phone:</span> {formData.phone}</li>
              <li><span className="font-medium">Address:</span> {formData.address}</li>
              <li><span className="font-medium">Total Donations:</span> {formData.donationCount}</li>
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
              <input name="name" value={formData.name} onChange={handleChange} className="border border-gray-300 rounded-lg p-2" placeholder="Name" />
              <input name="email" value={formData.email} onChange={handleChange} className="border border-gray-300 rounded-lg p-2" placeholder="Email" />
              <input name="phone" value={formData.phone} onChange={handleChange} className="border border-gray-300 rounded-lg p-2" placeholder="Phone" />
              <input name="address" value={formData.address} onChange={handleChange} className="border border-gray-300 rounded-lg p-2" placeholder="Address" />
              <button onClick={handleUpdate} className="bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 mt-2">Update</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
