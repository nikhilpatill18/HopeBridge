import React from "react";
import axios from 'axios'

export default function VolunteerDonationCard({ donation, isVolunteer, onVolunteerAction,onAcceptRequest }) {
  
  return (
    <div className="bg-white rounded-md shadow p-5 w-full max-w-sm md:max-w-xs">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-xl font-semibold text-green-700 truncate">{donation.title}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${
            donation.status === "active"
              ? "bg-green-100 text-green-600 border border-green-300"
              : donation.status === "accepted"
              ? "bg-blue-100 text-blue-700 border border-blue-300"
              : "bg-red-100 text-red-600 border border-red-300"
          }`}
        >
          {donation.status}
        </span>
      </div>
      <div className="text-gray-700 mb-2 line-clamp-3">{donation.description}</div>
      <div className="text-sm text-gray-600 mb-2">Quantity: {donation.quantity}</div>
      <div className="text-xs text-gray-400">
        Date: {new Date(donation.createdAt).toLocaleDateString()}
      </div>

      {isVolunteer && donation.status === "active" && (
        <div className="flex gap-2 mt-4 flex-col sm:flex-row">
          <button
            className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-700 transition"
            onClick={()=>onAcceptRequest(donation.id)}
          >
            Accept
          </button>
          <button
            className="flex-1 bg-red-400 text-white py-2 rounded hover:bg-red-600 transition"
            onClick={() => onVolunteerAction(donation, "reject")}
          >
            Reject
          </button>
        </div>
      )}

      {(donation.status === "accepted" || donation.status === "rejected") && (
        <p
          className={`mt-4 font-semibold ${
            donation.status === "accepted" ? "text-blue-700" : "text-red-600"
          }`}
        >
          {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
        </p>
      )}
    </div>
  );
}
