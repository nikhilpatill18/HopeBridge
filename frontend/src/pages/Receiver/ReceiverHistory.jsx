import React, { useEffect, useState } from "react";
import TopNav from "../../components/Receiver/ReceiverTopNav";
import Sidebar from "../../components/Receiver/ReceiverSidebar";
import axios from "axios";

export default function ReceiverHistoryPage() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [request, setrequest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Sample request history for fallback
  const history = [
    {
      id: 1,
      title: "Bread",
      category: "Cooked",
      description: "Freshly baked wheat bread for breakfast.",
      quantity: 5,
      donorName: "Alice Johnson",
      volunteerName: "John Doe",
      status: "Completed",
      requestedDate: "2025-08-10",
      pickupLocation: "HopeBridge Warehouse",
      deliverLocation: "Sunrise Shelter",
    },
    {
      id: 2,
      title: "Rice",
      category: "Uncooked",
      description: "Premium quality rice bags.",
      quantity: 10,
      donorName: "Community Care Org",
      volunteerName: "Sarah Lee",
      status: "Pending",
      requestedDate: "2025-08-12",
      pickupLocation: "Community Center",
      deliverLocation: "Green Valley Apartments",
    },
    {
      id: 3,
      title: "Milk",
      category: "Processed",
      description: "Fresh milk cartons for children's nutrition.",
      quantity: 2,
      donorName: "Happy Farms",
      volunteerName: "Michael Smith",
      status: "Rejected",
      requestedDate: "2025-08-15",
      pickupLocation: "Happy Farms Dairy",
      deliverLocation: "Shanti Orphanage",
    },
  ];

  const fetchRequest = async () => {
    try {
      setLoading(true);
      console.log("ksndvasdgfvasjidfnsji");
      const response = await axios.get('http://127.0.0.1:5000/api/v1/requests/', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken')}` }
      });
      
      if (response.status === 200) {

        console.log(response.data);
        setrequest(response.data.data);
      }
    } catch (error) {
      console.log(error);
      // Use sample data for demo purposes
      setrequest(history);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequest();
  }, []);

  const filteredRequests = request.filter(req => {
    if (filter === 'all') return true;
    return req.status.toLowerCase() === filter;
  });

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return '✅';
      case 'pending':
        return '⏳';
      case 'rejected':
        return '❌';
      default:
        return '📋';
    }
  };

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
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

  if (loading) {
    return (
      <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="md:ml-64 flex-1 h-screen overflow-y-auto px-6 pt-6 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your request history...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="md:ml-64 flex-1 h-screen overflow-y-auto">
        <div className="px-6 pt-6 pb-8">
          {/* Top Navigation */}
          <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

          {/* Header Section */}
          <div className="mb-8 mt-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-green-800 mb-2">Request History</h1>
                <p className="text-gray-600">Track all your food requests and their status</p>
              </div>
              
              {/* Filter Buttons */}
              <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'completed', 'cancelled'].map((status) => (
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
                        ({request.filter(req => req.status.toLowerCase() === status).length})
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
                <div className="p-2 bg-green-100 rounded-lg">
                  <span className="text-green-600 text-xl">📊</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Total Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{request.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <span className="text-green-600 text-xl">✅</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Completed</p>
                  <p className="text-2xl font-bold text-green-600">
                    {request.filter(req => req.status.toLowerCase() === 'completed').length}
                  </p>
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
                    {request.filter(req => req.status.toLowerCase() === 'pending').length}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <span className="text-red-600 text-xl">❌</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-500">Rejected</p>
                  <p className="text-2xl font-bold text-red-600">
                    {request.filter(req => req.status.toLowerCase() === 'rejected').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Request Cards */}
          <div className="space-y-4">
            {!filteredRequests.length && !loading && (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-4xl text-gray-400">📋</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {filter === 'all' ? 'No requests yet' : `No ${filter} requests`}
                </h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  {filter === 'all' 
                    ? "You haven't made any requests yet. Your past requests will appear here when you start requesting food items."
                    : `You don't have any ${filter} requests at the moment.`
                  }
                </p>
              </div>
            )}

            {filteredRequests.map((req) => {
              const statusBadgeClass =
                req.status.toLowerCase() === "completed"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : req.status.toLowerCase() === "pending"
                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                  : req.status.toLowerCase() === "rejected"
                  ? "bg-red-50 text-red-700 border-red-200"
                  : "bg-gray-50 text-gray-700 border-gray-200";

              return (
                <div
                  key={req.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-xl font-bold text-gray-900">{req.title}</h2>
                          <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getCategoryColor(req.category)}`}>
                            {req.category}
                          </span>
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full border flex items-center gap-1 ${statusBadgeClass}`}>
                            <span>{getStatusIcon(req.status)}</span>
                            {req.status}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{req.description}</p>
                      </div>
                      <div className="text-right text-sm text-gray-500 ml-4">
                        <p className="font-medium">Requested</p>
                        <p>{new Date(req.requestedDate).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}</p>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 text-sm">📦</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Quantity</p>
                          <p className="text-sm font-semibold text-gray-900">{req.quantity} units</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 text-sm">👤</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Donor</p>
                          <p className="text-sm font-semibold text-gray-900">{req.donorName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 text-sm">🚚</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Volunteer</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {req.volunteerName || 'Not assigned yet'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <span className="text-orange-600 text-sm">📍</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Pickup</p>
                          <p className="text-sm font-semibold text-gray-900">{req.pickupLocation}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg md:col-span-2">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-600 text-sm">🏠</span>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Delivery Location</p>
                          <p className="text-sm font-semibold text-gray-900">{req.deliverLocation}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}