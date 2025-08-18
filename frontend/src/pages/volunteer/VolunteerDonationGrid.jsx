import React from "react";
import VolunteerDonationCard from "./VolunteerDonationCard";

export default function VolunteerDonationGrid({ donations, isVolunteer, onVolunteerAction,onAcceptRequest }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {donations.map((donation) => (
        <VolunteerDonationCard
          key={donation.id}
          donation={donation}
          isVolunteer={isVolunteer}
          onVolunteerAction={onVolunteerAction}
          onAcceptRequest={onAcceptRequest}
          
          
        />
      ))}
    </div>
  );
}
