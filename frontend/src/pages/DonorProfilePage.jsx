// DonorProfile.jsx
import React, { useState } from "react";
import DonorSidebar from "../components/DonorSidebar";
import TopNav from "../components/DonorTopNav";
import { HiPencil } from "react-icons/hi";

export default function DonorProfile() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [editOpen, setEditOpen] = useState(false);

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
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 p-6 md:ml-64">
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-6 md:flex gap-6 mt-6">
          <div className="flex-shrink-0 flex flex-col items-center md:items-start">
            <img src={formData.avatar} alt="Avatar" className="w-32 h-32 rounded-full shadow-lg mb-4" />
          </div>
          <div className="flex-1 mt-6 md:mt-0">
            <h2 className="text-2xl font-bold text-green-800 mb-1">{formData.name}</h2>
            <h3 className="text-lg font-semibold text-green-700 mb-2">User Details</h3>
            <ul className="space-y-2 text-gray-700 mb-6">
              <li>
                <span className="font-semibold">Email:</span> {formData.email}
              </li>
              <li>
                <span className="font-semibold">Phone:</span> {formData.phone}
              </li>
              <li>
                <span className="font-semibold">Address:</span> {formData.address}
              </li>
              <li>
                <span className="font-semibold">Total Donations:</span> {formData.donationCount}
              </li>
            </ul>
            <button
              onClick={() => setEditOpen(true)}
              className="bg-green-600 hover:bg-green-700 text-white rounded px-6 py-2 mt-2 flex items-center gap-2"
            >
              <HiPencil className="w-5 h-5" /> Edit Profile
            </button>
          </div>
        </div>
      </main>

      {editOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setEditOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-xl font-bold text-green-700 mb-4">Edit Profile</h3>
            <div className="flex flex-col gap-3">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2"
                placeholder="Name"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2"
                placeholder="Email"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2"
                placeholder="Phone"
              />
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg p-2"
                placeholder="Address"
              />
              <button
                onClick={handleUpdate}
                className="bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 mt-2"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
