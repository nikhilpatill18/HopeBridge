import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; //Home Page
import AuthPage from "./pages/AuthPage"; // your login/sign-up page
import Donor from "./pages/Donor/DonorDashboard"; // Donor Dashboard
<<<<<<< HEAD
import DonorProfile from "./pages/Donor/DonorProfile";
=======
import ProfilePage from "./pages/Donor/ProfilePage";
import RequestsPage from "./pages/Donor/RequestsPage";
>>>>>>> 9d951467c32e931e3f67fcf5032d202f9fdfe2d7
import ProtectedRoute from './components/Protected'
import RoleRedirect from './components/RoleRidirect'
import AddDonationPage from "./pages/Donor/AddDonation";
import Receiver from "./pages/Receiver/ReceiverDashboard";
import ReceiverHistory from "./pages/Receiver/ReceiverHistory";
import ReceiverProfile from "./pages/Receiver/ReceiverProfile";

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
<<<<<<< HEAD
        <Route path="/donor-profile" element={<ProtectedRoute allowedRoles={'Donor'}><DonorProfile /></ProtectedRoute>} />
        {/* <Route path="/receiver-dashboard" element={<Receiver/>} />
        <Route path="/receiver-history" element={<ReceiverHistory/>} />
        <Route path="/receiver-profile" element={<ReceiverProfile/>} /> */}

        <Route path="/receiver-dashboard" element={<ProtectedRoute allowedRoles={'Receiver'}><Receiver /></ProtectedRoute>} />
        <Route path="/receiver-history" element={<ProtectedRoute allowedRoles={'Receiver'}><ReceiverHistory /></ProtectedRoute>} />
        <Route path="/receiver-profile" element={<ProtectedRoute allowedRoles={'Receiver'}><ReceiverProfile /></ProtectedRoute>} />
=======
        <Route path="/requests" element={<ProtectedRoute allowedRoles={'Donor'}><RequestsPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute allowedRoles={'Donor'}><ProfilePage /></ProtectedRoute>} />
>>>>>>> 9d951467c32e931e3f67fcf5032d202f9fdfe2d7
      </Routes>
    </Router>
  );
}
