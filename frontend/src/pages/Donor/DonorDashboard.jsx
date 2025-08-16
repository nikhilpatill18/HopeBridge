import React, { useState,useEffect } from "react";
import { motion } from "framer-motion";
import DonorSidebar from "../../components/Donor/DonorSidebar";
import TopNav from "../../components/Donor/DonorTopNav";
import DonationGrid from "./DonationGrid";
import UpdateDonationModal from "./UpdateDonationModal";
import axios from "axios";

const badges = [
  { id: 1, name: "Impact Star", icon: "🌟" },
  { id: 2, name: "Kindness Champ", icon: "🏅" },
];

const savedLocations = [
  { id: 1, label: "Home", address: "123 Green St" },
  { id: 2, label: "Hostel", address: "456 Hope Ave" },
];

const dashboardCards = [
  { key: "active", label: "Active Donations", icon: "🚚" },
  { key: "past", label: "Past Donations", icon: "📜" },
  { key: "certificates", label: "Certificates", icon: "🏅" },
  { key: "locations", label: "Saved Locations", icon: "📍" },
];



// Dashboard Card
function DashboardCard({ icon, label, active, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-4 px-4 py-3 rounded-2xl shadow font-semibold transition bg-white/80 backdrop-blur text-gray-800 hover:shadow-lg hover:bg-green-50 flex-1 min-w-[150px] ${
        active
          ? "border-2 border-green-500 ring-2 ring-green-200"
          : "border border-gray-300"
      }`}
    >
      <span className="text-xl md:text-2xl">{icon}</span>
      <span className="text-sm md:text-lg">{label}</span>
    </motion.button>
  );
}

// Sections
function ActiveDonationsSection({ onUpdateDonation, onDeleteDonation }) {
 const [donations, setDonations] = useState([]);

 const fetchDonations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/v1/requests/donations",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        // Ensure donations is an array
        console.log("Fetched Donations:", response.data.data);
        setDonations(response.data.data || []);
      } catch (error) {
        console.error("Error fetching donations:", error);
        setDonations([]); // fallback to empty array
      }
    };

 
  useEffect(() => {
    
    fetchDonations();
  }, []); 

  console.log("Active Donations:", donations);
 
 

  return (
    <DonationGrid
      donations={donations}
      fetchDonations={fetchDonations}
      onUpdateDonation={onUpdateDonation}
      onDeleteDonation={onDeleteDonation}
    />
  );
}

function PastDonationsSection({ onUpdateDonation, onDeleteDonation }) {
   const [donations, setDonations] = useState([]);

   const fetchDonations = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/v1/requests/donations/past",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        // Ensure donations is an array
        console.log("Past Donations:", response.data);
        setDonations(response.data.data || []);
      } catch (error) {
        console.error("Error fetching donations:", error);
        setDonations([]); // fallback to empty array
      }
    };

  useEffect(() => {
    fetchDonations();
  }, []); 

  
  console.log("Past donation:", donations);

  return (
    <DonationGrid
      donations={donations}
      fetchDonations={fetchDonations}
      onUpdateDonation={onUpdateDonation}
      onDeleteDonation={onDeleteDonation}
      showUpdate={false}
    />
  );
}

function CertificatesSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-wrap gap-4"
    >
      {badges.map(({ id, icon, name }) => (
        <div
          key={id}
          className="bg-yellow-100 rounded-lg p-4 shadow w-20 flex flex-col items-center hover:shadow-lg transition"
        >
          <span className="text-2xl">{icon}</span>
          <p className="mt-1 font-semibold text-yellow-700 text-center text-xs">
            {name}
          </p>
        </div>
      ))}
    </motion.div>
  );
}

function SavedLocationsSection() {
  return (
    <ul className="space-y-3">
      {savedLocations.map(({ id, label, address }) => (
        <li
          key={id}
          className="bg-white/70 backdrop-blur rounded-md p-3 shadow border border-gray-300 hover:shadow-lg transition"
        >
          <p className="font-semibold text-green-800">{label}</p>
          <p className="text-gray-700 text-sm">{address}</p>
        </li>
      ))}
    </ul>
  );
}

// Main component
export default function DonorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState("active");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDonation, setSelectedDonation] = useState(null);

  const handleUpdateClick = (donation) => {
    setSelectedDonation(donation);
    setModalOpen(true);
  };

  const handleUpdateDonation = async (updatedDonation) => {
    try {
      console.log("Updating donation:", updatedDonation);
      
      const response = await axios.put(
        `http://localhost:5000/api/v1/requests/donations/${updatedDonation.id}`,
        {
          title: updatedDonation.title,
          description: updatedDonation.description,
          quantity: updatedDonation.quantity,
          location: updatedDonation.location,
          category_name: updatedDonation.category,
          status: updatedDonation.status
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      if (response.status === 200) {
        alert("Donation updated successfully!");
        setModalOpen(false);
        // Refresh the donations list
        window.location.reload(); // Simple refresh for now
      }
    } catch (error) {
      console.error("Error updating donation:", error);
      alert("Failed to update donation. Please try again.");
    }
  };

  const handleDeleteDonation = (donationId) => {
    console.log("Deleted donation with id:", donationId);
    alert("Donation Deleted");
  };

  const renderSelectedSection = () => {
    switch (selected) {
      case "active":
        return (
          <ActiveDonationsSection
            onUpdateDonation={handleUpdateClick}
            onDeleteDonation={handleDeleteDonation}
          />
        );
      case "past":
        return (
          <PastDonationsSection
            onUpdateDonation={handleUpdateClick}
            onDeleteDonation={handleDeleteDonation}
          />
        );
      case "certificates":
        return <CertificatesSection />;
      case "locations":
        return <SavedLocationsSection />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50 animate-gradient">
      {/* Sidebar */}
      <DonorSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="md:ml-64 flex-1 h-screen overflow-y-auto px-3 sm:px-6 pt-6 flex flex-col">
        {/* Top Navigation */}
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Dashboard Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-wrap gap-4 pb-4 sm:gap-6">
            {dashboardCards.map(({ key, label, icon }) => (
              <DashboardCard
                key={key}
                icon={icon}
                label={label}
                active={selected === key}
                onClick={() => setSelected(key)}
              />
            ))}
          </div>
        </motion.div>

        {/* Selected Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 rounded-2xl shadow-lg border border-gray-200 bg-white/70 backdrop-blur-md p-4 sm:p-6 h-auto"
        >
          <h2 className="text-lg sm:text-2xl font-bold text-green-700 mb-4 sm:mb-6">
            {dashboardCards.find((c) => c.key === selected)?.label}
          </h2>
          {renderSelectedSection()}
        </motion.section>

        {/* Update Modal */}
        <UpdateDonationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          donation={selectedDonation}
          onUpdate={handleUpdateDonation}
        />
      </main>
    </div>
  );
}
