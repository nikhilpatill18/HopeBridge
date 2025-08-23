import React, { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";  // Import Navbar component
import { toast } from "react-toastify";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate()

  const [formdata, setFormdata] = useState({
    email: '',
    password: '',
    fullName: '',
    role: '',
    organizationName: '',
    organizationType: '',
    numberOfPeople: '',
    organizationLocation: ''
  })

  // handles the login functionality
  const handleLogin = async(e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('email', formdata.email)
      formData.append('password', formdata.password)
      const response = await axios.post('http://127.0.0.1:5000/api/v1/auth/login', formData)
      if(response.status == 200){
        localStorage.setItem('accessToken', response.data.cookies)
        toast.success('login successfull')
        navigate('/dashboard')
      }
    } catch (error) {
      if(error.response.status==403){
        navigate('/verify-email')
      }
      navigate('/auth')      
      toast.error('something Please try again')
    }
  }
const handleSignup = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append("email", formdata.email);
    formData.append("password", formdata.password);
    formData.append("role", formdata.role);
    formData.append("full_name", formdata.fullName);
    if(formdata.role === 'Receiver') {
        formData.append('organization_name', formdata.organizationName)
        formData.append('organization_type', formdata.organizationType)
        formData.append('number_of_people', formdata.numberOfPeople)
        formData.append('organization_location', formdata.organizationLocation)
      }

    const response = await axios.post(
      "http://127.0.0.1:5000/api/v1/auth/signup",
      formData
    );

    if (response.status === 200) {
      alert("Signup successful! Please check your email for OTP.");
      navigate("/verify-email", { state: { email: formdata.email } });
    }
  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Signup failed");
  }
};
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <Navbar /> {/* Include Navbar at the top */}
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-green-700 mb-2">
            {isLogin ? "Login to Your Account" : "Create a New Account"}
          </h1>
          <p className="text-gray-600">
            {isLogin
              ? "Welcome back! Please enter your details."
              : "Join the movement by signing up today."}
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {!isLogin && (
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
                onChange={(e) => setFormdata({...formdata, fullName: e.target.value})}
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
              onChange={(e) => setFormdata({...formdata, 'email': e.target.value})}
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
              onChange={(e) => setFormdata({...formdata, 'password': e.target.value})}
            />
          </div>

          {/* ROLE DROPDOWN — only in Sign Up */}
          {!isLogin && (
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-gray-700"
              >
                Select Role
              </label>
              <select
                id="role"
                name="role"
                required
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-green-500 focus:border-green-500"
                onChange={(e) => setFormdata({...formdata, role: e.target.value})}
              >
                <option value="">Choose a role</option>
                <option value="Donor">Donor</option>
                <option value="Receiver">Receiver</option>
                <option value="Volunteer">Volunteer</option>
              </select>
            </div>
          )}

          {/* Organization Fields - Only show when role is Receiver */}
          {!isLogin && formdata.role === 'Receiver' && (
            <>
              {/* Organization Name */}
              <div>
                <label
                  htmlFor="organizationName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Organization Name
                </label>
                <input
                  id="organizationName"
                  name="organizationName"
                  type="text"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
                  onChange={(e) => setFormdata({...formdata, organizationName: e.target.value})}
                />
              </div>

              {/* Organization Type */}
              <div>
                <label
                  htmlFor="organizationType"
                  className="block text-sm font-medium text-gray-700"
                >
                  Organization Type
                </label>
                <select
                  id="organizationType"
                  name="organizationType"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-green-500 focus:border-green-500"
                  onChange={(e) => setFormdata({...formdata, organizationType: e.target.value})}
                >
                  <option value="">Select organization type</option>
                  <option value="Orphanage">Orphanage</option>
                  <option value="Old Age Home">Old Age Home</option>
                  <option value="NGO">NGO</option>
                  <option value="School">School</option>
                  <option value="Hospital">Hospital</option>
                  <option value="Community Center">Community Center</option>
                  <option value="Religious Organization">Religious Organization</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Number of People */}
              <div>
                <label
                  htmlFor="numberOfPeople"
                  className="block text-sm font-medium text-gray-700"
                >
                  Number of People in Organization
                </label>
                <input
                  id="numberOfPeople"
                  name="numberOfPeople"
                  type="number"
                  min="1"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
                  onChange={(e) => setFormdata({...formdata, numberOfPeople: e.target.value})}
                />
              </div>

              {/* Organization Location */}
              <div>
                <label
                  htmlFor="organizationLocation"
                  className="block text-sm font-medium text-gray-700"
                >
                  Organization Location
                </label>
                <input
                  id="organizationLocation"
                  name="organizationLocation"
                  type="text"
                  required
                  placeholder="City, State/Province, Country"
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
                  onChange={(e) => setFormdata({...formdata, organizationLocation: e.target.value})}
                />
              </div>
            </>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-bold shadow-lg transition"
            onClick={isLogin ? handleLogin : handleSignup}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-green-600 font-semibold hover:text-green-800"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}