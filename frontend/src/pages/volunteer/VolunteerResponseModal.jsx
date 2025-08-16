import React from "react";

export default function VolunteerResponseModal({ isOpen, onClose, delivery, action, onConfirm }) {
  if (!isOpen || !delivery || !action) return null;

  const actionText = action === "accept" ? "Accept" : "Reject";

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-80 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold mb-4 text-green-700">
          Confirm {actionText}
        </h2>
        <p className="mb-6">
          Are you sure you want to <span className="font-bold">{actionText.toLowerCase()}</span> the delivery of{" "}
          <span className="font-semibold">{delivery.quantity}</span> of <span className="font-semibold">{delivery.foodType}</span>?
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
