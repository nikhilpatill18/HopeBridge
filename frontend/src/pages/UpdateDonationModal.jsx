import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function UpdateDonationModal({ isOpen, onClose, donation, onUpdate }) {
  const [foodType, setFoodType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (donation) {
      setFoodType(donation.foodType || "");
      setQuantity(donation.quantity || "");
      setDescription(donation.description || "");
      setStatus(donation.status_id === "pickedup" ? "PickedUp" : donation.status_id === "cancelled" ? "Cancelled" : "Active");
      setDate(donation.created_at ? donation.created_at.split("T")[0] : "");
    }
  }, [donation]);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!foodType.trim() || !quantity.trim() || !date) {
      alert("Please fill required fields!");
      return;
    }
    onUpdate({ ...donation, foodType, quantity, description, status, created_at: date });
    onClose();
  };

  if (!isOpen) return null;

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
            <label className="block font-medium text-gray-700">Food Type *</label>
            <textarea
              value={foodType}
              onChange={(e) => setFoodType(e.target.value)}
              rows={2}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          {/* Quantity */}
          <div>
            <label className="block font-medium text-gray-700">Quantity *</label>
            <textarea
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              rows={1}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          {/* Description */}
          <div>
            <label className="block font-medium text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          {/* Status */}
          <div>
            <label className="block font-medium text-gray-700">Status</label>
            <select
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
            <label className="block font-medium text-gray-700">Date *</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
            />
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
