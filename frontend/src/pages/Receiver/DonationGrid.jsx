import React from "react";
import DonationCard from "./DonationCard";

export default function DonationGrid({ donations , onRequest , sentRequests}) {
  if (!donations || donations.length === 0) {
    return <p className="text-gray-500">No donations found.</p>;
  }
  return (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
        {donations.map((donation) => (
            <DonationCard
            key={donation.id}
            title={donation.foodType}
            category={donation.category}  
            quantity={donation.quantity}
            description={donation.description}
            date={donation.created_at}
            donorName={donation.donorName}         // ensure data has this
            donorLocation={donation.donorLocation}
            onRequest={() => onRequest(donation.id)}
             requestSent={sentRequests.has(donation.id)}
            />
        ))}
      </div>
    );
  }
