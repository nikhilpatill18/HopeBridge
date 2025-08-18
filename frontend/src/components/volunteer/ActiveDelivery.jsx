import axios from 'axios';
import React from 'react';
import { useState } from 'react';

const ActiveDelivery = ({ activedelivery,handleUpdateStatus }) => {
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const UpdateStatus = async (id, updateStatus) => {
    setActionLoading(id);
    setMenuOpenId(null);
    handleUpdateStatus(id,updateStatus)
  };

  const openInGoogleMaps = (address) => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
    setMenuOpenId(null);
  };

  const getStatusInfo = (status) => {
    switch (status.toLowerCase()) {
      case 'accepted':
        return {
          color: 'bg-blue-50 text-blue-700 border-blue-200',
          icon: '📋',
          label: 'Assigned',
          description: 'Ready for pickup'
        };
      case 'picked_up':
        return {
          color: 'bg-orange-50 text-orange-700 border-orange-200',
          icon: '📦',
          label: 'Picked Up',
          description: 'In transit'
        };
      case 'on_the_way':
        return {
          color: 'bg-purple-50 text-purple-700 border-purple-200',
          icon: '🚚',
          label: 'On the Way',
          description: 'Heading to destination'
        };
      case 'delivered':
        return {
          color: 'bg-green-50 text-green-700 border-green-200',
          icon: '✅',
          label: 'Delivered',
          description: 'Successfully completed'
        };
      default:
        return {
          color: 'bg-gray-50 text-gray-700 border-gray-200',
          icon: '📋',
          label: status.charAt(0).toUpperCase() + status.slice(1),
          description: ''
        };
    }
  };

  const getNextAction = (currentStatus) => {
    switch (currentStatus.toLowerCase()) {
      case 'accepted':
        return { action: 'Mark as Picked Up', nextStatus: 'picked_up' };
      case 'picked_up':
        return { action: 'Mark as On the Way', nextStatus: 'on_the_way' };
      case 'on_the_way':
        return { action: 'Mark as Delivered', nextStatus: 'delivered' };
      default:
        return null;
    }
  };

  const getProgressPercentage = (status) => {
    switch (status.toLowerCase()) {
      case 'accepted': return 25;
      case 'picked_up': return 50;
      case 'on_the_way': return 75;
      case 'delivered': return 100;
      default: return 0;
    }
  };

  const getProgressColor = (status) => {
    switch (status.toLowerCase()) {
      case 'accepted': return 'bg-blue-500';
      case 'pickedup': return 'bg-orange-500';
      case 'on_way': return 'bg-purple-500';
      case 'delivered': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-4">
      {activedelivery.map((delivery) => {
        const statusInfo = getStatusInfo(delivery.assignment_status);
        const nextAction = getNextAction(delivery.assignment_status);
        const progressPercentage = getProgressPercentage(delivery.assignment_status);
        const progressColor = getProgressColor(delivery.assignment_status);

        return (
          <div
            key={delivery.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden"
          >
            {/* Progress Bar */}
            <div className="h-1 bg-gray-200 relative">
              <div 
                className={`h-full transition-all duration-500 ${progressColor}`}
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-gray-900 truncate mb-2">
                    {delivery.title}
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center gap-2 px-3 py-1 text-sm font-medium rounded-full border ${statusInfo.color}`}>
                      <span>{statusInfo.icon}</span>
                      {statusInfo.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      {statusInfo.description}
                    </span>
                  </div>
                </div>

                {/* Action Menu */}
                {delivery.donation_status !== "delivered" && (
                  <div className="relative ml-4">
                    <button
                      onClick={() => setMenuOpenId(menuOpenId === delivery.id ? null : delivery.id)}
                      className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                      aria-label="More options"
                    >
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                        <circle cx="5" cy="12" r="2" fill="#6B7280" />
                        <circle cx="12" cy="12" r="2" fill="#6B7280" />
                        <circle cx="19" cy="12" r="2" fill="#6B7280" />
                      </svg>
                    </button>

                    {menuOpenId === delivery.id && (
                      <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                        <div className="py-2">
                          <button
                            onClick={() => openInGoogleMaps(delivery.donor_location)}
                            className="flex items-center w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
                          >
                            <span className="mr-3 text-lg">📍</span>
                            <div>
                              <div className="font-medium">Pickup Location</div>
                              <div className="text-xs text-gray-500">Open in Google Maps</div>
                            </div>
                          </button>
                          <button
                            onClick={() => openInGoogleMaps(delivery.receiver_location)}
                            className="flex items-center w-full text-left px-4 py-3 text-sm hover:bg-gray-50 transition-colors"
                          >
                            <span className="mr-3 text-lg">🏠</span>
                            <div>
                              <div className="font-medium">Dropoff Location</div>
                              <div className="text-xs text-gray-500">Open in Google Maps</div>
                            </div>
                          </button>
                          {nextAction && (
                            <>
                              <div className="border-t border-gray-100 my-1"></div>
                              <button
                                onClick={() => UpdateStatus(delivery.assignment_id, nextAction.nextStatus)}
                                disabled={actionLoading === delivery.id}
                                className="flex items-center w-full text-left px-4 py-3 text-sm hover:bg-green-50 text-green-700 transition-colors disabled:opacity-50"
                              >
                                <span className="mr-3 text-lg">
                                  {actionLoading === delivery.id ? '⏳' : getStatusInfo(nextAction.nextStatus).icon}
                                </span>
                                <div>
                                  <div className="font-medium">
                                    {actionLoading === delivery.id ? 'Updating...' : nextAction.action}
                                  </div>
                                  <div className="text-xs text-gray-500">Update delivery status</div>
                                </div>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">
                {delivery.description}
              </p>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm">📦</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Quantity</p>
                    <p className="text-sm font-semibold text-gray-900">{delivery.quantity}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 text-sm">🏢</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Receiver</p>
                    <p className="text-sm font-semibold text-gray-900">{delivery.organization}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg md:col-span-2">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-sm">📍</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Delivery Address</p>
                    <p className="text-sm font-semibold text-gray-900 truncate">{delivery.receiver_location}</p>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span>Progress</span>
                  <span>{progressPercentage}% Complete</span>
                </div>
                
                <div className="flex justify-between items-center relative">
                  {/* Timeline Line */}
                  <div className="absolute top-4 left-4 right-4 h-0.5 bg-gray-200 -z-10"></div>
                  <div 
                    className={`absolute top-4 left-4 h-0.5 transition-all duration-500 -z-10 ${progressColor}`}
                    style={{ width: `calc(${progressPercentage}% - 2rem)` }}
                  ></div>

                  {/* Timeline Steps */}
                  {['accepted', 'pickedup', 'on_way', 'delivered'].map((step, index) => {
                    const stepInfo = getStatusInfo(step);
                    const isActive = ['accepted', 'picked_up', 'on_the_way', 'delivered'].indexOf(delivery.assignment_status.toLowerCase()) >= index;
                    const isCurrent = delivery.assignment_status.toLowerCase() === step;
                    
                    return (
                      <div key={step} className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border-2 transition-all ${
                          isActive 
                            ? `${stepInfo.color.replace('text-', 'text-').replace('bg-', 'bg-')} border-current` 
                            : 'bg-white text-gray-400 border-gray-300'
                        } ${isCurrent ? 'ring-2 ring-offset-2 ring-current' : ''}`}>
                          <span>{stepInfo.icon}</span>
                        </div>
                        <div className="mt-2 text-center">
                          <p className={`text-xs font-medium ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                            {stepInfo.label}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Assignment Date */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="text-gray-400">📅</span>
                  <span>Accepted on: {new Date(delivery.assigned_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>
              </div>

              {/* Completion Message */}
              {delivery.donation_status === "delivered" && (
                <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-lg">🎉</span>
                    <div>
                      <p className="text-green-800 font-semibold">Delivery Completed!</p>
                      <p className="text-green-600 text-sm">Thank you for making this delivery successful.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActiveDelivery;