import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DonorSidebar from "../../components/Donor/DonorSidebar";
import TopNav from "../../components/Donor/DonorTopNav";
import axios from "axios";

export default function RequestsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(null);

  // Fetch donation requests for the donor
  const fetchRequests = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/requests/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      console.log(response.data.data);
      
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
    setActionLoading(requestId);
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
    } finally {
      setActionLoading(null);
    }
  };

  // Handle reject request
  const handleReject = async (requestId) => {
    setActionLoading(requestId);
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
    } finally {
      setActionLoading(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'accepted':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'assigned':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'accepted':
        return '✅';
      case 'rejected':
      case 'cancelled':
        return '❌';
      case 'assigned':
        return '🚚';
      case 'completed':
        return '🎉';
      default:
        return '📋';
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'cooked':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'uncooked':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'processed':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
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

  const filteredRequests = requests.filter(request => {
    if (filter === 'all') return true;
    return request.status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 p-6 md:ml-64">
          <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
              <div className="text-green-600 text-lg font-medium">Loading requests...</div>
              <div className="text-gray-500 text-sm mt-2">Please wait while we fetch your donation requests</div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <main className="flex-1 p-6 md:ml-64">
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-green-800 mb-2">Donation Requests</h1>
                <p className="text-gray-600">Manage incoming requests for your food donations</p>
              </div>
              
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'accepted', 'cancelled', 'assigned', 'completed'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      filter === status
                        ? 'bg-green-600 text-white shadow-md'
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                    {status !== 'all' && (
                      <span className="ml-1 text-xs opacity-75">
                        ({requests.filter(req => req.status === status).length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <span className="text-blue-600 text-xl">📊</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Total Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{requests.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <span className="text-yellow-600 text-xl">⏳</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Pending</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {requests.filter(req => req.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <span className="text-green-600 text-xl">✅</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Accepted</p>
                  <p className="text-2xl font-bold text-green-600">
                    {requests.filter(req => req.status === 'accepted').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <span className="text-purple-600 text-xl">🎉</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Completed</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {requests.filter(req => req.status === 'completed').length}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {filteredRequests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-4xl text-gray-400">📋</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {filter === 'all' ? 'No requests found' : `No ${filter} requests`}
              </h3>
              <p className="text-gray-500 max-w-md mx-auto">
                {filter === 'all' 
                  ? "When people request your donations, they will appear here."
                  : `You don't have any ${filter} requests at the moment.`
                }
              </p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-xl font-bold text-gray-900">
                            {request.food_details?.title || 'Food Donation Request'}
                          </h3>
                          {request.food_details?.category && (
                            <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getCategoryColor(request.food_details.category)}`}>
                              {request.food_details.category}
                            </span>
                          )}
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full border flex items-center gap-1 ${getStatusColor(request.status)}`}>
                            <span>{getStatusIcon(request.status)}</span>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                          {request.food_details?.description || 'Someone has requested your food donation'}
                        </p>
                      </div>
                      <div className="text-right text-sm text-gray-500 ml-4">
                        <p className="font-medium">Requested</p>
                        <p>{formatDate(request.requestedDate)}</p>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm">📦</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Quantity</p>
                          <p className="text-sm font-semibold text-gray-900">{request.quantity || 'N/A'}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-orange-600 text-sm">📍</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Pickup Location</p>
                          <p className="text-sm font-semibold text-gray-900">{request.pickupLocation || 'N/A'}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-sm">🏢</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Organization</p>
                          <p className="text-sm font-semibold text-gray-900">{request.organization}</p>
                        </div>
                      </div>
                    </div>

                    {/* Receiver Information */}
                    {request.deliverLocation && (
                      <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-blue-600">🏠</span>
                          <h4 className="font-semibold text-blue-900">Drop Location</h4>
                        </div>
                        <p className="text-blue-700 text-sm">{request.deliverLocation}</p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    {request.status === 'pending' && (
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => handleAccept(request.id)}
                          disabled={actionLoading === request.id}
                          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                          {actionLoading === request.id ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                              Processing...
                            </>
                          ) : (
                            <>
                              <span>✅</span>
                              Accept Request
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          disabled={actionLoading === request.id}
                          className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
                        >
                          {actionLoading === request.id ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                              Processing...
                            </>
                          ) : (
                            <>
                              <span>❌</span>
                              Reject Request
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Status Messages */}
                    {request.status === 'accepted' && (
                      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-green-600 text-lg">✅</span>
                          <p className="text-green-800 font-semibold">Request Accepted</p>
                        </div>
                        <p className="text-green-600 text-sm">This request has been accepted and is ready for pickup.</p>
                      </div>
                    )}

                    {(request.status === 'rejected' || request.status === 'cancelled') && (
                      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-red-600 text-lg">❌</span>
                          <p className="text-red-800 font-semibold">Request Rejected</p>
                        </div>
                        <p className="text-red-600 text-sm">This request has been rejected.</p>
                      </div>
                    )}

                    {request.status === 'assigned' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-blue-600 text-lg">🚚</span>
                          <p className="text-blue-800 font-semibold">Volunteer Assigned</p>
                        </div>
                        <p className="text-blue-600 text-sm">A volunteer has been assigned to handle this request.</p>
                      </div>
                    )}

                    {request.status === 'completed' && (
                      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-purple-600 text-lg">🎉</span>
                          <p className="text-purple-800 font-semibold">Request Completed</p>
                        </div>
                        <p className="text-purple-600 text-sm">This donation has been successfully delivered. Thank you for your contribution!</p>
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