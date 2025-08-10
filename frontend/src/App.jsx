import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home"; //Home Page
import AuthPage from "./components/AuthPage"; // your login/sign-up page

export default function App() {
  return (
    <Router>
      {/* NAVBAR */}
      <nav className="bg-white px-6 py-4 shadow">
        <ul className="flex gap-6 font-semibold">
          <li>
            <Link to="/" className="hover:text-green-600">Home</Link>
          </li>
          <li>
            <Link to="/auth" className="hover:text-green-600">Login / Register</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-green-600">About</Link>
          </li>
        </ul>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/about" element={<h1 className="p-6 text-2xl">About Page</h1>} />
      </Routes>
    </Router>
  );
}
