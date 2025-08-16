import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DonorSidebar from "../../components/Donor/DonorSidebar";
import TopNav from "../../components/Donor/DonorTopNav";
import axios from "axios";

export default function RequestsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch donation requests for the donor
  const fetchRequests = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/requests/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      
      if (response.data.data) {
        // Get additional details for each request
        const requestsWithDetails = await Promise.all(
          response.data.data.map(async (request) => {
            try {
              // Get food item details
              const foodResponse = await axios.get(`http://localhost:5000/api/v1/requests/donations/get`, {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
                },
              });
              
              const foodItem = foodResponse.data.data.find(food => food.id === request.food_id);
              
              return {
                ...request,
                food_details: foodItem || {}
              };
            } catch (error) {
              console.error("Error fetching details for request:", error);
              return request;
            }
          })
        );
        
        setRequests(requestsWithDetails);
      }
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Handle accept request
  const handleAccept = async (requestId) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/v1/requests/${requestId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      
      if (response.status === 200) {
        alert("Request accepted successfully!");
        fetchRequests(); // Refresh the list
      }
    } catch (error) {
      console.error("Error accepting request:", error);
      alert("Failed to accept request. Please try again.");
    }
  };

  // Handle reject request
  const handleReject = async (requestId) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/v1/requests/${requestId}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      
      if (response.status === 200) {
        alert("Request rejected successfully!");
        fetchRequests(); // Refresh the list
      }
    } catch (error) {
      console.error("Error rejecting request:", error);
      alert("Failed to reject request. Please try again.");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'assigned':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex bg-green-50">
        <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-64">
            <div className="text-green-600 text-lg">Loading requests...</div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-green-50">
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="flex-1 p-6 md:ml-64">
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-green-800 mb-8">Donation Requests</h1>
          
          {requests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="text-gray-500 text-lg mb-4">No donation requests found</div>
              <p className="text-gray-400">When people request your donations, they will appear here.</p>
            </motion.div>
          ) : (
            <div className="grid gap-6">
              {requests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {request.food_details?.title || 'Food Donation Request'}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        {request.food_details?.description || 'Someone has requested your food donation'}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Quantity: {request.food_details?.quantity || 'N/A'}</span>
                        <span>Category: {request.food_details?.category || 'N/A'}</span>
                        <span>Location: {request.food_details?.location || 'N/A'}</span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Receiver Information</h4>
                        <p className="text-gray-600">Receiver ID: #{request.receiver_id}</p>
                        <p className="text-gray-600">Location: {request.receiver_location || 'Not specified'}</p>
                        {request.receiver_latitude && request.receiver_longitude && (
                          <p className="text-gray-600">
                            Coordinates: {request.receiver_latitude.toFixed(4)}, {request.receiver_longitude.toFixed(4)}
                          </p>
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 mb-2">Request Details</h4>
                        <p className="text-gray-600">Requested: {formatDate(request.request_time)}</p>
                        <p className="text-gray-600">Request ID: #{request.id}</p>
                        <p className="text-gray-600">Food ID: #{request.food_id}</p>
                      </div>
                    </div>
                    
                    {request.status === 'pending' && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Accept Request
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Reject Request
                        </button>
                      </div>
                    )}
                    
                    {request.status === 'accepted' && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="text-green-800 font-semibold">✓ Request Accepted</p>
                        <p className="text-green-600 text-sm">This request has been accepted and is ready for pickup.</p>
                      </div>
                    )}
                    
                    {request.status === 'cancelled' && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-red-800 font-semibold">✗ Request Rejected</p>
                        <p className="text-red-600 text-sm">This request has been rejected.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
