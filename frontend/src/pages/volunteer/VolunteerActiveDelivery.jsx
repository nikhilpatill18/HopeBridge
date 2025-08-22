import React, { useState, useEffect } from "react";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar";
import VolunteerNotification from "./VolunteerNotification";
import axios from "axios";

export default function ActiveDeliveries() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New donation: Bread available", read: false },
    { id: 2, message: "Reminder: Delivery scheduled tomorrow", read: false },
  ]);
  const [acceptedDeliveries, setAcceptedDeliveries] = useState([]);
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const fetchPastDeliveries = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/v1/volunteer/get-requests/past",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      setAcceptedDeliveries(response.data.data);
    } catch (error) {
      console.error("Error fetching past deliveries:", error);
    }
  };

  useEffect(() => {
    fetchPastDeliveries();
  }, []);

  const handleUpdateStatus = (id) => {
    setAcceptedDeliveries((prev) =>
      prev.map((d) =>
        d.assignment_id === id ? { ...d, status: "delivered" } : d
      )
    );
    setMenuOpenId(null);
  };

  const openInGoogleMaps = (address) => {
    const query = encodeURIComponent(address);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank"
    );
    setMenuOpenId(null);
  };

  const filteredDeliveries = acceptedDeliveries.filter((delivery) => {
    const matchesSearch = delivery.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || delivery.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalDeliveries = acceptedDeliveries.length;
  const deliveredCount = acceptedDeliveries.filter(d => d.status === "delivered").length;
  const inProgressCount = totalDeliveries - deliveredCount;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-green-50 via-white to-blue-50">
      <VolunteerSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col">
        {/* Enhanced Top Navigation */}
        <header className="flex items-center justify-between px-8 py-6 bg-white/80 backdrop-blur-md border-b border-green-100 sticky top-0 left-0 right-0 z-30 md:ml-64 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-xl text-green-700 hover:bg-green-100 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent">
                Past Deliveries
              </h1>
              <p className="text-sm text-gray-600 mt-1">Track your completed delivery history</p>
            </div>
          </div>
          <div className="ml-auto flex items-center space-x-5 hidden md:flex">
            <VolunteerNotification
              notifications={notifications}
              onMarkRead={handleMarkNotificationRead}
            />
            <a href="/volunteer/profile" className="group">
              <img
                src="https://randomuser.me/api/portraits/women/90.jpg"
                alt="Profile"
                className="w-12 h-12 rounded-full shadow-lg border-2 border-white group-hover:border-green-200 transition-all duration-200"
              />
            </a>
          </div>
        </header>

        {/* Enhanced Content */}
        <main className="flex-1 p-8 overflow-y-auto md:ml-64">
          {/* Stats Cards */}
          

          {/* Search and Filter Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search deliveries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* Deliveries Grid */}
          <section className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-8">
            {filteredDeliveries.length === 0 ? (
              <div className="text-center py-16">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No deliveries found</h3>
                <p className="text-gray-500">
                  {searchTerm || filterStatus !== "all" 
                    ? "Try adjusting your search or filter criteria"
                    : "You haven't completed any deliveries yet. Start making a difference today!"
                  }
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Your Delivery History
                    <span className="ml-2 text-lg font-normal text-gray-500">
                      ({filteredDeliveries.length} {filteredDeliveries.length === 1 ? 'delivery' : 'deliveries'})
                    </span>
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredDeliveries.map((delivery) => (
                    <div
                      key={delivery.assignment_id}
                      className="group bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      {/* Card Header */}
                      <div className="p-6 pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl font-bold text-gray-800 truncate flex-1 mr-3">
                            {delivery.title}
                          </h3>
                          <span
                            className={`px-3 py-1.5 text-xs font-semibold rounded-full shadow-sm flex-shrink-0 ${
                              delivery.status === "delivered"
                                ? "bg-gradient-to-r from-gray-500 to-gray-600 text-white"
                                : "bg-gradient-to-r from-green-500 to-green-600 text-white"
                            }`}
                          >
                            {delivery.status
                              ? delivery.status.charAt(0).toUpperCase() +
                                delivery.status.slice(1)
                              : "Delivered"}
                          </span>
                        </div>

                        {/* Food Images Gallery */}
                        {delivery.images?.length > 0 && (
                          <div className="mb-4">
                            <div className="flex gap-2 overflow-x-auto pb-2">
                              {delivery.images.slice(0, 4).map((img, i) => (
                                <div key={i} className="relative flex-shrink-0">
                                  <img
                                    src={img}
                                    alt="Food"
                                    className="w-20 h-20 object-cover rounded-xl border-2 border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
                                  />
                                  {i === 3 && delivery.images.length > 4 && (
                                    <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center">
                                      <span className="text-white text-xs font-semibold">
                                        +{delivery.images.length - 4}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                          {delivery.description}
                        </p>
                      </div>

                      {/* Card Details */}
                      <div className="px-6 pb-6">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                              </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Quantity</p>
                              <p className="text-sm font-semibold text-gray-800">{delivery.quantity}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mt-0.5">
                              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Pickup Location</p>
                              <p className="text-sm font-semibold text-gray-800 break-words">{delivery.pickup}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-xl">
                            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mt-0.5">
                              <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Drop-off Location</p>
                              <p className="text-sm font-semibold text-gray-800 break-words">{delivery.drop}</p>
                            </div>
                          </div>

                          {delivery.delivered_at && (
                            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Delivered On</p>
                                <p className="text-sm font-semibold text-gray-800">
                                  {new Date(delivery.delivered_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        {delivery.status !== "delivered" ? (
                          <div className="mt-6 flex gap-3">
                            <button
                              onClick={() => openInGoogleMaps(delivery.pickup)}
                              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-sm font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md"
                            >
                              📍 View Pickup
                            </button>
                            <button
                              onClick={() => openInGoogleMaps(delivery.drop)}
                              className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl text-sm font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-md"
                            >
                              🏠 View Dropoff
                            </button>
                          </div>
                        ) : (
                          <div className="mt-6 flex items-center justify-center p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border-2 border-green-200">
                            <div className="flex items-center gap-2 text-green-700">
                              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                              <span className="font-semibold">Delivery Completed Successfully!</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}