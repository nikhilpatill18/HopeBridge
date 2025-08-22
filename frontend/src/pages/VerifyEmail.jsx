import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar"; // Same Navbar as AuthPage

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email; // passed from signup
  const [otp, setOtp] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/v1/auth/verify-email",
        { email, otp }
      );
      alert(res.data.message);
      navigate("/auth");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-12">
      <Navbar /> {/* Same Navbar */}
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-green-700 mb-2">
            Verify Your Email
          </h1>
          <p className="text-gray-600">
            Enter the OTP sent to <strong>{email}</strong>
          </p>
        </div>

        {/* OTP Form */}
        <form className="space-y-6" onSubmit={handleVerify}>
          <div>
            <label
              htmlFor="otp"
              className="block text-sm font-medium text-gray-700"
            >
              OTP
            </label>
            <input
              id="otp"
              name="otp"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-bold shadow-lg transition"
          >
            Verify Email
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Didn't receive the OTP?{" "}
          <button
            onClick={() => alert("Resend OTP functionality can be added here")}
            className="text-green-600 font-semibold hover:text-green-800"
          >
            Resend OTP
          </button>
        </p>
      </div>
    </div>
  );
}
