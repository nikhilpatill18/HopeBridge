// components/TopNav.jsx
import React from "react";
import { Heart, MapPin, Clock, Users, Gift, Bell, Search, Filter, Calendar, TrendingUp, CheckCircle, User, LogOut, Home } from "lucide-react";

export default function TopNav({ onMenuToggle }) {
  return (
    
<div className="flex items-center justify-between mb-6 p-3 sm:p-4 bg-white/70 backdrop-blur-sm rounded-lg shadow-sm">
    <button 
      onClick={onMenuToggle}
      className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
    >
      <div className="w-6 h-6 flex flex-col justify-center items-center">
        <span className="bg-gray-600 block h-0.5 w-6 rounded-sm mb-1"></span>
        <span className="bg-gray-600 block h-0.5 w-6 rounded-sm mb-1"></span>
        <span className="bg-gray-600 block h-0.5 w-6 rounded-sm"></span>
      </div>
    </button>
    
    <h1 className="text-lg sm:text-xl font-bold text-gray-800">HopeBridge Dashboard</h1>
    
    <div className="flex items-center gap-2 sm:gap-3">
      <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
        <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full"></span>
      </button>
      <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-medium">
        R
      </div>
    </div>
  </div>
   
  );
}
