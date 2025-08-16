import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; //Home Page
import AuthPage from "./pages/AuthPage"; // your login/sign-up page
import Donor from "./pages/Donor/DonorDashboard"; // Donor Dashboard
import ProfilePage from "./pages/Donor/ProfilePage";
import ProtectedRoute from './components/Protected'
import RoleRedirect from './components/RoleRidirect'
import AddDonationPage from "./pages/Donor/AddDonation";
import Volunteer from "./pages/volunteer/VolunteerDashboard"; // Volunteer Dashboard
import VolunteerProfilePage from "./pages/volunteer/VolunteerProfile"; // Volunteer Profile Page
import VolunteerActiveDeliveries from "./pages/volunteer/VolunteerActiveDelivery"; // Volunteer Active Deliveries

export default function App() {
  return (
    <Router>
      {/* ROUTES */}
      <Routes>
        <Route  path="/dashboard" element={<RoleRedirect/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/about" element={<h1 className="p-6 text-2xl">About Page</h1>} />
        <Route path="/donor-dashboard" element={<ProtectedRoute allowedRoles={'Donor'}><Donor/></ProtectedRoute>} />
        <Route path='/add-donation' element={<ProtectedRoute allowedRoles={'Donor'}><AddDonationPage/></ProtectedRoute>}/>
        <Route path="/profile" element={<ProtectedRoute allowedRoles={'Donor'}><ProfilePage /></ProtectedRoute>} />
        <Route path="/volunteer-dashboard" element={<Volunteer />} />
        <Route path="/volunteer-profile" element={<VolunteerProfilePage />} />
        <Route path="/volunteer-active-deliveries" element={<VolunteerActiveDeliveries />} />
      </Routes>
    </Router>
  );
}
