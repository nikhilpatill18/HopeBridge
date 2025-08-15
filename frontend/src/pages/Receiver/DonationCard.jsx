import React from "react";

export default function DonationCard({
  title,
  category,
  quantity,
  description,
  date,
  donorName,    
  donorLocation,
  onRequest,
  requestSent,
}) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 flex flex-col gap-3 shadow-md hover:shadow-lg relative">
      {/* Title and Category */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-green-800 leading-snug">
          {title}
          {category && (
            <span className="ml-3 px-2 py-0.5 bg-green-200 text-green-800 rounded-full text-xs font-semibold uppercase">
              {category}
            </span>
          )}
        </h3>
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
      )}

      {/* Quantity */}
      <p className="text-sm text-gray-700">
        <span className="font-medium">Quantity:</span> {quantity}
      </p>

      {/* Donor name */}
      {donorName && (
        <p className="text-sm text-gray-700">
          <span className="font-medium">Donor:</span> {donorName}
        </p>
      )}

      {/* Donor location */}
      {donorLocation && (
        <p className="text-sm text-gray-700">
          <span className="font-medium">Location:</span> {donorLocation}
        </p>
      )}

      {/* Date */}
      <p className="text-xs text-gray-400">Date: {new Date(date).toLocaleDateString()}</p>

      {/* Request Button */}
      <button
        onClick={onRequest}
        disabled={requestSent}
        className={`mt-2 px-4 py-2 rounded-lg shadow text-white text-sm transition-colors ${
          requestSent
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {requestSent ? "Request Sent" : "Send Request"}
      </button>
    </div>
  );
}
