import React from "react";
import DonationCard from "./DonationCard"; // adjust path if needed
import axios from "axios";

// showUpdate: controls whether update option is shown in donation cards
// - true (default): shows both update and delete options for active donations
// - false: shows only delete option (used for past donations)
export default function DonationGrid({ donations, onUpdateDonation, onDeleteDonation, fetchDonations, showUpdate = true }) {
  if (!donations || donations.length === 0) {
    return <p className="text-gray-500">No donations found.</p>;
  }

  // Handler wrappers to pass donation id

  const handleDelete = async(id) => {
    try{
    const response = await axios.delete(`http://localhost:5000/api/v1/requests/donations/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }
  );
      if(response.status === 200) {
        alert("Donation deleted successfully!");
        fetchDonations(); // Refresh donations after deletion
      }
}catch (error) {
      console.error("Error deleting donation:", error);
      alert("Failed to delete donation. Please try again.");
      return;
    }
  };

  return (
    <div className="grid gap-6 g  rid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
      {donations.map((donation) => (
        console.log(donation),
        <DonationCard
          key={donation.id}
          title={donation.title}
          quantity={donation.quantity}
          description={donation.description}
          status={donation.status}
          date={donation.created_at}
          receiver={donation.receiverName}
<<<<<<< HEAD
          onUpdate={() => onUpdateDonation(donation.id  )}
=======
          onUpdate={() => onUpdateDonation(donation)}
>>>>>>> 9d951467c32e931e3f67fcf5032d202f9fdfe2d7
          onDelete={() => handleDelete(donation.id)}
          showUpdate={showUpdate}
        />
      ))}
    </div>
  );
}
