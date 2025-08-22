import React, { useState,useEffect } from "react";
import { motion } from "framer-motion";
import DonorSidebar from "../../components/Donor/DonorSidebar";
import TopNav from "../../components/Donor/DonorTopNav";
import DonationGrid from "./DonationGrid";
import UpdateDonationModal from "./UpdateDonationModal";
import axios from "axios";
import { Download } from "lucide-react";

const handleDownload = async (url, title) => {
  try {
    // Method 1: For same-origin images or when CORS is properly configured
    const response = await fetch(url);
    const blob = await response.blob();
    
    // Create download link
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    
    // Extract file extension from URL or default to jpg
    const extension = url.split('.').pop() || 'jpg';
    link.download = `${title}.${extension}`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up
    window.URL.revokeObjectURL(downloadUrl);
    
  } catch (error) {
    console.error('Download failed:', error);
    
    // Fallback method: Open in new tab
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.download = `${title}.jpg`;
    link.click();
  }
};

const dashboardCards = [
  { key: "active", label: "Active Donations", icon: "🚚" },
  { key: "past", label: "Past Donations", icon: "📜" },
  { key: "certificates", label: "Certificates", icon: "🏅" },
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
  const [certificate,setcertificate]=useState([])
  const fetchCertificate=async()=>{
    try {
      const response=await axios.get('http://127.0.0.1:5000/api/v1/auth/certificate',{headers:{
        'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
      }})
      console.log(response);
      
      if(response.status==200){
        setcertificate( response.data.data)
      }
    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    fetchCertificate()
  },[])
  return (
            <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="flex flex-wrap gap-4"
>
  <div className="grid grid-cols-2 gap-4">
    {certificate.map(cert => (
      <div key={cert.id} className="p-4 border rounded shadow relative group">
        <img src={cert.url} alt={cert.title} className="w-full h-auto" />
        <p className="mt-2 text-center font-bold">{cert.title}</p>
        
        {/* Download Button */}
        <button
          onClick={() => handleDownload(cert.url, cert.title)}
          className="absolute top-2 right-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg"
          title={`Download ${cert.title}`}
        >
          <Download size={16} />
        </button>
      </div>
    ))}
  </div>
</motion.div>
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
