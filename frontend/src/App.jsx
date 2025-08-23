import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; //Home Page
import EatRightTips from "./pages/EatRightTips";
import AuthPage from "./pages/AuthPage"; // your login/sign-up page
import VerifyEmail from "./pages/VerifyEmail"; // Email verification page
import Donor from "./pages/Donor/DonorDashboard"; // Donor Dashboard
import DonorProfile from "./pages/Donor/DonorProfile";
import RequestsPage from "./pages/Donor/RequestsPage";
import ProtectedRoute from './components/Protected'
import RoleRedirect from './components/RoleRidirect'
import AddDonationPage from "./pages/Donor/AddDonation";
import VolunteerDashboard from "./pages/volunteer/VolunteerDashboard"
import VolunteerProfile from "./pages/volunteer/VolunteerProfile";
import ActiveDeliveries from "./pages/volunteer/VolunteerActiveDelivery";
import Receiver from "./pages/Receiver/ReceiverDashboard";
import ReceiverHistory from "./pages/Receiver/ReceiverHistory";
import ReceiverProfile from "./pages/Receiver/ReceiverProfile";

export default function App() {
  return (
    <Router>
      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route  path="/dashboard" element={<RoleRedirect/>}/>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

  <Route path="/about" element={<h1 className="p-6 text-2xl">About Page</h1>} />
  <Route path="/health-tips" element={<EatRightTips />} />

        {/* donor side routes */}
        <Route path="/donor-dashboard" element={<ProtectedRoute allowedRoles={'Donor'}><Donor/></ProtectedRoute>} />
        <Route path='/add-donation' element={<ProtectedRoute allowedRoles={'Donor'}><AddDonationPage/></ProtectedRoute>}/>
        <Route path="/donor-profile" element={<ProtectedRoute allowedRoles={'Donor'}><DonorProfile /></ProtectedRoute>} />
        <Route path="/requests" element={<ProtectedRoute allowedRoles={'Donor'}><RequestsPage /></ProtectedRoute>} />
{/* receiver side */}

        <Route path="/receiver-dashboard" element={<ProtectedRoute allowedRoles={'Receiver'}><Receiver /></ProtectedRoute>} />
        <Route path="/receiver-history" element={<ProtectedRoute allowedRoles={'Receiver'}><ReceiverHistory /></ProtectedRoute>} />
        <Route path="/receiver-profile" element={<ProtectedRoute allowedRoles={'Receiver'}><ReceiverProfile /></ProtectedRoute>} />


        {/* volunteer side */}
        <Route path="/volunteer-dashboard" element={<ProtectedRoute allowedRoles={'Volunteer'}><VolunteerDashboard /></ProtectedRoute>} />
        <Route path="/volunteer-profile" element={<ProtectedRoute allowedRoles={'Volunteer'}><VolunteerProfile /></ProtectedRoute>} />
        <Route path="/volunteer-active-deliveries" element={<ProtectedRoute allowedRoles={'Volunteer'}><ActiveDeliveries /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
