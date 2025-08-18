import React, { useState, useEffect } from "react";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar";
import VolunteerNotification from "../../pages/volunteer/VolunteerNotification";
import axios from "axios";

export default function ActiveDeliveries() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New donation: Bread available", read: false },
    { id: 2, message: "Reminder: Delivery scheduled tomorrow", read: false },
  ]);
  const [acceptedDeliveries, setAcceptedDeliveries] = useState([]);
  const [menuOpenId, setMenuOpenId] = useState(null);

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

  return (
    <div className="min-h-screen flex bg-green-50">
      <VolunteerSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col">
        {/* Top nav */}
        <header className="flex items-center justify-between px-8 py-4 bg-green-50 sticky top-0 left-0 right-0 z-30 md:ml-64">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100"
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
          <h1 className="text-3xl font-bold text-green-700">Past Deliveries</h1>
          <div className="ml-auto flex items-center space-x-5 hidden md:flex">
            <VolunteerNotification
              notifications={notifications}
              onMarkRead={handleMarkNotificationRead}
            />
            <a href="/volunteer/profile">
              <img
                src="https://randomuser.me/api/portraits/women/90.jpg"
                alt="Profile"
                className="w-10 h-10 rounded-full shadow"
              />
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-8 overflow-y-auto md:ml-64 pt-1">
          <section className="bg-white/80 rounded-2xl shadow-lg border border-gray-200 p-8">
            {acceptedDeliveries.length === 0 ? (
              <p className="text-gray-600">You have no past deliveries yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {acceptedDeliveries.map((delivery) => (
                  <div
                    key={delivery.assignment_id}
                    className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col hover:shadow-lg transition-shadow duration-200"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h2 className="text-xl font-bold text-green-800 truncate">
                        {delivery.title}
                      </h2>

                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${
                          delivery.status === "delivered"
                            ? "bg-gray-400 text-white"
                            : "bg-green-600 text-white"
                        }`}
                      >
                        {delivery.status
                          ? delivery.status.charAt(0).toUpperCase() +
                            delivery.status.slice(1)
                          : "Delivered"}
                      </span>
                    </div>

                    {/* Food images */}
                    {delivery.images?.length > 0 && (
                      <div className="flex gap-2 mb-3 overflow-x-auto">
                        {delivery.images.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt="Food"
                            className="w-16 h-16 object-cover rounded-lg border"
                          />
                        ))}
                      </div>
                    )}

                    <p className="text-gray-700 mb-4 line-clamp-3">
                      {delivery.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-700">
                      <div>
                        <span className="font-medium">Quantity: </span>
                        {delivery.quantity}
                      </div>
                      <div>
                        <span className="font-medium">Pickup: </span>
                        {delivery.pickup}
                      </div>
                      <div>
                        <span className="font-medium">Dropoff: </span>
                        {delivery.drop}
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                        Delivered on:{" "}
                        {delivery.delivered_at
                          ? new Date(delivery.delivered_at).toLocaleString()
                          : "N/A"}
                      </div>
                    </div>

                    {delivery.status !== "delivered" && (
                      <div className="mt-4 flex gap-3">
                        <button
                          onClick={() => openInGoogleMaps(delivery.pickup)}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm"
                        >
                          View Pickup
                        </button>
                        <button
                          onClick={() => openInGoogleMaps(delivery.drop)}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm"
                        >
                          View Dropoff
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(delivery.assignment_id)}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm"
                        >
                          Mark Delivered
                        </button>
                      </div>
                    )}

                    {delivery.status === "delivered" && (
                      <div className="mt-4 text-green-700 font-semibold">
                        ✅ Delivery completed
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
