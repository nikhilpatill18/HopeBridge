import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar";
import VolunteerTopNav from "../../components/volunteer/VolunteerTopNav";
import VolunteerDonationGrid from "./VolunteerDonationGrid";
import VolunteerResponseModal from "./VolunteerResponseModal";
import ActiveDelivery from "../../components/volunteer/ActiveDelivery";
import  axios from 'axios'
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
  { key: "Delivery", label: "Active Delivery", icon: "📜" },
  { key: "achievements", label: "Achievements", icon: "🏅" },
];

export default function VolunteerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSection, setSelectedSection] = useState("active");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);
  const [deliveries, setDeliveries] = useState([]);
  const [activedelivery,setactivedelivery]=useState([])
  const [is_active,setisActive]=useState(false)


  const fetchDelivery= async()=>{
    try {
      const response=await axios.get('http://127.0.0.1:5000/api/v1/volunteer/get-requests',{
        headers:{
          'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
        }
      })      
      if(response.status==200){        
        setisActive(response.data.is_active)
        setDeliveries(response.data.data)
      }
    } catch (error) {
      console.log(error);
      
      
    }
  }
  const handleAcceptrequest=async(id)=>{    
    if(is_active){
      alert('First complete the assigned delivery')
      return
    }
      try {
        const response=await axios.get(`http://127.0.0.1:5000/api/v1/volunteer/accept-request/${id}`
          ,{
            headers:{
              'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
            }
          }
        )
        console.log(response);
        if(response.status==200){
          fetchDelivery()
        }  
        // console.log(id);        
      } catch (error) {
        console.log(error); 
      }
    }

    const fetchActiveDelivery=async()=>{
      try {
        const response=await axios.get('http://127.0.0.1:5000/api/v1/volunteer/active-delivery',{headers:{
          'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
        }})

        if(response.status==200){
        console.log(response.data.active_deliveries);
        setactivedelivery(response.data.active_deliveries)
        }
        
      } catch (error) {
        console.log(error);
        
        
      }
    }

    const handleUpdateStatus=async(id,updateStatus)=>{
      try {
          const response=await axios.put(`http://127.0.0.1:5000/api/v1/volunteer/update-status/${id}`,{status:updateStatus},{headers:{
      'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
    }})
    if(response.status==200){
      fetchActiveDelivery()
    }
      } catch (error) {
        console.log(error);
        
        
      }
    }

    const [certificate,setcertificate]=useState([])
  const fetchCertificate=async()=>{
    try {
      const response=await axios.get('http://127.0.0.1:5000/api/v1/auth/certificate',{headers:{
        'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
      }})
      console.log(response ,"data");
      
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


  
useEffect(() => {

  // Run initially
  fetchDelivery();
  fetchActiveDelivery()
}, []); 


  // Notifications state
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New donation: Bread available", read: false },
    { id: 2, message: "Reminder: Delivery scheduled tomorrow", read: false },
  ]);

  // Sample deliveries

  // Handle Accept/Reject button click
  const handleVolunteerAction = (delivery, action) => {
    setSelectedDelivery(delivery);
    setSelectedAction(action);
    setModalOpen(true);
  };

  // Confirm accept/reject and update delivery status
  const handleConfirmAction = () => {
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === selectedDelivery.id
          ? { ...d, status: selectedAction === "accept" ? "accepted" : "rejected" }
          : d
      )
    );
    setModalOpen(false);
    setSelectedDelivery(null);
    setSelectedAction(null);
  };

  // Mark notification as read
  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  // Render dashboard content based on selected section
  const renderSection = () => {
    if (selectedSection === "active") {
      const activeDeliveries = deliveries.filter((d) => d.status === "active");
      if (activeDeliveries.length === 0)
        return <p className="text-center text-gray-500">No active deliveries available.</p>;

      return (
        <VolunteerDonationGrid
          donations={activeDeliveries}
          isVolunteer
          onVolunteerAction={handleVolunteerAction}
          onAcceptRequest={handleAcceptrequest}
       
        />
      );
    } else if (selectedSection === "Delivery") {
      if (activedelivery.length === 0)
        return <p className="text-center text-gray-500">No past deliveries available.</p>;
      return <ActiveDelivery activedelivery={activedelivery} handleUpdateStatus={handleUpdateStatus}/>;
    } else if (selectedSection === "achievements") {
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
  };

  return (
    <div className="min-h-screen flex bg-green-50">
      <VolunteerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col">
        <div className="md:ml-72 mt-4 mb-2">
          <VolunteerTopNav
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
            notifications={notifications}
            onMarkRead={handleMarkNotificationRead}
          />
        </div>

        <main className="flex-1 p-8 overflow-y-auto md:ml-64 pt-4">
          <div className="flex flex-wrap gap-4 pb-4 sm:gap-6">
            {dashboardCards.map(({ key, label, icon }) => (
              <motion.button
                key={key}
                onClick={() => setSelectedSection(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl shadow font-semibold transition bg-white/80 backdrop-blur text-gray-800 hover:shadow-lg hover:bg-green-50 flex-1 min-w-[150px] ${
                  selectedSection === key
                    ? "border-2 border-green-500 ring-2 ring-green-200"
                    : "border border-gray-300"
                }`}
              >
                <span className="text-xl md:text-2xl">{icon}</span>
                <span className="text-sm md:text-lg">{label}</span>
              </motion.button>
            ))}
          </div>

          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-2 rounded-2xl shadow-lg border border-gray-200 bg-white/70 backdrop-blur-md p-6"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-green-700 mb-6">
              {dashboardCards.find((c) => c.key === selectedSection)?.label}
            </h2>

            {renderSection()}
          </motion.section>
        </main>

        <VolunteerResponseModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          delivery={selectedDelivery}
          action={selectedAction}
          onConfirm={handleConfirmAction}
        />
      </div>
    </div>
  );
}
