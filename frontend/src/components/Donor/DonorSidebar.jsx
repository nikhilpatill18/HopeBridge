import React, { useEffect, useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { Heart, Home, Plus, Inbox, User, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import axios from "axios";

export default function DonorSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [userdata,setuserdata]=useState({})

    const fetchUser=async()=>{
    try {
      if(!localStorage.getItem('accessToken')) {
      return navigate('/auth')
    }

      const response=await axios.get('http://127.0.0.1:5000/api/v1/auth/me',{
      headers:{
        'Authorization':`Bearer ${localStorage.getItem('accessToken')}`
      }
    })
    console.log(response);
    
    if(response.status==200){
      setuserdata(response.data)
    }
    } catch (error) {
     if(error.response.status==401){
      return navigate('/auth')
     }
    }
  }
    useEffect(()=>{
    fetchUser()
  },[])
  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/auth');
  }


  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={onClose}
        ></div>
      )}
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 bg-green-600 text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <Link to={'/'} className="text-lg font-bold">HopeBridge</Link>
          </div>
          <button 
            onClick={onClose}
            className="md:hidden p-1 hover:bg-white/20 rounded text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Navigation - Takes available space */}
        <div className="flex-1 overflow-y-auto">
          <nav className="mt-6 px-4 space-y-2">
            <NavLink 
              to={'/donor-dashboard'} 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'text-green-700 bg-green-50' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Home className="w-5 h-5" />
              Dashboard
            </NavLink>
            <NavLink 
              to={'/add-donation'} 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'text-green-700 bg-green-50' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Plus className="w-5 h-5" />
              Add Donation
            </NavLink>
            <NavLink 
              to={'/requests'} 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'text-green-700 bg-green-50' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Inbox className="w-5 h-5" />
              Requests
            </NavLink>
            <NavLink 
              to={'/donor-profile'} 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'text-green-700 bg-green-50' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <User className="w-5 h-5" />
              Profile
            </NavLink>
          </nav>
        </div>
        
        {/* User info and logout - Always at bottom */}
        <div className="border-t border-gray-200 bg-gray-50 p-4">
          <div className="flex items-center gap-3 mb-4 p-3 bg-white rounded-lg shadow-sm">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-medium">
              D
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{userdata? userdata.full_name:'user'}</p>
              <p className="text-xs text-gray-500 truncate">{userdata?userdata.email:'user@user.com'}</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors border border-red-200 hover:border-red-300 font-medium"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}