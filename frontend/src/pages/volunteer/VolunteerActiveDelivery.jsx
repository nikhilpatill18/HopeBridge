import React, { useState } from "react";
import VolunteerSidebar from "../../components/volunteer/VolunteerSidebar";
import VolunteerNotification from "../../pages/volunteer/VolunteerNotification";

export default function ActiveDeliveries() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New donation: Bread available", read: false },
    { id: 2, message: "Reminder: Delivery scheduled tomorrow", read: false },
  ]);

  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const [acceptedDeliveries, setAcceptedDeliveries] = useState([
    {
      id: 1,
      foodType: "Milk",
      description: "Fresh milk for orphanage children’s daily nutrition.",
      quantity: "2 litres",
      status: "accepted",
      createdAt: "2025-08-01",
      receiverName: "Helping Hands Orphanage",
      deliveryAddress: "456 Hope St, City, Country",
    },
    {
      id: 2,
      foodType: "Vegetable Curry",
      description: "Delivered to Community Kitchen for evening meal service.",
      quantity: "10 portions",
      status: "accepted",
      createdAt: "2025-07-28",
      receiverName: "Community Kitchen",
      deliveryAddress: "789 Care Blvd, City, Country",
    },
  ]);

  const [menuOpenId, setMenuOpenId] = useState(null);

  const handleUpdateStatus = (id) => {
    setAcceptedDeliveries((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, status: "delivered" } : d
      )
    );
    setMenuOpenId(null);
  };

  const openInGoogleMaps = (address) => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
    setMenuOpenId(null);
  };

  return (
    <div className="min-h-screen flex bg-green-50">
      <VolunteerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        {/* Top nav */}
        <header className="flex items-center justify-between px-8 py-4 bg-green-50 sticky top-0 left-0 right-0 z-30 md:ml-64 shadow-none">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none"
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
          <h1 className="text-3xl font-bold text-green-700 mb-2 mt-4">Active Deliveries</h1>
          <div className="ml-auto flex items-center space-x-5 hidden md:flex">
  <VolunteerNotification notifications={notifications} onMarkRead={handleMarkNotificationRead} />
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
              <p className="text-gray-600">You have not accepted any deliveries yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {acceptedDeliveries.map((delivery) => (
    <div
      key={delivery.id}
      className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col hover:shadow-lg transition-shadow duration-200 relative"
    >
      <div className="flex items-start justify-between mb-3">
  <h2 className="text-xl font-bold text-green-800 truncate">{delivery.foodType}</h2>

  <div className="flex items-center gap-2 flex-shrink-0 relative">
    <span
      className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm whitespace-nowrap ${
        delivery.status === "delivered"
          ? "bg-gray-400 text-white"
          : "bg-green-600 text-white"
      }`}
    >
      {delivery.status.charAt(0).toUpperCase() + delivery.status.slice(1)}
    </span>

    {delivery.status !== "delivered" && (
      <div className="relative">
        <button
          onClick={() => setMenuOpenId(menuOpenId === delivery.id ? null : delivery.id)}
          className="p-2 rounded-full hover:bg-gray-200 focus:outline-none transition"
          aria-label="More options"
        >
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
            <circle cx="5" cy="12" r="2" fill="#555" />
            <circle cx="12" cy="12" r="2" fill="#555" />
            <circle cx="19" cy="12" r="2" fill="#555" />
          </svg>
        </button>

        {menuOpenId === delivery.id && (
          <div
            className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 
                       sm:right-auto sm:left-0 sm:w-40"
            style={{
              minWidth: "160px",
              maxWidth: "calc(100vw - 2rem)",
            }}
          >
            <button
              onClick={() => openInGoogleMaps(delivery.deliveryAddress)}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Get Pickup Location
            </button>
            <button
              onClick={() => openInGoogleMaps(delivery.deliveryAddress)}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Get Dropoff Location
            </button>
            <button
              onClick={() => handleUpdateStatus(delivery.id)}
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              Mark as Delivered
            </button>
          </div>
        )}
      </div>
    )}
  </div>
</div>


      <p className="text-gray-700 mb-4 line-clamp-3">{delivery.description}</p>

      <div className="space-y-2 text-sm text-gray-700">
        <div>
          <span className="font-medium">Quantity: </span>{delivery.quantity}
        </div>
        <div>
          <span className="font-medium">Receiver: </span>{delivery.receiverName}
        </div>
        <div>
          <span className="font-medium">Address: </span>{delivery.deliveryAddress}
        </div>
        <div className="text-xs text-gray-400 mt-2">
          Accepted on: {new Date(delivery.createdAt).toLocaleDateString()}
        </div>
      </div>

      {delivery.status === "delivered" && (
        <div className="mt-4 text-green-700 font-semibold">Delivery completed</div>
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
