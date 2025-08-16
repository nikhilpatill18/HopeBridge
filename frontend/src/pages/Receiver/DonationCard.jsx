import React from "react";
import { Heart, MapPin, Clock, Users, Gift, Bell, Search, Filter, Calendar, TrendingUp, CheckCircle, User, LogOut, Home } from "lucide-react";
import { motion } from "framer-motion";

export const DonationCard = ({ donation, onRequest, isRequested }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -2 }}
    className="bg-white rounded-lg p-5 shadow-md hover:shadow-lg transition-all duration-200 border border-gray-100"
  >
    <div className="flex items-start justify-between mb-3">
      <div>
        <h3 className="font-semibold text-gray-800 text-lg mb-1">{donation.title}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          donation.category === 'Cooked' ? 'bg-orange-100 text-orange-700' :
          donation.category === 'Uncooked' ? 'bg-blue-100 text-blue-700' :
          'bg-purple-100 text-purple-700'
        }`}>
          {donation.category}
        </span>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-500">Quantity</p>
        <p className="font-semibold text-gray-800">{donation.quantity}</p>
      </div>
    </div>
    
    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{donation.description}</p>
    
    <div className="space-y-2 mb-4 text-sm">
      <div className="flex items-center gap-2 text-gray-600">
        <Users className="w-4 h-4" />
        <span className="font-medium">{donation.donor_name}</span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <MapPin className="w-4 h-4" />
        <span>{donation.location}</span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Calendar className="w-4 h-4" />
        <span>{new Date(donation.created_at).toLocaleDateString()}</span>
      </div>
    </div>
    
    {
      donation.already_requested?
      <button className={`w-full py-2.5 px-4 rounded-lg font-medium transition-colors ${ 'bg-gray-100 text-gray-500 cursor-not-allowed flex items-center justify-center gap-2'
      }`}>
        Requested Sent
      </button>
      :<button
      onClick={() => onRequest(donation.food_id)}
      disabled={isRequested}
      className={`w-full py-2.5 px-4 rounded-lg font-medium transition-colors ${
        isRequested
          ? 'bg-gray-100 text-gray-500 cursor-not-allowed flex items-center justify-center gap-2'
          : 'bg-green-600 text-white hover:bg-green-700'
      }`}
    >
      
      {isRequested ? (
        <>
          <CheckCircle className="w-4 h-4" />
          Request Sent
        </>
      ) : 'Send Request'}
    </button>
    }
  </motion.div>
);
