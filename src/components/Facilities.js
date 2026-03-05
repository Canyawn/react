import React from 'react';

const facilities = [
  { name: "Fitness Center", icon: "💪" },
  { name: "Secure Parking", icon: "🅿️" },
  { name: "Fireplace", icon: "🔥" },
  { name: "Swimming Pool", icon: "🏊" },
  { name: "Green Spaces", icon: "🌳" },
  { name: "24/7 Security", icon: "🛡️" },
  { name: "High-Speed Internet", icon: "🌐" },
  { name: "Cafe & Lounge", icon: "☕" }
];

function Facilities() {
  return (
    <section id="facilities" className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Facilities</h2>
          <p className="text-xl text-gray-600">Premium amenities for comfortable living</p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {facilities.map((facility, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {facility.icon}
              </div>
              <h3 className="text-gray-800 font-medium">{facility.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Facilities;