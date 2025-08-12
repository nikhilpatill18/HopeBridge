import React from "react";

export default function DonationCard({ title, quantity, description, status, date, receiver }) {
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-700 shadow-inner shadow-green-300/40";
      case "pickedup":
        return "bg-blue-100 text-blue-700 shadow-inner shadow-blue-300/40";
      case "cancelled":
        return "bg-red-100 text-red-700 shadow-inner shadow-red-300/40";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div
      className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 flex flex-col gap-3 
                 shadow-md hover:shadow-lg hover:shadow-gray-500/40 
                 transition-shadow duration-300"
    >
      {/* Title & Status */}
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-green-800 leading-snug">{title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyles(status)}`}>
          {status}
        </span>
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>
      )}

      {/* Quantity & Receiver */}
      <p className="text-sm text-gray-700"><span className="font-medium">Quantity:</span> {quantity}</p>
      {receiver && <p className="text-sm text-gray-700"><span className="font-medium">Receiver:</span> {receiver}</p>}

      {/* Date */}
      <p className="text-xs text-gray-400 mt-auto">Date: {new Date(date).toLocaleDateString()}</p>
    </div>
  );
}
