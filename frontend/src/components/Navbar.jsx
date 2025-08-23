import React, { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-100 fixed w-full z-50 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-9 w-9 text-red-500 group-hover:text-red-600 transition-colors duration-200" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 7.89a2.5 2.5 0 003.535 0L21 8M5 19h14" />
              </svg>
              <div className="absolute -inset-1 bg-red-500/20 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            </div>
            <a 
              href="/" 
              className="text-2xl font-bold bg-gradient-to-r from-green-700 to-green-600 bg-clip-text text-transparent hover:from-green-800 hover:to-green-700 transition-all duration-200 select-none"
            >
              HopeBridge
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="/auth" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 relative group"
            >
              Login / Register
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-200"></span>
            </a>
            <a 
              href="/health-tips" 
              className="text-gray-700 hover:text-green-600 font-medium transition-colors duration-200 relative group"
            >
              Health Tips
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-200"></span>
            </a>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <a href='/auth'>
              <button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg px-6 py-2.5 font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Donate Food
              </button>
            </a>
            <a href='/auth'>
              <button className="border-2 border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600 rounded-lg px-6 py-2.5 font-semibold transition-all duration-200 hover:shadow-md transform hover:-translate-y-0.5">
                Become a Volunteer
              </button>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 transition-colors duration-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white border-t border-gray-100`}>
        <div className="px-4 pt-4 pb-6 space-y-4">
          <a 
            href="/auth" 
            className="block text-gray-700 hover:text-green-600 font-medium py-2 transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Login / Register
          </a>
          <a 
            href="/health-tips" 
            className="block text-gray-700 hover:text-green-600 font-medium py-2 transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Health Tips
          </a>
          <div className="pt-4 space-y-3 border-t border-gray-100">
            <a href='/auth' className="block" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg px-6 py-3 font-semibold transition-all duration-200 shadow-md">
                Donate Food
              </button>
            </a>
            <a href='/auth' className="block" onClick={() => setIsMenuOpen(false)}>
              <button className="w-full border-2 border-gray-300 text-gray-700 hover:border-green-600 hover:text-green-600 rounded-lg px-6 py-3 font-semibold transition-all duration-200">
                Become a Volunteer
              </button>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar