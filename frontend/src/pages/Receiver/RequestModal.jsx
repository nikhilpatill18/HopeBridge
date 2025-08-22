import React, { useState } from "react";
import { Heart, MapPin, Clock, Users, Gift, Bell, Search, Filter, Calendar, TrendingUp, CheckCircle, User, LogOut, Home } from "lucide-react";

export default function RequestModal({ isOpen, onClose, onSubmit }) {
  const [organization, setOrganization] = useState("");
  const [type, setType] = useState("");
  const [peopleCount, setPeopleCount] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      organization,
      type,
      peopleCount,
      address,
      description,
    });
    // clear fields or keep them as you prefer
  };

  return (
<div className="fixed inset-0 z-50 overflow-y-auto">
  <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
    <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={onClose}></div>
    
    <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-xl">
      <h2 className="text-xl text-green-800 font-bold mb-4">Send Request</h2>
      
      <p className="text-gray-600 mb-6">
        Are you sure you want to send this request?
      </p>
      
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors font-medium"
        >
          Confirm
        </button>
      </div>
    </div>
  </div>
</div>
  );
}
