import React, { useState } from "react";
import { motion } from "framer-motion";
import TopNav from "../../components/Receiver/ReceiverTopNav";
import Sidebar from "../../components/Receiver/ReceiverSidebar";
import DonationGrid from "../../pages/Receiver/DonationGrid"
import RequestModal from "./RequestModal";

// Sections
function DonationsSection({openRequestModal,sentRequests}) {
  const donations = [
  {
    id: 1,
    foodType: "Bread",
    category: "Cooked",
    quantity: "5 loaves",
    description: "Freshly baked bread for community breakfast program.",
    donorName: "Alice Johnson",
    donorLocation: "123 Green St",
    created_at: "2025-08-10",
  },
  {
    id: 2,
    foodType: "Rice",
    category: "Uncooked",
    quantity: "10 kgs",
    description: "High-quality rice to be distributed to local shelters.",
    donorName: "Community Care Org",
    donorLocation: "456 Hope Ave",
    created_at: "2025-08-08",
  },
  {
    id: 3,
    foodType: "Milk",
    category: "Processed",
    quantity: "2 litres",
    description: "Fresh milk for orphanage children’s daily nutrition.",
    donorName: "Happy Farms",
    donorLocation: "789 Sunshine Blvd",
    created_at: "2025-08-11",
  },
];


  return (
    <DonationGrid
      donations={donations} onRequest={openRequestModal} sentRequests={sentRequests} 
    />
  );
}

 


// Main component
export default function ReceiverDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDonationId, setSelectedDonationId] = useState(null);
  const [sentRequests, setSentRequests] = useState(new Set());

  const openRequestModal = (donationId) => {
    setSelectedDonationId(donationId);
    setModalOpen(true);
  };
   const closeRequestModal = () => {
    setModalOpen(false);
  };
  const handleRequestSubmit = (formData) => {
    // You can handle formData here (send to API, etc.)
    alert("Your request has been sent!");

    setSentRequests((prev) => new Set(prev).add(selectedDonationId));
    setModalOpen(false);
  };


  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50 animate-gradient">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="md:ml-64 flex-1 h-screen overflow-y-auto px-3 sm:px-6 pt-6 flex flex-col">
        {/* Top Navigation */}
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

<p className="text-gray-700 mb-2 text-center">
  These meals are available from generous donors near you.
</p>
<p className="text-gray-700 mb-4 text-center">
  If you need food, simply tap <span className="font-semibold text-green-700">"Send Request"</span> to reach out to a donor.
</p>

        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
            <DonationsSection openRequestModal={openRequestModal} sentRequests={sentRequests}/>
        </motion.div>
              
        <RequestModal
          isOpen={modalOpen}
          onClose={closeRequestModal}
          onSubmit={handleRequestSubmit}
        />
      </main>
    </div>
  );
}
