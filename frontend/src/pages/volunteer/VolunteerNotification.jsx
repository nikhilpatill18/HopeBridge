import React, { useState } from "react";

export default function VolunteerNotification({ notifications=[], onMarkRead }) {
  const [open, setOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Notifications"
        className="relative text-yellow-500 hover:text-yellow-600 text-2xl focus:outline-none"
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 rounded-full w-5 h-5 flex items-center justify-center text-xs text-white font-bold">
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded shadow-lg max-h-60 overflow-y-auto z-50 border border-green-300">
          <ul>
            {notifications.length === 0 && (
              <li className="p-4 text-gray-500 text-center">No notifications</li>
            )}
            {notifications.map(({ id, message, read }) => (
              <li
                key={id}
                className={`p-3 border-b cursor-pointer hover:bg-green-50 ${
                  read ? "text-gray-400" : "font-semibold text-green-700"
                }`}
                onClick={() => onMarkRead && onMarkRead(id)}
              >
                {message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Example usage with sample notifications (can be passed from parent component):

const sampleNotifications = [
  { id: 1, message: "New donation: Bread available", read: false },
  { id: 2, message: "Reminder: Delivery scheduled tomorrow", read: false },
  { id: 3, message: "Donation Rice has been accepted", read: true },
];
