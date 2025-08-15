import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home"; //Home Page
import AuthPage from "./components/AuthPage"; // your login/sign-up page
import Donor from "./components/DonorDashboard"; // Donor Dashboard
import AddDonation from "./components/AddDonation";
import ProtectedRoute from './components/Protected'
import RoleRedirect from './components/RoleRidirect'
export default function App() {
  return (
    <Router>
      {/* ROUTES */}
      <Routes>
        <Route  path="/dashboard" element={<RoleRedirect/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/about" element={<h1 className="p-6 text-2xl">About Page</h1>} />
        <Route path="/donor-dashboard" element={<ProtectedRoute allowedRoles={'Donor'
        }><Donor/></ProtectedRoute>} />
        <Route path='/add-donation' element={<ProtectedRoute allowedRoles={'Donor'}><AddDonation/></ProtectedRoute>}/>
      </Routes>
    </Router>
  );
}
