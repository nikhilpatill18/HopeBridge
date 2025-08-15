import React, { useState } from "react";

export default function RequestModal({ isOpen, onClose, onSubmit }) {
  const [organization, setOrganization] = useState("");
  const [type, setType] = useState("");
  const [peopleCount, setPeopleCount] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      organization,
      type,
      peopleCount,
      address,
      description,
    });
    // clear fields or keep them as you prefer
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl text-green-800 font-bold mb-4">Send Request</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Organization Name"
            value={organization}
            onChange={e => setOrganization(e.target.value)}
            required
            className="border px-3 py-2 rounded"
          />
          <input
            type="text"
            placeholder="Type"
            value={type}
            onChange={e => setType(e.target.value)}
            required
            className="border px-3 py-2 rounded"
          />
          <input
            type="number"
            min="1"
            placeholder="Number of People"
            value={peopleCount}
            onChange={e => setPeopleCount(e.target.value)}
            required
            className="border px-3 py-2 rounded"
          />
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={e => setAddress(e.target.value)}
            required
            className="border px-3 py-2 rounded"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
            className="border px-3 py-2 rounded"
            required
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
