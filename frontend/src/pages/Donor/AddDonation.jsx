import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import  DonorSidebar from '../../components/Donor/DonorSidebar'
import TopNav from "../../components/Donor/DonorTopNav";
import axios from "axios";
import { toast } from "react-toastify";

export default function AddDonationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("cooked");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [date, setDate] = useState("");
  const [categories, setCategories] = useState([]);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/v1/requests/categories");
        setCategories(response.data.data || []);
        if (response.data.data && response.data.data.length > 0) {
          setCategory(response.data.data[0].name); // Set first category as default
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async(e) => {
    e.preventDefault();

    if (!title.trim() || !quantity.trim()) {
      alert("Please fill in Food Type, Quantity, and Date.");
    } else {
      console.log(title, quantity, description, location, status, category, date);
      await axios.post("http://localhost:5000/api/v1/requests/donations",{title, quantity, description,location, status,category, date},{ headers: { 'Authorization': `Bearer ${localStorage.getItem('accessToken') }` } });
      toast.success('Addedd successgully')
      alert("All required fields are filled!");
      // Optionally clear form here
      setTitle("");
      setQuantity("");
      setDescription("");
      setCategory("Cooked");
      setLocation("");
      setStatus("Active");
      setDate("");
      // Redirect or update UI as needed
      window.location.href = "/donor-dashboard"; // Redirect to donations page
    }
  };

  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please upload an image");
      return;
    }
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5000/check-food", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(res);
      
      setResult(res.data.result || res.data.error);
    } catch (err) {
      console.error(err);
      setResult("Error checking food");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <DonorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 p-6 md:ml-64">
        {/* TopNav */}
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
              <label htmlFor="title" className="block font-medium text-gray-700">
                title<span className="text-red-600">*</span>
              </label>
              <textarea
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                rows={2}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Quantity */}
            <div>
              <label htmlFor="quantity" className="block font-medium text-gray-700">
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
              <label htmlFor="description" className="block font-medium text-gray-700">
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

            {/* Location */}
                        <div>
              <label htmlFor="location" className="block font-medium text-gray-700">
                Location
              </label>
              <textarea
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                rows={3}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            
           {/* category */}
          
            <div>
              <label htmlFor="category" className="block font-medium text-gray-700">
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-green-500 focus:border-green-500"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-full font-bold shadow-lg transition"
            >
              Submit Donation
            </button>

           
          </motion.form>
            {/* <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Check Freshness</button> */}
        </div>
      </main>
    </div>
  );
}
