import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {ToastContainer} from 'react-toastify'
const ProtectedRoute = ({ children, allowedRoles }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const[role,setrole]=useState(allowedRoles)
  console.log(allowedRoles);
  const navigate=useNavigate()
  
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
    if(response.status==200){
      setLoading(false)
      setAuthorized(true)
    }
    } catch (error) {
     if(error.response.status==401){
      return navigate('/auth')
     }
    }
  }

  useEffect(() => {
    fetchUser()
  }, [allowedRoles]);


  if (loading) return <div>Loading...</div>;
  if (!authorized) return <Navigate to="/auth" replace />;

  return <div >
    <ToastContainer position="top-right"/>
      {children}
  </div>
};

export default ProtectedRoute;
