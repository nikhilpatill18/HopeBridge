import React from "react";
import DonationCard from "./DonationCard"; // adjust path if needed

export default function DonationGrid({ donations, onUpdateDonation, onDeleteDonation }) {
  if (!donations || donations.length === 0) {
    return <p className="text-gray-500">No donations found.</p>;
  }

  // Handler wrappers to pass donation id
  const handleUpdate = (id) => {
    if (onUpdateDonation) onUpdateDonation(id);
  };

  const handleDelete = (id) => {
    if (onDeleteDonation) onDeleteDonation(id);
  };

  return (
    <div className="grid gap-6 g  rid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
      {donations.map((donation) => (
        <DonationCard
          key={donation.id}
          title={donation.foodType}
          quantity={donation.quantity}
          description={donation.description}
          status={donation.status_id}
          date={donation.created_at}
          receiver={donation.receiverName}
          onUpdate={() => onUpdateDonation(donation.id  )}
          onDelete={() => handleDelete(donation.id)}
        />
      ))}
    </div>
  );
}
