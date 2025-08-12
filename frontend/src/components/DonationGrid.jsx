import React from "react";
import DonationCard from "./DonationCard"; // ✅ adjust path if needed

export default function DonationGrid({ donations }) {
  if (!donations || donations.length === 0) {
    return <p className="text-gray-500">No donations found.</p>;
  }

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
      {donations.map((donation) => (
        <DonationCard
          key={donation.id}
          title={donation.foodType}         // 🔹 match backend key
          quantity={donation.quantity}
          description={donation.description} // ✅ NEW field
          status={donation.status_id}       // 🔹 match backend
          date={donation.created_at}        // 🔹 match backend
          receiver={donation.receiverName}
        />
      ))}
    </div>
  );
}
