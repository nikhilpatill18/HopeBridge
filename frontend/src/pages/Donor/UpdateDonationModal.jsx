import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function UpdateDonationModal({ isOpen, onClose, donation, onUpdate }) {
  console.log("Update Donation Modal:", donation);
  const [title, setTitle] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("cooked");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [date, setDate] = useState("");
  const [categories, setCategories] = useState([]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/v1/requests/categories");
        setCategories(response.data.data || []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (donation) {
      setTitle(donation.title || "");
      setQuantity(donation.quantity || "");
      setDescription(donation.description || "");
      setStatus(donation.status === "pickedup" ? "PickedUp" : donation.status === "cancelled" ? "Cancelled" : "Active");
      setDate(donation.created_at ? donation.created_at.split("T")[0] : "");
      setLocation(donation.location || "");
      setCategory(donation.category || "cooked");
    }
  }, [donation]);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!title.trim() ) {
      alert("Please fill required fields!");
      return;
    }
    console.log("Updating donation:", { title, quantity, description, status, location, category, date });
    
    // Create the updated donation object with all necessary fields
    const updatedDonation = {
      ...donation, // Keep existing fields
      title,
      quantity: parseFloat(quantity),
      description,
      status: status.toLowerCase(),
      location,
      category,
      created_at: date
    };
    
    onUpdate(updatedDonation);
    onClose();
  };

  if (!isOpen) return null;
  console.log("Update Donation Modal:", donation);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full"
      >
        <h2 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Update Donation
        </h2>
        <form className="space-y-4" onSubmit={handleUpdate}>
          {/* Food Type */}
            <div>
              <label htmlFor="title" className="block font-medium text-gray-700">
                title<span className="text-red-600">*</span>
              </label>
              <textarea
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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

            {/* Location */}
                        <div>
              <label htmlFor="location" className="block font-medium text-gray-700">
                Location
              </label>
              <textarea
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            
           {/* category */}
          
            <div>
              <label htmlFor="category" className="block font-medium text-gray-700">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-green-500 focus:border-green-500"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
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

           
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 rounded-full bg-gray-200 hover:bg-gray-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="py-2 px-4 rounded-full bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Update
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
