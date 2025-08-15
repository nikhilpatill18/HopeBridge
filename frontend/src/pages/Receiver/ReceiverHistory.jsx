import React from "react";
import TopNav from "../../components/Receiver/ReceiverTopNav";
import Sidebar from "../../components/Receiver/ReceiverSidebar";

export default function ReceiverHistoryPage() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  // Sample request history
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


  return (
    <div className="min-h-screen flex bg-gradient-to-tr from-green-50 via-white to-yellow-50 animate-gradient">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content */}
      <main className="md:ml-64 flex-1 h-screen overflow-y-auto px-6 pt-6 flex flex-col">
        {/* Top Navigation */}
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        {/* Page Title */}
       <h1 className="text-2xl font-bold mb-6 text-left text-green-700">
  History
</h1>



        <div className="space-y-6 w-full">
          {!history.length && (
            <p className="text-gray-500 text-center mt-12">
              You haven't made any requests yet. Your past requests will appear here.
            </p>
          )}

          {history.map((req) => {
            const statusBadgeClass =
              req.status === "Completed"
                ? "bg-green-100 text-green-800"
                : req.status === "Pending"
                ? "bg-yellow-100 text-yellow-800"
                : req.status === "Rejected"
                ? "bg-red-100 text-red-800"
                : "bg-gray-100 text-gray-800";

            return (
              <div
                key={req.id}
                className="bg-white rounded-xl shadow p-4 flex flex-col gap-2 w-full"
              >
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <h2 className="font-semibold text-lg text-gray-800">
                      {req.title}{" "}
                      <span className="text-gray-500 text-sm">({req.category})</span>
                    </h2>
                    <p className="text-sm text-gray-600 italic">{req.description}</p>
                  </div>
                  <span className="text-xs text-gray-400">
                    {new Date(req.requestedDate).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-700">
                  <span className="font-medium">Quantity:</span> {req.quantity}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Donor:</span> {req.donorName}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Volunteer:</span> {req.volunteerName}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Pickup Location:</span> {req.pickupLocation}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Delivery Location:</span> {req.deliverLocation}
                </p>

                <div className="mt-2">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase ${statusBadgeClass}`}
                  >
                    {req.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
