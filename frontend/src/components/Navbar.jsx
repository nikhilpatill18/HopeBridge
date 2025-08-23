import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md fixed w-full z-20 top-0 left-0">
        <div className="flex items-center gap-2 text-green-700 font-extrabold text-xl select-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 7.89a2.5 2.5 0 003.535 0L21 8M5 19h14" />
          </svg>
          <a href="/">HopeBridge</a>
        </div>
        <ul className="hidden md:flex gap-8 font-semibold text-gray-700">
          <a href="/auth" className="hover:text-green-600 cursor-pointer">Login / Register</a>
          <a href="/health-tips" className="hover:text-green-600 cursor-pointer">Health Tips</a>
          <a href="#" className="hover:text-green-600 cursor-pointer">Rewards & Leaderboard</a>
          <a href="#" className="hover:text-green-600 cursor-pointer">About Us & Mission</a>
          <a href="#" className="hover:text-green-600 cursor-pointer">Contact / Support</a>
        </ul>
        <div className="hidden md:flex gap-4">
          <button className="bg-green-600 hover:bg-green-700 text-white rounded px-4 py-2 font-semibold transition">
            <a href='/auth'> Donate Food </a>
          </button>
          <button className="border border-gray-600 text-gray-800 rounded px-4 py-2 font-semibold hover:bg-gray-100 transition">
            <a href='/auth'> Become a Volunteer </a>
            </button>
        </div>
      </nav>
  )
}

export default Navbar