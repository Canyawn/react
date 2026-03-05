import React, { useState } from 'react';

function Navbar({ onLoginClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary-500">DreamHome</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-500 font-medium transition">Home</a>
            <a href="#services" className="text-gray-700 hover:text-primary-500 font-medium transition">Services</a>
            <a href="#facilities" className="text-gray-700 hover:text-primary-500 font-medium transition">Facilities</a>
            <a href="#about" className="text-gray-700 hover:text-primary-500 font-medium transition">About Us</a>
            <a href="#contact" className="text-gray-700 hover:text-primary-500 font-medium transition">Contact</a>
          </div>

          {/* Login Button */}
          <div className="hidden md:block">
            <button 
              onClick={onLoginClick}
              className="bg-primary-500 text-white px-6 py-2.5 rounded-lg hover:bg-primary-600 transition font-medium"
            >
              Login
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-500 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <a href="#home" className="block px-3 py-2 text-gray-700 hover:bg-primary-50 rounded-md">Home</a>
            <a href="#services" className="block px-3 py-2 text-gray-700 hover:bg-primary-50 rounded-md">Services</a>
            <a href="#facilities" className="block px-3 py-2 text-gray-700 hover:bg-primary-50 rounded-md">Facilities</a>
            <a href="#about" className="block px-3 py-2 text-gray-700 hover:bg-primary-50 rounded-md">About Us</a>
            <a href="#contact" className="block px-3 py-2 text-gray-700 hover:bg-primary-50 rounded-md">Contact</a>
            <button 
              onClick={onLoginClick}
              className="w-full text-left px-3 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;