
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';


const EatRightTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/v1/health-tips')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch tips');
        return res.json();
      })
      .then((data) => {
        setTips(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="font-sans text-gray-900 bg-gray-50 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-12 px-2 md:px-0">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-gray-200">
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-700 text-center mb-8 tracking-tight">Healthy Food Tips</h1>
          {loading ? (
            <div className="text-center text-lg text-green-700 font-semibold py-8">Loading health tips...</div>
          ) : error ? (
            <div className="text-center text-red-600 font-semibold py-8">{error}</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {tips.map((tip, idx) => (
                <div key={idx} className="bg-green-50 border border-green-200 rounded-xl shadow hover:shadow-lg transition p-5 flex flex-col h-full">
                  <h2 className="text-xl font-bold text-green-800 mb-2 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                    {tip.title}
                  </h2>
                  <p className="text-gray-700 text-base leading-relaxed">{tip.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default EatRightTips;
