import React, { useState } from "react";
import { motion } from "framer-motion";
import  DonorSidebar from '../../components/Donor/DonorSidebar'
import TopNav from "../../components/Donor/DonorTopNav";

export default function AddDonationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [foodType, setFoodType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!foodType.trim() || !quantity.trim() || !date) {
      alert("Please fill in Food Type, Quantity, and Date.");
    } else {
      alert("All required fields are filled!");
      // Optionally clear form here
      setFoodType("");
      setQuantity("");
      setDescription("");
      setStatus("Active");
      setDate("");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 p-6 md:ml-64">
        {/* TopNav */}
        <TopNav onMenuToggle={() => setSidebarOpen((open) => !open)} />

        {/* Form container */}
        <div className="flex items-center justify-center flex-grow p-8 md:p-12">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full space-y-6"
          >
            <h1 className="text-3xl font-extrabold text-green-700 text-center mb-6">
              Add New Donation
            </h1>

            {/* Food Type */}
            <div>
              <label htmlFor="foodType" className="block font-medium text-gray-700">
                Food Type <span className="text-red-600">*</span>
              </label>
              <textarea
                id="foodType"
                value={foodType}
                onChange={(e) => setFoodType(e.target.value)}
                required
                rows={2}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block font-medium text-gray-700">
                Quantity <span className="text-red-600">*</span>
              </label>
              <textarea
                id="quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                rows={1}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Status */}
            <div>
              <label htmlFor="status" className="block font-medium text-gray-700">
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-green-500 focus:border-green-500"
              >
                <option>Active</option>
                <option>PickedUp</option>
                <option>Cancelled</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label htmlFor="date" className="block font-medium text-gray-700">
                Date <span className="text-red-600">*</span>
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-bold shadow-lg transition"
            >
              Submit Donation
            </button>
          </motion.form>
        </div>
      </main>
    </div>
  );
}
