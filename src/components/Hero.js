import React from 'react';

function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-primary-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your <span className="text-primary-500">Dream Home</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            We help you find the perfect property that matches your lifestyle and budget.
          </p>
          <p className="text-lg text-gray-500 mb-10">
            Explore our premium listings and make your dream home a reality.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-primary-500 text-white px-8 py-3 rounded-lg hover:bg-primary-600 transition font-semibold text-lg">
              Explore Properties
            </button>
            <button className="border-2 border-primary-500 text-primary-500 px-8 py-3 rounded-lg hover:bg-primary-50 transition font-semibold text-lg">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;