import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, MapPin, Clock, Users, Gift, Bell, Search, Filter, Calendar, TrendingUp, CheckCircle, User, LogOut, Home } from "lucide-react";
import { DonationCard } from "./DonationCard";
import RequestModal from "./RequestModal"
import ReceiverSidebar from "../../components/Receiver/ReceiverSidebar";
import TopNav from "../../components/Receiver/ReceiverTopNav";
import axios from 'axios'

const QuickStatsCard = ({ icon: Icon, title, value, subtitle, bgColor }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`${bgColor} rounded-lg p-4 text-white shadow-sm`}
  >
    <div className="flex items-center justify-between mb-2">
      <Icon className="w-6 h-6 opacity-80" />
      <span className="text-2xl font-bold">{value}</span>
    </div>
    <h3 className="font-medium text-sm opacity-90">{title}</h3>
    {subtitle && <p className="text-xs opacity-75 mt-1">{subtitle}</p>}
  </motion.div>
);

function DonationsSection({ openRequestModal, sentRequests,fetchDonation,donations }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  
  useEffect(()=>{
    fetchDonation()
  },[])
  const filteredDonations = donations.filter(donation => {
    
    const matchesSearch = donation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donation.donor_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || donation.category.toLowerCase() === filterCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-4 mb-6">
        <QuickStatsCard
          icon={Gift}
          title="Available Today"
          value="18"
          subtitle="Fresh donations"
          bgColor="bg-green-500"
        />
        <QuickStatsCard
          icon={Users}
          title="Active Donors"
          value="12"
          subtitle="In your area"
          bgColor="bg-yellow-500"
        />
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by food type or donor name..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="relative w-full sm:w-48">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none cursor-pointer text-sm"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="cooked">Cooked Food</option>
            <option value="uncooked">Raw Ingredients</option>
            <option value="processed">Processed Items</option>
          </select>
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600 text-sm">
          {filteredDonations.length} donation{filteredDonations.length !== 1 ? 's' : ''} available
        </p>
        {sentRequests.size > 0 && (
          <p className="text-green-600 text-sm font-medium">
            {sentRequests.size} request{sentRequests.size !== 1 ? 's' : ''} sent
          </p>
        )}
      </div>

      {/* Donations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredDonations.map((donation, index) => (
          <motion.div
            key={donation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <DonationCard
              donation={donation}
              onRequest={openRequestModal}
              isRequested={sentRequests.has(donation.id)}
            />
          </motion.div>
        ))}
      </div>
      
      {filteredDonations.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No donations found</h3>
          <p className="text-gray-500">Try adjusting your search terms or filters.</p>
        </div>
      )}
    </div>
  );
}

// Main component
export default function ReceiverDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDonationId, setSelectedDonationId] = useState(null);
  const [sentRequests, setSentRequests] = useState(new Set());
  const [donations,setdonations]=useState([])
  const openRequestModal = (donationId) => {
    console.log("open request model",donationId);
    setSelectedDonationId(donationId);
    setModalOpen(true);
  };
  
  const closeRequestModal = () => {
    console.log("close request model");
    setModalOpen(false);
  };
  

  // to fetch the fooditems which the donor has listed
  const fetchDonation=async()=>{
    try {
      const response= await axios.get('http://127.0.0.1:5000/api/v1/requests/donations/get',{
        headers:{
          'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
        }
      })
      console.log(response); 
      if(response.status==200){
        setdonations(response.data.data)
      }   
    } catch (error) {
      console.log(error);
      
      
    }
  }
  // in this data comes from the request modal when the user submit the requets
  const handleRequestSubmit = async (formData) => {
    console.log(formData,selectedDonationId);
    const formdata=new FormData();
    formdata.append('food_id',selectedDonationId)
    formdata.append('quantity',formData.peopleCount)
    formdata.append('organization',formData.organization)
    formdata.append('receiver_location',formData.address)
    formdata.append('description',formData.description)
    formdata.append('type',formData.type)
    try {
      const response=await axios.post('http://127.0.0.1:5000/api/v1/requests/send-request',formdata,{
        headers:{
          'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
        }
      })
      fetchDonation();
    } catch (error) {
      console.log(error);
      
      
    }
    setModalOpen(false)
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-green-50 via-white to-yellow-50">
      <div className="flex">
        {/* Sidebar */}
        <ReceiverSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 min-h-screen md:ml-64">
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {/* Top Navigation */}
            <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

            {/* Welcome Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-6"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                Available Food Donations
              </h2>
              <p className="text-sm sm:text-base text-gray-700 mb-1">
                These meals are available from generous donors near you.
              </p>
              <p className="text-sm sm:text-base text-gray-700">
                If you need food, simply tap <span className="font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">"Send Request"</span> to reach out to a donor.
              </p>
            </motion.div>

            {/* Dashboard Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <DonationsSection 
                openRequestModal={openRequestModal} 
                sentRequests={sentRequests}
                fetchDonation={fetchDonation}
                donations={donations}
              />
            </motion.div>
          </div>
              
          <RequestModal
            isOpen={modalOpen}
            onClose={closeRequestModal}
            onSubmit={handleRequestSubmit}
          />
        </main>
      </div>
    </div>
  );
}