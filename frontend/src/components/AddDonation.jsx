import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    HiHome, HiPlusCircle, HiInformationCircle, HiPhone, HiCog, HiLogout, HiMenu,
} from "react-icons/hi";
import { motion } from "framer-motion";
import DonarSidebar from "./DonarSidebar";



// Sidebar component
function Sidebar({ isOpen, onClose }) {
    const iconClass = "text-green-600 text-xl";

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 md:hidden"
                    onClick={onClose}
                ></div>
            )}
            <aside
                className={`fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
            >
                <div className="w-2 bg-green-400"></div>
                <div className="flex flex-col h-full bg-white/90 backdrop-blur-md shadow-lg">
                    <div className="flex-1 p-6 overflow-y-auto flex flex-col justify-between">
                        <div>
                            <Link
                                to="/"
                                onClick={onClose}
                                className="mb-10 flex items-center space-x-3"
                            >
                                <span className="text-xl font-semibold text-green-800">
                                    HopeBridge
                                </span>
                            </Link>
                            <nav className="flex flex-col gap-5 text-lg font-semibold text-gray-800">
                                <a
                                    href="/donor"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiHome className={iconClass} />
                                    <span>Dashboard</span>
                                </a>
                                <a
                                    href="/add-donation"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiPlusCircle className={iconClass} />
                                    <span>Add Donation</span>
                                </a>
                                <a
                                    href="/about"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiInformationCircle className={iconClass} />
                                    <span>About</span>
                                </a>
                                <a
                                    href="/contact"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiPhone className={iconClass} />
                                    <span>Contact Us</span>
                                </a>
                                <a
                                    href="#settings"
                                    onClick={onClose}
                                    className="hover:text-green-600 flex items-center gap-3"
                                >
                                    <HiCog className={iconClass} />
                                    <span>Settings</span>
                                </a>
                            </nav>
                        </div>

                        {/* Logout at bottom */}
                        <div className="p-4 border-t border-gray-300">
                            <a
                                href="#logout"
                                onClick={onClose}
                                className="flex items-center gap-3 text-lg font-semibold text-green-600 hover:text-green-700 cursor-pointer"
                            >
                                <HiLogout className={iconClass} />
                                <span>Logout</span>
                            </a>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}

// Top navigation with hamburger toggle button
function TopNav({ onMenuToggle }) {
    return (
        <header className="flex justify-between items-center p-4 md:hidden border-b border-gray-200 bg-white">
            <button
                onClick={onMenuToggle}
                className="p-2 rounded-md text-green-700 hover:bg-green-100 focus:outline-none"
                aria-label="Toggle menu"
            >
                <HiMenu className="text-3xl" />
            </button>
            <h1 className="text-2xl font-bold text-green-800">Add Donation</h1>
            <div /> {/* Empty div for spacing */}
        </header>
    );
}

export default function DonationFormPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [foodType, setFoodType] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Active");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!foodType.trim() || !quantity.trim() || !date) {
            alert("Please fill in Food Type, Quantity, and Date.");
        } else {
            alert("All required fields are filled!");
            // Optionally clear form here
            setFoodType("");
            setQuantity("");
            setDescription("");
            setStatus("Active");
            setDate("");
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar with toggle */}
            <DonarSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="flex-1 flex flex-col">
                {/* TopNav only visible on mobile */}
                <TopNav onMenuToggle={() => setSidebarOpen((open) => !open)} />

                {/* Form container */}
                <div className="flex items-center justify-center flex-grow p-8 md:p-12">
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full space-y-6"
                    >
                        <h1 className="text-3xl font-extrabold text-green-700 text-center mb-6">
                            Add New Donation
                        </h1>

                        {/* Food Type */}
                        <div>
                            <label
                                htmlFor="foodType"
                                className="block font-medium text-gray-700"
                            >
                                Food Type <span className="text-red-600">*</span>
                            </label>
                            <textarea
                                id="foodType"
                                value={foodType}
                                onChange={(e) => setFoodType(e.target.value)}
                                required
                                rows={2}
                                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>

                        {/* Quantity */}
                        <div>
                            <label
                                htmlFor="quantity"
                                className="block font-medium text-gray-700"
                            >
                                Quantity <span className="text-red-600">*</span>
                            </label>
                            <textarea
                                id="quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                required
                                rows={1}
                                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label
                                htmlFor="description"
                                className="block font-medium text-gray-700"
                            >
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label
                                htmlFor="status"
                                className="block font-medium text-gray-700"
                            >
                                Status
                            </label>
                            <select
                                id="status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-green-500 focus:border-green-500"    >
                                <option>Active</option>
                                <option>PickedUp</option>
                                <option>Cancelled</option>
                            </select>
                        </div>

                        {/* Date */}
                        <div>
                            <label htmlFor="date" className="block font-medium text-gray-700">
                                Date <span className="text-red-600">*</span>
                            </label>
                            <input
                                id="date"
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-bold shadow-lg transition"
                        >
                            Submit Donation
                        </button>
                    </motion.form>
                </div>
            </main>
        </div>
    );
}
