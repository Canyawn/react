import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-primary-500 mb-4">DreamHome</h3>
            <p className="text-gray-400">Making your dream home a reality with premium real estate solutions.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-primary-500 transition">Home</a></li>
              <li><a href="#services" className="hover:text-primary-500 transition">Services</a></li>
              <li><a href="#facilities" className="hover:text-primary-500 transition">Facilities</a></li>
              <li><a href="#about" className="hover:text-primary-500 transition">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Property Sales</li>
              <li>Property Rentals</li>
              <li>Investment</li>
              <li>Consultation</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 123 Dream Street</li>
              <li>📞 (555) 123-4567</li>
              <li>✉️ info@dreamhome.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 DreamHome. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;